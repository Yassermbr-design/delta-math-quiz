/* Progress model, saving/loading, cloud sync, XP, streaks, stats, onboarding, reset. */

/* ============================= STATE ============================= */
function defaultProgress(){
  const p = {};
  CATEGORIES.forEach(c=>{ p[c.id] = {1:{c:0,t:0},2:{c:0,t:0},3:{c:0,t:0},4:{c:0,t:0},5:{c:0,t:0},6:{c:0,t:0}}; });
  p.overall = {c:0,t:0};
  p.bestStreak = 0;
  p.xp = 0;
  p.dayStreak = 0;
  p.bestDayStreak = 0;
  p.lastPracticeDate = null;
  p.achievements = [];
  p.dailyChallenge = { date: null, completed: false };
  p.dailyChallengesCompleted = 0;
  p.certName = '';
  p.hadFlawlessClimb = false;
  p.displayName = '';
  p.userAge = null;
  p.mathLevel = null;
  p.sitePurpose = null;
  p.onboardingComplete = false;
  return p;
}
let progress = defaultProgress();

// Backfills any category or level missing from older saved data (e.g. from before
// new categories or a new difficulty tier were added) so nothing downstream ever
// hits an undefined category/level, no matter how old the saved data is.
function normalizeProgress(p){
  CATEGORIES.forEach(c=>{
    if(!p[c.id] || typeof p[c.id] !== 'object') p[c.id] = {};
    [1,2,3,4,5,6].forEach(l=>{
      if(!p[c.id][l]) p[c.id][l] = {c:0,t:0};
    });
  });
  return p;
}

function publicName(){
  const custom = (progress.displayName||'').trim();
  if(custom) return custom;
  return currentUser ? currentUser.email.split('@')[0] : '';
}
let _displayNameSyncTimer = null;
function setDisplayName(v){
  progress.displayName = v.slice(0,24);
  saveProgress();
  schedulePushProgress();
  clearTimeout(_displayNameSyncTimer);
  _displayNameSyncTimer = setTimeout(syncScore, 800);
}

/* ============================= ONBOARDING SURVEY ============================= */
const AGE_OPTIONS = ['under13','age13to17','age18to24','age25to34','age35plus'];
const LEVEL_OPTIONS = ['beginner','intermediate','advanced','expert'];
const PURPOSE_OPTIONS = ['test','improve','certify','curious'];
let onboardAnswers = { age:null, level:null, purpose:null };

function setOnboardAnswer(field, value){
  onboardAnswers[field] = value;
  render();
}
function skipOnboarding(){
  progress.onboardingComplete = true;
  saveProgress();
  schedulePushProgress();
  goHome();
}
function finishOnboarding(){
  progress.userAge = onboardAnswers.age;
  progress.mathLevel = onboardAnswers.level;
  progress.sitePurpose = onboardAnswers.purpose;
  progress.onboardingComplete = true;
  saveProgress();
  schedulePushProgress();
  goHome();
}
function goOnboarding(){
  onboardAnswers = { age:null, level:null, purpose:null };
  view = 'onboarding';
  render();
}

// Turns the two functional survey answers (math level + purpose) into one concrete
// suggested next action. Age is stored on the profile but doesn't drive this — there's
// no differentiated content by age yet, so it would be a hollow use of the answer.
function getRecommendation(){
  if(!progress.mathLevel && !progress.sitePurpose) return null;
  const catByLevel = { beginner:'arith', intermediate:'alg', advanced:'calc', expert:'linalg' };
  const cat = catByLevel[progress.mathLevel] || 'arith';
  if(progress.sitePurpose === 'test') return { mode:'gauntlet', catId:null, kind:'test' };
  if(progress.sitePurpose === 'certify') return { mode:'gauntlet', catId:null, kind:'certify' };
  return { mode:'category', catId:cat, kind:'improve' };
}

const STORAGE_KEY = 'delta-math-progress-v1';

// Keep multiple open tabs in sync: when another tab saves new progress, pick it up here too,
// instead of silently overwriting it the next time this tab saves (the old "last write wins" bug).
window.addEventListener('storage', function(e){
  if(e.key === STORAGE_KEY && e.newValue && view !== 'quiz'){
    try{
      const saved = JSON.parse(e.newValue);
      progress = normalizeProgress(Object.assign(defaultProgress(), saved));
      render();
    }catch(err){ /* ignore a malformed write from the other tab */ }
  }
});

async function loadLocalProgress(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw){
      const saved = JSON.parse(raw);
      progress = normalizeProgress(Object.assign(defaultProgress(), saved));
    }
  }catch(e){ /* no saved progress yet */ }
}
async function saveProgress(){
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
  catch(e){ console.warn('Could not save progress', e); }
}

/* ---- Cloud sync (only active when logged in) ---- */
async function pushProgressToCloud(){
  if(!_supabase || !currentUser) return;
  try{
    await _supabase.from('user_progress').upsert({
      user_id: currentUser.id,
      data: progress,
      updated_at: new Date().toISOString()
    });
  }catch(e){ console.warn('Could not push progress to cloud', e); }
}
let _pushProgressTimer = null;
function schedulePushProgress(){
  if(!currentUser) return;
  clearTimeout(_pushProgressTimer);
  _pushProgressTimer = setTimeout(pushProgressToCloud, 800);
}
async function syncProgressOnLogin(){
  if(!_supabase || !currentUser) return;
  try{
    const { data, error } = await _supabase.from('user_progress').select('data').eq('user_id', currentUser.id).maybeSingle();
    if(error){ console.warn('Could not pull cloud progress', error); return; }
    if(data && data.data){
      const merged = defaultProgress();
      Object.assign(merged, data.data);
      progress = normalizeProgress(merged);
      saveProgress();
    } else {
      await pushProgressToCloud();
    }
  }catch(e){ console.warn('Progress sync failed', e); }
}

/* ============================= XP & LEVELS ============================= */
const XP_PER_LEVEL = 120;
const DAILY_BONUS_XP = 25;
function xpForAnswer(level){ return level * 10; }
function levelFromXp(xp){ return Math.floor(xp / XP_PER_LEVEL) + 1; }
function xpIntoLevel(xp){ return xp % XP_PER_LEVEL; }

/* ============================= DAY STREAKS ============================= */
function todayStr(){
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
}
function daysBetween(a, b){
  return Math.round((new Date(b+'T00:00:00') - new Date(a+'T00:00:00')) / 86400000);
}
function registerPractice(){
  const today = todayStr();
  if(progress.lastPracticeDate === today) return;
  if(progress.lastPracticeDate){
    const gap = daysBetween(progress.lastPracticeDate, today);
    if(gap === 1) progress.dayStreak += 1;
    else if(gap > 1) progress.dayStreak = 1;
    else return;
  } else {
    progress.dayStreak = 1;
  }
  progress.lastPracticeDate = today;
  progress.bestDayStreak = Math.max(progress.bestDayStreak||0, progress.dayStreak);
}

/* ============================= CATEGORY STATS ============================= */
function catStats(catId){
  const cat = progress[catId];
  let c=0,t=0;
  [1,2,3,4,5,6].forEach(l=>{ c+=cat[l].c; t+=cat[l].t; });
  return { total:t, correct:c, pct: t ? Math.round(100*c/t) : null };
}
function weakCategories(){
  return CATEGORIES.map(c=>Object.assign({id:c.id}, catStats(c.id)))
    .filter(c=>c.total >= 3)
    .sort((a,b)=>a.pct-b.pct);
}

/* ============================= RESET PROGRESS ============================= */
let showResetConfirm = false;
function askResetProgress(){ showResetConfirm = true; render(); }
function cancelResetProgress(){ showResetConfirm = false; render(); }
async function confirmResetProgress(){
  progress = defaultProgress();
  showResetConfirm = false;
  saveProgress();
  if(currentUser){
    await pushProgressToCloud();
    syncScore();
  }
  goHome();
}
