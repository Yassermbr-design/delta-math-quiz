/* Supabase connection, accounts, and the leaderboard. */

/* ============================= SUPABASE CONNECTION ============================= */
// Paste your Project URL and anon key here (Supabase dashboard → Project Settings → API).
// The anon key is safe to sit here in public code — see the explanation in chat.
const SUPABASE_URL = 'https://xuikbxnsxqtrmbxglhry.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh1aWtieG5zeHF0cm1ieGdsaHJ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU5NjExNTIsImV4cCI6MjEwMTUzNzE1Mn0.FHcYXpA3TPbzP7TNoQ-WWBbZxZDF89GwdPtcVFmI7YE';
let _supabase = null;
if(SUPABASE_URL !== 'YOUR_PROJECT_URL_HERE' && window.supabase){
  _supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

/* ============================= AUTH ============================= */
let currentUser = null;
let authMode = 'signin'; // 'signin' | 'signup' | 'check-email'
let authError = '';
let authLoading = false;

function escapeHtml(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

async function checkSession(){
  if(!_supabase) return;
  try{
    const { data } = await _supabase.auth.getUser();
    currentUser = (data && data.user) ? data.user : null;
  }catch(e){ currentUser = null; }
}

async function submitAuth(){
  if(!_supabase){ authError = 'Not connected yet.'; render(); return; }
  const emailEl = document.getElementById('auth-email');
  const passEl = document.getElementById('auth-password');
  const nameEl = document.getElementById('auth-displayname');
  const email = emailEl ? emailEl.value.trim() : '';
  const password = passEl ? passEl.value : '';
  if(!email || !password){ authError = t().authFillBoth; render(); return; }
  if(authMode==='signup' && nameEl && nameEl.value.trim()){
    progress.displayName = nameEl.value.trim().slice(0,24);
    saveProgress(); // persisted locally now, so it's there whether or not email confirmation is required
  }
  authLoading = true; authError=''; render();
  try{
    if(authMode==='signup'){
      const { data, error } = await _supabase.auth.signUp({ email, password });
      authLoading = false;
      if(error){ authError = error.message; render(); return; }
      if(data && data.session){
        currentUser = data.user;
        await syncProgressOnLogin();
        syncScore();
        if(progress.onboardingComplete) goHome(); else goOnboarding();
      } else {
        authMode = 'check-email'; render();
      }
    } else {
      const { data, error } = await _supabase.auth.signInWithPassword({ email, password });
      authLoading = false;
      if(error){ authError = error.message; render(); return; }
      currentUser = data.user;
      await syncProgressOnLogin();
      syncScore();
      if(progress.onboardingComplete) goHome(); else goOnboarding();
    }
  }catch(e){
    authLoading = false;
    authError = String(e.message || e);
    render();
  }
}

async function signOut(){
  if(_supabase){ try{ await _supabase.auth.signOut(); }catch(e){} }
  currentUser = null;
  goHome();
}

function setAuthMode(m){ authMode = m; authError=''; render(); }
function goAuth(){ view='auth'; authMode='signin'; authError=''; render(); pushView('auth'); }
function goLeaderboard(){ view='leaderboard'; render(); pushView('leaderboard'); }

/* ============================= LEADERBOARD ============================= */
async function syncScore(){
  if(!_supabase || !currentUser) return;
  try{
    await _supabase.from('leaderboard').upsert({
      user_id: currentUser.id,
      display_name: publicName(),
      xp: progress.xp,
      level: levelFromXp(progress.xp),
      updated_at: new Date().toISOString()
    });
  }catch(e){ console.warn('Could not sync leaderboard score', e); }
}
async function fetchLeaderboard(){
  if(!_supabase) return [];
  try{
    const { data, error } = await _supabase.from('leaderboard').select('*').order('xp', {ascending:false}).limit(20);
    if(error){ console.warn('Could not fetch leaderboard', error); return []; }
    return data || [];
  }catch(e){ console.warn('Could not fetch leaderboard', e); return []; }
}
function renderLeaderboardRows(rows){
  const T = t();
  if(!rows.length) return `<p style="color:var(--chalk-dim); font-size:14px;">${T.leaderboardEmpty}</p>`;
  return `<div class="lb-list">` + rows.map((r,i)=>{
    const isMe = currentUser && r.user_id === currentUser.id;
    const medal = i===0?'🥇':i===1?'🥈':i===2?'🥉':(i+1);
    return `<div class="lb-row ${isMe?'lb-me':''}">
      <span class="lb-rank">${medal}</span>
      <span class="lb-name">${escapeHtml(r.display_name)}</span>
      <span class="lb-level">${T.levelLabel} ${r.level}</span>
      <span class="lb-xp">${r.xp} XP</span>
    </div>`;
  }).join('') + `</div>`;
}

function renderAuth(){
  const T = t();
  const app = document.getElementById('app');
  app.innerHTML = `
    ${brandbarHTML()}
    <div class="quiz-top">
      <button class="backlink" onclick="goHome()">${T.exit}</button>
    </div>
    <div class="auth-card">
      ${authMode==='check-email' ? `
        <div class="auth-glyph">✉️</div>
        <h2>${T.authCheckEmailTitle}</h2>
        <p class="auth-desc">${T.authCheckEmail}</p>
        <button class="btn btn-ghost" onclick="setAuthMode('signin')">${T.authBackToLogin}</button>
      ` : `
        <div class="auth-glyph">&Delta;</div>
        <h2>${authMode==='signup' ? T.authSignUpTitle : T.authSignInTitle}</h2>
        ${authMode==='signup' ? `
        <div class="auth-field">
          <label>${T.authDisplayName}</label>
          <input id="auth-displayname" type="text" maxlength="24" placeholder="${T.authDisplayNamePlaceholder}" autocomplete="nickname">
        </div>` : ''}
        <div class="auth-field">
          <label>${T.authEmail}</label>
          <input id="auth-email" type="email" autocomplete="email">
        </div>
        <div class="auth-field">
          <label>${T.authPassword}</label>
          <input id="auth-password" type="password" autocomplete="${authMode==='signup'?'new-password':'current-password'}">
        </div>
        ${authError ? `<div class="auth-error">${escapeHtml(authError)}</div>` : ''}
        <button class="btn btn-primary" style="width:100%; margin-top:6px;" onclick="submitAuth()" ${authLoading?'disabled':''}>
          ${authLoading ? T.authLoading : (authMode==='signup' ? T.authSignUpCta : T.authSignInCta)}
        </button>
        <button class="auth-switch" onclick="setAuthMode('${authMode==='signup'?'signin':'signup'}')">
          ${authMode==='signup' ? T.authSwitchToSignIn : T.authSwitchToSignUp}
        </button>
      `}
    </div>
  `;
}

function renderOnboarding(){
  const T = t();
  const app = document.getElementById('app');
  function chipGroup(field, opts){
    return `<div class="onboard-options">${opts.map(id=>
      `<button class="onboard-chip ${onboardAnswers[field]===id?'selected':''}" onclick="setOnboardAnswer('${field}','${id}')">${T[id]}</button>`
    ).join('')}</div>`;
  }
  app.innerHTML = `
    ${brandbarHTML()}
    <div class="onboard-card">
      <div class="onboard-glyph">&Delta;</div>
      <h2>${T.onboardTitle}</h2>
      <p class="onboard-sub">${T.onboardSub}</p>

      <div class="onboard-q">
        <div class="onboard-q-label">${T.onboardAgeQ}</div>
        ${chipGroup('age', AGE_OPTIONS)}
      </div>
      <div class="onboard-q">
        <div class="onboard-q-label">${T.onboardLevelQ}</div>
        ${chipGroup('level', LEVEL_OPTIONS)}
      </div>
      <div class="onboard-q">
        <div class="onboard-q-label">${T.onboardPurposeQ}</div>
        ${chipGroup('purpose', PURPOSE_OPTIONS)}
      </div>

      <div class="cta-row" style="justify-content:center; margin-top:8px;">
        <button class="btn btn-ghost" onclick="skipOnboarding()">${T.onboardSkip}</button>
        <button class="btn btn-primary" onclick="finishOnboarding()">${T.onboardContinue}</button>
      </div>
    </div>
  `;
}
