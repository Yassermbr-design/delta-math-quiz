/* Achievement definitions, unlock checks, and the badge/toast UI. */

/* ============================= ACHIEVEMENTS ============================= */
const ACHIEVEMENTS = [
  { id:'first-steps', icon:'🌱', name:'First Steps', name_fr:'Premiers pas',
    desc:'Answer your first question', desc_fr:'Répondez à votre première question',
    check: p => p.overall.t >= 1 },
  { id:'half-century', icon:'🎯', name:'Half Century', name_fr:'Demi-siècle',
    desc:'50 correct answers, lifetime', desc_fr:'50 bonnes réponses au total',
    check: p => p.overall.c >= 50 },
  { id:'century', icon:'💯', name:'Century Club', name_fr:'Club des cent',
    desc:'100 correct answers, lifetime', desc_fr:'100 bonnes réponses au total',
    check: p => p.overall.c >= 100 },
  { id:'well-rounded', icon:'🧭', name:'Well-Rounded', name_fr:'Polyvalent',
    desc:'Try every category at least once', desc_fr:'Essayez chaque catégorie au moins une fois',
    check: p => CATEGORIES.every(c => [1,2,3,4,5,6].some(l=>p[c.id][l].t>0)) },
  { id:'streak-5', icon:'🔥', name:'On a Roll', name_fr:'Sur une lancée',
    desc:'5-day practice streak', desc_fr:'Série de 5 jours consécutifs',
    check: p => p.dayStreak >= 5 },
  { id:'streak-14', icon:'🚀', name:'Unstoppable', name_fr:'Inarrêtable',
    desc:'14-day practice streak', desc_fr:'Série de 14 jours consécutifs',
    check: p => p.dayStreak >= 14 },
  { id:'level-10', icon:'🥈', name:'Sharp Mind', name_fr:'Esprit affûté',
    desc:'Reach Level 10', desc_fr:'Atteignez le niveau 10',
    check: p => levelFromXp(p.xp) >= 10 },
  { id:'perfect-category', icon:'🏆', name:'Perfect Category', name_fr:'Catégorie parfaite',
    desc:'100% accuracy in one branch (10+ tries)', desc_fr:'100\u00A0% de réussite dans une branche (10 essais min.)',
    check: p => CATEGORIES.some(c=>{ let cc=0,tt=0; [1,2,3,4,5,6].forEach(l=>{cc+=p[c.id][l].c; tt+=p[c.id][l].t;}); return tt>=10 && cc===tt; }) },
  { id:'flawless-climb', icon:'⭐', name:'Flawless Climb', name_fr:'Ascension parfaite',
    desc:'100% on a full 60-question climb', desc_fr:'100\u00A0% sur une ascension complète de 60 questions',
    check: p => !!p.hadFlawlessClimb },
  { id:'daily-devotion', icon:'📅', name:'Daily Devotion', name_fr:'Assiduité',
    desc:'Complete 7 Daily Challenges', desc_fr:'Terminez 7 défis du jour',
    check: p => (p.dailyChallengesCompleted||0) >= 7 },
];
function checkAchievements(){
  const unlocked = [];
  ACHIEVEMENTS.forEach(a=>{
    if(!progress.achievements.includes(a.id) && a.check(progress)){
      progress.achievements.push(a.id);
      unlocked.push(a);
    }
  });
  return unlocked;
}
function showAchievementToast(list){
  if(!list || !list.length) return;
  const root = document.getElementById('toast-root');
  if(!root) return;
  list.forEach((a,i)=>{
    const el = document.createElement('div');
    el.className = 'achieve-toast';
    el.style.setProperty('--delay', (i*0.15)+'s');
    const name = lang==='fr' ? a.name_fr : a.name;
    el.innerHTML = '<div class="at-icon">'+a.icon+'</div><div><div class="at-label">'+t().achievementUnlocked+'</div><div class="at-name">'+name+'</div></div>';
    root.appendChild(el);
    setTimeout(()=>{ el.classList.add('leaving'); setTimeout(()=>el.remove(), 400); }, 4200 + i*300);
  });
}
function renderAchievementGrid(){
  return '<div class="achieve-grid">' + ACHIEVEMENTS.map(a=>{
    const on = progress.achievements.includes(a.id);
    const name = lang==='fr'? a.name_fr : a.name;
    const desc = lang==='fr'? a.desc_fr : a.desc;
    return '<div class="achieve-badge '+(on?'unlocked':'locked')+'"><div class="ab-icon">'+(on?a.icon:'🔒')+'</div><div class="ab-name">'+name+'</div><div class="ab-desc">'+desc+'</div></div>';
  }).join('') + '</div>';
}
