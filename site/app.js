(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  };
  let toastTimer;
  const toast = (m) => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600); };
  const copyText = async (text, ok) => {
    try { await navigator.clipboard.writeText(text); toast(ok); }
    catch { toast('복사하지 못했습니다. 브라우저의 복사 권한을 확인해 주세요.'); }
  };

  /* ---------- 탭 ---------- */
  const TABS = ['route', 'plan', 'air', 'money', 'todo'];
  function showTab(name) {
    if (!TABS.includes(name)) name = 'route';
    TABS.forEach((t) => { $('#view-' + t).hidden = t !== name; $('#tab-' + t).setAttribute('aria-selected', t === name); });
    store.set('tokyo.tab', name);
    if (name === 'route') { map.invalidateSize(); fitDay(); }
    if (name === 'plan') { const p = initPlan(); p.map.invalidateSize(); p.reset(); }
    if (name === 'air') { const a = initAir(); a.map.invalidateSize(); a.render(); }
  }
  document.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { showTab(b.dataset.tab); window.scrollTo(0, 0); }));

  /* ---------- 지도 ---------- */
  const map = L.map('map', { zoomSnap: 0.25, scrollWheelZoom: true });
  map.attributionControl.setPrefix(false);
  // 지명은 한글을 먼저, 없으면 영어, 그것도 없으면 현지 표기로 보여 준다
  const OSM = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
  const KO = ['coalesce', ['get', 'name:ko'], ['get', 'name_en'], ['get', 'name']];
  let styleP = null;
  function addBase(m) {
    const raster = () => L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: OSM }).addTo(m);
    if (!(L.maplibreGL && window.maplibregl && maplibregl.supported?.() !== false)) return raster();
    styleP ||= fetch('https://tiles.openfreemap.org/styles/liberty').then((r) => r.json()).then((style) => {
      style.layers.forEach((l) => { const t = l.layout?.['text-field']; if (t && JSON.stringify(t).includes('"name')) l.layout['text-field'] = KO; });
      return style;
    });
    styleP.then((style) => L.maplibreGL({ style: structuredClone(style), attribution: '<a href="https://openfreemap.org">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/">OpenMapTiles</a> ' + OSM }).addTo(m)).catch(raster);
  }
  addBase(map);
  map.setView([35.75, 140.0], 10);
  const layer = L.layerGroup().addTo(map);
  let day = 0, pins = [], bounds = null;

  const near = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
  function track(mode, from, to) { return slice(mode, PLACES[from].at, PLACES[to].at); }
  function slice(mode, a, b) {
    const r = ROUTES[LINES[mode]?.route || mode];
    if (!r) return [a, b];
    const idx = (p) => r.reduce((best, q, i) => (near(q, p) < near(r[best], p) ? i : best), 0);
    const i = idx(a), j = idx(b);
    const cut = i <= j ? r.slice(i, j + 1) : r.slice(j, i + 1).reverse();
    return [a, ...cut, b];
  }
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fit = (b, max = 16) => map.fitBounds(b, { padding: [44, 44], maxZoom: max, animate: motion });
  const fitDay = () => { if (bounds) fit(bounds); };
  $('#fit').addEventListener('click', () => { select(null); fitDay(); });

  // 겹치는 번호표는 한 장으로 합친다 (예: 3·4·5). 확대하면 다시 나뉜다
  function spread() {
    const groups = [];
    pins.forEach((p) => {
      const pt = map.latLngToLayerPoint(p.at);
      const g = groups.find((x) => Math.abs(x.y - pt.y) < 30 && Math.abs(x.x - pt.x) < 32);
      if (g) g.pins.push(p); else groups.push({ x: pt.x, y: pt.y, pins: [p] });
    });
    groups.forEach((g) => g.pins.forEach((p, i) => {
      const parts = g.pins.flatMap((q) => q.text.split('·'));
      const nums = parts.every((x) => /^\d+$/.test(x)) ? parts.map(Number).sort((x, y) => x - y).join('·') : parts.join('·');
      const html = i ? '' : `<div class="pin${g.pins.some((q) => q.on) ? ' on' : ''}">${nums}</div>`;
      p.marker.setIcon(L.divIcon({ className: '', html, iconSize: i ? [0, 0] : null, iconAnchor: [i ? 0 : 14, i ? 0 : 14] }));
    }));
  }
  map.on('zoomend', spread);
  map.on('zoomend', () => map.getContainer().classList.toggle('far', map.getZoom() < 11.5));

  function select(li) {
    document.querySelectorAll('.line li.on').forEach((n) => n.classList.remove('on'));
    if (li) li.classList.add('on');
    pins.forEach((p) => { p.on = !!li && p.key === li.dataset.key; });
    spread();
  }

  function renderDay(i) {
    if (i === DAYS.length) return renderFood();
    day = i; store.set('tokyo.day', i);
    const d = DAYS[i], list = $('#line');
    [...$('#days').children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    $('#day-title').textContent = d.title;
    list.replaceChildren(); layer.clearLayers(); pins = [];
    const all = []; let no = 0, here = null;

    d.items.forEach((it) => {
      const li = el('li', it.move ? 'move ' + it.move : it.free ? 'free' : 'stop');
      const time = el('div', 'time', it.move ? '' : it.time);
      if (it.est && !it.move) time.append(el('span', 'est', '추정'));
      const rail = el('div', 'rail');
      const body = el(it.free ? 'div' : 'button', 'body');
      if (!it.free) body.type = 'button';

      if (it.move) {
        const line = LINES[it.move], from = here, pts = track(it.move, from, it.to);
        li.style.setProperty('--c', line.color);
        body.append(el('strong', '', `${line.icon} ${line.name}`));
        const meta = el('span', 'meta');
        if (it.dep) meta.append(el('span', '', `${it.dep} → ${it.arr}`));
        meta.append(el('span', '', it.mins + (it.est ? ' (추정)' : '')));
        if (it.fare) meta.append(el('span', '', it.fare));
        body.append(meta);
        if (it.note) body.append(el('span', 'note', it.note));
        const walk = it.move === 'walk';
        if (!walk) L.polyline(pts, { color: '#fff', weight: 9, opacity: 0.9, interactive: false }).addTo(layer);
        const poly = L.polyline(pts, walk ? { color: '#44525c', weight: 4, dashArray: '1 8' } : { color: line.color, weight: 5 }).addTo(layer);
        poly.bindTooltip(line.name, { sticky: true });
        const go = () => { select(li); fit(L.latLngBounds(pts), 17); };
        body.addEventListener('click', go);
        poly.on('click', () => { go(); li.scrollIntoView({ block: 'center', behavior: motion ? 'smooth' : 'auto' }); });
        all.push(...pts); here = it.to;
      } else if (it.stop) {
        here = it.stop; no += 1;
        const p = PLACES[it.stop];
        li.dataset.key = it.stop;
        rail.append(el('span', 'no', no));
        const h = el('strong', '', it.title); body.append(h);
        if (it.tag) body.append(el('span', 'tag', it.tag));
        body.append(el('span', 'place', p.name));
        if (it.note) body.append(el('span', 'note', it.note));
        body.addEventListener('click', () => { select(li); map.setView(p.at, 16, { animate: motion }); });
        const pin = pins.find((x) => x.key === it.stop);
        if (pin) pin.text += '·' + no;
        else {
          const m = L.marker(p.at, { title: p.name, alt: p.name }).addTo(layer);
          m.on('click', () => { select(li); li.scrollIntoView({ block: 'center', behavior: motion ? 'smooth' : 'auto' }); });
          pins.push({ key: it.stop, at: p.at, text: String(no), marker: m, on: false });
        }
        all.push(p.at);
      } else {
        rail.append(el('span', 'no', ''));
        body.append(el('strong', '', it.title));
      }
      const cell = el('div'); cell.append(body);
      if (it.stop) {
        const a = el('a', 'map-link', '구글 지도에서 열기'); const [y, x] = PLACES[it.stop].at;
        a.href = `https://www.google.com/maps/search/?api=1&query=${y},${x}`; a.target = '_blank'; a.rel = 'noopener';
        cell.append(a);
      }
      li.append(time, rail, cell); list.append(li);
    });
    $('#food-head').replaceChildren();
    const box = $('#trains'); box.replaceChildren();
    const tr = d.trains;
    if (tr) {
      const tb = el('table'), hr = el('tr'), tbody = el('tbody'), th = el('thead');
      tr.head.forEach((h) => { const c = el('th', '', h); c.scope = 'col'; hr.append(c); });
      tr.rows.forEach((r, k) => { const row = el('tr', k === tr.main ? 'main' : ''); r.forEach((x) => row.append(el('td', '', x))); tbody.append(row); });
      const a = el('a', '', '게이세이 공식 시간표 열기'); a.href = tr.url; a.target = '_blank'; a.rel = 'noopener';
      th.append(hr); tb.append(th, tbody); box.append(el('h3', '', tr.title), tb, a);
    }
    bounds = L.latLngBounds(all); spread(); fitDay();
  }
  /* ---------- 계획: 숙소(이케부쿠로역)에서 각 지역으로 가는 교통편 ---------- */
  let plan = null;
  function initPlan() {
    if (plan) return plan;
    const m = L.map('map2', { zoomSnap: 0.25, scrollWheelZoom: true });
    m.attributionControl.setPrefix(false); addBase(m);
    m.on('zoomend', () => m.getContainer().classList.toggle('far', m.getZoom() < 11.5));
    const S = PLAN.stations, from = S[PLAN.from].at, home = PLACES.hotel.at, drawn = L.layerGroup().addTo(m);
    L.marker(home, { title: PLACES.hotel.name, alt: PLACES.hotel.name, zIndexOffset: 1000, icon: L.divIcon({ className: '', html: '<div class="pin on">숙소</div>', iconAnchor: [22, 14] }) }).addTo(m);
    const everything = [home, ...PLAN.dests.map((d) => S[d.station].at)];
    const reset = () => { drawn.clearLayers(); document.querySelectorAll('#plan-list .on').forEach((n) => n.classList.remove('on')); m.fitBounds(L.latLngBounds(everything), { padding: [44, 44], animate: motion }); };
    const draw = (opts) => {
      drawn.clearLayers(); const pts = [from], stops = new Set();
      opts.forEach((o) => o.legs.forEach((g) => {
        const a = S[g.from].at, b = S[g.to].at, walk = g.line === 'walk', ln = LINES[g.line];
        const p = walk ? [a, b] : slice(g.line, a, b);
        if (!walk) L.polyline(p, { color: '#fff', weight: 9, opacity: 0.9, interactive: false }).addTo(drawn);
        L.polyline(p, walk ? { color: '#44525c', weight: 4, dashArray: '1 8' } : { color: ln.color, weight: 5 }).bindTooltip(ln.name, { sticky: true }).addTo(drawn);
        pts.push(...p); stops.add(g.from); stops.add(g.to);
      }));
      stops.forEach((k) => L.circleMarker(S[k].at, { radius: 5, color: '#10202b', weight: 2, fillColor: '#fff', fillOpacity: 1 }).bindTooltip(S[k].name, { direction: 'top' }).addTo(drawn));
      m.fitBounds(L.latLngBounds(pts), { padding: [44, 44], maxZoom: 15, animate: motion });
      if (matchMedia('(max-width:860px)').matches) $('#map2').scrollIntoView({ behavior: motion ? 'smooth' : 'auto' });
    };
    const mark = (n) => { document.querySelectorAll('#plan-list .on').forEach((x) => x.classList.remove('on')); n.classList.add('on'); };
    const list = $('#plan-list');
    $('#plan-note').textContent = PLAN.note;
    PLAN.dests.forEach((d) => {
      const st = S[d.station], mins = Math.min(...d.opts.map((o) => o.mins)), fare = Math.min(...d.opts.map((o) => o.fare));
      const many = d.opts.length > 1, sum = `${mins}분${many ? '~' : ''} · ¥${fare.toLocaleString()}${many && new Set(d.opts.map((o) => o.fare)).size > 1 ? '~' : ''}`;
      const card = el('section', 'trip');
      const head = el('button', 'trip-head'); head.type = 'button';
      head.append(el('strong', '', d.name), el('span', 'cost', sum), el('span', 'place', `${st.name}에서 내림${d.tag ? ' · ' + d.tag : ''}`));
      head.addEventListener('click', () => { mark(card); draw(d.opts); });
      const ul = el('ul', 'opts');
      d.opts.forEach((o) => {
        const li = el('li'), b = el('button', 'opt'); b.type = 'button';
        const chips = el('span', 'chips');
        o.legs.forEach((g, k) => {
          if (k) chips.append(el('span', 'via', `${S[g.from].name} ${g.through ? '직통' : g.line === 'walk' ? '하차' : '환승'}`));
          const c = el('span', 'chip', LINES[g.line].short || LINES[g.line].name); c.style.setProperty('--c', LINES[g.line].color); chips.append(c);
        });
        b.append(chips, el('span', 'cost', `${o.mins}분 · ¥${o.fare.toLocaleString()}`), el('span', 'meta', `갈아타기 ${o.transfers}번${o.note ? ' · ' + o.note : ''}`));
        b.addEventListener('click', () => { mark(b); draw([o]); });
        li.append(b); ul.append(li);
      });
      const a = el('a', 'map-link', '구글 지도 길찾기'); a.target = '_blank'; a.rel = 'noopener';
      a.href = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent('Ikebukuro Station')}&destination=${st.at.join(',')}&travelmode=transit`;
      card.append(head, ul, a); list.append(card);
      const mk = L.marker(st.at, { title: d.name, alt: d.name, icon: L.divIcon({ className: '', html: '<div class="dot"></div>', iconSize: [14, 14], iconAnchor: [7, 7] }) }).addTo(m);
      mk.bindTooltip(`<b>${d.name}</b> ${sum}`, { permanent: true, direction: d.dir || 'right', offset: [d.dir === 'left' ? -6 : 6, 0], className: 'dest-tip' });
      mk.on('click', () => { mark(card); draw(d.opts); card.scrollIntoView({ block: 'nearest', behavior: motion ? 'smooth' : 'auto' }); });
    });
    const src = el('a', '', 'Yahoo!路線情報에서 다시 조회'); src.href = PLAN.url; src.target = '_blank'; src.rel = 'noopener'; list.append(src);
    $('#fit2').addEventListener('click', reset);
    plan = { map: m, reset };
    return plan;
  }

  /* ---------- 공항: 나리타 T1·T2 도착층과 역의 시설 ---------- */
  let air = null;
  function initAir() {
    if (air) return air;
    const A = AIRPORT, m = L.map('map3', { zoomSnap: 0.25, scrollWheelZoom: true, maxZoom: 20 });
    m.attributionControl.setPrefix(false); addBase(m);
    const layer3 = L.layerGroup().addTo(m), marks = new Map();
    const st = { t: store.get('tokyo.air.t', 'T1'), f: store.get('tokyo.air.f', '1F'), off: new Set(store.get('tokyo.air.off', [])) };
    if (!A.terminals[st.t]) st.t = 'T1'; if (!A.floors[st.f]) st.f = '1F';
    const seg = (box, items, cur, onPick) => { box.replaceChildren(); items.forEach(([k, label]) => { const b = el('button', '', label); b.type = 'button'; b.setAttribute('aria-pressed', k === cur); b.addEventListener('click', () => onPick(k)); box.append(b); }); };
    const icon = (c, on) => L.divIcon({ className: '', html: `<div class="poi${on ? ' on' : ''}" style="--c:${A.cats[c].color}">${A.cats[c].icon}</div>`, iconSize: [26, 26], iconAnchor: [13, 13] });
    function render() {
      const T = A.terminals[st.t];
      store.set('tokyo.air.t', st.t); store.set('tokyo.air.f', st.f); store.set('tokyo.air.off', [...st.off]);
      seg($('#air-t'), Object.entries(A.terminals).map(([k, v]) => [k, `${v.name} · ${v.who}`]), st.t, (k) => { st.t = k; render(); });
      seg($('#air-f'), Object.entries(A.floors), st.f, (k) => { st.f = k; render(); });
      const ol = $('#air-steps'); ol.replaceChildren(...T.steps.map((x) => el('li', '', x)));
      const link = $('#air-official'); link.href = `https://www.narita-airport.jp/ko/map/?zoom=18&lat=${T.center[0]}&lng=${T.center[1]}&building=${T.building}&floor=${st.f}`;
      link.textContent = `공식 실내 지도에서 ${T.name} ${A.floors[st.f].split(' ')[0]} 보기`;
      const here = A.pois.filter((p) => p.t === st.t && p.f === st.f);
      const chips = $('#air-cats'); chips.replaceChildren();
      Object.entries(A.cats).forEach(([c, v]) => {
        const n = here.filter((p) => p.c === c).length; if (!n) return;
        const b = el('button', 'cat', `${v.icon} ${v.label} ${n}`); b.type = 'button'; b.setAttribute('aria-pressed', !st.off.has(c));
        b.addEventListener('click', () => { st.off.has(c) ? st.off.delete(c) : st.off.add(c); render(); }); chips.append(b);
      });
      layer3.clearLayers(); marks.clear();
      const list = $('#air-list'); list.replaceChildren();
      const shown = here.filter((p) => !st.off.has(p.c));
      Object.keys(A.cats).forEach((c) => {
        const rows = shown.filter((p) => p.c === c); if (!rows.length) return;
        const ul = el('ul', 'poi-list');
        rows.forEach((p) => {
          const mk = L.marker(p.at, { title: p.name, alt: p.name, icon: icon(c) }).bindTooltip(p.name + (p.note ? ` · ${p.note}` : ''), { direction: 'top', offset: [0, -12] }).addTo(layer3);
          const b = el('button', 'poi-row'); b.type = 'button';
          b.append(el('span', 'poi-ic', A.cats[c].icon), el('span', '', p.name)); if (p.note) b.append(el('small', '', p.note));
          const pick = () => { document.querySelectorAll('.poi-row.on').forEach((x) => x.classList.remove('on')); b.classList.add('on'); marks.forEach((v, k) => k.setIcon(icon(v, k === mk))); m.setView(p.at, 19, { animate: motion }); mk.openTooltip(); if (matchMedia('(max-width:860px)').matches) $('#map3').scrollIntoView({ behavior: motion ? 'smooth' : 'auto' }); };
          b.addEventListener('click', pick); mk.on('click', () => { pick(); b.scrollIntoView({ block: 'nearest', behavior: motion ? 'smooth' : 'auto' }); });
          marks.set(mk, c); const li = el('li'); li.append(b); ul.append(li);
        });
        list.append(el('h3', '', A.cats[c].label), ul);
      });
      const pts = (shown.length ? shown : here).map((p) => p.at);
      if (pts.length) m.fitBounds(L.latLngBounds(pts), { padding: [36, 36], maxZoom: 18.5, animate: false }); else m.setView(T.center, 17.5);
    }
    $('#air-note').textContent = A.note;
    $('#fit3').addEventListener('click', render);
    air = { map: m, render };
    return air;
  }

  DAYS.forEach((d, i) => {
    const b = el('button'); b.type = 'button'; b.append(el('b', '', d.label), ` ${d.dow}`);
    b.addEventListener('click', () => renderDay(i)); $('#days').append(b);
  });

  /* ---------- 맛집: 숙소를 기준으로 핀을 찍는다 ---------- */
  const meters = (a, b) => {
    const r = Math.PI / 180, dy = (b[0] - a[0]) * r, dx = (b[1] - a[1]) * r * Math.cos(((a[0] + b[0]) / 2) * r);
    return Math.round(6371000 * Math.hypot(dx, dy));
  };
  const gmap = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  function renderFood() {
    day = DAYS.length; store.set('tokyo.day', day);
    [...$('#days').children].forEach((b, k) => b.setAttribute('aria-pressed', k === day));
    $('#day-title').textContent = '맛집 · 동선 근처';
    const list = $('#line'); list.replaceChildren(); layer.clearLayers(); pins = [];
    let area = store.get('tokyo.food.area', 'all');
    if (area !== 'all' && !FOOD_AREAS[area]) area = 'all';
    // 지역 고르기
    $('#trains').replaceChildren();
    const box = $('#food-head'); box.replaceChildren();
    const chips = el('div', 'cats'); chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', '지역 고르기');
    [['all', { name: '전체' }], ...Object.entries(FOOD_AREAS)].forEach(([k, v]) => {
      const n = k === 'all' ? FOODS.length : FOODS.filter((f) => f.area === k).length;
      if (!n) return;
      const b = el('button', 'cat area', `${v.name} ${n}`); b.type = 'button'; b.setAttribute('aria-pressed', k === area);
      b.addEventListener('click', () => { store.set('tokyo.food.area', k); renderFood(); }); chips.append(b);
    });
    const KINDS = { all: '모든 종류', sushi: '🍣 초밥', meal: '🍜 식사', snack: '🍰 간식' };
    const kindOf = (f) => (f.sushi ? 'sushi' : /간식/.test(f.meal || '') ? 'snack' : 'meal');
    let kind = store.get('tokyo.food.kind', 'all'); if (!KINDS[kind]) kind = 'all';
    const kinds = el('div', 'cats'); kinds.setAttribute('role', 'group'); kinds.setAttribute('aria-label', '종류 고르기');
    Object.entries(KINDS).forEach(([k, v]) => {
      const n = FOODS.filter((f) => (area === 'all' || f.area === area) && (k === 'all' || kindOf(f) === k)).length;
      const b = el('button', 'cat area', `${v} ${n}`); b.type = 'button'; b.setAttribute('aria-pressed', k === kind);
      b.addEventListener('click', () => { store.set('tokyo.food.kind', k); renderFood(); }); kinds.append(b);
    });
    box.append(chips, kinds, el('p', 'hint', FOOD_NOTE));
    const shown = FOODS.filter((f) => (area === 'all' || f.area === area) && (kind === 'all' || kindOf(f) === kind));
    const all = [];
    const link = (cls, text, href) => { const a = el('a', cls, text); a.href = href; a.target = '_blank'; a.rel = 'noopener'; return a; };
    const card = (f) => {
      const c = el('div', 'food-pop');
      c.append(el('strong', '', f.name));
      if (f.ja) c.append(el('span', 'ja', f.ja));
      c.append(el('span', 'kind', [f.cat, f.meal].filter(Boolean).join(' · ')));
      if (f.menu?.length) { const ul = el('ul'); f.menu.forEach((m) => ul.append(el('li', '', m))); c.append(ul); }
      if (f.price) c.append(el('span', 'price', f.price));
      [f.hours, f.reserve, f.queue, f.note].filter(Boolean).forEach((x) => c.append(el('span', 'sub', x)));
      const links = el('span', 'links');
      if (f.tabelog) links.append(link('', `타베로그${f.score ? ' ' + f.score : ''}`, f.tabelog));
      (f.kr || []).forEach((k) => {
        const d = (k.date || '').slice(0, 7).replace('-', '.');
        const a = link('', `${k.type === 'yt' ? '유튜브' : '블로그'}${d ? ' ' + d : ''}`, k.url);
        a.title = `${k.title}${k.author ? ' · ' + k.author : ''}`; links.append(a);
      });
      if (f.url) links.append(link('', '공식 정보', f.url));
      links.append(link('', '구글 지도', gmap(f.q)));
      c.append(links);
      return c;
    };
    if (area === 'all' || area === 'ike' || area === 'hotel') {
      const home = PLACES.hotel.at;
      const m = L.marker(home, { title: PLACES.hotel.name, alt: PLACES.hotel.name }).addTo(layer);
      pins.push({ key: 'hotel', at: home, text: '숙소', marker: m, on: false }); all.push(home);
    }
    shown.forEach((f, i) => {
      const A = FOOD_AREAS[f.area], base = PLACES[A.from].at;
      const d = meters(base, f.at), walk = Math.max(1, Math.round((d * 1.3) / 80));
      const li = el('li', 'stop'); li.dataset.key = f.id;
      const rail = el('div', 'rail'); rail.append(el('span', 'no', i + 1));
      const body = el('button', 'body food'); body.type = 'button';
      const pop = card(f);
      body.append(pop.cloneNode(true));
      body.querySelector('.links')?.remove();
      const ul = body.querySelector('ul'); if (ul) ul.replaceWith(el('span', 'menu', f.menu.join(' · ')));
      body.append(el('span', 'place', `${A.name} · ${PLACES[A.from].name}에서 직선 ${d}m, 걸어서 약 ${walk}분 (추정)`));
      const cell = el('div'); cell.append(body);
      const links = pop.querySelector('.links').cloneNode(true); links.className = 'links map-link'; cell.append(links);
      li.append(el('div', 'time', ''), rail, cell); list.append(li);
      const m = L.marker(f.at, { title: f.name, alt: f.name }).addTo(layer);
      m.bindPopup(pop, { maxWidth: 280, autoPanPadding: [24, 24] });
      m.bindTooltip(`${f.name} · ${f.price || f.cat}`, { direction: 'top', offset: [0, -14] });
      m.on('click', () => { select(li); li.scrollIntoView({ block: 'center', behavior: motion ? 'smooth' : 'auto' }); });
      body.addEventListener('click', () => { select(li); map.setView(f.at, 17, { animate: motion }); m.openPopup(); });
      pins.push({ key: f.id, at: f.at, text: String(i + 1), marker: m, on: false });
      all.push(f.at);
    });
    if (!shown.length) list.append(el('li', 'free', '이 조건에 맞는 곳이 없습니다.'));
    if (!all.length) all.push(PLACES[area === 'all' ? 'hotel' : FOOD_AREAS[area].from].at);
    bounds = L.latLngBounds(all).pad(0.15); spread(); fitDay();
  }
  { const b = el('button'); b.type = 'button'; b.append(el('b', '', '맛집')); b.addEventListener('click', renderFood); $('#days').append(b); }

  /* ---------- 정산 ---------- */
  const CATS = { move: '교통', food: '식비', ticket: '티켓', stay: '숙소', etc: '기타' };
  const PAYERS = { busan: '부산 출발', incheon: '인천 출발', each: '각자' };
  const KEY = 'tokyo.ledger.v1';
  const EXTRA_DATES = ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17'];
  const DATES = [...EXTRA_DATES, ...DAYS.map((d) => d.date)];
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

  // 공유 링크와 저장소에서 온 값은 모두 여기서 검사한다
  function clean(x) {
    if (!x || typeof x !== 'object') return null;
    const amount = Math.round(Number(x.amount));
    if (typeof x.id !== 'string' || !/^[\w-]{1,24}$/.test(x.id)) return null;
    if (!DATES.includes(x.date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(x.time)) return null;
    if (!own(CATS, x.cat) || !own(PAYERS, x.payer) || !(amount >= 0 && amount <= 1e8)) return null;
    return { id: x.id, date: x.date, time: x.time, cat: x.cat, title: String(x.title ?? '').slice(0, 60), amount,
      cur: x.cur === 'KRW' ? 'KRW' : 'JPY', payer: x.payer, paid: !!x.paid, gone: !!x.gone, at: Number(x.at) || 0 };
  }
  const load = (a) => (Array.isArray(a) ? a.map(clean).filter(Boolean) : null);
  const seeds = SEED.map((s) => clean(s));
  // 저장된 기본 항목 중 직접 고치지 않은 것(at 0)은 data.js의 최신 값을 쓰고, data.js에서 빠진 것은 지운다
  let items = load(store.get(KEY, null))?.map((x) => (x.at ? x : seeds.find((s) => s.id === x.id))).filter(Boolean) || seeds;
  // 나중에 data.js에 추가된 기본 항목도 보이게 한다
  items = [...items, ...seeds.filter((s) => !items.some((x) => x.id === s.id))];
  let rate = Number(store.get('tokyo.rate', 820)) || 820;
  const save = () => { if (!store.set(KEY, items)) toast('저장하지 못했습니다. 비공개 모드인지 확인해 주세요.'); };
  const live = () => items.filter((x) => !x.gone).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time) || a.id.localeCompare(b.id));

  const won = (n) => '₩' + Math.round(n).toLocaleString('ko-KR');
  const money = (x) => (x.cur === 'KRW' ? '₩' : '¥') + x.amount.toLocaleString('ko-KR');
  const toWon = (x) => (x.cur === 'KRW' ? x.amount : (x.amount * rate) / 100);

  function totals() {
    let net = 0, per = 0, paid = 0, waiting = 0; // net > 0 이면 인천 출발이 부산 출발에게 보낸다
    live().forEach((x) => {
      const w = toWon(x); per += w / 2;
      if (x.paid) { paid += w / 2; if (x.payer === 'busan') net += w / 2; if (x.payer === 'incheon') net -= w / 2; }
      else waiting += 1;
    });
    return { net: Math.round(net), per, paid, waiting };
  }
  const verdict = (t) => (t.net === 0 ? null : t.net > 0 ? ['인천 출발', '부산 출발'] : ['부산 출발', '인천 출발']);

  function renderMoney() {
    const t = totals(), v = verdict(t), box = $('#result'); box.replaceChildren();
    if (v) {
      box.append(el('p', 'who', `${v[0]} → ${v[1]}에게 보낼 돈`), el('p', 'big', won(Math.abs(t.net))),
        el('p', 'who', `약 ¥${Math.round((Math.abs(t.net) / rate) * 100).toLocaleString('ko-KR')}`));
    } else {
      box.append(el('p', 'big', '보낼 돈 없음'), el('p', 'who', '지출을 눌러 “결제했음”을 체크하면 여기서 계산됩니다.'));
    }
    const dl = el('dl', 'sums');
    [['1인 결제 완료', won(t.paid)], ['1인 전체 예상', won(t.per)], ['결제 전', t.waiting + '건']].forEach(([a, b]) => { const d = el('div'); d.append(el('dt', '', a), el('dd', '', b)); dl.append(d); });
    box.append(dl);

    const wrap = $('#ledger'); wrap.replaceChildren(); const list = live();
    const dayOf = (date) => DAYS.find((d) => d.date === date);
    DATES.forEach((date) => {
      const rows = list.filter((x) => x.date === date), d = dayOf(date);
      if (!d && !rows.length) return;
      const sec = el('section', 'day'), head = el('header');
      head.append(el('h3', '', d ? `${d.label}일 ${d.dow}요일` : `${Number(date.slice(8))}일 (출발 전)`),
        el('span', '', `1인 ${won(rows.reduce((s, x) => s + toWon(x) / 2, 0))}`));
      const ul = el('ul', 'rows');
      rows.forEach((x) => {
        const li = el('li'), b = el('button', 'row'); b.type = 'button';
        const mid = el('span'), sub = el('small', '', `${CATS[x.cat]} · ${x.payer === 'each' ? '각자 결제' : PAYERS[x.payer] + (x.paid ? '이 냄' : '이 낼 예정')} · `);
        sub.append(el('span', x.paid ? 'done' : '', x.paid ? '결제 완료' : '결제 전'));
        mid.append(el('strong', '', x.title || CATS[x.cat]), sub);
        const amt = el('span', 'amt', money(x)); amt.append(el('small', '', `1인 ${won(toWon(x) / 2)}`));
        b.append(el('time', '', x.time), mid, amt); b.addEventListener('click', () => edit(x)); li.append(b); ul.append(li);
      });
      if (!rows.length) ul.append(el('li', 'empty', '아직 지출이 없습니다.'));
      const adds = el('div', 'adds');
      ['food', 'move', 'ticket', 'etc'].forEach((c) => { const b = el('button', '', '+ ' + CATS[c]); b.type = 'button'; b.addEventListener('click', () => edit(null, { date, cat: c })); adds.append(b); });
      sec.append(head, ul, adds); wrap.append(sec);
    });
  }

  const dlg = $('#editor'), form = $('#form'); let editing = null;
  const seg = (box, name, opts) => Object.entries(opts).forEach(([v, t]) => { const l = el('label'), i = el('input'); i.type = 'radio'; i.name = name; i.value = v; i.required = true; l.append(i, el('span', '', t)); $(box).append(l); });
  seg('#seg-cat', 'cat', CATS); seg('#seg-payer', 'payer', PAYERS);
  DATES.forEach((d) => { const o = el('option', '', `${Number(d.slice(5, 7))}월 ${Number(d.slice(8))}일`); o.value = d; form.date.append(o); });

  function edit(x, preset = {}) {
    editing = x; form.reset();
    const now = new Date();
    const v = x || { title: '', amount: '', cur: 'JPY', time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`, payer: 'busan', paid: true, ...preset };
    ['title', 'amount', 'cur', 'date', 'time', 'cat', 'payer'].forEach((k) => { form.elements[k].value = v[k]; });
    form.paid.checked = v.paid;
    $('#editor-title').textContent = x ? '지출 수정' : `${CATS[v.cat]} 추가`;
    $('#remove').hidden = !x; dlg.showModal(); if (!x) form.elements.title.focus();
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = form.elements;
    const next = clean({ id: editing ? editing.id : 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title: f.title.value.trim(), amount: f.amount.value, cur: f.cur.value, date: f.date.value, time: f.time.value, cat: f.cat.value, payer: f.payer.value, paid: f.paid.checked, at: Date.now() });
    if (!next) { toast('입력한 값을 확인해 주세요.'); return; }
    items = editing ? items.map((i) => (i.id === next.id ? next : i)) : [...items, next];
    save(); renderMoney(); dlg.close();
  });
  $('#cancel').addEventListener('click', () => dlg.close());
  $('#remove').addEventListener('click', () => { items = items.map((i) => (i.id === editing.id ? { ...i, gone: true, at: Date.now() } : i)); save(); renderMoney(); dlg.close(); toast('삭제했습니다.'); });
  $('#rate').value = rate;
  $('#rate').addEventListener('input', (e) => { const n = Number(e.target.value); if (n >= 100 && n <= 3000) { rate = n; store.set('tokyo.rate', n); renderMoney(); } });

  // 공유: 주소의 # 뒤에 담으므로 서버로 전송되지 않는다
  const pack = (a) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(a.map((x) => [x.id, x.date.slice(8), x.time, x.cat, x.title, x.amount, x.cur, x.payer, +x.paid, +x.gone, x.at]))))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unpack = (s) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))))
    .map(([id, d, time, cat, title, amount, cur, payer, paid, gone, at]) => clean({ id, date: '2026-12-' + d, time, cat, title, amount, cur, payer, paid, gone, at })).filter(Boolean);
  $('#share').addEventListener('click', () => copyText(location.href.split('#')[0] + '#s=' + pack(items), '공유 링크를 복사했습니다.'));
  $('#copy').addEventListener('click', () => {
    const t = totals(), v = verdict(t), out = ['도쿄 여행 정산'];
    DATES.forEach((d) => { const r = live().filter((x) => x.date === d && x.paid); if (r.length) out.push('', `[12/${d.slice(8)}]`, ...r.map((x) => `${x.time} ${x.title} ${money(x)} (${PAYERS[x.payer]})`)); });
    out.push('', v ? `${v[0]} → ${v[1]}: ${won(Math.abs(t.net))} (100엔=${rate}원)` : '보낼 돈 없음');
    copyText(out.join('\n'), '정산 결과를 복사했습니다.');
  });

  function readShared() {
    const m = location.hash.match(/^#s=([\w-]+)$/); if (!m) return false;
    let got = null; try { got = unpack(m[1]); } catch { /* 아래에서 알림 */ }
    const done = () => { history.replaceState(null, '', location.pathname + location.search); $('#incoming').hidden = true; };
    if (!got || !got.length) { done(); toast('공유 링크를 읽지 못했습니다.'); return false; }
    $('#incoming').hidden = false;
    $('#merge').onclick = () => {
      const by = new Map(items.map((x) => [x.id, x]));
      got.forEach((x) => { const o = by.get(x.id); if (!o || x.at > o.at) by.set(x.id, x); });
      items = [...by.values()]; save(); renderMoney(); done(); toast('합쳤습니다.');
    };
    $('#skip').onclick = done;
    return true;
  }
  window.addEventListener('hashchange', () => { if (readShared()) showTab('money'); });

  /* ---------- 준비 ---------- */
  const checked = store.get('tokyo.todo', {}) || {};
  TODO.forEach((t) => { if (t.done) checked[t.id] ??= true; });
  TODO.forEach((t) => {
    const li = el('li', checked[t.id] ? 'done' : ''), lab = el('label'), c = el('input'), tx = el('span');
    c.type = 'checkbox'; c.checked = !!checked[t.id];
    c.addEventListener('change', () => { checked[t.id] = c.checked; li.className = c.checked ? 'done' : ''; store.set('tokyo.todo', checked); });
    tx.append(el('strong', '', t.title), el('small', '', t.note)); lab.append(c, tx); li.append(lab);
    if (t.url) { const a = el('a', '', '열기'); a.href = t.url; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', t.title + ' 페이지 열기'); li.append(a); }
    $('#todo').append(li);
  });

  /* ---------- 시작 ---------- */
  renderMoney();
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' });
  const todayIndex = DAYS.findIndex((d) => d.date === today);
  renderDay(todayIndex >= 0 ? todayIndex : Math.min(Math.max(Number(store.get('tokyo.day', 0)) || 0, 0), DAYS.length));
  showTab(readShared() ? 'money' : store.get('tokyo.tab', 'route'));
  addEventListener('resize', () => { if (!$('#view-route').hidden) { map.invalidateSize(); fitDay(); } });
})();
