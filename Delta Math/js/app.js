/* Translations, routing, shared UI, dashboard, certificate, and startup. */

/* ============================= I18N ============================= */
const I18N = {
  en: {
    tag: 'math, rebuilt',
    heroTitle: 'Every hard problem <em>was</em> easy once.<br>Climb back up.',
    heroDesc: 'A hundred and fifty questions across ten branches of mathematics, from arithmetic warm-ups all the way to university-level linear algebra and complex numbers. Answer, then read exactly why — no step skipped.',
    startBtn: 'Start the full climb',
    noAttempts: 'No attempts yet',
    answeredSoFar: (c,t)=> c + '/' + t + ' answered correctly so far',
    practiceLabel: 'Or practice one branch',
    mastery: (p)=> p + '% mastery',
    savedNote: 'Progress is saved on this device.',
    supportProject: 'Support this project',
    showDetail: 'Go deeper',
    hideDetail: 'Hide the deeper explanation',
    onboardTitle: 'Tell us a bit about you',
    onboardSub: 'This helps us point you toward the right starting place. Totally optional.',
    onboardAgeQ: 'How old are you?',
    under13: 'Under 13', age13to17: '13–17', age18to24: '18–24', age25to34: '25–34', age35plus: '35+',
    onboardLevelQ: "What's your current math level?",
    beginner: 'Just starting out', intermediate: 'Comfortable with the basics', advanced: 'Pretty advanced', expert: 'Very advanced / university level',
    onboardPurposeQ: 'What brings you here?',
    test: 'Test my current skills', improve: 'Improve and build my skills', certify: 'Work toward a certificate', curious: 'Just curious, exploring',
    onboardSkip: 'Skip for now',
    onboardContinue: 'Get started',
    recommendedLabel: 'Recommended for you',
    recActionTest: 'Take the full climb — put your skills to the test',
    recActionCertify: 'Complete a full climb to work toward your certificate',
    recActionImprove: (cat)=> `Start with ${cat} — a good place to build from`,
    exit: '← Exit',
    streak: 'Streak',
    bestStreak: 'Best streak',
    pickAnswer: 'Pick an answer to continue',
    showExplanation: 'Show explanation',
    hideExplanation: 'Hide explanation',
    nextQuestion: 'Next question',
    seeResults: 'See results',
    why: 'Why',
    sharp: 'Sharp.',
    solidWork: 'Solid work.',
    goodStart: 'Good start.',
    answeredCorrectly: (c,t)=> 'You answered ' + c + ' of ' + t + ' correctly.',
    accuracy: 'Accuracy',
    lifetimeAttempts: 'Lifetime attempts',
    tryAgain: 'Try again',
    backHome: 'Back home',
    levelLabel: 'Level',
    xpToNext: (n)=> n + ' XP to next level',
    dayStreakLabel: 'Day streak',
    bestDayStreak: (n)=> 'Best: ' + n + (n===1?' day':' days'),
    dailyChallengeLabel: "Daily Challenge",
    dailyCta: "Start today's challenge",
    dailyXp: (n)=> '+' + n + ' bonus XP',
    dailyDone: 'Done for today',
    dailyComeBack: 'A new one tomorrow',
    weakLabel: 'Sharpen your weak spots',
    weakTitle: 'Focused practice',
    weakSub: (cats)=> 'Extra questions from ' + cats,
    achievementsLabel: (n,total)=> 'Achievements · ' + n + '/' + total,
    viewStats: 'View full stats',
    getCertificate: 'Get certificate',
    xpEarned: 'XP earned',
    leveledUpTo: (n)=> 'Level up! You reached Level ' + n,
    achievementUnlocked: 'Achievement unlocked',
    statsTitle: 'Your stats',
    byCategory: 'By category',
    strongestCategory: 'Strongest branch',
    weakestCategory: 'Needs the most work',
    totalXp: 'Total XP',
    certTitle: 'Certificate of Achievement',
    certNamePlaceholder: 'Type your name',
    certBody: (lvl,xp,correct)=> 'has reached Level ' + lvl + ' with ' + xp + ' XP, answering ' + correct + ' questions correctly on Delta.',
    certPrint: 'Print / Save as PDF',
    certifiesThat: 'This certifies that',
    certDateLabel: 'Date Issued',
    certIssuerLabel: 'Δ Delta Math',
    certNumberLabel: 'Certificate No.',
    logIn: 'Log in',
    logOut: 'Log out',
    authEmail: 'Email',
    authPassword: 'Password',
    authSignInTitle: 'Welcome back',
    authSignUpTitle: 'Create your account',
    authSignInCta: 'Log in',
    authSignUpCta: 'Create account',
    authSwitchToSignUp: "Don't have an account? Sign up",
    authSwitchToSignIn: 'Already have an account? Log in',
    authFillBoth: 'Enter both an email and a password',
    authCheckEmailTitle: 'Almost there',
    authCheckEmail: 'Check your email for a confirmation link, then come back and log in.',
    authBackToLogin: 'Back to log in',
    authLoading: 'Working…',
    leaderboardTitle: 'Leaderboard',
    leaderboardDesc: 'Top scores across everyone practicing on Delta.',
    leaderboardEmpty: 'No scores yet — be the first!',
    leaderboardLoginPrompt: 'Log in to add your score to the board.',
    viewLeaderboard: 'Leaderboard',
    authDisplayName: 'Display name',
    authDisplayNamePlaceholder: 'What should we call you?',
    yourDisplayName: 'Your display name',
    dangerZone: 'Danger zone',
    resetTitle: 'Reset your progress',
    resetDesc: 'Permanently erase your XP, level, streaks, achievements, and category stats. This cannot be undone.',
    resetButton: 'Reset my progress',
    resetConfirmTitle: 'Are you sure?',
    resetConfirmDesc: 'This will wipe everything and cannot be undone.',
    resetConfirmYes: 'Yes, reset everything',
    resetCancel: 'Cancel',
  },
  fr: {
    tag: 'les maths, retrouvées',
    heroTitle: 'Chaque problème difficile <em>a été</em> facile un jour.<br>Remontez la pente.',
    heroDesc: 'Cent cinquante questions réparties sur dix branches des mathématiques, des bases de l\'arithmétique jusqu\'à l\'algèbre linéaire et aux nombres complexes de niveau universitaire. Répondez, puis lisez exactement pourquoi — sans sauter une étape.',
    startBtn: 'Commencer l\'ascension complète',
    noAttempts: 'Aucune tentative pour l\'instant',
    answeredSoFar: (c,t)=> c + '/' + t + ' bonnes réponses jusqu\'ici',
    practiceLabel: 'Ou entraînez-vous sur une branche',
    mastery: (p)=> p + '% de maîtrise',
    savedNote: 'La progression est enregistrée sur cet appareil.',
    supportProject: 'Soutenir ce projet',
    showDetail: 'Aller plus loin',
    hideDetail: "Masquer l'explication détaillée",
    onboardTitle: 'Parlez-nous un peu de vous',
    onboardSub: 'Cela nous aide à vous orienter vers le bon point de départ. Entièrement facultatif.',
    onboardAgeQ: 'Quel âge avez-vous\u00A0?',
    under13: 'Moins de 13 ans', age13to17: '13–17 ans', age18to24: '18–24 ans', age25to34: '25–34 ans', age35plus: '35 ans et plus',
    onboardLevelQ: 'Quel est votre niveau actuel en maths\u00A0?',
    beginner: 'Je débute', intermediate: 'À l\'aise avec les bases', advanced: 'Assez avancé', expert: 'Très avancé / niveau universitaire',
    onboardPurposeQ: "Qu'est-ce qui vous amène ici\u00A0?",
    test: 'Tester mes compétences actuelles', improve: 'Améliorer et renforcer mes compétences', certify: 'Obtenir un certificat', curious: "Simple curiosité, j'explore",
    onboardSkip: "Passer pour l'instant",
    onboardContinue: 'Commencer',
    recommendedLabel: 'Recommandé pour vous',
    recActionTest: "Faites l'ascension complète — mettez vos compétences à l'épreuve",
    recActionCertify: 'Terminez une ascension complète pour obtenir votre certificat',
    recActionImprove: (cat)=> `Commencez par ${cat} — un bon point de départ`,
    exit: '← Quitter',
    streak: 'Série',
    bestStreak: 'Meilleure série',
    pickAnswer: 'Choisissez une réponse pour continuer',
    showExplanation: 'Voir l\'explication',
    hideExplanation: 'Masquer l\'explication',
    nextQuestion: 'Question suivante',
    seeResults: 'Voir les résultats',
    why: 'Pourquoi',
    sharp: 'Impeccable.',
    solidWork: 'Bon travail.',
    goodStart: 'Bon début.',
    answeredCorrectly: (c,t)=> 'Vous avez répondu correctement à ' + c + ' question(s) sur ' + t + '.',
    accuracy: 'Précision',
    lifetimeAttempts: 'Tentatives au total',
    tryAgain: 'Réessayer',
    backHome: 'Retour à l\'accueil',
    levelLabel: 'Niveau',
    xpToNext: (n)=> n + ' XP avant le niveau suivant',
    dayStreakLabel: 'Série de jours',
    bestDayStreak: (n)=> 'Record\u00A0: ' + n + (n===1?' jour':' jours'),
    dailyChallengeLabel: "Défi du jour",
    dailyCta: "Commencer le défi du jour",
    dailyXp: (n)=> '+' + n + ' XP bonus',
    dailyDone: 'Terminé pour aujourd\'hui',
    dailyComeBack: 'Nouveau défi demain',
    weakLabel: 'Travaillez vos points faibles',
    weakTitle: 'Entraînement ciblé',
    weakSub: (cats)=> 'Questions supplémentaires en ' + cats,
    achievementsLabel: (n,total)=> 'Trophées · ' + n + '/' + total,
    viewStats: 'Voir toutes les statistiques',
    getCertificate: 'Obtenir un certificat',
    xpEarned: 'XP gagnés',
    leveledUpTo: (n)=> 'Niveau supérieur\u00A0! Vous avez atteint le niveau ' + n,
    achievementUnlocked: 'Trophée débloqué',
    statsTitle: 'Vos statistiques',
    byCategory: 'Par catégorie',
    strongestCategory: 'Branche la plus forte',
    weakestCategory: 'À travailler en priorité',
    totalXp: 'XP total',
    certTitle: 'Certificat de réussite',
    certNamePlaceholder: 'Écrivez votre nom',
    certBody: (lvl,xp,correct)=> 'a atteint le niveau ' + lvl + ' avec ' + xp + ' XP, en répondant correctement à ' + correct + ' questions sur Delta.',
    certPrint: 'Imprimer / Enregistrer en PDF',
    certifiesThat: 'Ceci certifie que',
    certDateLabel: 'Date de délivrance',
    certIssuerLabel: 'Δ Delta Mathématiques',
    certNumberLabel: 'Certificat n°',
    logIn: 'Connexion',
    logOut: 'Déconnexion',
    authEmail: 'E-mail',
    authPassword: 'Mot de passe',
    authSignInTitle: 'Content de vous revoir',
    authSignUpTitle: 'Créez votre compte',
    authSignInCta: 'Se connecter',
    authSignUpCta: 'Créer le compte',
    authSwitchToSignUp: "Pas encore de compte\u00A0? Inscrivez-vous",
    authSwitchToSignIn: 'Déjà un compte\u00A0? Connectez-vous',
    authFillBoth: 'Entrez un e-mail et un mot de passe',
    authCheckEmailTitle: 'Presque terminé',
    authCheckEmail: 'Vérifiez votre e-mail pour confirmer votre compte, puis revenez vous connecter.',
    authBackToLogin: 'Retour à la connexion',
    authLoading: 'Chargement…',
    leaderboardTitle: 'Classement',
    leaderboardDesc: 'Meilleurs scores de tous les élèves sur Delta.',
    leaderboardEmpty: 'Aucun score pour l\'instant — soyez le premier\u00A0!',
    leaderboardLoginPrompt: 'Connectez-vous pour ajouter votre score au classement.',
    viewLeaderboard: 'Classement',
    authDisplayName: "Nom d'affichage",
    authDisplayNamePlaceholder: "Comment doit-on vous appeler\u00A0?",
    yourDisplayName: "Votre nom d'affichage",
    dangerZone: 'Zone de danger',
    resetTitle: 'Réinitialiser votre progression',
    resetDesc: 'Efface définitivement votre XP, niveau, séries, trophées et statistiques par catégorie. Action irréversible.',
    resetButton: 'Réinitialiser ma progression',
    resetConfirmTitle: 'Êtes-vous sûr\u00A0?',
    resetConfirmDesc: 'Cela effacera tout et ne peut pas être annulé.',
    resetConfirmYes: 'Oui, tout réinitialiser',
    resetCancel: 'Annuler',
  }
};
const LEVEL_LABEL = {
  en: {1:'Level 1 · Warm-up',2:'Level 2 · Building',3:'Level 3 · Solid',4:'Level 4 · Advanced',5:'Level 5 · Frontier',6:'Level 6 · Expert'},
  fr: {1:'Niveau 1 · Échauffement',2:'Niveau 2 · Consolidation',3:'Niveau 3 · Solide',4:'Niveau 4 · Avancé',5:'Niveau 5 · Frontière',6:'Niveau 6 · Expert'}
};
const LEVEL_COLOR = {1:'var(--l1)',2:'var(--l2)',3:'var(--l3)',4:'var(--l4)',5:'var(--l5)',6:'var(--l6)'};

let lang = 'en';
function t(){ return I18N[lang]; }

let session = null;
let view = 'home';

/* ============================= BROWSER HISTORY ============================= */
function pushView(v){
  try{ history.pushState({view:v}, '', '#'+v); }catch(e){}
}
function replaceView(v){
  try{ history.replaceState({view:v}, '', '#'+v); }catch(e){}
}
window.addEventListener('popstate', function(e){
  const v = (e.state && e.state.view) || 'home';
  if(v==='quiz' || v==='summary'){
    // An in-progress quiz session can't be safely restored from history — treat this like exiting.
    session = null;
    view = 'home';
    replaceView('home');
  } else {
    session = null; // clear any leftover quiz session when landing anywhere else
    view = v;
  }
  render();
});

/* ============================= RENDER ============================= */
function catMeta(id){ return CATEGORIES.find(c=>c.id===id); }
function catName(c){ return lang==='fr' ? c.name_fr : c.name; }
function catDesc(c){ return lang==='fr' ? c.desc_fr : c.desc; }
function qText(q){ return lang==='fr' && q.q_fr ? q.q_fr : q.q; }
function qOptions(q){ return lang==='fr' && q.options_fr ? q.options_fr : q.options; }
function qSolution(q){ return lang==='fr' && q.solution_fr ? q.solution_fr : q.solution; }

function masteryPct(catId){
  const cat = progress[catId];
  let c=0,t=0;
  [1,2,3,4,5,6].forEach(l=>{ c+=cat[l].c; t+=cat[l].t; });
  return t===0 ? 0 : Math.round(100*c/t);
}
function levelsTouched(catId){
  const cat = progress[catId];
  return [1,2,3,4,5,6].map(l=> cat[l].t>0);
}

function langToggleHTML(){
  return `<div class="lang-toggle" role="group" aria-label="Language">
    <button class="lang-btn ${lang==='en'?'active':''}" onclick="setLang('en')">EN</button>
    <button class="lang-btn ${lang==='fr'?'active':''}" onclick="setLang('fr')">FR</button>
  </div>`;
}

function brandbarHTML(extraRight, noPrint){
  const T = t();
  const authControl = currentUser
    ? `<div class="user-pill" title="${escapeHtml(currentUser.email)}">👤 ${escapeHtml(publicName())}</div><button class="btn-tiny" onclick="signOut()">${T.logOut}</button>`
    : `<button class="btn-tiny" onclick="goAuth()">${T.logIn}</button>`;
  return `<div class="brandbar">
    <div class="brand" onclick="goHome()" tabindex="0" role="button" aria-label="Delta home">
      <div class="brand-glyph">&Delta;</div>
      <div><div class="brand-name">Delta</div><div class="brand-tag">${T.tag}</div></div>
    </div>
    <div class="right-controls ${noPrint?'no-print':''}">
      ${langToggleHTML()}
      ${extraRight || ''}
      ${authControl}
    </div>
  </div>`;
}

function renderHome(){
  const T = t();
  const overall = progress.overall;
  const app = document.getElementById('app');
  const lvl = levelFromXp(progress.xp);
  const xpPct = Math.round(100*xpIntoLevel(progress.xp)/XP_PER_LEVEL);
  const dailyDone = isDailyChallengeDoneToday();
  const weak = weakCategories();
  const rec = getRecommendation();
  app.innerHTML = `
    ${brandbarHTML(`<div class="streak-pill">🔥 ${T.bestStreak} <b>${progress.bestStreak}</b></div>`)}

    <div class="hero">
      <h1>${T.heroTitle}</h1>
      <p>${T.heroDesc}</p>
      <div class="cta-row">
        <button class="btn btn-primary" onclick="startSession('gauntlet')">${T.startBtn}</button>
        <span class="quiz-score" style="font-family:var(--font-mono);">${overall.t? T.answeredSoFar(overall.c, overall.t) : T.noAttempts}</span>
      </div>
    </div>

    <div class="dash-grid">
      <div class="dash-card">
        <div class="dash-label">${T.levelLabel}</div>
        <div class="dash-big">${lvl}</div>
        <div class="progress-track"><div class="progress-fill" style="width:${xpPct}%"></div></div>
        <div class="dash-sub">${T.xpToNext(XP_PER_LEVEL - xpIntoLevel(progress.xp))}</div>
      </div>
      <div class="dash-card">
        <div class="dash-label">${T.dayStreakLabel}</div>
        <div class="dash-big">🔥 ${progress.dayStreak||0}</div>
        <div class="dash-sub">${T.bestDayStreak(progress.bestDayStreak||0)}</div>
      </div>
      <div class="dash-card ${dailyDone?'':'dash-card-cta'}" ${dailyDone?'':`onclick="startSession('daily')"`}>
        <div class="dash-label">${T.dailyChallengeLabel}</div>
        ${dailyDone
          ? `<div class="dash-big" style="font-size:19px;">✓ ${T.dailyDone}</div><div class="dash-sub">${T.dailyComeBack}</div>`
          : `<div class="dash-big" style="font-size:19px;">${T.dailyCta}</div><div class="dash-sub">${T.dailyXp(DAILY_BONUS_XP)}</div>`
        }
      </div>
    </div>

    <div class="section-label">${T.practiceLabel}</div>
    <div class="cat-grid">
      ${CATEGORIES.map(c=>{
        const dots = levelsTouched(c.id).map((on)=>`<span class="dot ${on?'filled':''}" style="--dotcolor:${c.color}"></span>`).join('');
        const m = masteryPct(c.id);
        return `<button class="cat-card" onclick="startSession('category','${c.id}')">
          <div class="cat-icon" style="color:${c.color}">${c.icon}</div>
          <div class="cat-name">${catName(c)}</div>
          <div class="cat-desc">${catDesc(c)}</div>
          <div class="cat-progress"><div class="dots">${dots}</div><div class="cat-mastery">${T.mastery(m)}</div></div>
        </button>`;
      }).join('')}
    </div>

    ${weak.length ? `
    <div class="section-label">${T.weakLabel}</div>
    <button class="weak-card" onclick="startSession('weak')">
      <div class="weak-text">
        <div class="weak-title">${T.weakTitle}</div>
        <div class="weak-sub">${T.weakSub(weak.slice(0,2).map(w=>catName(catMeta(w.id))).join(', '))}</div>
      </div>
      <span class="weak-arrow">&rarr;</span>
    </button>
    ` : ''}

    ${rec ? `
    <div class="section-label">${T.recommendedLabel}</div>
    <button class="weak-card" style="border-color:var(--l3);" onclick="startSession('${rec.mode}'${rec.catId?`,'${rec.catId}'`:''})">
      <div class="weak-text">
        <div class="weak-title">${rec.kind==='improve' ? T.recActionImprove(catName(catMeta(rec.catId))) : (rec.kind==='certify'?T.recActionCertify:T.recActionTest)}</div>
      </div>
      <span class="weak-arrow" style="color:var(--l3);">&rarr;</span>
    </button>
    ` : ''}

    <div class="section-label">${T.achievementsLabel(progress.achievements.length, ACHIEVEMENTS.length)}</div>
    ${renderAchievementGrid()}

    <div class="cta-row" style="margin-top:6px;">
      <button class="btn btn-ghost" onclick="goStats()">${T.viewStats}</button>
      <button class="btn btn-ghost" onclick="goLeaderboard()">${T.viewLeaderboard}</button>
      <button class="btn btn-ghost" onclick="goCertificate()">${T.getCertificate}</button>
    </div>

    <div class="footer-note">${T.savedNote}<br><a class="support-link" href="https://ko-fi.com/yasser3010" target="_blank" rel="noopener noreferrer">☕ ${T.supportProject}</a></div>
  `;
}

function renderCertificate(){
  const T = t();
  const app = document.getElementById('app');
  const lvl = levelFromXp(progress.xp);
  const dateStr = new Date().toLocaleDateString(lang==='fr' ? 'fr-FR' : 'en-US', {year:'numeric', month:'long', day:'numeric'});
  const certId = 'Δ-' + hashStr((currentUser?currentUser.id:'guest')+'-'+progress.xp+'-'+progress.overall.c).toString(36).toUpperCase().slice(0,6);
  app.innerHTML = `
    ${brandbarHTML('', true)}
    <div class="quiz-top no-print">
      <button class="backlink" onclick="goHome()">${T.exit}</button>
    </div>
    <div class="cert-card">
      <div class="cert-border">
        <div class="cert-corner cert-corner-tl"></div>
        <div class="cert-corner cert-corner-tr"></div>
        <div class="cert-corner cert-corner-bl"></div>
        <div class="cert-corner cert-corner-br"></div>
        <div class="cert-inner-border">
          <div class="cert-glyph">&Delta;</div>
          <div class="cert-kicker">${T.certTitle}</div>
          <div class="cert-rule"></div>
          <div class="cert-certifies">${T.certifiesThat}</div>
          <input class="cert-name-input no-print" type="text" placeholder="${T.certNamePlaceholder}" value="${progress.certName||''}" oninput="setCertName(this.value)">
          <div class="cert-name-print">${(progress.certName||'').replace(/</g,'&lt;') || T.certNamePlaceholder}</div>
          <div class="cert-body">${T.certBody(lvl, progress.xp, progress.overall.c)}</div>
          <div class="summary-stats" style="margin-bottom:8px;">
            <div class="stat"><b>${lvl}</b><span>${T.levelLabel}</span></div>
            <div class="stat"><b>${progress.xp}</b><span>${T.totalXp}</span></div>
            <div class="stat"><b>${progress.overall.c}</b><span>${T.lifetimeAttempts}</span></div>
          </div>
          <div class="cert-footer">
            <div class="cert-sig-block">
              <div class="cert-sig-value">${dateStr}</div>
              <div class="cert-sig-line"></div>
              <div class="cert-sig-label">${T.certDateLabel}</div>
            </div>
            <div class="cert-sig-block">
              <div class="cert-signature">Delta</div>
              <div class="cert-sig-line"></div>
              <div class="cert-sig-label">${T.certIssuerLabel}</div>
            </div>
          </div>
          <div class="cert-number">${T.certNumberLabel} ${certId}</div>
        </div>
      </div>
    </div>
    <div class="cta-row no-print" style="justify-content:center; margin-top:20px;">
      <button class="btn btn-primary" onclick="window.print()">${T.certPrint}</button>
    </div>
  `;
}

async function renderLeaderboard(){
  const T = t();
  const app = document.getElementById('app');
  app.innerHTML = `
    ${brandbarHTML()}
    <div class="quiz-top">
      <button class="backlink" onclick="goHome()">${T.exit}</button>
    </div>
    <h1 style="font-family:var(--font-display); font-size:28px; margin:0 0 8px;">${T.leaderboardTitle}</h1>
    <p style="color:var(--chalk-dim); font-size:14px; margin:0 0 24px;">${T.leaderboardDesc}</p>
    ${currentUser ? `
    <div class="auth-field" style="max-width:340px; margin-bottom:24px;">
      <label>${T.yourDisplayName}</label>
      <input id="display-name-input" type="text" maxlength="24" value="${escapeHtml(publicName())}" placeholder="${T.authDisplayNamePlaceholder}" oninput="setDisplayName(this.value)">
    </div>` : ''}
    <div id="leaderboard-list">${renderLeaderboardRows([])}</div>
    ${!currentUser ? `<div class="lb-cta"><p>${T.leaderboardLoginPrompt}</p><button class="btn btn-primary" onclick="goAuth()">${T.logIn}</button></div>` : ''}
  `;
  renderMath();
  const rows = await fetchLeaderboard();
  const listEl = document.getElementById('leaderboard-list');
  if(!listEl) return;
  listEl.innerHTML = renderLeaderboardRows(rows);
}

function renderMath(){
  if(window.renderMathInElement){
    renderMathInElement(document.getElementById('app'), {
      delimiters: [
        {left:'$$', right:'$$', display:true},
        {left:'$', right:'$', display:false}
      ],
      throwOnError:false
    });
  }
}

function render(){
  if(view==='home') renderHome();
  else if(view==='quiz') renderQuiz();
  else if(view==='summary') renderSummary();
  else if(view==='stats') renderStats();
  else if(view==='certificate') renderCertificate();
  else if(view==='auth') renderAuth();
  else if(view==='leaderboard') renderLeaderboard();
  else if(view==='onboarding') renderOnboarding();
  renderMath();
}

async function boot(){
  try{
    await checkSession();
    await loadLocalProgress();
    if(currentUser){ await syncProgressOnLogin(); }
    render();
    replaceView('home');
    if(currentUser){ syncScore(); }
  }catch(e){
    console.error('Delta failed to start:', e);
    const app = document.getElementById('app');
    if(app){
      app.innerHTML = '<div style="max-width:520px;margin:80px auto;text-align:center;font-family:sans-serif;color:#f2efe6;padding:0 20px;">'
        + '<div style="font-size:40px;margin-bottom:10px;">&Delta;</div>'
        + '<h2 style="font-family:Georgia,serif;">Something went wrong loading the page.</h2>'
        + '<p style="color:#a9b8ac;">Try refreshing the page. If it keeps happening, open your browser console (press F12, click the "Console" tab) and send me exactly what it says.</p>'
        + '<p style="font-family:monospace;font-size:12px;color:#e0685f;background:#182620;padding:12px;border-radius:8px;text-align:left;word-break:break-word;">' + String((e && e.message) || e) + '</p>'
        + '</div>';
    }
  }
}
/* ============================= FLOATING MATH BACKGROUND ============================= */
const MATH_BG_ITEMS = [
  'π','Σ','∫','√','∞','Δ','θ','×','÷','±','≈','∂','α','β','λ','Ω',
  '∫x²dx','a²+b²=c²','sin²θ+cos²θ=1','√(x²+y²)','n(n+1)/2','f(x)=x²','lim x→∞','e^{iπ}+1=0','Σn²'
];
function initMathBackground(){
  const bg = document.getElementById('math-bg');
  if(!bg || bg.children.length) return;
  const count = 26;
  for(let i=0;i<count;i++){
    const el = document.createElement('span');
    el.className = 'math-symbol';
    const sym = MATH_BG_ITEMS[Math.floor(Math.random()*MATH_BG_ITEMS.length)];
    el.textContent = sym;
    const isEquation = sym.length > 2;
    const size = isEquation ? (13 + Math.random()*9) : (20 + Math.random()*26);
    const duration = 32 + Math.random()*35;
    const delay = -Math.random()*duration;
    const left = Math.random()*96;
    const opacity = 0.035 + Math.random()*0.045;
    const drift = Math.round(Math.random()*50 - 25);
    const spin = Math.round(Math.random()*24 - 12);
    el.style.left = left+'vw';
    el.style.fontSize = size.toFixed(1)+'px';
    el.style.opacity = opacity.toFixed(3);
    el.style.animationDuration = duration.toFixed(1)+'s';
    el.style.animationDelay = delay.toFixed(1)+'s';
    el.style.setProperty('--drift', drift+'px');
    el.style.setProperty('--spin', spin+'deg');
    bg.appendChild(el);
  }
}

initMathBackground();
boot();
