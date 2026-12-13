/* 안전이음 · ① 연간 안전교육 계획 화면 */
(function () {
'use strict';
const E = window.PlanEngine;
const KEY = 'anjeonieum.annualPlan.v1';
const COLORS = { life:'#2E9B6B', traffic:'#E0A21B', violence:'#E46C8C', addiction:'#7B63C9', drug:'#7B63C9', cyber:'#9A86DD', disaster:'#E0573A', job:'#3C84C6', aid:'#C9404F' };
const WD = ['일','월','화','수','목','금','토'];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const fmt = s => { const [y,m,d] = s.split('-'); return `${+m}. ${+d}.(${WD[E.dow(s)]})`; };
const fmtY = s => { const [y,m,d] = s.split('-'); return `${y}. ${+m}. ${+d}.`; };

const SAMPLE = { start:'2027-03-02', end:'2028-02-15', summer:{ start:'2027-07-26', end:'2027-08-13' }, winter:{ start:'2028-01-04', end:'2028-01-28' }, others:[] };
let S = null, DL = null, root = null, msgTimer = 0;

/* ---------- 상태 ---------- */
function fresh(sch) {
  const sem2 = E.proposeSem2Start(sch);
  const g = E.generatePlan(sch, sem2);
  return { sch: clone(sch), sem2, sem2Auto: true, rows: g.rows, unplaced: g.unplaced, generatedSch: clone(sch), edited: false, generatedAt: new Date().toISOString(), savedAt: null, sample: false };
}
const clone = o => JSON.parse(JSON.stringify(o));
function load() {
  try {
    const raw = localStorage.getItem(KEY); if (!raw) return null;
    const d = JSON.parse(raw);
    if (!d || !d.sch || !Array.isArray(d.rows)) return null;
    d.rows = d.rows.filter(r => r && E.ACT[r.activityId] && E.isDate(r.date)).map(r => ({ uid: String(r.uid), date: r.date, activityId: r.activityId }));
    d.unplaced = (d.unplaced || []).filter(id => E.ACT[id]);
    if (!E.isDate(d.sem2)) d.sem2 = E.proposeSem2Start(d.sch);
    d.sch.others = Array.isArray(d.sch.others) ? d.sch.others : [];
    return d;
  } catch (e) { return null; }
}
function save() {
  try { S.savedAt = new Date().toISOString(); localStorage.setItem(KEY, JSON.stringify(S)); flash('이 브라우저에 연간 계획을 저장했습니다.'); renderTools(); }
  catch (e) { flash('이 브라우저에서는 저장할 수 없습니다. Excel로 내려받아 보관해 주세요.', true); }
}

/* ---------- 화면 골격 ---------- */
function html() {
  return `<section class="ph" style="background:#32866D"><div class="wrap">
    <h1>연간 안전교육 계획</h1>
    <p>학사일정만 입력하면 학교안전교육 7대 영역과 연간 실시 기준(51단위활동)에 맞춘 우리 유치원 공통 연간 계획을 만들어 드립니다.</p>
  </div></section>
  ${window.SafeUI && SafeUI.standardBoard ? SafeUI.standardBoard() : ''}
  <div class="wrap pl">
    <div class="pl-top">
      <form class="pn" id="pSch" novalidate>
        <h2>학사일정 입력</h2>
        <p class="hint">졸업·수료 일정을 고려해 전체 교육 종료일을 정해 주세요. 방학이 없으면 비워 두면 됩니다.</p>
        <fieldset><legend>전체 교육 기간 <b class="req">필수</b></legend>
          <div class="dr"><label>교육 시작일<input type="date" data-f="start"></label><label>교육 종료일<input type="date" data-f="end"></label></div>
        </fieldset>
        <fieldset><legend>여름방학</legend>
          <div class="dr"><label>시작일<input type="date" data-f="summer.start"></label><label>종료일<input type="date" data-f="summer.end"></label></div>
          <button type="button" class="lk" data-clear="summer">비우기</button>
        </fieldset>
        <fieldset><legend>겨울방학</legend>
          <div class="dr"><label>시작일<input type="date" data-f="winter.start"></label><label>종료일<input type="date" data-f="winter.end"></label></div>
          <button type="button" class="lk" data-clear="winter">비우기</button>
        </fieldset>
        <fieldset><legend>기타 방학</legend><div id="pOthers"></div>
          <button type="button" class="btn o sm" data-act="addOther">+ 기타 방학 추가</button>
        </fieldset>
        <div id="pErr" class="err" role="alert"></div>
        <div class="row-b"><button type="button" class="btn" data-act="regen">학사일정 반영하여 계획 만들기</button></div>
        <div id="pConfirm"></div>
      </form>
      <div class="pn" id="pDays"></div>
    </div>
    <section class="pn tb" id="pTable"></section>
    <section class="pn vd" id="pVal" aria-live="polite"></section>
    <div class="tools" id="pTools"></div>
    <div id="pMsg" class="msg" role="status"></div>
    <details class="pn cat"><summary>교육활동 데이터 보기 (${E.ACTIVITIES.length}개)</summary><div id="pCat"></div></details>
  </div>`;
}

/* ---------- 마운트 ---------- */
function mount(el) {
  root = el;
  if (!S) { S = load(); if (!S) { S = fresh(SAMPLE); S.sample = true; } }
  fillInputs(); renderOthers(); renderAll(); renderCatalog();
  if (!el.dataset.planBound) { el.dataset.planBound = '1'; el.addEventListener('input', onInput); el.addEventListener('change', onChange); el.addEventListener('click', onClick); }
  if (window.claude && typeof window.claude.use === 'function') {
    window.claude.use('downloads').then(d => { DL = d; renderTools(); }, () => { DL = null; renderTools(); });
  }
}
const $ = id => root.querySelector('#' + id);
function fillInputs() {
  root.querySelectorAll('#pSch [data-f]').forEach(i => { i.value = getF(S.sch, i.dataset.f) || ''; });
}
const getF = (o, p) => p.split('.').reduce((a, k) => (a ? a[k] : undefined), o);
function setF(o, p, v) { const ks = p.split('.'); let a = o; ks.slice(0, -1).forEach(k => { a[k] = a[k] || {}; a = a[k]; }); a[ks[ks.length - 1]] = v; }
function renderOthers() {
  $('pOthers').innerHTML = S.sch.others.map((v, i) => `<div class="dr oth"><label>시작일<input type="date" data-o="${i}" data-k="start" value="${E.isDate(v.start) ? v.start : ''}"></label><label>종료일<input type="date" data-o="${i}" data-k="end" value="${E.isDate(v.end) ? v.end : ''}"></label><button type="button" class="x" data-del-other="${i}" aria-label="기타 방학 ${i + 1} 삭제">삭제</button></div>`).join('') || '<p class="hint">추가한 기타 방학이 없습니다.</p>';
}

/* ---------- 이벤트 ---------- */
function onInput(e) {
  const t = e.target;
  if (t.matches('#pSch [data-f]')) { setF(S.sch, t.dataset.f, t.value); schChanged(); }
  else if (t.matches('[data-o]')) { S.sch.others[+t.dataset.o][t.dataset.k] = t.value; schChanged(); }
}
function schChanged() {
  S.sample = false;
  const chk = E.checkSchedule(S.sch);
  if (!chk.errs.length && S.sem2Auto) S.sem2 = E.proposeSem2Start(S.sch);
  renderAll();
}
function onChange(e) {
  const t = e.target;
  if (t.id === 'pSem2') {
    if (E.isDate(t.value) && t.value > S.sch.start && t.value <= S.sch.end) { S.sem2 = t.value; S.sem2Auto = false; renderAll(); }
    else { flash('2학기 시작일은 교육 기간 안의 날짜여야 합니다.', true); t.value = S.sem2; }
  } else if (t.dataset.rowDate) {
    const r = S.rows.find(x => x.uid === t.dataset.rowDate); if (!r) return;
    const why = notEduReason(t.value);
    if (why) { flash(`${t.value ? fmt(t.value) : '빈 날짜'}은(는) ${why}이라 배정할 수 없습니다.`, true); t.value = r.date; return; }
    r.date = t.value; S.rows.sort(E.byDate); edited(); flash(`${E.ACT[r.activityId].name} → ${fmt(r.date)}로 옮겼습니다.`);
  } else if (t.dataset.rowAct) {
    const r = S.rows.find(x => x.uid === t.dataset.rowAct); if (!r || !E.ACT[t.value]) return;
    r.activityId = t.value; edited(); flash(`교육활동과 관련 교육자료를 ${E.ACT[r.activityId].name}(으)로 바꿨습니다.`);
  }
}
function notEduReason(s) {
  if (!E.isDate(s)) return '날짜가 아니기 때문';
  if (s < S.sch.start || s > S.sch.end) return '교육 기간 밖';
  const w = E.dow(s); if (w === 0 || w === 6) return '주말';
  const v = E.cleanVacations(S.sch).find(x => s >= x.start && s <= x.end); if (v) return v.name + ' 기간';
  if (E.HOLIDAYS[s]) return E.HOLIDAYS[s];
  return '';
}
function edited() { S.edited = true; renderVal(); renderTable(); renderTools(); }
function onClick(e) {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.clear) { S.sch[t.dataset.clear] = {}; fillInputs(); schChanged(); }
  else if (t.dataset.delOther) { S.sch.others.splice(+t.dataset.delOther, 1); renderOthers(); schChanged(); }
  else if (t.dataset.delRow) {
    const i = S.rows.findIndex(x => x.uid === t.dataset.delRow);
    if (i > -1) { const [r] = S.rows.splice(i, 1); edited(); flash(`${E.ACT[r.activityId].name} 활동을 삭제했습니다.`); }
  }
  else switch (t.dataset.act) {
    case 'addOther': S.sch.others.push({ start: '', end: '' }); renderOthers(); break;
    case 'regen': askRegen(); break;
    case 'regenYes': doRegen(); break;
    case 'regenNo': $('pConfirm').innerHTML = ''; break;
    case 'sem2Reset': S.sem2Auto = true; S.sem2 = E.proposeSem2Start(S.sch); renderAll(); break;
    case 'addRow': addRow(); break;
    case 'save': save(); break;
    case 'xlsx': exportXlsx(t); break;
    case 'print': exportPrint(t); break;
  }
}
function askRegen() {
  const chk = E.checkSchedule(S.sch);
  if (chk.errs.length) { renderErr(); flash('학사일정 입력을 먼저 확인해 주세요.', true); return; }
  if (S.edited) {
    $('pConfirm').innerHTML = `<div class="cf"><p>직접 수정한 내용이 사라지고 새 계획으로 바뀝니다. 다시 만들까요?</p><button type="button" class="btn sm" data-act="regenYes">다시 만들기</button> <button type="button" class="btn o sm" data-act="regenNo">취소</button></div>`;
  } else doRegen();
}
function doRegen() {
  const keepSem2 = S.sem2Auto ? null : S.sem2;
  const n = fresh(S.sch);
  if (keepSem2 && keepSem2 > S.sch.start && keepSem2 <= S.sch.end) { const g = E.generatePlan(S.sch, keepSem2); n.sem2 = keepSem2; n.sem2Auto = false; n.rows = g.rows; n.unplaced = g.unplaced; }
  n.savedAt = S.savedAt; S = n;
  $('pConfirm').innerHTML = '';
  renderAll(); flash('학사일정을 반영해 연간 계획을 새로 만들었습니다.');
}
function addRow() {
  const a = $('pAddAct').value, d = $('pAddDate').value;
  if (!E.ACT[a]) { flash('추가할 교육활동을 선택해 주세요.', true); return; }
  const why = notEduReason(d);
  if (why) { flash(d ? `${fmt(d)}은(는) ${why}이라 배정할 수 없습니다.` : '교육 예정일을 선택해 주세요.', true); return; }
  S.rows.push({ uid: 'u' + Date.now().toString(36), date: d, activityId: a }); S.rows.sort(E.byDate);
  edited(); flash(`${E.ACT[a].name} 활동을 ${fmt(d)}에 추가했습니다.`);
}
function flash(m, bad) {
  const el = $('pMsg'); if (!el) return;
  el.textContent = m; el.className = 'msg on' + (bad ? ' bad' : '');
  clearTimeout(msgTimer); msgTimer = setTimeout(() => { el.className = 'msg'; }, 5000);
}

/* ---------- 렌더 ---------- */
function renderAll() { renderErr(); renderDays(); renderVal(); renderTools(); renderTable(); }
function renderErr() {
  const c = E.checkSchedule(S.sch);
  $('pErr').innerHTML = c.errs.map(x => `<p>${esc(x)}</p>`).join('') + c.warns.map(x => `<p class="w">${esc(x)}</p>`).join('');
}
function changedSinceGen() { return JSON.stringify(S.sch) !== JSON.stringify(S.generatedSch); }
function renderDays() {
  const c = E.checkSchedule(S.sch);
  if (c.errs.length) { $('pDays').innerHTML = '<h2>교육 가능일</h2><p class="hint">학사일정을 올바르게 입력하면 교육 가능일을 계산합니다.</p>'; return; }
  const { days, excluded } = E.computeDays(S.sch);
  const s1 = days.filter(d => d < S.sem2).length, s2 = days.length - s1;
  const hol = excluded.holiday;
  $('pDays').innerHTML = `<h2>교육 가능일</h2>
    <div class="big"><b>${days.length}</b><span>일</span></div>
    <p class="hint">${fmtY(S.sch.start)} ~ ${fmtY(S.sch.end)} 중 아래 날짜를 뺀 평일</p>
    <ul class="ex">
      <li><span>토·일요일</span><b>${excluded.weekend}일</b></li>
      <li><span>공휴일·대체공휴일(평일)</span><b>${hol.length}일</b></li>
      <li><span>방학(평일)</span><b>${excluded.vacation}일</b></li>
    </ul>
    ${hol.length ? `<details class="hol"><summary>제외한 공휴일 보기</summary><ul>${hol.map(h => `<li>${fmt(h.date)} ${esc(h.name)}</li>`).join('')}</ul></details>` : ''}
    <h3>학기 구분 <small>${S.sem2Auto ? '자동 제안' : '직접 수정함'}</small></h3>
    <label class="sem2">2학기 시작일<input type="date" id="pSem2" value="${S.sem2}" min="${S.sch.start}" max="${S.sch.end}"></label>
    ${S.sem2Auto ? '' : '<button type="button" class="lk" data-act="sem2Reset">제안값으로 되돌리기</button>'}
    <div class="sems"><div><span>1학기</span><b>${s1}일</b><small>${fmt(S.sch.start)} ~ ${fmt(E.addDays(S.sem2, -1))}</small></div><div><span>2학기</span><b>${s2}일</b><small>${fmt(S.sem2)} ~ ${fmt(S.sch.end)}</small></div></div>
    <p class="hint">여름방학 다음 날(없으면 9월 1일)을 2학기 시작일로 제안합니다. 실제 학기 구분이 다르면 고쳐 주세요.</p>
    <p class="src">공휴일: 2027년은 우주항공청 「2027년 월력요항」(한국천문연구원 특일 정보) 기준입니다. 2026년은 공개된 공휴일 목록과 대조했고, 2028년 1~2월은 월력요항 공고 전의 예상값입니다. 노동절·제헌절 공휴일 지정(「관공서의 공휴일에 관한 규정」 2026. 5. 1. 시행)을 반영했습니다. 확인일 2026. 12. 13.</p>`;
}
function renderVal() {
  const c = E.checkSchedule(S.sch);
  if (c.errs.length) { $('pVal').innerHTML = ''; return; }
  const v = E.validate(S.sch, S.sem2, S.rows);
  const notes = E.shortageNotes(v, S.edited ? [] : S.unplaced);
  const pct = Math.min(100, v.total / v.required * 100);
  const okTag = b => b ? '<span class="ok">충족</span>' : '<span class="no">미충족</span>';
  const sub = g => g.key === 'addiction' ? v.areas.filter(a => a.group === 'addiction').map(a => `${a.name.replace(' 예방', '')} ${a.planned}/${a.units}`).join(' · ') : '';
  $('pVal').innerHTML = `<div class="vh"><div><h2>영역별 편성 현황 및 실시기준 충족 여부</h2>
      <p class="hint"><b>계획 기준 검증</b>입니다. 편성된 계획이 기준을 채우는지만 확인하며, 실제 교육 실시 완료 여부를 뜻하지 않습니다.</p></div>
      <div class="vb"><div class="badge ${v.ok ? 'g' : 'r'}">${v.ok ? '계획 기준 모두 충족' : '계획 기준 미충족'}</div><button type="button" class="std-jump" data-std-jump>법정 실시기준과 비교 ↑</button></div></div>
    ${changedSinceGen() ? '<p class="warnbar">학사일정이 바뀌었습니다. 아래 검증은 바뀐 학사일정 기준이며, 새 학사일정으로 계획을 만들려면 ‘학사일정 반영하여 계획 만들기’를 눌러 주세요.</p>' : ''}
    <div class="kp">
      <div><span>연간 필수 단위활동</span><b>${v.required}</b></div>
      <div><span>현재 편성 단위활동</span><b>${v.total}</b><i class="pb"><i style="width:${pct}%"></i></i></div>
      <div><span>부족한 단위활동</span><b class="${v.shortTotal ? 'rd' : ''}">${v.shortTotal}</b></div>
      <div><span>학기별 실시 기준</span><b class="sm2">${okTag(v.semOk)}</b><small>1학기 ${v.sem1Total}회 · 2학기 ${v.sem2Total}회</small></div>
      <div><span>재난 대비 훈련 (2종류 이상)</span><b class="sm2">${okTag(v.drill.ok)}</b><small>${v.drill.types.length ? v.drill.types.join(' · ') + ' 대피 훈련' : '편성 없음'}</small></div>
    </div>
    <div class="scroll"><table class="vt"><thead><tr><th>안전교육 영역</th><th>편성 / 기준</th><th>1학기</th><th>2학기</th><th>학기당 최소</th><th>판정</th></tr></thead><tbody>
    ${v.groups.map(g => `<tr><td><i class="dot" style="background:${COLORS[g.key]}"></i>${g.name}${sub(g) ? `<small>${sub(g)}</small>` : ''}</td>
      <td><b>${g.planned}</b> / ${g.units}${g.short ? ` <em class="rd">${g.short} 부족</em>` : ''}</td>
      <td class="${g.s1 < g.sem ? 'rd' : ''}">${g.s1}회</td><td class="${g.s2 < g.sem ? 'rd' : ''}">${g.s2}회</td><td>${g.sem}회 이상</td>
      <td>${okTag(!g.short && g.semOk)}</td></tr>`).join('')}
    </tbody></table></div>
    ${notes.length ? `<div class="short"><b>부족한 조건</b><ul>${notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div>` : ''}
    <p class="src">기준: 「${E.STANDARD.law}」(${E.STANDARD.no}, ${E.STANDARD.date}) [별표 1] 유치원. 학기당 횟수는 영역별로 센 활동 수이며, 약물·사이버 중독 예방은 합쳐서 학기당 2회 이상입니다. 재난 대비 훈련은 재난안전교육에 포함하며 매 학년도 2종류 이상 운영합니다.</p>`;
}
function renderTools() {
  const el = $('pTools'); if (!el) return;
  const saved = S.savedAt ? `마지막 저장: ${new Date(S.savedAt).toLocaleString('ko-KR')}` : '아직 저장하지 않았습니다';
  el.innerHTML = `<button type="button" class="btn" data-act="save">브라우저에 저장</button>
    ${DL ? `<button type="button" class="btn o" data-act="xlsx">Excel 다운로드</button><button type="button" class="btn o" data-act="print">A4 인쇄 · PDF 저장</button>` : '<span class="hint">Excel·인쇄 파일 받기는 claude.ai에서 이 페이지를 열면 사용할 수 있습니다.</span>'}
    <span class="hint sv">${esc(saved)}${S.sample ? ' · 지금은 예시 학사일정입니다' : ''}</span>`;
}
function areaOptions(sel) {
  return E.PLAN_AREAS.map(a => `<optgroup label="${a.name}">${E.ACTIVITIES.filter(x => x.area === a.key).map(x => `<option value="${x.id}"${x.id === sel ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</optgroup>`).join('');
}
function matCell(a) {
  const m = window.LibUI && LibUI.primaryFor(a.id);
  return m ? `<a class="btn o sm" href="#material-${LibUI.slug(m.id)}" title="${esc(m.title)}">교육자료 보기</a><small>${esc(m.type)} · ${esc(m.org)}</small>`
    : `<span class="pend">관련 자료 확인 필요</span><small><a href="#activity-${a.id.toLowerCase()}">영역 자료·직접 연결</a></small>`;
}
function tableRows() {
  const c = E.checkSchedule(S.sch);
  const items = S.rows.map(r => ({ t: 'a', date: r.date, r }));
  if (!c.errs.length) E.cleanVacations(S.sch).filter(v => v.end >= S.sch.start && v.start <= S.sch.end)
    .forEach(v => items.push({ t: 'v', date: v.start < S.sch.start ? S.sch.start : v.start, v }));
  items.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.t === 'v' ? -1 : 1);
  return items;
}
function renderTable() {
  const items = tableRows();
  const v = E.checkSchedule(S.sch).errs.length ? { invalid: [] } : E.validate(S.sch, S.sem2, S.rows);
  const bad = new Set(v.invalid);
  let lastM = '';
  const body = items.map(it => {
    const mw = E.monthWeek(it.date);
    const mk = it.date.slice(0, 7), showM = mk !== lastM; lastM = mk;
    if (it.t === 'v') return `<tr class="vac"><td>${showM ? mw.month + '월' : ''}</td><td>${mw.week}주</td><td colspan="6"><b>방학</b> ${esc(it.v.name)} · ${fmt(it.v.start)} ~ ${fmt(it.v.end)} <span class="hint">활동을 배정하지 않습니다</span></td></tr>`;
    const a = E.ACT[it.r.activityId], area = E.AREA[a.area];
    return `<tr${bad.has(it.r.uid) ? ' class="bad"' : ''}><td>${showM ? mw.month + '월' : ''}</td><td>${mw.week}주</td>
      <td><input type="date" value="${it.r.date}" data-row-date="${esc(it.r.uid)}" min="${S.sch.start}" max="${S.sch.end}" aria-label="교육 예정일"><small>${WD[E.dow(it.r.date)]}요일${E.semOf(it.r.date, S.sem2) === 1 ? ' · 1학기' : ' · 2학기'}</small>${bad.has(it.r.uid) ? '<small class="rd">교육 가능일 아님 · 집계 제외</small>' : ''}</td>
      <td><span class="at" style="--c:${COLORS[a.area]}">${area.name}</span></td>
      <td><a class="an2" href="#activity-${a.id.toLowerCase()}">${esc(a.name)}</a>
        <select data-row-act="${esc(it.r.uid)}" aria-label="교육활동 바꾸기" class="sm2">${areaOptions(a.id)}</select>
        <small><span class="self">자체 기획</span> ${a.midOk ? `표준안 중분류: ${esc(a.mid)}` : `중분류(공식 명칭 미확인): ${esc(a.mid)}`}${a.drill ? ` · <b>${esc(a.drill)} 대비 훈련</b>` : ''}</small></td>
      <td class="c">${a.units}</td><td>${matCell(a)}</td>
      <td><button type="button" class="x" data-del-row="${esc(it.r.uid)}" aria-label="${esc(a.name)} 삭제">삭제</button></td></tr>`;
  }).join('');
  $('pTable').innerHTML = `<div class="vh"><div><h2>연간 계획표</h2><p class="hint">날짜·활동을 바로 고칠 수 있습니다. 바꾸면 아래의 편성 현황과 충족 여부가 다시 계산됩니다.</p></div></div>
    <div class="scroll"><table class="pt"><thead><tr><th>월</th><th>주</th><th>교육 예정일</th><th>안전교육 영역</th><th>교육활동명</th><th>단위활동</th><th>교육자료</th><th>관리</th></tr></thead>
    <tbody>${body || '<tr><td colspan="8" class="hint">편성된 활동이 없습니다.</td></tr>'}</tbody></table></div>
    <div class="add"><b>활동 추가</b><label>교육활동<select id="pAddAct">${areaOptions('')}</select></label>
      <label>교육 예정일<input type="date" id="pAddDate" min="${S.sch.start || ''}" max="${S.sch.end || ''}"></label>
      <button type="button" class="btn sm" data-act="addRow">추가</button></div>
    <p class="src">교육활동명·목표·내용은 모두 안전이음이 자체 기획한 것입니다. 표준안 중분류는 공개 자료로 명칭을 확인한 경우에만 ‘표준안 중분류’로 적었습니다. 공식 자료집(2025 보완판)의 유치원 세부 지도안은 아직 대조하지 못했습니다.</p>`;
}
function renderCatalog() {
  $('pCat').innerHTML = `<div class="scroll"><table class="ct"><thead><tr><th>활동 ID</th><th>영역</th><th>세부 교육 주제</th><th>교육활동명</th><th>교육 목표</th><th>주요 교육내용</th><th>권장 시기</th><th>단위활동</th><th>관련 교육자료 ID</th></tr></thead><tbody>
    ${E.ACTIVITIES.map(a => `<tr><td>${a.id}</td><td>${E.AREA[a.area].name}<small>${a.midOk ? '중분류: ' : '중분류(미확인): '}${esc(a.mid)}</small></td><td>${esc(a.topic)}</td><td>${esc(a.name)} <span class="self">자체 기획</span></td><td>${esc(a.goal)}</td><td>${esc(a.content)}</td><td>${whenText(a.when)}</td><td class="c">${a.units}</td><td>${matIds(a.id)}</td></tr>`).join('')}
  </tbody></table></div>`;
}
const matIds = id => { if (!window.LibUI) return '준비 중'; const r = LibUI.linksFor(id); return r.topic.map(m => m.id).join(', ') || '관련 자료 확인 필요'; };
const matExport = id => { const m = window.LibUI && LibUI.primaryFor(id); return m ? `${m.title} (${m.url})` : '관련 자료 확인 필요'; };
const whenText = w => typeof w === 'number' ? w + '월' : ({ start: '교육 시작 직후', end: '교육 종료 전', beforeSummer: '여름방학 직전', beforeWinter: '겨울방학 직전', '*': '추가·교체용' })[w];

/* ---------- 내보내기 ---------- */
function exportRows() {
  return tableRows().map(it => {
    const mw = E.monthWeek(it.date);
    if (it.t === 'v') return [mw.month + '월', mw.week + '주', `${it.v.start} ~ ${it.v.end}`, '', '방학', it.v.name, '', '', '', ''];
    const a = E.ACT[it.r.activityId];
    return [mw.month + '월', mw.week + '주', it.r.date, WD[E.dow(it.r.date)], E.AREA[a.area].name, a.topic, a.name + (a.drill ? ` (${a.drill} 대비 훈련)` : ''), a.units, E.semOf(it.r.date, S.sem2) + '학기', matExport(a.id)];
  });
}
function loadXLSX() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  return new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = () => res(window.XLSX); s.onerror = rej; document.head.appendChild(s); });
}
const yr = () => (S.sch.start || '').slice(0, 4);
async function saveFile(filename, data) {
  try { await DL.save({ filename, data }); flash(`${filename} 파일을 내려받았습니다.`); return true; }
  catch (e) {
    const c = e && e.code;
    if (c === 'declined') flash('내려받기를 취소했습니다.');
    else if (c === 'rate_limited') flash('잠시 뒤에 다시 눌러 주세요.', true);
    else if (c === 'host_unavailable') flash('이 앱에서는 파일을 저장할 수 없습니다. 브라우저나 컴퓨터에서 열어 주세요.', true);
    else flash('파일을 내려받지 못했습니다.', true);
  }
}
async function exportXlsx(btn) {
  if (E.checkSchedule(S.sch).errs.length) { flash('학사일정 입력을 먼저 확인해 주세요.', true); return; }
  btn.disabled = true; btn.textContent = '파일 만드는 중…';
  try {
    const X = await loadXLSX();
    const v = E.validate(S.sch, S.sem2, S.rows);
    const wb = X.utils.book_new();
    const plan = [['안전이음 연간 안전교육 계획 (기관 공통)'], [`교육 기간 ${S.sch.start} ~ ${S.sch.end} · 2학기 시작 ${S.sem2}`], [],
      ['월', '주', '교육 예정일', '요일', '안전교육 영역', '세부 교육 주제', '교육활동명(자체 기획)', '단위활동 수', '학기', '교육자료'], ...exportRows(),
      [], ['', '', '', '', '', '', '합계', v.total]];
    const ws = X.utils.aoa_to_sheet(plan); ws['!cols'] = [6, 5, 22, 5, 20, 18, 34, 10, 7, 18].map(w => ({ wch: w })); X.utils.book_append_sheet(wb, ws, '연간계획');
    const val = [['교육 기준 검증 (계획 기준 — 실제 실시 완료 여부 아님)'], [], ['연간 필수 단위활동', v.required], ['현재 편성 단위활동', v.total], ['부족한 단위활동', v.shortTotal],
      ['학기별 실시 기준', v.semOk ? '충족' : '미충족'], ['재난 대비 훈련(2종류 이상)', v.drill.ok ? '충족' : '미충족', v.drill.types.join(', ')], [],
      ['영역', '편성', '기준', '1학기 횟수', '2학기 횟수', '학기당 최소', '판정'],
      ...v.groups.map(g => [g.name, g.planned, g.units, g.s1, g.s2, g.sem, (!g.short && g.semOk) ? '충족' : '미충족']),
      [], ...v.areas.filter(a => a.group === 'addiction').map(a => [' └ ' + a.name, a.planned, a.units]),
      [], [`기준: 「${E.STANDARD.law}」 ${E.STANDARD.no} [별표 1] 유치원`], ...E.shortageNotes(v, []).map(n => ['부족: ' + n])];
    const ws2 = X.utils.aoa_to_sheet(val); ws2['!cols'] = [{ wch: 30 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }]; X.utils.book_append_sheet(wb, ws2, '기준검증');
    const { days, excluded } = E.computeDays(S.sch);
    const sch = [['학사일정'], ['교육 시작일', S.sch.start], ['교육 종료일', S.sch.end], ...E.cleanVacations(S.sch).map(x => [x.name, x.start, x.end]),
      [], ['교육 가능일', days.length], ['제외: 토·일요일', excluded.weekend], ['제외: 공휴일(평일)', excluded.holiday.length], ['제외: 방학(평일)', excluded.vacation], [], ['제외한 공휴일'], ...excluded.holiday.map(h => [h.date, h.name])];
    const ws3 = X.utils.aoa_to_sheet(sch); ws3['!cols'] = [{ wch: 24 }, { wch: 14 }, { wch: 14 }]; X.utils.book_append_sheet(wb, ws3, '학사일정');
    const data = X.write(wb, { bookType: 'xlsx', type: 'array' });
    await saveFile(`안전이음_연간안전교육계획_${yr()}.xlsx`, data);
  } catch (e) { flash('Excel 파일을 만들지 못했습니다. 인터넷 연결을 확인해 주세요.', true); }
  btn.disabled = false; btn.textContent = 'Excel 다운로드';
}
async function exportPrint(btn) {
  if (E.checkSchedule(S.sch).errs.length) { flash('학사일정 입력을 먼저 확인해 주세요.', true); return; }
  const v = E.validate(S.sch, S.sem2, S.rows);
  const rows = exportRows().map(r => r[4] === '방학'
    ? `<tr class="v"><td>${r[0]}</td><td>${r[1]}</td><td colspan="5">방학 · ${esc(r[5])} (${esc(r[2])})</td></tr>`
    : `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${fmt(r[2])}</td><td>${esc(r[4])}</td><td>${esc(r[6])}</td><td>${r[7]}</td><td>${esc(String(r[9]).replace(/ \(https?:.*\)$/, ""))}</td></tr>`).join('');
  const doc = `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>연간 안전교육 계획 ${yr()}</title>
<style>@page{size:A4;margin:12mm}body{font:10pt/1.45 "Malgun Gothic","Apple SD Gothic Neo",sans-serif;color:#111;margin:0}
h1{font-size:16pt;margin:0 0 4px;color:#1f5c4a}p{margin:0 0 8px}table{width:100%;border-collapse:collapse;margin:6px 0 12px}th,td{border:1px solid #999;padding:3px 5px;text-align:left;vertical-align:top}
th{background:#e9f4f0;white-space:nowrap}td:nth-child(-n+3){white-space:nowrap}tr.v td{white-space:normal}tr.v td{background:#f2f2f2;color:#555}thead{display:table-header-group}tr{break-inside:avoid}.s{font-size:8.5pt;color:#444}.g{display:flex;gap:16px;flex-wrap:wrap}</style></head>
<body><h1>연간 안전교육 계획 (기관 공통)</h1>
<p>교육 기간 ${fmtY(S.sch.start)} ~ ${fmtY(S.sch.end)} · 2학기 시작 ${fmtY(S.sem2)} · 교육 가능일 ${E.computeDays(S.sch).days.length}일</p>
<p class="g"><b>계획 기준 검증</b><span>편성 ${v.total} / ${v.required}단위활동</span><span>부족 ${v.shortTotal}</span><span>학기별 기준 ${v.semOk ? '충족' : '미충족'}</span><span>재난 대비 훈련 ${v.drill.ok ? '충족' : '미충족'} (${v.drill.types.join(', ')})</span></p>
<table><thead><tr><th>영역</th><th>편성/기준</th><th>1학기</th><th>2학기</th><th>학기당 최소</th></tr></thead><tbody>${v.groups.map(g => `<tr><td>${g.name}</td><td>${g.planned}/${g.units}</td><td>${g.s1}회</td><td>${g.s2}회</td><td>${g.sem}회 이상</td></tr>`).join('')}</tbody></table>
<table><thead><tr><th>월</th><th>주</th><th>교육 예정일</th><th>안전교육 영역</th><th>교육활동명</th><th>단위</th><th>교육자료</th></tr></thead><tbody>${rows}</tbody></table>
<p class="s">계획 기준 검증이며 실제 교육 실시 완료를 뜻하지 않습니다. 기준: 「${E.STANDARD.law}」 ${E.STANDARD.no} [별표 1]. 교육활동명은 안전이음 자체 기획입니다.</p>
<script>window.onload=function(){window.print()}<\/script></body></html>`;
  if (await saveFile(`안전이음_연간안전교육계획_${yr()}_A4인쇄용.html`, doc)) flash('A4 인쇄용 파일을 받았습니다. 파일을 열면 인쇄 창이 뜨며, 대상에서 ‘PDF로 저장’을 고르면 PDF로 저장됩니다.');
}

window.PlanUI = { html, mount };
})();
