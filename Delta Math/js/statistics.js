/* The full stats screen. */

function renderStats(){
  const T = t();
  const app = document.getElementById('app');
  const lvl = levelFromXp(progress.xp);
  const xpPct = Math.round(100*xpIntoLevel(progress.xp)/XP_PER_LEVEL);
  const overallPct = progress.overall.t ? Math.round(100*progress.overall.c/progress.overall.t) : 0;
  const catRows = CATEGORIES.map(c=>Object.assign({cat:c}, catStats(c.id))).sort((a,b)=>(b.pct??-1)-(a.pct??-1));
  const withData = catRows.filter(r=>r.total>0);
  const strongest = withData.length ? withData[0] : null;
  const weakest = withData.length>1 ? withData[withData.length-1] : null;
  app.innerHTML = `
    ${brandbarHTML()}
    <div class="quiz-top">
      <button class="backlink" onclick="goHome()">${T.exit}</button>
    </div>
    <h1 style="font-family:var(--font-display); font-size:28px; margin:0 0 22px;">${T.statsTitle}</h1>

    <div class="dash-grid">
      <div class="dash-card">
        <div class="dash-label">${T.levelLabel}</div>
        <div class="dash-big">${lvl}</div>
        <div class="progress-track"><div class="progress-fill" style="width:${xpPct}%"></div></div>
        <div class="dash-sub">${T.totalXp}: ${progress.xp}</div>
      </div>
      <div class="dash-card">
        <div class="dash-label">${T.accuracy}</div>
        <div class="dash-big">${overallPct}%</div>
        <div class="dash-sub">${progress.overall.c}/${progress.overall.t}</div>
      </div>
      <div class="dash-card">
        <div class="dash-label">${T.dayStreakLabel}</div>
        <div class="dash-big">🔥 ${progress.dayStreak||0}</div>
        <div class="dash-sub">${T.bestDayStreak(progress.bestDayStreak||0)}</div>
      </div>
    </div>

    ${strongest ? `<div class="section-label">${T.strongestCategory}</div>
    <div class="stat-callout" style="--accent:${strongest.cat.color}"><span>${catName(strongest.cat)}</span><b>${strongest.pct}%</b></div>` : ''}
    ${weakest ? `<div class="section-label">${T.weakestCategory}</div>
    <div class="stat-callout" style="--accent:${weakest.cat.color}"><span>${catName(weakest.cat)}</span><b>${weakest.pct}%</b></div>` : ''}

    <div class="section-label">${T.byCategory}</div>
    <div class="breakdown" style="max-width:600px;">
      ${catRows.map(r=>`<div class="brow"><span class="bname">${catName(r.cat)}</span><div class="btrack"><div class="bfill" style="width:${r.pct||0}%;background:${r.cat.color}"></div></div><span class="bscore">${r.total? r.pct+'%' : '—'}</span></div>`).join('')}
    </div>

    <div class="section-label">${T.achievementsLabel(progress.achievements.length, ACHIEVEMENTS.length)}</div>
    ${renderAchievementGrid()}

    <div class="section-label">${T.dangerZone}</div>
    <div class="danger-card">
      ${showResetConfirm ? `
        <div class="danger-title">${T.resetConfirmTitle}</div>
        <p class="danger-desc">${T.resetConfirmDesc}</p>
        <div class="cta-row">
          <button class="btn btn-ghost" onclick="cancelResetProgress()">${T.resetCancel}</button>
          <button class="btn btn-danger" onclick="confirmResetProgress()">${T.resetConfirmYes}</button>
        </div>
      ` : `
        <div class="danger-title">${T.resetTitle}</div>
        <p class="danger-desc">${T.resetDesc}</p>
        <button class="btn btn-danger" onclick="askResetProgress()">${T.resetButton}</button>
      `}
    </div>
  `;
}
