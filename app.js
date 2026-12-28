{
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $('#app'),
    root = document.documentElement,
    S = SITE,
    T = S.timeline,
    MAIL = S.contact.email;
  const calm = matchMedia('(prefers-reduced-motion: reduce)'),
    touch = matchMedia('(hover: none)');
  const byId = id => PROJECTS.find(p => p.id === id);
  const t = s => s.replace(/\{\{(.+?)\}\}/g, '<span class="todo">$1</span>');
  const ico = (d, c = '') => `<svg class="${c}" viewBox="0 0 16 16" aria-hidden="true"><path d="${d}"/></svg>`;
  const PLUS = 'M8 1.5v13M1.5 8h13',
    LEFT = 'M14 8H2M7 3L2 8l5 5',
    RIGHT = 'M2 8h12M9 3l5 5-5 5',
    OUT = 'M4 12l8-8M5.5 4H12v6.5',
    UP = 'M8 14V2M3 7l5-5 5 5';
  const NAV = [
    ['skills', S.skills.label],
    ['timeline', T.label],
    ['side', S.side.label]
  ];
  /* The timeline ends today, rounded up to its next small tick, and so does a job marked now. */
  const today = new Date(),
    end = Math.max(2027, Math.ceil((today.getFullYear() + today.getMonth() / 12) * 8) / 8);
  T.to = end;
  T.jobs.forEach(j => {
    if (j.now) j.to = end;
  });
  const pos = y => ((y - T.from) / (T.to - T.from)) * 100;
  let here = null,
    homeY = null,
    hero = null,
    base = null,
    tray = null;

  /* ---------- Sections ---------- */
  /* The button on pieces people can try (demo in projects.js). */
  const demo = p =>
    p.demo
      ? `<a class="btn alt demo" href="${p.demo}" target="_blank" rel="noopener" aria-label="Try the demo, opens in a new tab">Try the demo${ico(OUT)}</a>`
      : '';
  const label = s => `<p class="label">${ico(PLUS)}${s}</p>`;
  const acts = `<button class="btn alt" data-contact>Contact me</button>`;
  const nav = `<header class="nav"><div class="wrap"><div class="line"><a class="me" href="#home" data-top>Michael Dang</a>
  <nav aria-label="Sections">${NAV.map(n => `<a href="#home" data-to="${n[0]}">${n[1]}</a>`).join('')}</nav>
  <div class="acts">${acts}</div></div></div>
  <div class="shade" data-shut></div>
  <div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu" inert><ul>${NAV.map((n, i) => `<li style="--i:${i}"><a href="#home" data-to="${n[0]}">${n[1]}</a></li>`).join('')}</ul><div class="base"><canvas aria-hidden="true"></canvas><span class="me">Michael Dang</span><button class="btn alt" data-contact>Contact me</button></div></div>
  <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><i></i><i></i><i></i></button></header>`;

  const heroPart = `<section class="hero"><div class="wrap"><div class="frame"><canvas aria-hidden="true"></canvas>
  <h1 tabindex="-1">${S.hero.title
    .split('<br>')
    .map(l => `<span class="ln"><i>${t(l)}</i></span>`)
    .join('')}</h1><p class="sub">${t(S.hero.sub)}</p><p class="role">${ico(PLUS)}${S.hero.role}</p></div></div></section>`;

  const skills = `<section id="skills" class="sec"><div class="wrap halves">
  <div>${label(S.skills.label)}<h2>${S.skills.title}</h2><p class="soft short">${S.skills.text}</p></div>
  <div class="acc">${S.skills.list
    .map(
      (
        s,
        i
      ) => `<div class="fold${i ? '' : ' open'}"><h3><button aria-expanded="${!i}" aria-controls="sk${i}" id="skb${i}">${s.name}<span class="pm"></span></button></h3>
    <div class="body" id="sk${i}" role="region" aria-labelledby="skb${i}"><div><p>${s.text}</p></div></div></div>`
    )
    .join('')}</div>
</div></section>`;

  const n = (T.to - T.from) * 8;
  const timeline = `<section id="timeline" class="sec"><div class="wrap">${label(T.label)}
  <div class="halves"><div><p class="big">${T.number}<sup>+</sup></p><p class="caps">${t(T.caption)}</p></div><div><h2>${T.title}</h2><p class="lead">${t(T.lead)}</p><p class="soft">${t(T.text)}</p></div></div>
  <div class="scrollx"><div class="tl"><div class="bars" style="height:${(Math.max(...T.jobs.map(j => j.row)) + 1) * 44}px">${T.jobs.map((j, i) => `<button class="bar" data-job="${i}" style="left:${pos(j.from)}%;width:calc(${pos(j.to) - pos(j.from)}% - 2px);top:${j.row * 44}px;--jc:${j.color}">${j.name}</button>`).join('')}</div>
    <div class="ticks" aria-hidden="true">${Array.from({ length: n + 1 }, (_, i) => `<i style="left:${(i / n) * 100}%;--y:${(i % 8 ? (i % 4 ? 8 : 14) : 23) / 62}"></i>`).join('')}</div>
    <div class="yearsrow" aria-hidden="true">${Array.from({ length: Math.ceil((T.to - T.from) / 2) }, (_, i) => T.from + i * 2)
      .filter(y => pos(y) < 95)
      .map(y => `<span style="left:${pos(y)}%">${y}</span>`)
      .join('')}<span class="nowt">Now</span></div></div></div>
  <div class="about" aria-live="polite">${T.jobs.map(j => `<div class="stop"><div><h3>${j.name}${j.now ? '<span class="now">Current</span>' : ''}</h3><p>${j.role}</p><p class="soft">${j.dates}</p></div><p class="soft">${j.did}</p></div>`).join('')}</div></div></section>`;

  const L = S.side.list;
  const blk = (x, y, w, h, r = 6, k = 'k') => `<rect class="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const windowBar = `${blk(0, 0, 900, 520, 12, 'f')}<path class="f" d="M0 40H900"/>${[20, 38, 56].map(x => `<circle class="k" cx="${x}" cy="20" r="5"/>`).join('')}${blk(300, 11, 300, 18, 9)}`;
  /* Real pictures. In content.js, or on a single choice in projects.js, give a piece one of these:
   page: 'file'            a full website that scrolls inside the outlined window
   call: 'file'            one wide app screen, shown whole inside the window
   screens: ['a', 'b']     one or two phone screens (up to four with tags). Tall ones scroll. Add tags: ['Before', 'After'] to put a title above each phone
   ads: [['file', x, y, width, height]]   graphics, each in its own outline, on a 1040 by 600 board.
                          Add a word such as 'Before' after the numbers to show it as a small window with that title above it
   The sizes of the files are in SIZES in content.js. */
  const real = s => s.page || s.call || s.screens || s.ads;
  const spot = (x, y, w, h) => `left:${(x / 10.4).toFixed(3)}%;top:${(y / 6).toFixed(3)}%;width:${(w / 10.4).toFixed(3)}%;height:${(h / 6).toFixed(3)}%`;
  const file = (n, alt, wait) => {
    const [w, h] = SIZES[n];
    return `<img ${wait ? 'data-src' : 'src'}="img/${n}.webp" alt="${alt}" width="${w}" height="${h}" decoding="async">`;
  };
  /* A long phone screen. Its header and bottom bar stay in place while the rest scrolls under them, like in the real app (see PINS in content.js). */
  const low = n => {
    const p = PINS[n] || {},
      [w, h] = SIZES[n];
    return p.pill || p.bar ? (h - (p.bar || p.pill[1])) / w : 0;
  };
  const phoneLong = (n, alt, wait) => {
    const p = PINS[n],
      [w, h] = SIZES[n],
      pc = v => ((v / w) * 100).toFixed(3) + '%',
      pic = file(n, '', wait);
    if (!p) return file(n, alt, wait);
    const strip = (y, tall, css) =>
      `<span class="pin" aria-hidden="true" style="aspect-ratio:${w}/${tall};${css}">${pic.replace('<img', `<img style="margin-top:-${pc(y)}"`)}</span>`;
    const y = p.bar || p.pill?.[1],
      cut = p.pill ? `;clip-path:inset(0 ${pc(w - p.pill[2])} ${(((h - p.pill[3]) / (h - y)) * 100).toFixed(3)}% ${pc(p.pill[0])} round 9cqw)` : '';
    return `${p.top ? strip(0, p.top, `top:0;margin-bottom:-${pc(p.top)}`) : ''}${file(n, alt, wait)}${y ? strip(y, h - y, `bottom:0;margin-top:-${pc(h - y)}${cut}`) : ''}`;
  };
  const outline = inner => `<svg viewBox="0 0 1040 600" aria-hidden="true">${inner}</svg>`;
  /* The outline of an empty browser window, for a piece whose picture isn't ready yet. */
  const blank = `<div class="win">${outline(`<g transform="translate(70 40)">${windowBar}</g>`)}</div>`;
  /* The small round cue at the bottom of anything that scrolls. */
  const cue = (x, y) =>
    `<span class="cue" aria-hidden="true"${x ? ` style="left:${(x / 10.4).toFixed(3)}%;top:${(y / 6).toFixed(3)}%"` : ''}>${ico('M8 1.5v13M4.5 5L8 1.5 11.5 5M4.5 11L8 14.5l3.5-3.5')}</span>`;
  /* A labeled window scrolls when its page is much taller than the window. */
  const roll = (n, w, h, tag, name, pic) =>
    tag && (w * SIZES[n][1]) / SIZES[n][0] > h * 1.3
      ? `<div class="roll" tabindex="0" role="region" aria-label="${name}, ${tag.toLowerCase()}. Scroll to see more.">${pic}</div>${cue()}`
      : pic;
  const live = (s, name, wait) => {
    const win = outline(`<g transform="translate(70 40)">${windowBar}</g>`);
    if (s.page)
      return `<div class="win">${win}<div class="peek" tabindex="0" role="region" aria-label="${name}, full page. Scroll to see more.">${file(s.page, `${name}, page design from top to bottom`, wait)}</div>${cue(520, 554)}</div>`;
    if (s.call) {
      const [w, h] = SIZES[s.call],
        tall = (852 * h) / w;
      return `<div class="win">${win}<div class="pic" style="${spot(94, 320 - tall / 2, 852, tall)}">${file(s.call, `${name}, app screen`, wait)}</div></div>`;
    }
    if (s.ads)
      return `<div class="win">${s.ads.map(([n, x, y, w, h, tag, flat]) => `<div class="pic ad${tag ? (flat ? ' flat' : ' web') : ''}" style="${spot(x, y, w, h)}">${roll(n, w, h, tag, name, file(n, `${name}, ${tag ? tag.toLowerCase() : 'graphic'}`, wait))}</div>${tag ? `<span class="tag${tag.length * 18 > w ? ' snug' : ''}" style="left:${(x / 10.4).toFixed(3)}%;bottom:${(100 - (y - 9) / 6).toFixed(3)}%">${tag}</span>` : ''}`).join('')}</div>`;
    const xs = s.screens.length > 1 ? [235, 555] : [395];
    if (s.tags) {
      /* Phones under Before and After titles. Modern, taller phones are drawn a little narrower so they fit; long pages scroll. */
      const wide = s.screens.some(n => SIZES[n][1] / SIZES[n][0] > 2.05) ? 214 : 232,
        cells = s.screens.map((n, k) => {
          const r = SIZES[n][1] / SIZES[n][0],
            long = wide * r > 500;
          return {
            n,
            tag: s.tags[k],
            old: r < 1.8,
            long,
            x: s.screens.length > 2 ? 520 + (k - (s.screens.length - 1) / 2) * (wide + 38) - wide / 2 : xs[k] + 125 - wide / 2,
            tall: long ? 465 : wide * r
          };
        });
      return `<div class="win">${outline(cells.map(c => blk(c.x - 9, 74, wide + 18, c.tall + 18, c.old ? 16 : 38, 'f')).join(''))}${cells.map(c => `<div class="pic cell${c.old ? ' old' : ''}${c.long ? ' long' : ''}"${c.long ? ` tabindex="0" role="region" aria-label="${name}, ${c.tag.toLowerCase()}. Scroll to see more."` : ''} style="${spot(c.x, 83, wide, c.tall)}">${(c.long ? phoneLong : file)(c.n, `${name}, ${c.tag.toLowerCase()}`, wait)}</div>${c.long ? cue(c.x + wide / 2, 83 + c.tall - wide * low(c.n)) : ''}<span class="tag" style="left:${(c.x / 10.4).toFixed(3)}%;bottom:${(100 - 65 / 6).toFixed(3)}%;max-width:${((wide + 20) / 10.4).toFixed(3)}%">${c.tag}</span>`).join('')}</div>`;
    }
    return `<div class="win">${outline(xs.map(x => blk(x, 40, 250, 520, 38, 'f')).join(''))}${s.screens
      .map((n, k) => {
        const [w, h] = SIZES[n],
          tall = Math.min(502, (232 * h) / w),
          long = (232 * h) / w > 520;
        return `<div class="pic cell${long ? ' long' : ''}"${long ? ` tabindex="0" role="region" aria-label="${name}, screen ${k + 1}. Scroll to see more."` : ''} style="${spot(xs[k] + 9, 300 - tall / 2, 232, tall)}">${(long ? phoneLong : file)(n, `${name}, screen ${k + 1}`, wait)}</div>${long ? cue(xs[k] + 125, 300 + tall / 2 - 232 * low(n)) : ''}`;
      })
      .join('')}</div>`;
  };
  /* On phones, a picture that leaves empty space at its sides is drawn larger. This is how many times larger, from 1 to 1.65. */
  const grow = s => {
    const half = s.ads ? Math.max(...s.ads.map(([, x, , w]) => Math.max(520 - x, x + w - 520))) : s.screens ? (s.screens.length > 2 ? 400 : 294) : 450;
    return Math.max(1, Math.min(1.65, 1040 / (half * 2 + 30))).toFixed(3);
  };
  const load = d =>
    d &&
    $$('img[data-src]', d).forEach(i => {
      i.src = i.dataset.src;
      i.removeAttribute('data-src');
    });
  const side = `<section id="side" class="sec"><div class="wrap">${label(S.side.label)}<div class="quarters"><h2>${S.side.title}</h2>${S.side.text.map(x => `<p class="soft">${x}</p>`).join('')}</div>
  <div class="player"><div class="bar2"><div class="tabs" role="tablist" aria-label="Type of work">${S.side.groups.map((g, i) => `<button role="tab" id="tab${i}" aria-controls="sidebox">${g}</button>`).join('')}</div>
    <div class="names">${L.map((s, i) => `<button data-piece="${i}"${s.tab ? ` aria-label="${s.name}"` : ''}>${s.tab || s.name}</button>`).join('')}</div>
    <div class="arrows"><button class="sq" data-step="-1" aria-label="Previous piece">${ico(LEFT)}</button><button class="sq" data-step="1" aria-label="Next piece">${ico(RIGHT)}</button></div></div>
    <div class="sidebox" id="sidebox" role="tabpanel" tabindex="0"></div>
    <div class="stage">${L.map(s => `<div style="--z:${grow(s)}">${real(s) ? live(s, s.name, true) : blank}</div>`).join('')}</div></div></div></section>`;

  const foot = `<footer class="foot"><canvas aria-hidden="true"></canvas><div class="wrap"><div class="line"><span class="caps">© ${new Date().getFullYear()} Michael Dang</span><div class="acts"><button class="sq" data-top aria-label="Back to top">${ico(UP)}</button></div></div></div></footer>`;
  const home = () => `${nav}<div class="world"><main>${heroPart}${skills}${timeline}${side}</main>${foot}</div>`;

  /* ---------- Case study pages ---------- */
  /* The first picture is the overview. A choice can move in on part of it (zoom), scroll down to it (at), or bring its own picture. */
  const page = p => {
    const at = L.findIndex(s => s.case === p.id),
      piece = L[at],
      next = byId(L[(at + 1) % L.length].case),
      prev = byId(L[(at + L.length - 1) % L.length].case);
    const shots = [p.name, ...p.choices.map(c => c.h)],
      own = p.choices.filter(real);
    return `<main class="one"><div class="wrap">
  <header class="line"><a class="me" href="#home">Michael Dang</a><a class="btn alt" href="#home">${ico(LEFT)}Back to work</a></header>
  <div class="duo"><div class="say${p.demo ? ' try' : ''}"><p class="caps">${piece.kind}</p><h1 tabindex="-1">${p.name}</h1><p class="soft sum">${p.summary}</p>
    <p class="lead">${t(p.challenge)}</p>
    <ul class="why">${p.choices.map((c, i) => `<li data-choice="${i + 1}"><h2>${c.h}</h2><p>${t(c.p)}</p></li>`).join('')}</ul>
    <div class="res"><h2>The result</h2><p>${t(p.result)}</p>${demo(p)}</div></div>
    <div class="see"><div class="stage" style="--tall:${grow(piece)}"><div class="on" style="--z:${grow(piece)}">${real(piece) ? live(piece, p.name) : blank}</div>${own.map(c => `<div style="--z:${grow(c)}">${live(c, c.h, true)}</div>`).join('')}</div>
      <div class="under"><div class="pics" role="group" aria-label="Pictures">${shots.map((x, i) => `<button data-shot="${i}" aria-label="Picture ${i + 1} of ${shots.length}: ${x}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div>
        <dl>${Object.entries(p.facts)
          .map(([k, v]) => `<div><dt>${k}</dt><dd>${t(v)}</dd></div>`)
          .join('')}</dl></div></div></div>
  <nav class="after" aria-label="More work"><a href="#${next.id}"><span class="soft">Next piece</span><b>${next.name}</b></a><div class="arrows"><a class="sq" href="#${prev.id}" aria-label="Previous piece: ${prev.name}">${ico(LEFT)}</a><a class="sq" href="#${next.id}" aria-label="Next piece: ${next.name}">${ico(RIGHT)}</a></div></nav></div></main>`;
  };
  const dot = i => $$('.pics button').forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  /* at: how far down the page the choice sits, from 0 to 1. zoom: [x, y, times] on the 1040 by 600 board. */
  let led = false;
  const look = i => {
  still();
    const c = here.choices[i - 1] || {},
      sheets = $$('.one .stage>div'),
      k = real(c) ? here.choices.filter(real).indexOf(c) + 1 : 0,
      first = sheets[0],
      w = $('.peek,.roll', first);
    load(sheets[k]);
    $$('.why li').forEach((l, n) => l.classList.toggle('on', n + 1 === i));
    sheets.forEach((s, n) => s.classList.toggle('on', n === k));
    dot(i);
    led = true;
    sheets.forEach((s, n) => n !== k && $$('.peek,.roll,.long', s).forEach(e => (e.scrollTop = 0)));
    if (k) {
      const own = $('.peek,.roll,.long', sheets[k]);
      if (c.at && own) own.scrollTo({ top: c.at * own.scrollHeight, behavior: glide() });
      return;
    }
    const [x, y, z] = c.zoom || [520, 300, 1];
    $('.win,svg', first).style.transform = z === 1 ? '' : `translate(${(520 - x * z) / 10.4}%,${(300 - y * z) / 6}%) scale(${z})`;
    if (w) w.scrollTo({ top: (c.at || 0) * w.scrollHeight, behavior: glide() });
  };
  /* When someone scrolls a page by hand, the bars follow along. */
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(n =>
    app.addEventListener(
      n,
      e => {
        if (e.target.closest?.('.peek')) led = false;
      },
      { passive: true }
    )
  );
  app.addEventListener(
    'scroll',
    e => {
      const w = e.target;
      if (led || !here || !w.classList?.contains('peek') || w !== $('.one .stage>div .peek')) return;
      const y = (w.scrollTop + w.clientHeight * 0.3) / w.scrollHeight;
      let best = 0,
        far = 0;
      here.choices.forEach((c, n) => {
        if (c.at && c.at <= y && c.at > far) {
          far = c.at;
          best = n + 1;
        }
      });
      dot(best);
    },
    true
  );
  app.addEventListener('click', e => {
    const b = e.target.closest('button[data-shot]');
    if (b) look(+b.dataset.shot);
  });
  /* With a mouse, pointing at a choice brings up its picture. It stays while the mouse is on the choices or the picture, so the picture can be scrolled,
   and the first one comes back a moment after the mouse leaves both. The short waits let the mouse cross the gap, or brush past another choice. Nothing needs a click to be read. */
  let soon = 0;
  const later = (i, ms) => {
    clearTimeout(soon);
    soon = setTimeout(() => here && $('.why') && look(i), ms);
  };
  app.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const l = e.target.closest('[data-choice]');
    if (l) return l.classList.contains('on') ? clearTimeout(soon) : later(+l.dataset.choice, $('.why .on') ? 140 : 0);
    if (e.target.closest('.see')) clearTimeout(soon);
  });
  app.addEventListener('pointerout', e => {
    if (e.pointerType === 'mouse' && e.target.closest('.why,.see') && !e.relatedTarget?.closest?.('.why,.see')) later(0, 700);
  });

  /* Screens that scroll can also be dragged with a mouse, and they glide a little after letting go. Fingers already scroll them.
   The cue on each one goes away as soon as it moves, and comes back when the screen is at its top again. */
  const MOVES = '.peek,.roll,.long';
  let grip = null,
    slide = 0,
    nudge = 0;
  const still = () => {
    cancelAnimationFrame(slide);
    cancelAnimationFrame(nudge);
    nudge = 0;
  };
  ['wheel', 'touchstart', 'keydown'].forEach(n => app.addEventListener(n, still, { passive: true }));
  app.addEventListener('pointerdown', e => {
    still();
    const el = e.pointerType === 'mouse' && e.button === 0 && e.target.closest(MOVES);
    if (!el) return;
    const b = el.getBoundingClientRect();
    if (e.clientX > b.left + el.clientLeft + el.clientWidth) return;
    grip = { el, y: e.clientY, v: 0, t: e.timeStamp };
    el.setPointerCapture(e.pointerId);
    el.classList.add('held');
  });
  app.addEventListener('pointermove', e => {
    if (!grip) return;
    const d = grip.y - e.clientY;
    grip.el.scrollTop += d;
    grip.v = grip.v * 0.6 + (d / Math.max(1, e.timeStamp - grip.t)) * 0.4;
    grip.y = e.clientY;
    grip.t = e.timeStamp;
  });
  const loose = e => {
    if (!grip) return;
    const { el } = grip;
    let v = e.timeStamp - grip.t > 80 ? 0 : grip.v * 16;
    grip = null;
    el.classList.remove('held');
    const glideOn = () => {
      if (Math.abs(v) < 0.4) return;
      el.scrollTop += v;
      v *= 0.92;
      slide = requestAnimationFrame(glideOn);
    };
    if (!calm.matches) glideOn();
  };
  ['pointerup', 'pointercancel'].forEach(n => app.addEventListener(n, loose));
  app.addEventListener('dragstart', e => {
    if (e.target.closest(MOVES)) e.preventDefault();
  });
  app.addEventListener(
    'scroll',
    e => {
      if (!nudge && e.target.matches?.(MOVES)) e.target.classList.toggle('moved', e.target.scrollTop > 12);
    },
    true
  );
  /* The first time a scrolling screen comes into view, it moves a little by itself and settles back. */
  const shown = new Set(),
    peekEye = new IntersectionObserver(
      es =>
        es.forEach(x => {
          if (!x.isIntersecting) return;
          x.target.classList.add('seen');
          const k = here ? 'case' : 'home',
            els = $$('.on :is(.peek,.roll,.long)', x.target).filter(e => e.scrollTop < 2);
          if (shown.has(k) || calm.matches || !els.length) return;
          shown.add(k);
          led = true;
          let t0 = 0;
          const go = now => {
            t0 ||= now;
            const p = (now - t0 - 500) / 1300;
            if (p > 0) els.forEach(e => (e.scrollTop = 46 * Math.sin(Math.PI * Math.min(1, p)) ** 2));
            nudge = p < 1 ? requestAnimationFrame(go) : 0;
          };
          nudge = requestAnimationFrame(go);
        }),
      { threshold: 0.5 }
    );

  /* ---------- Behavior ---------- */
  const fold = i =>
    $$('.fold').forEach((f, k) => {
      const on = k === i && !f.classList.contains('open');
      f.classList.toggle('open', on);
      $('button', f).setAttribute('aria-expanded', on);
    });
  /* Shows one job in the details area. It stays until another job is picked. */
  const tell = i => {
    $$('.stop').forEach((d, k) => d.classList.toggle('on', k === i));
    $$('.bar').forEach((b, k) => b.classList.toggle('on', k === i));
  };
  /* The pictures in Work start loading when that section is about one screen away. */
  let at = 0,
    near = false,
    wave = null,
    slidOnce = false;
  const fetchNear = () => near && $$('.stage>div').forEach((d, k) => [0, 1, L.length - 1].includes((k - at + L.length) % L.length) && load(d));
  const nearEye = new IntersectionObserver(
    es => {
      if (es.some(e => e.isIntersecting)) {
        near = true;
        nearEye.disconnect();
        if (!here) fetchNear();
      }
    },
    { rootMargin: '100% 0px' }
  );
  const pick = (i, by) => {
    at = (i + L.length) % L.length;
    $$('.stage>div').forEach((d, k) => d.classList.toggle('on', k === at));
    $('.stage').style.setProperty('--tall', grow(L[at]));
    fetchNear();
    const s = L[at],
      G = S.side.groups;
    $$('.tabs button').forEach((b, k) => {
      const on = G[k] === s.group;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
      if (on) $('.sidebox').setAttribute('aria-labelledby', b.id);
    });
    $$('.names button').forEach((b, k) => {
      b.hidden = L[k].group !== s.group;
      b.setAttribute('aria-current', k === at);
    });
    {
      const w = $('.names'),
        b = $$('.names button')[at];
      w.scrollTo({ left: b.offsetLeft - w.offsetLeft - (w.clientWidth - b.offsetWidth) / 2, behavior: by ? glide() : 'auto' });
    }
    $('.sidebox').innerHTML = `<div><p class="caps">${s.kind}</p><h3>${s.head.replace(/ (\S+)$/, '\u00a0$1')}</h3>${s.text.map(x => `<p class="soft">${x}</p>`).join('')}${
      s.story
        ? `<dl class="story">${Object.entries(s.story)
            .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
            .join('')}</dl>`
        : ''
    }</div>${s.case ? `<div class="more"><a class="btn alt" href="#${s.case}">View case study</a>${demo(byId(s.case))}</div>` : ''}`;
  };
  const runHero = () => {
    const off = calm.matches;
    [hero, base].forEach(m => {
      if (!m) return;
      m.still();
      off ? m.pause() : m.play();
    });
    tray?.still();
  };
  const wake = () => {
    hero = contours($('.hero canvas'), $('.hero'));
    base = contours($('.foot canvas'), $('.foot'), { shift: 9, hot: [4, 7, 10] });
    tray = contours($('.base canvas'), $('.base'), { shift: 4, zoom: 2.2, from: 0, hot: [3, 5, 7, 9, 11] });
    runHero();
    pick(at);
    if (!near) nearEye.observe($('.player'));
    const tl = $('.tl'),
      ticks = $$('.ticks i');
    /* The ruler rises in a small bump under the pointer. Over a job, a wave rolls along the job's whole length for as long as the pointer stays.
     DIP is how low the wave drops between crests (0 is flat ground, 1 is no dip). ROLL is roughly the seconds one wave takes to pass.
     WILD is how much crests differ in height (0 is all the same, 1 is anything goes). Every hover starts a new random pattern. */
    const DIP = 0.04,
      ROLL = 2.4,
      WILD = 0.65,
      marks = ticks.map((m, i) => ({ m, p: i / n, base: i % 8 ? (i % 4 ? 8 : 14) : 23, u: 0, c: 0 }));
    let px = -1,
      over = null,
      home = 0,
      clock = 0,
      before = 0,
      loop = 0,
      seed = 0;
    const chance = i => {
      const v = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
      return v - Math.floor(v);
    };
    /* Height of the wave at mark x and time t. The phase is bent so crests differ in width and pace; each crest then gets its own height, switched at the bottom of a dip where it can't be seen. */
    const swell = (x, t, long) => {
      const at =
          x / long -
          t / ROLL +
          0.5 +
          0.2 * Math.sin((x / long) * 2.3 + t * 0.9 + seed) +
          0.13 * Math.sin((x / long) * 4.1 - t * 1.3 + seed * 2) -
          0.2 * Math.sin(seed) -
          0.13 * Math.sin(seed * 2),
        i = Math.floor(at);
      return ((1 - Math.cos(2 * Math.PI * at)) / 2) * (i ? 1 - WILD * chance(i) : 1);
    };
    const roll = now => {
      loop = 0;
      if (!tl.isConnected) return;
      const gap = Math.min(50, now - (before || now)),
        j = T.jobs[over],
        a = j ? pos(j.from) / 100 : 0,
        b = j ? pos(j.to) / 100 : 0,
        d = 2.5 / n,
        long = Math.max(9, Math.min(18, (b - a) * n + 5));
      let left = 0;
      before = now;
      clock += gap / 1000;
      for (const k of marks) {
        let u = 0,
          c = 0;
        if (j) {
          const dome = Math.sin(Math.PI * Math.max(0, Math.min(1, (k.p - a + d) / (b - a + 2 * d)))) ** 0.5,
            crest = swell((k.p - home) * n, calm.matches ? 0 : clock, long);
          u = dome * (DIP + (1 - DIP) * crest);
          c = Math.min(1, dome * 1.8);
        } else if (px >= 0) u = c = Math.max(0, Math.cos(Math.min(1.57, (Math.abs(k.p - px) * n) / 6)));
        const ease = calm.matches ? 1 : 1 - Math.exp(-gap / 85),
          was = k.u + k.c;
        k.u += (u - k.u) * ease;
        k.c += (c - k.c) * ease;
        left = Math.max(left, Math.abs(u - k.u), Math.abs(c - k.c));
        if (Math.abs(k.u + k.c - was) < 0.0004 && k.c < 0.002 && !u) continue;
        const flat = Math.min(1, k.u * 2.6 + k.c);
        k.m.style.setProperty('--y', ((k.base * (1 - flat) + 6 * flat + k.u * 50) / 62).toFixed(4));
        k.m.style.setProperty('--c', k.c.toFixed(3));
        if (c > 0) k.m.style.setProperty('--p', (j ? Math.max(0, Math.min(1, (k.p - a) / (b - a))) : k.p) * 100 + '%');
      }
      const r = tl.getBoundingClientRect(),
        onScreen = r.bottom > 0 && r.top < innerHeight && !root.classList.contains('menu');
      if (onScreen && ((j && !calm.matches) || left > 0.002)) loop = requestAnimationFrame(roll);
      else before = 0;
    };
    const lift = (x, k = null) => {
      if (k !== over && k != null) {
        home = x;
        clock = 0;
        seed = Math.random() * 100;
      }
      px = x;
      over = k;
      loop ||= requestAnimationFrame(roll);
    };
    /* Fingers can't hover, so on touch screens the wave stays on the chosen job and rolls while the timeline is on screen. Tapping a job moves it there. */
    let chosen = T.jobs.length - 1;
    const choose = i => tell((chosen = i)),
      rest = () => {
        const j = T.jobs[chosen];
        touch.matches ? lift((pos(j.from) + pos(j.to)) / 200, chosen) : lift(-1);
      };
    tl.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const r = tl.getBoundingClientRect(),
        b = e.target.closest('[data-job]');
      lift((e.clientX - r.left) / r.width, b ? +b.dataset.job : null);
    });
    tl.addEventListener('pointerover', e => {
      const b = e.pointerType !== 'touch' && e.target.closest('[data-job]');
      if (b) choose(+b.dataset.job);
    });
    tl.addEventListener('click', e => {
      const b = e.target.closest('[data-job]');
      if (!b) return;
      choose(+b.dataset.job);
      if (touch.matches) rest();
    });
    tl.addEventListener('pointerleave', e => e.pointerType !== 'touch' && rest());
    tl.addEventListener('focusin', e => {
      lift((e.target.offsetLeft + e.target.offsetWidth / 2) / tl.offsetWidth, +e.target.dataset.job);
      choose(+e.target.dataset.job);
    });
    tl.addEventListener('focusout', rest);
    choose(chosen);
    wave = () => touch.matches && rest();
    new IntersectionObserver(es => touch.matches && es.at(-1).isIntersecting && rest()).observe(tl);
    /* On phones the timeline is wider than the screen, so it opens on the newest job, the one the text is about.
     A side fades out while there is more to see that way, and the first time it comes into view it slides over a little and settles back. */
    {
      const x = $('.scrollx'),
        fade = () => {
          const rest = x.scrollWidth - x.clientWidth - x.scrollLeft;
          x.style.setProperty('--fl', Math.min(FADE, Math.max(0, x.scrollLeft)) + 'px');
          x.style.setProperty('--fr', Math.min(FADE, Math.max(0, rest - 1)) + 'px');
        };
      const FADE = 72,
        SLIDE = 84,
        TIME = 1700;
      x.scrollLeft = x.scrollWidth;
      fade();
      x.addEventListener('scroll', fade, { passive: true });
      new ResizeObserver(fade).observe(x);
      let held = slidOnce;
      ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(n => x.addEventListener(n, () => (held = slidOnce = true), { passive: true }));
      const eye = new IntersectionObserver(
        es => {
          if (!es.at(-1).isIntersecting || x.scrollWidth - x.clientWidth < SLIDE) return;
          eye.disconnect();
          if (held || calm.matches) return;
          slidOnce = true;
          const from = x.scrollLeft;
          let start = 0;
          const step = now => {
            start ||= now + 350;
            const p = Math.min(1, (now - start) / TIME);
            if (held || !x.isConnected) return;
            if (p > 0) x.scrollLeft = from - SLIDE * Math.sin(Math.PI * p) ** 2;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        },
        { threshold: 0.9 }
      );
      eye.observe(x);
    }
  };
  let spyTick = 0;
  const spy = () => {
    spyTick = 0;
    if (here) return;
    const l = $$('section[id]')
      .filter(s => s.getBoundingClientRect().top < innerHeight * 0.4)
      .pop();
    $$('.nav [data-to]').forEach(a => (a.dataset.to === l?.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    $('.nav').classList.toggle('stuck', scrollY > 10);
  };
  addEventListener('scroll', () => (spyTick ||= requestAnimationFrame(spy)), { passive: true });
  addEventListener('keydown', e => {
    if (e.target.getAttribute?.('role') !== 'tab') return;
    const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (s) {
      e.preventDefault();
      const G = S.side.groups,
        n = (G.indexOf(L[at].group) + s + G.length) % G.length;
      pick(
        L.findIndex(x => x.group === G[n]),
        true
      );
      $('.tabs [aria-selected=true]').focus();
    }
  });

  const box = $('#contact');
  box.innerHTML = `<form method="dialog"><button class="sq" aria-label="Close">${ico(PLUS, 'x')}</button></form><h2 id="ct">${S.contact.title}</h2><p class="soft">${S.contact.text}</p><p class="mail">${MAIL}</p><div class="acts"><a class="btn" href="mailto:${MAIL}">Email me</a><button class="btn alt" data-copy>Copy address</button><a class="btn alt" href="${S.links.linkedin}" target="_blank" rel="noopener">LinkedIn</a></div>`;
  let hush;
  const say = m => {
    const e = $('#toast');
    if (box.open) box.append(e);
    else document.body.append(e);
    e.textContent = m;
    e.classList.add('on');
    clearTimeout(hush);
    hush = setTimeout(() => e.classList.remove('on'), 2600);
  };
  const glide = () => (calm.matches ? 'auto' : 'smooth');
  /* The side menu on phones and tablets. The button, the page behind it, Escape, a link or a swipe to the right all close it. */
  /* The page behind it moves back around the middle of the screen, so it needs to know how far it is scrolled. */
  const center = () => {
    const w = $('.world');
    if (w) w.style.transformOrigin = `50% ${scrollY + innerHeight / 2 - w.offsetTop}px`;
  };
  const menu = on => {
    const d = $('.drawer'),
      b = $('.burger');
    root.classList.toggle('menu', on && !!d);
    if (!d) return;
    if (on) {
      center();
      hero?.pause();
      base?.pause();
      if (!calm.matches) tray?.play();
    } else {
      tray?.pause();
      if (hero) runHero();
      wave?.();
    }
    d.inert = !on;
    b.setAttribute('aria-expanded', on);
    b.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
  };
  matchMedia('(min-width:861px)').addEventListener('change', () => menu(false));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && root.classList.contains('menu')) {
      menu(false);
      $('.burger').focus();
    }
  });
  let x0 = null,
    slid = 0;
  app.addEventListener('pointerdown', e => {
    slid = 0;
    if (e.target.closest('.drawer')) x0 = e.clientX;
  });
  addEventListener('pointermove', e => {
    if (x0 === null) return;
    slid = Math.max(0, e.clientX - x0);
    if (slid > 8) $('.drawer').style.cssText = `transition:none;transform:translateX(${slid}px)`;
  });
  ['pointerup', 'pointercancel'].forEach(n =>
    addEventListener(n, () => {
      if (x0 === null) return;
      x0 = null;
      $('.drawer').style.cssText = '';
      if (slid > 60) menu(false);
    })
  );
  app.addEventListener('dragstart', e => {
    if (e.target.closest('.drawer')) e.preventDefault();
  });
  addEventListener('click', async e => {
    const q = s => e.target.closest(s);
    let b;
    if (slid > 8 && q('.drawer')) {
      slid = 0;
      return e.preventDefault();
    }
    if (q('.burger')) return menu(!root.classList.contains('menu'));
    if (q('[data-shut],.drawer [data-to],.drawer [data-contact]')) menu(false);
    /* From the side menu, the page is already at the section when it comes forward again. */
    if ((b = q('.drawer [data-to]'))) {
      e.preventDefault();
      const w = $('.world');
      scrollTo({ top: w.offsetTop + $('#' + b.dataset.to).offsetTop - parseFloat(getComputedStyle(root).scrollPaddingTop), behavior: 'instant' });
      center();
    } else if ((b = q('[data-to]'))) {
      e.preventDefault();
      $('#' + b.dataset.to).scrollIntoView({ behavior: glide() });
    } else if (q('[data-top]')) {
      e.preventDefault();
      scrollTo({ top: 0, behavior: glide() });
    } else if (q('[data-contact]')) box.showModal();
    else if (e.target === box) box.close();
    else if ((b = q('.fold button'))) fold($$('.fold').indexOf(b.closest('.fold')));
    else if ((b = q('.tabs button')))
      pick(
        L.findIndex(s => s.group === S.side.groups[$$('.tabs button').indexOf(b)]),
        true
      );
    else if ((b = q('[data-piece]'))) pick(+b.dataset.piece, true);
    else if ((b = q('[data-step]'))) pick(at + +b.dataset.step, true);
    else if (q('[data-copy]')) {
      try {
        await navigator.clipboard.writeText(MAIL);
        say('Email address copied');
      } catch {
        say('Copy it from the line above');
      }
    }
  });

  /* On a case study, the other pictures wait until the first one is in. */
  const loadRest = () => {
    const p = here,
      [first, ...rest] = $$('.one .stage>div');
    Promise.allSettled($$('img', first).map(i => i.decode())).then(() => {
      if (here === p) rest.forEach(load);
    });
  };
  const show = (id, first) => {
    const p = byId(id),
      old = here;
    if (!old && p && !first) homeY = scrollY;
    root.classList.remove('menu');
    hero?.stop();
    base?.stop();
    tray?.stop();
    hero = base = tray = null;
    here = p || null;
    app.innerHTML = p ? page(p) : home();
    if (p) {
      at = L.findIndex(s => s.case === p.id);
      loadRest();
      scrollTo(0, 0);
      document.title = `${$('h1').textContent}, Michael Dang`;
    } else {
      document.title = 'Michael Dang';
      wake();
      scrollTo(0, old ? (homeY ?? $('#side').getBoundingClientRect().top + scrollY) : 0);
      spy();
    }
    still();
    grip = null;
    peekEye.disconnect();
    peekEye.observe($('.stage'));
    if (!first) $('h1').focus({ preventScroll: true });
  };
  const go = () => {
    const id = location.hash.slice(1),
      p = byId(id);
    if (p ? p === here : !here) return;
    if (!document.startViewTransition || calm.matches) return show(id);
    document.startViewTransition(() => show(id));
  };
  addEventListener('hashchange', go);
  show(location.hash.slice(1), true);
}
