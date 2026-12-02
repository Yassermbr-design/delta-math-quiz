/* Quiz sessions: daily challenge, weak-topic practice, question flow, quiz & summary screens. */

/* ============================= DAILY CHALLENGE ============================= */
function hashStr(str){
  let h = 0;
  for(let i=0;i<str.length;i++){ h = (h*31 + str.charCodeAt(i)) >>> 0; }
  return h || 1;
}
function seededRng(seed){
  let s = seed % 2147483647;
  if(s <= 0) s += 2147483646;
  return function(){ s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
function seededShuffle(arr, rng){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(rng()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}
const DAILY_CHALLENGE_SIZE = 8;
function buildDailyChallenge(){
  const rng = seededRng(hashStr('delta-daily-'+todayStr()));
  const shuffled = seededShuffle(Q, rng);
  const picked = shuffled.slice(0, DAILY_CHALLENGE_SIZE).sort((a,b)=>a.level-b.level);
  return picked.map(q=>{
    const perm = seededShuffle([0,1,2,3], rng);
    const options = perm.map(i=>q.options[i]);
    const options_fr = q.options_fr ? perm.map(i=>q.options_fr[i]) : null;
    const correct = perm.indexOf(q.correct);
    return Object.assign({}, q, {options, options_fr, correct});
  });
}
function isDailyChallengeDoneToday(){
  return progress.dailyChallenge && progress.dailyChallenge.date === todayStr() && progress.dailyChallenge.completed;
}

/* ============================= WEAK-TOPIC PRACTICE ============================= */
function buildWeakSession(){
  const weak = weakCategories();
  const targets = weak.slice(0, 2).map(c=>c.id);
  const pool = targets.length ? Q.filter(q=>targets.includes(q.cat)) : Q.slice();
  const byLevel = {1:[],2:[],3:[],4:[],5:[],6:[]};
  pool.forEach(q=>byLevel[q.level].push(q));
  let out = [];
  [1,2,3,4,5,6].forEach(l=>{ out = out.concat(shuffle(byLevel[l])); });
  return out.map(shuffleQ);
}

function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}

/* Shuffle a question's option order (and correct index) so the answer
   position is randomized fresh, every time it's served. */
function shuffleQ(q){
  const perm = shuffle([0,1,2,3]);
  const options = perm.map(i=>q.options[i]);
  const options_fr = q.options_fr ? perm.map(i=>q.options_fr[i]) : null;
  const correct = perm.indexOf(q.correct);
  return Object.assign({}, q, {options, options_fr, correct});
}

function buildGauntlet(){
  const byLevel = {1:[],2:[],3:[],4:[],5:[],6:[]};
  Q.forEach(q=>byLevel[q.level].push(q));
  let out = [];
  [1,2,3,4,5,6].forEach(l=>{ out = out.concat(shuffle(byLevel[l])); });
  return out.map(shuffleQ);
}
function buildCategory(catId){
  const qs = Q.filter(q=>q.cat===catId);
  const byLevel = {1:[],2:[],3:[],4:[],5:[],6:[]};
  qs.forEach(q=>byLevel[q.level].push(q));
  let out = [];
  [1,2,3,4,5,6].forEach(l=>{ out = out.concat(shuffle(byLevel[l])); });
  return out.map(shuffleQ);
}

function startSession(mode, catId){
  let questions;
  if(mode==='gauntlet') questions = buildGauntlet();
  else if(mode==='daily') questions = buildDailyChallenge();
  else if(mode==='weak') questions = buildWeakSession();
  else questions = buildCategory(catId);
  session = { mode, catId: catId||null, questions, idx:0, correct:0, streak:0, answered:false, selected:null, byCat:{}, xpGained:0, levelAtStart: levelFromXp(progress.xp) };
  showDetail = false;
  view = 'quiz';
  render();
  pushView('quiz');
}

function answer(optIdx){
  if(session.answered) return;
  const q = session.questions[session.idx];
  session.answered = true;
  session.selected = optIdx;
  const isCorrect = optIdx === q.correct;
  registerPractice();
  if(isCorrect){
    session.correct++; session.streak++; progress.bestStreak = Math.max(progress.bestStreak, session.streak);
    const gained = xpForAnswer(q.level);
    session.xpGained = (session.xpGained||0) + gained;
    progress.xp += gained;
  } else{ session.streak = 0; }
  if(!session.byCat[q.cat]) session.byCat[q.cat] = {c:0,t:0};
  session.byCat[q.cat].t++;
  if(isCorrect) session.byCat[q.cat].c++;
  progress[q.cat][q.level].t++;
  if(isCorrect) progress[q.cat][q.level].c++;
  progress.overall.t++;
  if(isCorrect) progress.overall.c++;
  const unlocked = checkAchievements();
  saveProgress();
  schedulePushProgress();
  render();
  showAchievementToast(unlocked);
}

function toggleSolution(){
  const el = document.getElementById('solution-panel');
  const btn = document.getElementById('explain-btn');
  if(el){
    el.classList.toggle('open');
    if(btn) btn.textContent = el.classList.contains('open') ? t().hideExplanation : t().showExplanation;
  }
}

let showDetail = false;
function qDetail(q){
  const d = lang==='fr' ? q.detail_fr : q.detail;
  return d || null;
}
function toggleDetail(){
  showDetail = !showDetail;
  render();
  // Re-open the quick-steps panel too, since render() rebuilds it collapsed by default.
  const el = document.getElementById('solution-panel');
  const btn = document.getElementById('explain-btn');
  if(el){ el.classList.add('open'); if(btn) btn.textContent = t().hideExplanation; }
}

function nextQuestion(){
  if(session.idx < session.questions.length - 1){
    session.idx++; session.answered=false; session.selected=null; showDetail=false;
    render();
  } else {
    if(session.mode==='gauntlet' && session.correct===session.questions.length){
      progress.hadFlawlessClimb = true;
    }
    if(session.mode==='daily' && !isDailyChallengeDoneToday()){
      progress.xp += DAILY_BONUS_XP;
      session.xpGained = (session.xpGained||0) + DAILY_BONUS_XP;
      progress.dailyChallengesCompleted = (progress.dailyChallengesCompleted||0) + 1;
    }
    if(session.mode==='daily'){
      progress.dailyChallenge = { date: todayStr(), completed: true };
    }
    const unlocked = checkAchievements();
    saveProgress();
    schedulePushProgress();
    syncScore();
    view = 'summary'; render();
    pushView('summary');
    showAchievementToast(unlocked);
  }
}

function goHome(){ view='home'; session=null; render(); pushView('home'); }
function goStats(){ view='stats'; session=null; showResetConfirm=false; render(); pushView('stats'); }
function goCertificate(){ view='certificate'; session=null; render(); pushView('certificate'); }
function setCertName(v){ progress.certName = v; saveProgress(); schedulePushProgress(); }

function setLang(l){
  if(lang===l) return;
  lang = l;
  document.documentElement.lang = l;
  render();
}

function renderQuiz(){
  const T = t();
  const app = document.getElementById('app');
  const q = session.questions[session.idx];
  const cat = catMeta(q.cat);
  const pct = Math.round(100*(session.idx)/session.questions.length);
  const options = qOptions(q);
  app.innerHTML = `
    ${brandbarHTML(`<div class="streak-pill">🔥 ${T.streak} <b>${session.streak}</b></div>`)}

    <div class="quiz-top">
      <button class="backlink" onclick="goHome()">${T.exit}</button>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="quiz-score">${session.idx+1} / ${session.questions.length}</div>
    </div>

    <div class="q-card">
      <div class="q-meta">
        <span class="level-chip" style="background:${LEVEL_COLOR[q.level]}">${LEVEL_LABEL[lang][q.level]}</span>
        <span class="cat-chip" style="color:${cat.color}">${catName(cat)}</span>
      </div>
      <div class="q-prompt">${qText(q)}</div>
      <div class="options">
        ${options.map((opt,i)=>{
          let cls = 'opt';
          if(session.answered){
            cls += ' locked';
            if(i===q.correct) cls += ' correct';
            else if(i===session.selected) cls += ' wrong';
            else cls += ' dim';
          }
          return `<button class="${cls}" onclick="answer(${i})" ${session.answered?'disabled':''}>
            <span class="opt-letter">${String.fromCharCode(65+i)}</span><span>${opt}</span>
          </button>`;
        }).join('')}
      </div>
      <div class="action-row">
        ${session.answered ? `
          <button class="btn btn-ghost" id="explain-btn" onclick="toggleSolution()">${T.showExplanation}</button>
          <button class="btn btn-primary" onclick="nextQuestion()">${session.idx < session.questions.length-1 ? T.nextQuestion : T.seeResults} &rarr;</button>
        ` : `<span class="quiz-score">${T.pickAnswer}</span>`}
      </div>
      ${session.answered ? `
        <div class="solution ${showDetail?'open':''}" id="solution-panel">
          <h4>${T.why}</h4>
          <ol>${qSolution(q).map(s=>`<li>${s}</li>`).join('')}</ol>
          ${qDetail(q) ? `
            <button class="btn btn-ghost detail-toggle" onclick="toggleDetail()">${showDetail ? T.hideDetail : T.showDetail}</button>
            ${showDetail ? `<div class="detail-panel">${qDetail(q).map(p=>`<p>${p}</p>`).join('')}</div>` : ''}
          ` : ''}
        </div>
      ` : ''}
    </div>
  `;
  renderMath();
}

function renderSummary(){
  const T = t();
  const app = document.getElementById('app');
  const total = session.questions.length;
  const pct = Math.round(100*session.correct/total);
  const label = pct>=85 ? T.sharp : pct>=60 ? T.solidWork : T.goodStart;
  const cats = Object.keys(session.byCat);
  const leveledUp = levelFromXp(progress.xp) > session.levelAtStart;
  app.innerHTML = `
    ${brandbarHTML()}
    ${leveledUp ? `<div class="levelup-banner">${T.leveledUpTo(levelFromXp(progress.xp))}</div>` : ''}
    <div class="summary-card">
      <div class="summary-glyph">&Delta;</div>
      <h2>${label}</h2>
      <p>${T.answeredCorrectly(session.correct, total)}</p>
      <div class="summary-stats">
        <div class="stat"><b>${pct}%</b><span>${T.accuracy}</span></div>
        <div class="stat"><b>+${session.xpGained||0}</b><span>${T.xpEarned}</span></div>
        <div class="stat"><b>${progress.bestStreak}</b><span>${T.bestStreak}</span></div>
        <div class="stat"><b>${progress.overall.t}</b><span>${T.lifetimeAttempts}</span></div>
      </div>
      <div class="breakdown">
        ${cats.map(cid=>{
          const c = catMeta(cid); const s = session.byCat[cid]; const p = Math.round(100*s.c/s.t);
          return `<div class="brow"><span class="bname">${catName(c)}</span><div class="btrack"><div class="bfill" style="width:${p}%;background:${c.color}"></div></div><span class="bscore">${s.c}/${s.t}</span></div>`;
        }).join('')}
      </div>
      <div class="cta-row" style="justify-content:center;">
        <button class="btn btn-primary" onclick="startSession('${session.mode}'${session.catId?`,'${session.catId}'`:''})">${T.tryAgain}</button>
        <button class="btn btn-ghost" onclick="goHome()">${T.backHome}</button>
      </div>
    </div>
  `;
}
