/* 안전이음 — ④ 안전체험학습 지도
   서울 25개 자치구 경계(seoul-map-data.js)와 기관 데이터(map-data.js)로 그리는 SVG 지도입니다. 외부 지도 API를 쓰지 않습니다.
   마커·이름표는 화면 좌표의 HTML로 올려서 확대해도 크기는 그대로, 위치는 위도·경도 그대로 따라갑니다. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const COS = Math.cos(37.55 * Math.PI / 180);
  const P = (lon, lat) => [(lon - 126.7) * COS * 1000, (37.75 - lat) * 1000]; // 1단위 ≈ 88m (경도)·111m (위도)×… 등거리 원통도법
  const AREA_NAME = { life: '생활안전', traffic: '교통안전', violence: '폭력예방 및 신변보호', addiction: '약물 및 사이버 중독 예방', disaster: '재난안전', job: '직업안전', aid: '응급처치' };
  const FILLS = ['#CFE3C4', '#EDE1C6', '#DCEAC8', '#E5D7BE', '#D3E6D8'];
  const MOUNTAINS = [ // 정상 좌표(위도, 경도) — 지형 표시용
    { n: '북한산', lat: 37.6588, lng: 126.9779 }, { n: '관악산', lat: 37.4453, lng: 126.9639 }, { n: '남산', lat: 37.5509, lng: 126.9882 }
  ];
  const LONG = { koroad: '한국도로교통공단<br>교통안전교육센터', metro: '서울교통공사<br>시민안전체험·홍보관', poli: '로보카폴리<br>어린이교통공원' };
  let G = null;
  const PERMS = (() => { let a = 7; const rnd = () => (a = (a * 16807) % 2147483647) / 2147483647, out = [];
    for (let k = 0; k < 60; k++) { const p = [...Array(12).keys()]; for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } out.push(p); } return out; })();

  function prep() {
    if (G) return G;
    const S = window.SeoulMapData;
    const gu = S.gu.map(g => {
      const rings = g.rings.map(r => r.map(([a, b]) => P(a, b)));
      const all = rings.flat();
      const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
      return { name: g.name, rings, label: P(g.label[0], g.label[1]),
        bb: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)],
        d: rings.map(r => 'M' + r.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z').join('') };
    });
    // 이웃한 구끼리 다른 색이 되도록 간단한 그리디 색칠
    const near = (A, B) => {
      if (A.bb[0] > B.bb[2] + 2 || B.bb[0] > A.bb[2] + 2 || A.bb[1] > B.bb[3] + 2 || B.bb[1] > A.bb[3] + 2) return false;
      let n = 0; const pa = A.rings.flat(), pb = B.rings.flat();
      for (const p of pa) for (const q of pb) if (Math.abs(p[0] - q[0]) < 1.2 && Math.abs(p[1] - q[1]) < 1.2) { if (++n > 3) return true; break; }
      return false;
    };
    gu.forEach((g, i) => {
      const used = new Set(gu.slice(0, i).filter(h => near(g, h)).map(h => h.c));
      g.c = FILLS.findIndex((_, k) => !used.has(k)); if (g.c < 0) g.c = i % FILLS.length;
    });
    const xs = gu.map(g => g.bb), b = [Math.min(...xs.map(v => v[0])), Math.min(...xs.map(v => v[1])), Math.max(...xs.map(v => v[2])), Math.max(...xs.map(v => v[3]))];
    const river = S.river.map(([a, c]) => P(a, c));
    // ‘한강’ 이름은 동작대교 부근 강 위에
    let hi = 0, best = 1e9; S.river.forEach(([a], i) => { const d = Math.abs(a - 126.955); if (d < best) { best = d; hi = i; } });
    G = { gu, b, river, han: river[hi], inst: window.SafetyMapData.institutions.map(x => Object.assign({ p: P(x.lng, x.lat) }, x)) };
    return G;
  }

  /* ---------- 카드 ---------- */
  const ASK = () => window.SafetyMapData.ASK;
  const val = v => (!v || v === ASK()) ? `<span class="mp-ask">${ASK()}</span>` : esc(v);
  function groupTxt(x) {
    const k = x.group.ok === true ? ['ok', '가능'] : x.group.ok === 'limited' ? ['lim', '소규모 가능'] : ['ask', ASK()];
    return `<span class="mp-gp ${k[0]}">${k[1]}</span> ${x.group.ok == null ? '' : esc(x.group.text.replace(/^(가능|소규모만 가능) — /, ''))}`;
  }
  function cardHTML(x) {
    const D = window.SafetyMapData;
    const progs = `<ul class="mp-progs">${x.programs.map(p => `<li><b>${esc(p.name)}</b>${p.src ? `<small class="mp-src">${esc(p.src)} 안내</small>` : ''}<p>${esc(p.content)}</p>
      <p class="mp-pm">${[['대상', p.age], ['시간', p.time], ['인원', p.people], ['회차', p.schedule]].map(([k, v]) => `<span><em>${k}</em> ${val(v)}</span>`).join('')}</p></li>`).join('')}</ul>`;
    const rows = [
      ['기관 소개', esc(x.intro)], ['주소', esc(x.addr)], ['체험 대상 연령', val(x.ageText)], ['주요 체험 프로그램', progs],
      ['체험 소요시간', val(x.duration)], ['체험 가능 인원', val(x.capacity)], ['체험 비용', val(x.fee)],
      ['운영시간 및 휴관일', `${val(x.hours)}<br><span class="mp-sub">휴관 ${val(x.closed)}</span>`],
      ['유치원 단체 체험', groupTxt(x)], ['누리과정 연계', x.nuri.map(esc).join('<br>')], ['문의 전화', esc(x.phone)],
      ['정보 출처 및 확인일', `확인일 ${esc(x.checked)} · 방문 전 기관에 최신 운영 정보를 확인해 주세요.<ul class="mp-srcl">${x.sources.map(s => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)} ↗</a></li>`).join('')}<li>지도 위치: ${esc(x.coordSrc)}</li></ul>`]
    ].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
    return `<div class="mp-chead"><img src="img/map/${x.icon}-clay.png" alt="" width="${CLAY[x.icon][0]}" height="${CLAY[x.icon][1]}"><div><span class="mp-gu">${esc(x.gu)}</span><h2 id="mpTitle">${esc(x.name)}</h2></div>
      <button class="mp-x" data-mp="close" aria-label="설명 카드 닫고 전체 지도 보기">✕</button></div>
      <div class="mp-cbody"><dl class="mp-facts">${rows}</dl></div>
      <div class="mp-cfoot"><div class="mp-btns"><a class="mp-b" href="${esc(x.links.home)}" target="_blank" rel="noopener">공식 홈페이지 ↗</a>
        <a class="mp-b rs" href="${esc(x.links.reserve)}" target="_blank" rel="noopener">체험 예약하기 ↗</a>
        <a class="mp-b" href="${esc(D.dirUrl(x))}" target="_blank" rel="noopener">길찾기 ↗</a></div>
        ${x.links.reserveNote ? `<p class="mp-note">${esc(x.links.reserveNote)}</p>` : ''}</div>`;
  }

  /* ---------- 페이지 ---------- */
  function html() {
    const g = prep();
    return `<div class="wrap mp"><div class="mp-head"><h1>안전체험학습 지도</h1><p>서울 곳곳에서 만나는 안전교육! 지도 속 안전체험기관을 선택해 보세요.</p></div>
        <div class="mp-view" id="mpView">
          <svg class="mp-svg" id="mpSvg" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
            <defs><filter id="mpSh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#8a7357" flood-opacity=".28"/></filter></defs>
            <g filter="url(#mpSh)"><path class="mp-seoul" d="${g.gu.map(x => x.d).join('')}"/></g>
            <g class="mp-gus">${g.gu.map((x, i) => `<path data-gu="${x.name}" d="${x.d}" fill="${FILLS[x.c]}"/>`).join('')}</g>
            <polyline class="mp-han" points="${g.river.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}"/>
            <polyline class="mp-han2" points="${g.river.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}"/>
          </svg>
          <svg class="mp-lines" id="mpLines" aria-hidden="true"></svg>
          <div class="mp-txt" id="mpTxt" aria-hidden="true">${g.gu.map(x => `<span class="mp-gl" data-gl="${x.name}">${x.name}</span>`).join('')}
            ${MOUNTAINS.map(m => `<span class="mp-mt" data-mt="${m.n}"><i></i>${m.n}</span>`).join('')}<span class="mp-hl">한강</span></div>
          <div class="mp-mks" id="mpMks">${g.inst.map(x => `<button type="button" class="mp-mk" data-id="${x.id}" aria-label="${esc(x.name)} (${esc(x.gu)}) 설명 보기">
            <img src="img/map/${x.icon}-clay.png" alt="" width="${CLAY[x.icon][0]}" height="${CLAY[x.icon][1]}" draggable="false"><span class="mp-nm">${LONG[x.id] || esc(x.name)}</span></button>`).join('')}</div>
          <div class="mp-zoom" role="group" aria-label="지도 확대·축소">
            <button type="button" data-mp="in" aria-label="확대">＋</button><button type="button" data-mp="out" aria-label="축소">－</button><button type="button" data-mp="fit" aria-label="서울 전체 지도 보기" class="fit">전체</button></div>
          <div class="mp-card" id="mpCard" role="dialog" aria-labelledby="mpTitle" hidden></div>
        </div>
        <div class="mp-foot">
          <p class="mp-warn"><b>방문 전 확인해 주세요.</b> 운영 시간·회차·예약 방법은 바뀔 수 있어요. 방문 전 기관에 최신 운영 정보를 꼭 확인해 주세요.</p>
          <ul>
            <li>기관 정보: 서울특별시교육청 「서울 영유아 체험 지도」(2026. 11.) 안전 영역을 먼저 확인하고, 각 기관 공식 누리집으로 보완했어요. 광나루안전체험관은 책자에 없어 서울시·한국관광공사 자료로 따로 확인했어요. 확인일 ${esc(window.SafetyMapData.CHECKED)}.</li>
            <li>대상 연령은 기관 자료에 적힌 나이 그대로예요(만 나이·연 나이 표기가 기관마다 달라요). 확인되지 않은 정보는 ‘공식 홈페이지 확인 필요’로 표시했어요.</li>
            <li>자치구 경계: 통계청 행정구역 경계(2013, <a href="https://github.com/southkorea/seoul-maps" target="_blank" rel="noopener">southkorea/seoul-maps</a>)를 단순화해 그렸어요. 한강은 강 남북 자치구의 경계선을 따라 그렸어요. 기관 아이콘은 이해를 돕는 클레이 그림이며 실제 기관의 모습이 아니에요.</li>
          </ul>
        </div>
      </div>`;
  }

  // 기관 클레이 아이콘: [가로, 세로, 보이는 크기 맞춤 배율]
  const CLAY = {"poli":[300,211,1.02],"seongdong":[300,207,1],"gwangnaru":[300,239,.98],"mokdong":[300,193,1.04],"guro":[300,220,.94],"boramae":[300,233,.99],"metro":[300,187,1],"koroad":[300,223,1.15],"songpa":[300,189,.99]};

  function mount(app) {
    app.innerHTML = html();
    const g = prep();
    const $ = id => app.querySelector('#' + id);
    const view = $('mpView'), svg = $('mpSvg'), mks = $('mpMks'), card = $('mpCard'), lines = $('mpLines'), txt = $('mpTxt');
    const mkEl = {}; mks.querySelectorAll('.mp-mk').forEach(b => { mkEl[b.dataset.id] = b; });
    const byId = Object.fromEntries(g.inst.map(x => [x.id, x]));
    const st = { cx: (g.b[0] + g.b[2]) / 2, cy: (g.b[1] + g.b[3]) / 2, z: 1, sel: null, q: '', gu: '', age: '', areas: new Set() };
    let W = 0, H = 0, s0 = 1, raf = 0, anim = 0;
    const scale = () => s0 * st.z;
    const toScr = p => [(p[0] - st.cx) * scale() + W / 2, (p[1] - st.cy) * scale() + H / 2];
    const sheet = () => W < 760 || innerWidth < 760;
    const msize = () => W < 560 ? 38 : W < 900 ? 54 : 66;

    function measure() {
      W = view.clientWidth; H = view.clientHeight;
      s0 = Math.min(W / (g.b[2] - g.b[0]), H / (g.b[3] - g.b[1])) * .92;
      view.style.setProperty('--m', msize() + 'px');
      view.classList.toggle('sm', W < 560);
    }
    function clamp() {
      st.z = Math.max(1, Math.min(7, st.z));
      const hw = W / 2 / scale(), hh = H / 2 / scale();
      const [x0, y0, x1, y1] = g.b;
      const sl = st.sel && !sheet() ? hw * .7 : 0; // 카드가 열려 있으면 지도를 옆으로 조금 더 밀 수 있어요
      st.cx = (x1 - x0) < 2 * hw ? Math.max(x1 - hw - sl, Math.min(x0 + hw + sl, st.cx)) : Math.max(x0 + hw * .35, Math.min(x1 - hw * .35, st.cx));
      st.cy = (y1 - y0) < 2 * hh ? Math.max(y1 - hh, Math.min(y0 + hh, st.cy)) : Math.max(y0 + hh * .35, Math.min(y1 - hh * .35, st.cy));
    }
    const match = x => (!st.q || (x.name + x.gu).replace(/\s/g, '').includes(st.q)) && (!st.gu || x.gu === st.gu)
      && (!st.age || ((x.ageMin == null || x.ageMin <= +st.age) && (x.ageMax == null || x.ageMax >= +st.age)))
      && (!st.areas.size || x.areas.some(a => st.areas.has(a)));

    /* 이름표 자리 잡기: 아이콘·다른 이름표와 겹치지 않는 자리를 차례로 찾고, 멀리 놓이면 안내선을 그어요 */
    const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
    const area = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
    function render() {
      raf = 0;
      if (!view.isConnected || !W || !H) return;
      const k = scale(), m = msize();
      svg.setAttribute('viewBox', [st.cx - W / 2 / k, st.cy - H / 2 / k, W / k, H / k].map(v => v.toFixed(2)).join(' '));
      lines.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const icons = [], placed = [], lineSvg = [];
      const vis = g.inst.map(x => {
        const [sx, sy] = toScr(x.p), on = match(x), el = mkEl[x.id];
        el.classList.toggle('off', !on); el.classList.toggle('sel', st.sel === x.id);
        const mm = st.sel === x.id ? m * 1.22 : on ? m : m * .8;
        const c = CLAY[x.icon], f = Math.min(mm * 1.3 / c[0], mm / c[1]) * c[2], iw = c[0] * f, ih = c[1] * f;
        const bx = sx - iw / 2, by = sy + mm * .12 - ih; // 그림 밑면이 기관 위치에 오도록 놓아요
        el.style.transform = `translate(${bx.toFixed(1)}px,${by.toFixed(1)}px)`;
        el.style.setProperty('--w', iw.toFixed(1) + 'px'); el.style.setProperty('--h', ih.toFixed(1) + 'px');
        const r = [bx + iw * .04, by + ih * .04, bx + iw * .96, by + ih]; // 아이콘 그림 영역
        const out = sx < -m || sx > W + m || sy < -m || sy > H + m * 2;
        el.hidden = out;
        if (!out) icons.push(r);
        return { x, sx, sy, r, on, el, mm, out, bx, by, ih };
      });
      const order = vis.filter(v => !v.out).sort((a, b) => (b.x.id === st.sel) - (a.x.id === st.sel) || b.on - a.on || a.sy - b.sy);
      // 여러 순서로 놓아 보고 겹침·헷갈림 점수가 가장 낮은 배치를 골라요
      const labs = order.filter(v => {
        const nm = v.el.querySelector('.mp-nm'); v.nm = nm;
        if (!v.on && v.x.id !== st.sel) { nm.hidden = true; return false; }
        nm.hidden = false; v.w = nm.offsetWidth; v.h = nm.offsetHeight; return true;
      });
      const dd = (R, o) => Math.hypot(Math.max(R[0] - (o[0] + o[2]) / 2, 0, (o[0] + o[2]) / 2 - R[2]), Math.max(R[1] - (o[1] + o[3]) / 2, 0, (o[1] + o[3]) / 2 - R[3]));
      const cands = v => {
        const { w, h } = v, [l, t, rr, bb] = v.r, cy = (t + bb) / 2, gap = 3;
        return [
          [v.sx - w / 2, bb + gap, 0], [v.sx - w / 2, t - h - gap, 0], [rr + gap, cy - h / 2, 0], [l - gap - w, cy - h / 2, 0],
          [rr - 6, bb + gap, 0], [l + 6 - w, bb + gap, 0], [rr - 6, t - h - gap, 0], [l + 6 - w, t - h - gap, 0],
          [v.sx - w / 2, bb + 24, 1], [v.sx - w / 2, t - h - 24, 1], [rr + 24, cy - h / 2, 1], [l - 24 - w, cy - h / 2, 1],
          [rr + 16, bb + 16, 1], [l - 16 - w, bb + 16, 1], [rr + 16, t - h - 16, 1], [l - 16 - w, t - h - 16, 1],
          [v.sx - w / 2, bb + 46, 1], [v.sx - w / 2, t - h - 46, 1]];
      };
      const zone = [W - 64, 0, W, 170]; // 확대·축소 버튼 자리
      const tryOrder = ord => {
        const placed = [], res = new Map(); let total = 0;
        for (const v of ord) {
          let best = null, bs = 1e12;
          for (const [x, y, far] of cands(v)) {
            const R = [x, y, x + v.w, y + v.h];
            let sc = area(R, [4, 4, W - 4, H - 4]) < v.w * v.h - 1 ? 5e5 : 0;
            sc += area(R, zone) * 30;
            for (const o of icons) sc += area(R, o) * 50;
            for (const o of placed) sc += area(R, o) * 20;
            const own = dd(R, v.r);
            for (const o of icons) if (o !== v.r) { if (hit([R[0] - 6, R[1] - 6, R[2] + 6, R[3] + 6], o)) sc += 400; if (dd(R, o) < own + 4) sc += 900; }
            sc += far * 30;
            if (sc < bs) { bs = sc; best = [x, y, far]; if (sc === 0) break; }
          }
          total += bs; res.set(v, best); placed.push([best[0] - 2, best[1] - 2, best[0] + v.w + 2, best[1] + v.h + 2]);
        }
        return { total, res, placed };
      };
      let win = tryOrder(labs);
      for (let r = 0; r < PERMS.length && win.total > 0; r++) {
        const ord = PERMS[r].filter(i => i < labs.length).map(i => labs[i]);
        if (st.sel) { const si = ord.findIndex(v => v.x.id === st.sel); if (si > 0) ord.unshift(ord.splice(si, 1)[0]); }
        const t = tryOrder(ord); if (t.total < win.total) win = t;
      }
      placed.push(...win.placed);
      for (const v of labs) {
        const [x, y, far] = win.res.get(v);
        v.nm.style.transform = `translate(${(x - v.bx).toFixed(1)}px,${(y - v.by).toFixed(1)}px)`;
        if (far) {
          const cy = v.by + v.ih / 2, tx = Math.max(x, Math.min(x + v.w, v.sx)), ty = Math.max(y, Math.min(y + v.h, cy));
          lineSvg.push(`<line x1="${v.sx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}"/>`);
        }
      }
      lines.innerHTML = lineSvg.join('');
      // 자치구·산·한강 이름: 기관 아이콘·이름표를 피해서, 자리가 없으면 흐리게
      const busy = icons.concat(placed);
      const putText = (el, p, cand) => {
        const [sx, sy] = toScr(p), w = el.offsetWidth, h = el.offsetHeight;
        let ok = null;
        for (const [dx, dy] of cand) { const R = [sx + dx - w / 2, sy + dy - h / 2, sx + dx + w / 2, sy + dy + h / 2]; if (!busy.some(o => hit(R, o))) { ok = [dx, dy]; busy.push(R); break; } }
        const [dx, dy] = ok || cand[0];
        el.style.transform = `translate(${(sx + dx - w / 2).toFixed(1)}px,${(sy + dy - h / 2).toFixed(1)}px)`;
        el.classList.toggle('dim', !ok);
      };
      putText(txt.querySelector('.mp-hl'), g.han, [[0, 0], [-40, 6], [40, -6], [-80, 8]]);
      MOUNTAINS.forEach(mt => putText(txt.querySelector(`[data-mt="${mt.n}"]`), P(mt.lng, mt.lat), [[0, 0], [0, 14], [0, -14]]));
      g.gu.forEach(x => {
        const el = txt.querySelector(`[data-gl="${x.name}"]`);
        el.classList.toggle('on', x.name === st.gu);
        putText(el, x.label, [[0, 0], [0, 15], [0, -15], [24, 0], [-24, 0], [0, 28], [0, -28]]);
      });
      svg.querySelectorAll('.mp-gus path').forEach(p => p.classList.toggle('on', p.dataset.gu === st.gu || (st.sel && byId[st.sel].gu === p.dataset.gu)));
      view.style.touchAction = st.z > 1.01 ? 'none' : 'pan-y';
      placeCard();
    }
    const draw = () => { if (!raf) raf = requestAnimationFrame(render); };

    function placeCard() {
      if (card.hidden) return;
      if (sheet()) { card.classList.add('sheet'); card.style.left = card.style.top = ''; return; }
      card.classList.remove('sheet');
      const x = byId[st.sel], [sx, sy] = toScr(x.p), m = msize() * 1.6;
      const cw = card.offsetWidth, ch = card.offsetHeight, pad = 12, right = W - 64;
      // 아이콘과 이름표를 모두 비켜서 놓아요
      const vr = view.getBoundingClientRect(), nr = mkEl[x.id].querySelector('.mp-nm').getBoundingClientRect();
      const L = Math.min(sx - m / 2, nr.left - vr.left), Rt = Math.max(sx + m / 2, nr.right - vr.left);
      let left = Rt + 14 + cw <= right ? Rt + 14 : L - 14 - cw >= pad ? L - 14 - cw : null;
      if (left == null) left = Math.max(pad, Math.min(right - cw, Rt + 14));
      const top = Math.max(pad, Math.min(H - ch - pad, sy - m * .5 - ch * .3));
      card.style.left = left.toFixed(0) + 'px'; card.style.top = top.toFixed(0) + 'px';
    }

    /* 부드럽게 이동 */
    function go(cx, cy, z, ms = 380) {
      cancelAnimationFrame(anim);
      const a = { cx: st.cx, cy: st.cy, z: st.z }, t0 = performance.now();
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const step = now => {
        const t = reduce ? 1 : Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - t, 3);
        st.z = a.z * Math.pow(z / a.z, e); st.cx = a.cx + (cx - a.cx) * e; st.cy = a.cy + (cy - a.cy) * e;
        clamp(); render();
        if (t < 1) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    }
    function zoomAt(f, px = W / 2, py = H / 2) {
      cancelAnimationFrame(anim); // 움직이는 중이면 멈추고 바로 확대·축소해요
      const k = scale(), mx = st.cx + (px - W / 2) / k, my = st.cy + (py - H / 2) / k;
      st.z *= f; clamp(); const k2 = scale();
      st.cx = mx - (px - W / 2) / k2; st.cy = my - (py - H / 2) / k2; clamp(); draw();
    }
    const fit = () => go((g.b[0] + g.b[2]) / 2, (g.b[1] + g.b[3]) / 2, 1);

    function select(id, focusCard) {
      st.sel = id;
      if (!id) { card.hidden = true; card.innerHTML = ''; fit(); return; } // 닫으면 서울 전체 지도로 돌아가요
      const x = byId[id];
      card.innerHTML = cardHTML(x); card.hidden = false; card.scrollTop = 0;
      const body = card.querySelector('.mp-cbody'); if (body) body.scrollTop = 0;
      render();
      // 카드를 놓을 자리가 없거나 마커가 화면 밖이면 지도를 살짝 옮겨요
      const [sx, sy] = toScr(x.p), cw = card.offsetWidth, m = msize() * 1.6;
      if (sheet()) {
        const hd = document.querySelector('header'), hh = hd ? hd.offsetHeight : 0, sh = card.offsetHeight;
        const top = view.getBoundingClientRect().top + scrollY - hh - 6;
        scrollTo({ top: Math.max(0, top), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        const visH = Math.max(140, Math.min(H, innerHeight - sh - hh - 6));
        if (sy < m * 1.1 || sy > visH - 16 || sx < m / 2 || sx > W - m / 2) { const k = scale(); go(x.p[0] + (sx < m / 2 || sx > W - m / 2 ? 0 : (sx - W / 2) / k), x.p[1] - (visH * .58 - H / 2) / k, st.z); }
      } else {
        const vr = view.getBoundingClientRect(), nr = mkEl[id].querySelector('.mp-nm').getBoundingClientRect();
        const L = Math.min(sx - m / 2, nr.left - vr.left), Rt = Math.max(sx + m / 2, nr.right - vr.left);
        const fits = Rt + 14 + cw <= W - 64 || L - 14 - cw >= 12;
        if (!fits || sy < m || sy > H - 20) {
          const k = scale(), tl = 12 + (W - 64 - cw - 24) / 2, tr = (cw + 26 + W - 64) / 2; // 카드를 오른쪽/왼쪽에 둘 때 마커 자리
          const tx = Math.abs(tl - sx) <= Math.abs(tr - sx) ? tl : tr;
          go(x.p[0] - (tx - W / 2) / k, x.p[1], st.z);
        }
      }
      if (focusCard) card.querySelector('.mp-x').focus({ preventScroll: true });
    }
    const applyFilter = () => draw();

    /* 입력 */
    view.addEventListener('click', e => {
      if (moved) { moved = false; return; }
      const b = e.target.closest('[data-mp],.mp-mk');
      if (!b) { if (!e.target.closest('.mp-card') && st.sel && !sheet()) { /* 빈 곳을 눌러도 카드는 유지 */ } return; }
      if (b.classList.contains('mp-mk')) { select(b.dataset.id, false); return; }
      ({ close: () => { const id = st.sel; select(null); if (mkEl[id]) mkEl[id].focus({ preventScroll: true }); }, in: () => zoomAt(1.6), out: () => zoomAt(1 / 1.6), fit })[b.dataset.mp]();
    });
    app.addEventListener('keydown', e => { if (e.key === 'Escape' && st.sel) { const id = st.sel; select(null); mkEl[id].focus({ preventScroll: true }); } });

    // 끌어서 이동 · 두 손가락 확대 · 휠 확대
    const pts = new Map(); let moved = false, start = null;
    view.addEventListener('pointerdown', e => {
      if (e.target.closest('.mp-card,.mp-zoom') || e.button > 0) return;
      cancelAnimationFrame(anim);
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      start = { cx: st.cx, cy: st.cy, z: st.z, pts: new Map(pts), d: 0 };
      if (pts.size === 2) { const [a, b] = [...pts.values()]; start.d = Math.hypot(a[0] - b[0], a[1] - b[1]); start.m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
    });
    view.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      const r = view.getBoundingClientRect();
      if (pts.size === 1) {
        const p0 = start.pts.get(e.pointerId); if (!p0) return;
        const dx = e.clientX - p0[0], dy = e.clientY - p0[1];
        if (!moved && Math.hypot(dx, dy) < 6) return;
        if (!moved && st.z <= 1.01 && e.pointerType === 'touch') return; // 전체 지도에서는 한 손가락으로 페이지를 넘겨요
        if (!moved) { moved = true; try { view.setPointerCapture(e.pointerId); } catch (_) {} view.classList.add('drag'); }
        st.cx = start.cx - dx / scale(); st.cy = start.cy - dy / scale(); clamp(); draw();
      } else if (pts.size === 2 && start.d) {
        const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        moved = true;
        const k0 = s0 * start.z, mx = start.cx + (start.m[0] - r.left - W / 2) / k0, my = start.cy + (start.m[1] - r.top - H / 2) / k0;
        st.z = start.z * d / start.d; clamp(); const k = scale();
        st.cx = mx - (mid[0] - r.left - W / 2) / k; st.cy = my - (mid[1] - r.top - H / 2) / k; clamp(); draw();
      }
    });
    const up = e => {
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId); view.classList.remove('drag');
      start = { cx: st.cx, cy: st.cy, z: st.z, pts: new Map(pts), d: 0 };
      if (!moved) return;
      setTimeout(() => { moved = false; }, 0); // 끌고 난 뒤의 클릭 한 번만 무시해요
    };
    view.addEventListener('pointerup', up); view.addEventListener('pointercancel', e => { up(e); moved = false; });
    view.addEventListener('wheel', e => {
      if (e.target.closest('.mp-card')) return;
      e.preventDefault(); const r = view.getBoundingClientRect();
      zoomAt(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0018)), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });

    const ro = new ResizeObserver(() => {
      if (!view.isConnected) { ro.disconnect(); cancelAnimationFrame(anim); cancelAnimationFrame(raf); return; } // 다른 메뉴로 가면 멈춰요
      measure(); if (W > 0 && H > 0) { clamp(); render(); }
    });
    ro.observe(view);
    measure(); clamp(); applyFilter(); render();
    MapUI._st = st; MapUI._toScr = p => toScr(p); MapUI._P = P;
  }

  const MapUI = window.MapUI = { mount, html, P };
})();
