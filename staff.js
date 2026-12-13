/* 안전이음 — ⑤ 교직원 안전교육·연수
   데이터는 staff-data.js. 신청·수강·예약은 모두 공식 기관 누리집에서 진행하며, 이 페이지는 아무것도 저장하지 않습니다. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const D = () => window.StaffData;
  // 영역 그림: 첨부 원본(투명 PNG)을 물체별로 나눈 파일. 소품이 같은 크기로 보이도록 배율(s)만 맞춤
  const ICON = { staff: { w: 560, h: 368, s: 1 }, bus: { w: 573, h: 332, s: 1.045 }, aid: { w: 547, h: 384, s: 0.989 } };
  const askify = v => esc(v).replace(/공식 홈페이지 확인 필요/g, '<span class="sf-ask">공식 홈페이지 확인 필요</span>');
  const srcList = arr => `<ul class="sf-src">${arr.map(s => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)} ↗</a></li>`).join('')}</ul>`;

  function course(c) {
    const dl = list => list.map(([k, v]) => `<dt>${k}</dt><dd>${askify(v)}</dd>`).join('');
    const rows = dl([['교육기관', c.org], ['교육 대상', c.who], ['교육시간', c.hours], ['이수 주기', c.cycle], ['온라인·대면 실습', c.mode], ['법정교육 인정', c.legal]]);
    const more = dl([['교육비', c.fee], ['개인·단체 신청', c.apply], ['이수증 발급', c.cert]]);
    const search = c.search ? `<div class="sf-search"><span>검색어</span><code>${esc(c.search)}</code><button type="button" class="sf-copy" data-copy="${esc(c.search)}">복사</button></div>` : '';
    return `<article class="sf-course" id="c-${c.id}">
      <h4>${esc(c.name)}</h4>
      ${c.closed ? `<p class="sf-closed">${esc(c.closed)}</p>` : ''}${c.status ? `<p class="sf-closed">${esc(c.status)}</p>` : ''}
      <dl>${rows}</dl>
      <details class="sf-more"><summary>세부 정보 (교육비·신청 방법·이수증${c.phone ? '·문의 전화' : ''})</summary><dl>${more}${c.phone ? `<dt>문의 전화</dt><dd>${esc(c.phone)}</dd>` : ''}</dl></details>
      ${search}
      <div class="sf-go"><a class="sf-btn" href="${esc(c.link)}" target="_blank" rel="noopener">${c.closed ? '공고 보기' : c.search ? '공식 과정 찾기' : '수강 신청·예약 바로가기'} ↗</a>
        ${c.link2 ? `<a class="sf-btn o" href="${esc(c.link2.u)}" target="_blank" rel="noopener">${esc(c.link2.t)} ↗</a>` : ''}
        ${c.main ? `<a class="sf-btn o" href="${esc(c.main)}" target="_blank" rel="noopener">교육센터 첫 화면 ↗</a>` : ''}</div>
      ${c.linkNote ? `<p class="sf-note">${esc(c.linkNote)}</p>` : ''}
      <details class="sf-srcd"><summary>정보 출처 · 확인일 ${esc(D().CHECKED)}</summary>${srcList(c.src)}</details>
    </article>`;
  }
  const rules = s => `<div class="sf-rules">${s.rules.map(r => `<div class="sf-rule"><span>${esc(r.who)}</span><b>${esc(r.rule)}</b><small>${esc(r.note)}</small></div>`).join('')}</div>`;

  function secStaff(s) {
    const byId = Object.fromEntries(s.courses.map(c => [c.id, c]));
    return `${rules(s)}
      <ul class="sf-det">${s.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
      <details class="sf-srcd"><summary>기준 출처 · 확인일 ${esc(D().CHECKED)}</summary>${srcList(s.ruleSrc)}</details>
      <h3>추천 연수 주제</h3>
      <div class="sf-topics">${s.topics.map(t => `<div class="sf-topic"><b>${esc(t.t)}</b>
        ${t.c.length ? `<ul>${t.c.map(id => `<li><a href="#c-${id}" data-jump="c-${id}">${esc(byId[id].name)}</a> <small>${esc(byId[id].org.startsWith('중앙교육연수원') ? '중앙 · ' + byId[id].hours.split(' ')[0] : byId[id].org === '서울특별시교육청교육연수원' ? '서울 · ' + (/^\d+차시$/.test(byId[id].hours) ? byId[id].hours : '차시 확인 필요') : byId[id].hours.split(' ')[0])}</small></li>`).join('')}</ul>` : ''}
        ${t.note ? `<p>${esc(t.note)}</p>` : ''}${t.search ? `<div class="sf-search"><span>검색어</span><code>${esc(t.search)}</code><button type="button" class="sf-copy" data-copy="${esc(t.search)}">복사</button></div>` : ''}</div>`).join('')}</div>
      <h3>공식 연수기관</h3>
      <div class="sf-orgs">${s.orgs.map(o => `<div class="sf-org"><b>${esc(o.name)}</b><p>${esc(o.how)}</p><p class="sf-note">${esc(o.note)}</p>
        <a class="sf-btn o" href="${esc(o.u)}" target="_blank" rel="noopener">누리집 바로가기 ↗</a></div>`).join('')}</div>
      <p class="sf-info">과정별 직접 신청 주소는 연수원 로그인 뒤에 열려서 확인하지 못했어요. ‘공식 과정 찾기’ 버튼은 각 연수원의 과정 안내 페이지로 연결되니, 카드의 검색어로 과정을 찾아 신청해 주세요.</p>
      <h3>연수 과정</h3>
      <div class="sf-courses">${s.courses.map(course).join('')}</div>`;
  }

  function secBus(s) {
    return `${rules(s)}
      <ul class="sf-det">${s.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
      <details class="sf-srcd"><summary>기준 출처 · 확인일 ${esc(D().CHECKED)}</summary>${srcList(s.ruleSrc)}</details>
      <h3>다음 정기교육 기간 계산기</h3>
      <form class="sf-calc" id="sfCalc" onsubmit="return false">
        <label for="sfLast">마지막 동승보호자 교육 이수일</label>
        <div class="sf-calcrow"><input id="sfLast" type="date" autocomplete="off" required><button type="submit" class="sf-btn">계산하기</button></div>
        <p class="sf-note">입력한 날짜는 저장하지 않아요. 계산은 이 화면 안에서만 하고, 화면을 떠나면 사라져요.</p>
        <div class="sf-result" id="sfResult" aria-live="polite"></div>
      </form>
      <h3>수강 신청</h3>
      <div class="sf-courses one">${s.courses.map(course).join('')}</div>
      <p class="sf-info">운영자·운전자 교육은 이 페이지에서 안내하지 않아요.</p>`;
  }

  function secAid(s) {
    const byId = Object.fromEntries(s.courses.map(c => [c.id, c]));
    return `<div class="sf-std">${s.standards.map(x => `<div class="sf-stdc"><span class="sf-law">${esc(x.law)}</span><p><b>${esc(x.what)}</b></p>
        <div class="sf-split"><div><em>이론</em>${esc(x.theory)}</div><div><em>실습</em>${esc(x.practice)}</div></div><p class="sf-note">${esc(x.note)}</p>${srcList(x.src)}</div>`).join('')}</div>
      <p class="sf-warn">${esc(s.warn)}</p>
      <h3>주요 교육내용</h3><div class="sf-chips">${s.contents.map(c => `<span>${esc(c)}</span>`).join('')}</div>
      <h3>신청 유형</h3>
      <p class="sf-info">실제 운영이 확인된 방법만 실었어요.</p>
      <div class="sf-types">${s.types.map(t => `<div class="sf-type"><b>${esc(t.t)}</b><ul>${t.items.map(([n, id]) => `<li><a href="#c-${id}" data-jump="c-${id}">${esc(n)}</a></li>`).join('')}</ul></div>`).join('')}</div>
      <h3>교육기관 및 예약</h3>
      <p class="sf-info">교육청·소방서·보건소의 공식 예약 페이지를 먼저 실었어요. 모든 심폐소생술 교육이 교직원 법정교육으로 인정되는 것은 아니니, 카드의 ‘법정교육 인정’ 항목을 확인해 주세요.</p>
      <div class="sf-courses">${s.courses.map(course).join('')}</div>`;
  }

  function html() {
    const secs = D().sections;
    return `<section class="ph" style="background:#5E9E86"><div class="wrap"><h1>교직원 안전교육·연수</h1>
      <p>법정 안전교육 이수 기준을 확인하고, 공식 기관의 온라인 연수와 대면 실습교육을 찾아 신청해요.</p></div></section>
      <div class="wrap sf">
        <div class="sf-tabs" role="tablist" aria-label="교육 영역">${secs.map((s, i) => `<button type="button" role="tab" class="sf-tab" id="sft-${s.id}" aria-controls="sfp-${s.id}" aria-selected="${i === 0}" data-sec="${s.id}" style="--bg:${s.bg};--ac:${s.accent}">
          <span class="sf-ti"><img src="img/staff/${s.icon}.png" alt="" width="${ICON[s.icon].w}" height="${ICON[s.icon].h}" style="--w:${ICON[s.icon].w};--s:${ICON[s.icon].s}"></span><b>${esc(s.title)}</b></button>`).join('')}</div>
        ${secs.map((s, i) => `<section class="sf-panel" role="tabpanel" id="sfp-${s.id}" aria-labelledby="sft-${s.id}" style="--bg:${s.bg};--ac:${s.accent}" ${i ? 'hidden' : ''}>
          <h2>${esc(s.title)}</h2><p class="sf-lead">${esc(s.lead)}</p>
          ${s.id === 'staff' ? secStaff(s) : s.id === 'bus' ? secBus(s) : secAid(s)}</section>`).join('')}
        <div class="sf-foot"><p><b>신청·수강·예약은 모두 공식 교육기관에서 진행해요.</b> 안전이음은 회원가입, 교직원별 이수 관리, 이수증 업로드, 자체 연수·예약을 제공하지 않아요.</p>
          <p>모든 정보는 ${esc(D().CHECKED)}에 공식 누리집과 법령 자료로 확인했어요. 일정·운영 방식은 바뀔 수 있으니 신청 전에 기관 공지를 꼭 확인해 주세요.</p></div>
      </div>`;
  }

  /* 도로교통법 시행령 제31조의2제2항: 직전 교육일부터 기산(초일 포함)하여 2년이 되는 날이 속하는 해의 1. 1. ~ 12. 31. */
  function nextPeriod(ymd, today) {
    const [y, m, d] = ymd.split('-').map(Number);
    if (!y || !m || !d) return null;
    const last = new Date(Date.UTC(y, m - 1, d));
    if (last.getUTCFullYear() !== y || last.getUTCMonth() !== m - 1) return null;
    // 2년 뒤 같은 날(없으면 그 달 말일) 하루 전 = 2년이 되는 날
    const ty = y + 2, dim = new Date(Date.UTC(ty, m, 0)).getUTCDate();
    const same = new Date(Date.UTC(ty, m - 1, Math.min(d, dim)));
    const due = new Date(same.getTime() - 864e5);
    const year = due.getUTCFullYear();
    const t = today || new Date(), tY = t.getFullYear(), tStr = `${tY}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
    const fmt = x => `${x.getUTCFullYear()}. ${x.getUTCMonth() + 1}. ${x.getUTCDate()}.`;
    return { future: ymd > tStr, due: fmt(due), year, naive: fmt(same), jan1: m === 1 && d === 1, status: tY < year ? 'before' : tY === year ? 'now' : 'over' };
  }

  function mount(app) {
    app.innerHTML = html();
    const tabs = [...app.querySelectorAll('.sf-tab')];
    const show = id => {
      tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.sec === id));
      app.querySelectorAll('.sf-panel').forEach(p => { p.hidden = p.id !== 'sfp-' + id; });
    };
    app.querySelector('.sf-tabs').addEventListener('click', e => { const b = e.target.closest('.sf-tab'); if (b) show(b.dataset.sec); });
    app.querySelector('.sf-tabs').addEventListener('keydown', e => {
      const i = tabs.indexOf(document.activeElement); if (i < 0) return;
      const j = e.key === 'ArrowRight' ? (i + 1) % 3 : e.key === 'ArrowLeft' ? (i + 2) % 3 : -1;
      if (j >= 0) { e.preventDefault(); tabs[j].focus(); show(tabs[j].dataset.sec); }
    });
    app.addEventListener('click', e => {
      const j = e.target.closest('[data-jump]');
      if (j) { e.preventDefault(); const el = app.querySelector('#' + j.dataset.jump); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1400); } return; }
      const c = e.target.closest('.sf-copy');
      if (c) {
        const done = ok => { c.textContent = ok ? '복사됨' : '선택됨'; setTimeout(() => { c.textContent = '복사'; }, 1500); };
        try { navigator.clipboard.writeText(c.dataset.copy).then(() => done(true), () => { selectCode(c); done(false); }); } catch (_) { selectCode(c); done(false); }
      }
    });
    const selectCode = c => { const code = c.previousElementSibling; const r = document.createRange(); r.selectNodeContents(code); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };
    const form = app.querySelector('#sfCalc');
    if (form) {
      const inp = form.querySelector('#sfLast'), out = form.querySelector('#sfResult');
      const now = new Date(); inp.max = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      form.addEventListener('submit', () => {
        const r = inp.value ? nextPeriod(inp.value) : null;
        if (!r) { out.innerHTML = '<p class="sf-err">이수일을 선택해 주세요.</p>'; return; }
        if (r.future) { out.innerHTML = '<p class="sf-err">오늘 이후 날짜는 이수일로 계산할 수 없어요.</p>'; return; }
        const st = { before: `아직 기간 전이에요. ${r.year}년 1월 1일부터 받을 수 있어요.`, now: `올해가 정기교육 기간이에요. ${r.year}년 12월 31일까지 꼭 받아 주세요.`, over: `정기교육 기간(${r.year}년)이 지났어요. 계속 동승하려면 지금 바로 공단 교육센터에 문의해 주세요.` }[r.status];
        out.innerHTML = `<div class="sf-res ${r.status}"><span>다음 정기교육 대상 연도</span><b>${r.year}년</b><span>교육 기간</span><b>${r.year}. 1. 1. ~ ${r.year}. 12. 31.</b><p>${st}</p></div>
          <p class="sf-note">계산 근거: 도로교통법 시행령 제31조의2제2항 — 직전 교육일부터 기산하여 2년이 되는 날(${r.due})이 속하는 해의 1월 1일부터 12월 31일까지. 단순히 2년을 더한 날짜(${r.naive})까지가 아니라 그해 전체가 교육 기간이에요.</p>
          ${r.jan1 ? '<p class="sf-note">1월 1일에 이수했다면 ‘2년이 되는 날’이 전년도 12월 31일이 되어 기간이 한 해 앞당겨져요. 날짜 계산이 애매하면 공단 교육센터에 꼭 확인해 주세요.</p>' : ''}
          <p class="sf-note">정확한 차기 교육 기간은 안전교육 확인증의 ‘차기 교육기간’ 칸으로도 확인할 수 있어요.</p>`;
      });
    }
  }

  window.StaffUI = { mount, html, nextPeriod };
})();
