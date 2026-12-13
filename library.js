/* 안전이음 · ② 안전교육 자료실 · 자료 상세 · 교육활동 상세 */
(function () {
'use strict';
const E = window.PlanEngine, D = window.MaterialData;
const KEY = 'anjeonieum.materials.user.v1';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const okUrl = u => typeof u === 'string' && /^https?:\/\/[^\s"'<>]+$/i.test(u.trim());
const slug = id => String(id).toLowerCase();
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const groupOf = areaKey => (E.AREA[areaKey] || {}).group || areaKey;
const UI = () => window.SafeUI;

/* ---------- 교사 수정·추가 저장소 ---------- */
let U = null;
function store() {
  if (U) return U;
  U = { custom: [], overrides: {} };
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (d && Array.isArray(d.custom)) U.custom = d.custom.filter(m => m && okUrl(m.url) && E.AREA[m.area] && D.TYPES.includes(m.type))
      .map(m => ({ id: String(m.id), area: m.area, topic: String(m.topic || ''), type: m.type, age: String(m.age || '교사 입력'), title: String(m.title || '제목 없음'),
        org: String(m.org || '교사 등록'), url: m.url.trim(), intro: String(m.intro || ''), acts: (m.acts || []).filter(a => E.ACT[a]), areaActs: [], checked: String(m.checked || ''), check: 'teacher', terms: '' }));
    if (d && d.overrides && typeof d.overrides === 'object') for (const k in d.overrides) if (okUrl(d.overrides[k])) U.overrides[k] = d.overrides[k].trim();
  } catch (e) { /* 저장소 없음 */ }
  return U;
}
function persist() { try { localStorage.setItem(KEY, JSON.stringify(store())); return true; } catch (e) { return false; } }
function all() {
  const s = store();
  return D.MATERIALS.map(m => s.overrides[m.id] ? { ...m, url: s.overrides[m.id], overridden: true } : m).concat(s.custom);
}
const byId = id => all().find(m => slug(m.id) === slug(id));
const linksFor = actId => D.materialsFor(actId, all());

/* 계획표·내보내기에서 쓰는 공개 함수 */
function primaryFor(actId) { const r = linksFor(actId); return r.topic[0] || null; }

/* ---------- 공통 조각 ---------- */
const areaName = k => (E.AREA[k] || {}).name || k;
function tag(m) {
  const g = groupOf(m.area), c = UI().colorOf(g);
  return `<span class="at" style="--c:${c}">${esc(areaName(m.area))}</span> <span class="ty">${esc(m.type)}</span>${m.check === 'teacher' ? ' <span class="self">교사 등록</span>' : ''}`;
}
function card(m) {
  return `<article class="mc">
    <div class="mt">${tag(m)}</div>
    <h3><a href="#material-${slug(m.id)}">${esc(m.title)}</a></h3>
    <p>${esc(m.intro)}</p>
    <dl><dt>제작·출처</dt><dd>${esc(m.org)}</dd><dt>대상</dt><dd>${esc(m.age)}</dd></dl>
    <div class="ma"><a class="btn sm" href="#material-${slug(m.id)}">자료 상세</a>
    <a class="btn o sm" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">원본 열기 ↗</a></div>
  </article>`;
}

/* ---------- ② 자료실 ---------- */
const F = { area: '', q: '', type: '' };
function libraryHtml() {
  const L = all();
  const counts = {}; L.forEach(m => { const g = groupOf(m.area); counts[g] = (counts[g] || 0) + 1; });
  return `<section class="ph" style="background:#3C84C6"><div class="wrap">
    <h1>안전교육 자료실</h1>
    <p>학교안전교육 7대 영역별로 실제 확인한 공식·공공기관 교육자료를 모았습니다. 유치원·유아 대상 자료를 먼저 보여 드립니다.</p>
  </div></section>
  <div class="wrap pl">
    <section class="pn off">
      <div><h2>공식 자료실 바로가기</h2><p class="hint">등록되지 않은 자료는 학교안전지원시스템에서 직접 찾아보세요.</p></div>
      <div class="offb">
        <a class="btn" href="${D.OFFICIAL.list}" target="_blank" rel="noopener noreferrer">학교안전지원시스템 안전교육 자료실 ↗</a>
        <a class="btn o" href="${D.OFFICIAL.book}" target="_blank" rel="noopener noreferrer">7대 표준안 교육 자료집 ↗</a>
      </div>
      <form class="osr" id="lOff" novalidate><label>공식 자료실에서 검색<input type="search" id="lOffQ" placeholder="예: 유괴, 횡단보도, 지진" enterkeyhint="search"></label>
        <a class="btn o sm" id="lOffGo" href="${D.OFFICIAL.list}" target="_blank" rel="noopener noreferrer">검색 결과 열기 ↗</a></form>
    </section>
    <section aria-labelledby="lAreasH"><h2 id="lAreasH" class="sh">영역별 자료</h2>
      <div class="ac">${E.GROUPS.map(g => `<button type="button" class="acd${F.area === g.key ? ' on' : ''}" data-area="${g.key}" style="--c:${UI().colorOf(g.key)};--bg:${UI().clayBg(g.key)}" aria-pressed="${F.area === g.key}">
        ${UI().clayIcon(g.key)}<b>${g.name}</b><span>${counts[g.key] || 0}개 자료</span></button>`).join('')}</div>
    </section>
    <section class="pn" aria-labelledby="lFindH">
      <h2 id="lFindH">자료 찾기</h2>
      <div class="fr">
        <label>안전교육 영역<select id="lArea"><option value="">전체 영역</option>${E.GROUPS.map(g => `<option value="${g.key}"${F.area === g.key ? ' selected' : ''}>${g.name}</option>`).join('')}</select></label>
        <label>키워드<input type="search" id="lQ" value="${esc(F.q)}" placeholder="제목, 주제, 기관 검색"></label>
      </div>
      <div class="chips tf" role="group" aria-label="자료 유형">${['', ...D.TYPES].map(t => `<button type="button" class="tc${F.type === t ? ' on' : ''}" data-type="${t}" aria-pressed="${F.type === t}">${t || '전체 유형'}</button>`).join('')}</div>
      <p class="hint" id="lCount" aria-live="polite"></p>
      <div class="mg" id="lList"></div>
    </section>
    <section class="pn" id="lMine"></section>
    <p class="src">원본 자료의 저작권은 제작기관에 있습니다. 안전이음은 원본 주소로 연결만 하며 파일을 복제하지 않습니다. 자료별 이용 조건을 지키고, 활용 시 출처를 밝혀 주세요. 외부 영상은 이 플랫폼의 보안 정책상 삽입 재생이 허용되지 않아 원본 사이트에서 새 창으로 열립니다. 링크 확인일: ${D.CHECKED}</p>
  </div>`;
}
function filtered() {
  const q = F.q.trim().toLowerCase();
  const typeRank = { '동영상': 0, '그림자료': 1, '활동지': 2, '교사용 자료': 3 };
  const kid = m => /유치원|유아|영유아/.test(m.age) ? 0 : 1;
  return all().filter(m => (!F.area || groupOf(m.area) === F.area) && (!F.type || m.type === F.type) &&
    (!q || [m.title, m.topic, m.org, m.intro, areaName(m.area)].join(' ').toLowerCase().includes(q)))
    .sort((a, b) => kid(a) - kid(b) || typeRank[a.type] - typeRank[b.type] || (a.id < b.id ? -1 : 1));
}
function renderList(root) {
  const L = filtered();
  root.querySelector('#lCount').textContent = `${L.length}개 자료${F.area ? ' · ' + E.GROUPS.find(g => g.key === F.area).name : ''}${F.type ? ' · ' + F.type : ''}${F.q ? ` · “${F.q}”` : ''}`;
  root.querySelector('#lList').innerHTML = L.map(card).join('') ||
    `<p class="empty">조건에 맞는 자료가 없습니다. <a href="${esc(D.OFFICIAL.search(F.q || ''))}" target="_blank" rel="noopener noreferrer">학교안전지원시스템에서 “${esc(F.q)}” 검색 ↗</a></p>`;
  root.querySelectorAll('.acd').forEach(b => { const on = b.dataset.area === F.area; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  root.querySelectorAll('.tc').forEach(b => { const on = b.dataset.type === F.type; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  const sel = root.querySelector('#lArea'); if (sel) sel.value = F.area;
}

/* 교사 등록 자료 */
function actOptions(sel) {
  return `<option value="">연결하지 않음</option>` + E.PLAN_AREAS.map(a => `<optgroup label="${a.name}">${E.ACTIVITIES.filter(x => x.area === a.key).map(x => `<option value="${x.id}"${x.id === sel ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</optgroup>`).join('');
}
function addForm(presetAct) {
  const a = presetAct && E.ACT[presetAct];
  return `<form class="uf" id="uForm" novalidate>
    <div class="fr">
      <label>자료 제목<input id="uTitle" required maxlength="120"></label>
      <label>원본 자료 주소(URL)<input id="uUrl" type="url" required placeholder="https://" inputmode="url"></label>
    </div>
    <div class="fr">
      <label>안전교육 영역<select id="uArea">${E.PLAN_AREAS.map(x => `<option value="${x.key}"${a && a.area === x.key ? ' selected' : ''}>${x.name}</option>`).join('')}</select></label>
      <label>자료 유형<select id="uType">${D.TYPES.map(t => `<option>${t}</option>`).join('')}</select></label>
      <label>제작기관·출처<input id="uOrg" maxlength="80" placeholder="예: 행정안전부"></label>
    </div>
    <div class="fr">
      <label>연결할 교육활동<select id="uAct">${actOptions(presetAct || '')}</select></label>
      <label>간단한 소개<input id="uIntro" maxlength="160"></label>
    </div>
    <div id="uErr" class="err" role="alert"></div>
    <button type="submit" class="btn sm">자료 등록</button>
  </form>`;
}
function renderMine(root) {
  const el = root.querySelector('#lMine'); if (!el) return;
  const C = store().custom;
  el.innerHTML = `<h2>직접 등록한 자료</h2>
    <p class="hint">찾은 자료의 주소를 등록하면 이 브라우저에 저장되고, 고른 교육활동의 ‘교육자료 보기’에 연결됩니다.</p>
    ${C.length ? `<ul class="ml">${C.map(m => `<li><a href="#material-${slug(m.id)}">${esc(m.title)}</a> <small>${esc(areaName(m.area))} · ${esc(m.type)}${m.acts[0] ? ' · ' + esc(E.ACT[m.acts[0]].name) : ''}</small>
      <button type="button" class="x" data-del-custom="${esc(m.id)}">삭제</button></li>`).join('')}</ul>` : '<p class="hint">아직 등록한 자료가 없습니다.</p>'}
    ${addForm('')}`;
}
function submitCustom(form, after) {
  const v = id => form.querySelector('#' + id).value.trim();
  const err = form.querySelector('#uErr');
  if (!v('uTitle')) { err.textContent = '자료 제목을 입력해 주세요.'; return; }
  if (!okUrl(v('uUrl'))) { err.textContent = 'https:// 또는 http:// 로 시작하는 주소를 입력해 주세요.'; return; }
  const act = v('uAct');
  store().custom.push({ id: 'U-' + Date.now().toString(36).toUpperCase(), area: v('uArea'), topic: '', type: v('uType'), age: '교사 입력',
    title: v('uTitle'), org: v('uOrg') || '교사 등록', url: v('uUrl'), intro: v('uIntro'), acts: E.ACT[act] ? [act] : [], areaActs: [], checked: today(), check: 'teacher', terms: '' });
  err.textContent = persist() ? '' : '이 브라우저에서는 저장할 수 없어 새로고침하면 사라집니다.';
  after();
}

/* ---------- 자료 상세 ---------- */
function materialHtml(id) {
  const m = byId(id);
  if (!m) return notFound('교육자료를 찾을 수 없습니다.');
  const acts = [...m.acts.map(a => [a, true]), ...m.areaActs.map(a => [a, false])].filter(([a]) => E.ACT[a]);
  const isYt = /youtube\.com|youtu\.be/.test(m.url);
  return `<section class="ph" style="background:${UI().colorOf(groupOf(m.area))}"><div class="wrap">
    <span class="num"><a href="#library">안전교육 자료실</a> › 교육자료</span><h1 class="t2">${esc(m.title)}</h1><p>${esc(m.intro)}</p>
  </div></section>
  <div class="wrap pl">
    <section class="pn play">
      <div><h2>${m.type === '동영상' ? '영상 보기' : '자료 열기'}</h2>
      <p class="hint">${m.type === '동영상' ? `이 영상은 ${isYt ? '유튜브' : '제작기관 누리집'}에 있습니다. 안전이음은 보안 정책상 외부 영상을 페이지 안에 삽입할 수 없어 원본을 새 창으로 엽니다.` : '원본 자료는 제작기관 누리집에서 열립니다. 첨부파일은 원본 페이지에서 내려받아 주세요.'}</p></div>
      <a class="btn big" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">원본 ${m.type === '동영상' ? '영상' : '자료'} 새 창으로 열기 ↗</a>
    </section>
    <section class="pn"><h2>자료 정보</h2>
      <table class="kv stack"><tbody>
        <tr><th>자료 ID</th><td>${esc(m.id)}</td></tr>
        <tr><th>안전교육 영역</th><td>${tag(m)}</td></tr>
        <tr><th>세부 교육 주제</th><td>${esc(m.topic || '—')}</td></tr>
        <tr><th>자료 유형</th><td>${esc(m.type)}</td></tr>
        <tr><th>대상 연령</th><td>${esc(m.age)}</td></tr>
        <tr><th>제작기관·출처</th><td>${esc(m.org)}</td></tr>
        <tr><th>원본 자료 URL</th><td class="url">${esc(m.url)}${m.overridden ? ' <span class="self">교사 수정</span>' : ''}</td></tr>
        <tr><th>링크 확인일</th><td>${esc(m.checked)} · ${m.check === 'page' ? '원본 페이지 열람 확인' : m.check === 'teacher' ? '교사 등록' : '검색 결과의 제목·주소 대조'}</td></tr>
        ${m.terms ? `<tr><th>이용 조건</th><td>${esc(m.terms)}</td></tr>` : ''}
      </tbody></table>
    </section>
    <section class="pn"><h2>연결된 교육활동</h2>
      ${acts.length ? `<ul class="ml">${acts.map(([a, topic]) => `<li><a href="#activity-${slug(a)}">${esc(E.ACT[a].name)}</a> <small>${esc(areaName(E.ACT[a].area))} · ${topic ? '주제 일치' : '같은 영역 자료(세부 주제 확인 필요)'}</small></li>`).join('')}</ul>` : '<p class="hint">연결된 교육활동이 없습니다.</p>'}
    </section>
    <section class="pn"><h2>링크 ${m.check === 'teacher' ? '관리' : '수정'}</h2>
      <p class="hint">주소가 바뀌었거나 더 나은 원본이 있으면 고쳐 주세요. 이 브라우저에만 저장됩니다.</p>
      <form class="uf" id="oForm" data-id="${esc(m.id)}" novalidate><div class="fr"><label>원본 자료 주소(URL)<input id="oUrl" type="url" value="${esc(m.url)}" inputmode="url"></label></div>
        <div id="oErr" class="err" role="alert"></div>
        <button type="submit" class="btn sm">링크 저장</button>
        ${m.overridden ? '<button type="button" class="btn o sm" data-reset-url="1">원래 링크로 되돌리기</button>' : ''}
        ${m.check === 'teacher' ? `<button type="button" class="x" data-del-custom="${esc(m.id)}">이 자료 삭제</button>` : ''}
      </form>
    </section>
    <p class="back"><a href="#library">← 자료실로</a> · <a href="#plan">연간 계획표로</a></p>
  </div>`;
}

/* ---------- 교육활동 상세 ---------- */
function whenText(w) { return typeof w === 'number' ? w + '월' : ({ start: '교육 시작 직후', end: '교육 종료 전', beforeSummer: '여름방학 직전', beforeWinter: '겨울방학 직전', '*': '추가·교체용' })[w]; }
function activityHtml(id) {
  const a = E.ACTIVITIES.find(x => slug(x.id) === slug(id));
  if (!a) return notFound('교육활동을 찾을 수 없습니다.');
  const r = linksFor(a.id), g = E.AREA[a.area].group;
  return `<section class="ph" style="background:${UI().colorOf(g)}"><div class="wrap">
    <span class="num"><a href="#plan">연간 안전교육 계획</a> › 교육활동</span><h1 class="t2">${esc(a.name)}</h1>
    <p>${esc(E.AREA[a.area].name)} · ${esc(a.topic)} · 권장 시기 ${whenText(a.when)}</p>
  </div></section>
  <div class="wrap pl">
    <section class="pn"><h2>교육활동 정보</h2>
      <table class="kv stack"><tbody>
        <tr><th>교육활동명</th><td>${esc(a.name)} <span class="self">자체 기획</span></td></tr>
        <tr><th>안전교육 영역</th><td><span class="at" style="--c:${UI().colorOf(g)}">${esc(E.AREA[a.area].name)}</span> ${a.midOk ? `표준안 중분류: ${esc(a.mid)}` : `중분류(공식 명칭 미확인): ${esc(a.mid)}`}</td></tr>
        <tr><th>교육 목표</th><td>${esc(a.goal)}</td></tr>
        <tr><th>주요 교육내용</th><td>${esc(a.content)}${a.drill ? ` <b>(${esc(a.drill)} 대비 훈련)</b>` : ''}</td></tr>
        <tr><th>단위활동</th><td>${a.units}단위활동 · 활동 ID ${esc(a.id)}</td></tr>
      </tbody></table>
    </section>
    <section class="pn"><h2>관련 교육 영상 및 자료</h2>
      ${r.topic.length ? `<div class="mg">${r.topic.map(card).join('')}</div>` : '<p class="need">관련 자료 확인 필요 — 이 활동의 주제와 내용이 일치하는 자료를 아직 확인하지 못했습니다.</p>'}
      ${r.area.length ? `<h3>같은 영역 교사용 자료 <small>세부 주제 포함 여부 확인 필요</small></h3><div class="mg">${r.area.map(card).join('')}</div>` : ''}
      <details class="addm"><summary>이 활동에 자료 직접 연결하기</summary>${addForm(a.id)}</details>
      <p class="hint">찾는 자료가 없으면 <a href="${esc(D.OFFICIAL.search(a.topic))}" target="_blank" rel="noopener noreferrer">학교안전지원시스템에서 “${esc(a.topic)}” 검색 ↗</a></p>
    </section>
    <p class="back"><a href="#plan">← 연간 계획표로</a> · <a href="#library">자료실로</a></p>
  </div>`;
}
const notFound = msg => `<div class="wrap pl"><section class="pn"><h2>${esc(msg)}</h2><p><a href="#library">자료실로 돌아가기</a></p></section></div>`;

/* ---------- 이벤트 ---------- */
let bound = false, rootEl = null, rerender = null;
function mount(el, kind, id) {
  rootEl = el;
  rerender = () => { el.innerHTML = kind === 'library' ? libraryHtml() : kind === 'material' ? materialHtml(id) : activityHtml(id); if (kind === 'library') { renderList(el); renderMine(el); } };
  rerender();
  if (bound) return; bound = true;
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !rootEl.querySelector('.pl')) return;
    if (b.dataset.area !== undefined && b.classList.contains('acd')) { F.area = F.area === b.dataset.area ? '' : b.dataset.area; renderList(rootEl); rootEl.querySelector('#lFindH').scrollIntoView({ block: 'start' }); }
    else if (b.dataset.type !== undefined && b.classList.contains('tc')) { F.type = b.dataset.type; renderList(rootEl); }
    else if (b.dataset.delCustom) { store().custom = store().custom.filter(m => m.id !== b.dataset.delCustom); persist(); if (rootEl.querySelector('#oForm')) location.hash = '#library'; else rerender(); }
    else if (b.dataset.resetUrl) { const id = rootEl.querySelector('#oForm').dataset.id; delete store().overrides[id]; persist(); rerender(); }
  });
  el.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'lQ') { F.q = t.value; renderList(rootEl); }
    else if (t.id === 'lOffQ') { const a = rootEl.querySelector('#lOffGo'); a.href = t.value.trim() ? D.OFFICIAL.search(t.value.trim()) : D.OFFICIAL.list; }
  });
  el.addEventListener('change', e => { if (e.target.id === 'lArea') { F.area = e.target.value; renderList(rootEl); } });
  el.addEventListener('submit', e => {
    const f = e.target;
    if (f.id === 'uForm') { e.preventDefault(); submitCustom(f, rerender); }
    else if (f.id === 'oForm') {
      e.preventDefault();
      const url = f.querySelector('#oUrl').value.trim(), id = f.dataset.id;
      if (!okUrl(url)) { f.querySelector('#oErr').textContent = 'https:// 또는 http:// 로 시작하는 주소를 입력해 주세요.'; return; }
      const c = store().custom.find(m => m.id === id);
      if (c) c.url = url; else store().overrides[id] = url;
      persist(); rerender();
    }
    else if (f.id === 'lOff') { e.preventDefault(); rootEl.querySelector('#lOffGo').click(); }
  });
}

window.LibUI = { mount, primaryFor, linksFor, slug };
})();
