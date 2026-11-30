(function () {
  'use strict';
  class DCLogic {
    constructor() { this.props = { motion: true, lensSize: 190 }; this.state = {}; }
  }
class Component extends DCLogic {
  renderVals() {
    if (!this._setRoot) this._setRoot = (el) => { this._root = el; };
    const B = '';
    const cards = [
      { n: '00', key: 'JH', title: '배정현', sub: 'Portfolio 2026', href: '#about', theme: 't-red', img: '' },
      { n: '01', key: 'AI Content', title: '국군공감', sub: '100M+ views', href: '#w1', theme: 't-dark', img: '' },
      { n: '02', key: 'Campus Marketing', title: 'Google Student Ambassador', sub: '7.9M views', href: '#w2', theme: 't-light', img: '' },
      { n: '03', key: 'Location Game', title: '소소 땅따먹기', sub: 'Live demo', href: '#w3', theme: 't-grey', img: '' },
      { n: '04', key: 'Community', title: '산책 동아리 소소', sub: '120+ members', href: '#w4', theme: 't-light', img: '' },
      { n: '05', key: 'Full-stack', title: '냉장고 레시피', sub: 'AI Agent Challenge', href: '#w5', theme: 't-dark', img: '' },
      { n: '06', key: 'Grand Prize', title: '모아농', sub: 'AX-Challenge 2026', href: '#w6', theme: 't-redg', img: '' },
      { n: '07', key: 'Lab', title: '로봇 · 모델 · 리서치', sub: 'Experiments', href: '#lab', theme: 't-light', img: '' }
    ];
    const fan = [];
    for (let i = 0; i < 24; i++) {
      const c = cards[i % cards.length];
      fan.push({ a: i * 15, n: c.n, key: c.key, title: c.title, sub: c.sub, href: c.href, theme: c.theme, img: c.img, hasImg: !!c.img });
    }
    const T = (id, h, alt) => ({ src: B + id, ar: '356 / ' + h, alt: alt });
    const colA = [
      T('/gg1.webp', 637, '국군공감 릴스 「안걸리면 괜찮겠지」 1,179만 뷰'),
      T('/gp2.webp', 473, '국군공감 카드뉴스 「여성 현역병 복무 정말인가요?」'),
      T('/gg5.webp', 587, '국군공감 릴스 「진짜 다 사도 되겠습니까」 595만 뷰'),
      T('/gg9.webp', 628, '국군공감 릴스 「나 몇 살 같아?」 509.1만 뷰')
    ];
    const colB = [
      T('/gg2.webp', 637, '국군공감 릴스 「눈치 빠른 자만이 살아남는다」 932.3만 뷰'),
      T('/gg4.webp', 587, '국군공감 릴스 「떡볶이 얼마예요?」 605.9만 뷰'),
      T('/gp3.webp', 473, '국군공감 카드뉴스 「모르면 시간낭비하는 군적금 해지법」'),
      T('/gg7.webp', 628, '국군공감 릴스 「후회의 타이밍」 555.4만 뷰')
    ];
    const colC = [
      T('/gp1.webp', 473, '국군공감 카드뉴스 「민생회복쿠폰 인출 때 Flex?」'),
      T('/gg3.webp', 637, '국군공감 릴스 「어 나야」 736.5만 뷰'),
      T('/gg8.webp', 628, '국군공감 릴스 535.3만 뷰'),
      T('/gg6.webp', 587, '국군공감 릴스 「휴가 모아야 한다」 581.8만 뷰')
    ];
    const archive = [
      { src: '/gukgun-profile.webp', t: '국군공감 채널', s: 'Instagram', ar: '900 / 1618' },
      { src: '/soso-recruit.webp', t: '소소 임원진 모집', s: 'Poster', ar: '1000 / 1308' },
      { src: '/campus-poster.webp', t: 'GSA 교내 홍보물', s: 'Offline', ar: '900 / 1200' },
      { src: '/gemi-bears.webp', t: '제미베어 캐릭터', s: 'AI image', ar: '1000 / 1241' },
      { src: '/soso-team1.webp', t: '소소 2학기 친목조', s: 'Card news', ar: '900 / 1125' },
      { src: '/prompt-site.webp', t: '프롬프트 저장소', s: 'Web', ar: '870 / 685' },
      { src: '/campus-banner.webp', t: 'GSA 교내 X배너', s: 'Offline', ar: '900 / 1200' },
      { src: '/ddalkak-web.webp', t: '딸깍스터디 웹 설계', s: 'UX', ar: '1281 / 931' },
      { src: '/soso-team2.webp', t: '친목조 활동 안내', s: 'Card news', ar: '900 / 1125' },
      { src: '/soso-app-hero.webp', t: '소소 땅따먹기', s: 'Brand', ar: '1200 / 630' },
      { src: '/prompt-toeic.webp', t: '토익 진단 사이트', s: 'Web', ar: '705 / 400' }
    ];
    return { setRoot: this._setRoot, fan: fan, colA: colA, colB: colB, colC: colC, archive: archive };
  }

  componentDidMount() { this._init(); }
  componentDidUpdate() { if (this._root && this._root !== this._initRoot) { this._teardown(); this._init(); } }
  componentWillUnmount() { this._teardown(); }

  _on(el, ev, fn, opt) { el.addEventListener(ev, fn, opt); this._offs.push(() => el.removeEventListener(ev, fn, opt)); }

  _teardown() {
    if (this._raf) window.cancelAnimationFrame(this._raf);
    this._raf = 0;
    (this._offs || []).forEach((f) => f());
    this._offs = [];
    if (this._io) this._io.disconnect();
    this._initRoot = null;
  }

  _init() {
    const root = this._root;
    if (!root) return;
    this._initRoot = root;
    this._offs = [];
    const win = window;
    this._reduce = !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches);
    root.classList.add('anim');
    const q = (s) => root.querySelector(s);
    const qa = (s) => Array.prototype.slice.call(root.querySelectorAll(s));

    const targets = qa('.rv, .lm, .rvm, [data-count]');
    if ('IntersectionObserver' in win) {
      this._io = new win.IntersectionObserver((ents) => {
        ents.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          if (e.target.hasAttribute('data-count')) this._count(e.target);
          this._io.unobserve(e.target);
        });
      }, { threshold: 0.12 });
      targets.forEach((el) => this._io.observe(el));
    } else {
      targets.forEach((el) => el.classList.add('in'));
    }

    this._sy = win.scrollY || 0;
    this._lastSy = this._sy;
    this._vel = 0;
    this._on(win, 'scroll', () => { this._sy = win.scrollY || 0; }, { passive: true });

    const hero = q('[data-hero]');
    this._hero = { el: hero, mx: 0, my: 0, tx: 0, ty: 0, word: q('[data-word]'), bar: q('[data-bar]') };
    const fan = q('[data-fan]');
    const F = this._fan = { el: fan, a: 0, k: 1, kt: 1, v: 0, drag: false, moved: 0, px: 0, pt: 0, pid: null };
    if (hero) {
      this._on(hero, 'pointermove', (e) => {
        const r = hero.getBoundingClientRect();
        this._hero.tx = (e.clientX - r.left) / r.width * 2 - 1;
        this._hero.ty = (e.clientY - r.top) / r.height * 2 - 1;
      });
      this._on(hero, 'pointerleave', () => { this._hero.tx = 0; this._hero.ty = 0; });
      this._on(hero, 'pointerdown', (e) => {
        if (e.button) return;
        const tg = e.target;
        if (!tg || !tg.closest || !(tg.closest('.fanwrap') || tg.closest('.fanzone'))) return;
        if (e.pointerType === 'mouse') e.preventDefault();
        F.drag = true; F.moved = 0; F.px = e.clientX; F.pt = performance.now(); F.v = 0; F.pid = e.pointerId;
      });
    }
    if (fan) {
      this._on(fan, 'pointerenter', () => { F.kt = 0.1; });
      this._on(fan, 'pointerleave', () => { F.kt = 1; });
      this._on(fan, 'click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (F.moved > 6) return;
        const card = e.target && e.target.closest ? e.target.closest('.fc') : null;
        if (card) this._openFolder(card);
      }, true);
    }
    this._on(win, 'pointermove', (e) => {
      if (!F.drag || e.pointerId !== F.pid) return;
      const now = performance.now();
      const dx = e.clientX - F.px;
      F.px = e.clientX;
      const dA = dx * 0.12;
      F.a += dA;
      F.moved += Math.abs(dx);
      const dtm = Math.max(1, now - F.pt);
      F.pt = now;
      F.v = Math.max(-2.5, Math.min(2.5, F.v * 0.5 + (dA / dtm) * 0.5));
      if (F.moved > 6 && hero) hero.classList.add('dragging');
    });
    const endDrag = () => {
      if (!F.drag) return;
      F.drag = false;
      if (hero) hero.classList.remove('dragging');
      if (performance.now() - F.pt > 100) F.v = 0;
    };
    this._on(win, 'pointerup', endDrag);
    this._on(win, 'pointercancel', endDrag);

    this._mqs = qa('[data-mq]').map((el) => ({ el: el, tr: el.firstElementChild, dir: parseFloat(el.getAttribute('data-mq')) || -1, sp: parseFloat(el.getAttribute('data-speed')) || 0.05, off: 0, k: 1, kt: 1, half: 0, at: 0 }));
    this._mqs.forEach((m) => {
      m.v = 0;
      m.drag = false;
      if (m.el.hasAttribute('data-drag')) {
        this._on(m.el, 'pointerdown', (e) => {
          if (e.button) return;
          if (e.pointerType === 'mouse') e.preventDefault();
          m.drag = true; m.px = e.clientX; m.pt = performance.now(); m.v = 0; m.pid = e.pointerId;
          m.el.classList.add('dragging');
        });
      }
      if (m.el.hasAttribute('data-pause')) {
        this._on(m.el, 'pointerenter', () => { m.kt = 0.06; });
        this._on(m.el, 'pointerleave', () => { m.kt = 1; });
      }
    });

    this._on(win, 'pointermove', (e) => {
      this._mqs.forEach((m) => {
        if (!m.drag || e.pointerId !== m.pid) return;
        const now = performance.now();
        const dx = e.clientX - m.px;
        m.px = e.clientX;
        const d = dx * (m.dir < 0 ? -1 : 1);
        m.off += d;
        const dtm = Math.max(1, now - m.pt);
        m.pt = now;
        m.v = Math.max(-4, Math.min(4, m.v * 0.5 + (d / dtm) * 0.5));
      });
    });
    const endMq = () => this._mqs.forEach((m) => {
      if (!m.drag) return;
      m.drag = false;
      m.el.classList.remove('dragging');
      if (performance.now() - m.pt > 100) m.v = 0;
    });
    this._on(win, 'pointerup', endMq);
    this._on(win, 'pointercancel', endMq);

    const fxEl = q('[data-fx]');
    this._fx = fxEl ? { el: fxEl, fold: fxEl.querySelector('[data-fx-fold]'), back: fxEl.querySelector('[data-fx-back]'), paper: fxEl.querySelector('[data-fx-paper]'), front: fxEl.querySelector('[data-fx-front]'), wipe: fxEl.querySelector('[data-fx-wipe]'), n: Array.prototype.slice.call(fxEl.querySelectorAll('[data-fx-n]')), key: Array.prototype.slice.call(fxEl.querySelectorAll('[data-fx-key]')), title: fxEl.querySelector('[data-fx-title]') } : null;

    const lb = q('[data-lb]');
    this._lbx = null;
    if (lb) {
      this._lbx = { el: lb, img: lb.querySelector('[data-lb-img]'), cap: lb.querySelector('[data-lb-cap]'), x: lb.querySelector('.lb-x'), open: false, from: null, ret: null };
      qa('[data-zoom]').forEach((b) => this._on(b, 'click', () => this._lbOpen(b)));
      Array.prototype.slice.call(lb.querySelectorAll('[data-lb-close]')).forEach((b) => this._on(b, 'click', () => this._lbClose()));
      this._on(lb, 'keydown', (e) => { if (e.key === 'Escape') this._lbClose(); });
    }

    this._falls = qa('[data-fall] .fcol').map((el) => ({ el: el, tr: el.firstElementChild, sp: parseFloat(el.getAttribute('data-speed')) || 0.03, st: parseFloat(el.getAttribute('data-start')) || 0, off: -1, half: 0, at: 0, k: 1, kt: 1 }));
    this._falls.forEach((f) => {
      this._on(f.el, 'pointerenter', () => { f.kt = 0.15; });
      this._on(f.el, 'pointerleave', () => { f.kt = 1; });
    });

    const vg = q('[data-vg-box]');
    this._vg = vg ? { box: vg, r: qa('[data-vg="r"]'), l: qa('[data-vg="l"]') } : null;

    const st = q('[data-lens]');
    this._lens = null;
    if (st) {
      const L = { st: st, layer: st.querySelector('[data-lens-layer]'), frame: st.querySelector('[data-lens-frame]'), x: 0, y: 0, tx: 0, ty: 0, last: -1e9, init: false, ang: 32 };
      L.frame.style.left = '0px';
      L.frame.style.top = '0px';
      L.frame.style.margin = '0';
      this._on(st, 'pointerenter', () => st.classList.add('live'));
      this._on(st, 'pointerleave', () => st.classList.remove('live'));
      this._on(st, 'pointerdown', () => st.classList.add('live'));
      const mv = (e) => {
        const r = st.getBoundingClientRect();
        L.tx = e.clientX - r.left;
        L.ty = e.clientY - r.top;
        L.last = performance.now();
      };
      this._on(st, 'pointermove', mv);
      this._on(st, 'pointerdown', mv);
      this._lens = L;
    }

    this._lab = null;

    const moa = q('[data-moa]');
    this._moa = null;
    if (moa) {
      const M = { el: moa, shots: qa('[data-moa-shot]'), tabs: qa('[data-moa-tab]'), i: 0, next: performance.now() + 4200, hover: false };
      M.go = (i) => {
        M.i = i;
        M.shots.forEach((im, k) => { im.classList.toggle('on', k === i); });
        M.tabs.forEach((b, k) => {
          b.classList.remove('on');
          b.setAttribute('aria-pressed', k === i ? 'true' : 'false');
        });
        const b = M.tabs[i];
        if (b) { void b.offsetWidth; b.classList.add('on'); }
        M.next = performance.now() + 4200;
      };
      M.tabs.forEach((b, k) => this._on(b, 'click', () => M.go(k)));
      this._on(moa, 'pointerenter', () => { M.hover = true; M.pausedAt = performance.now(); moa.classList.add('paused'); });
      this._on(moa, 'pointerleave', () => { M.hover = false; M.next += performance.now() - (M.pausedAt || performance.now()); moa.classList.remove('paused'); });
      this._moa = M;
    }

    this._tilts = qa('[data-tilt]').map((el) => {
      const T = { el: el, rx: 0, ry: 0, tx: 0, ty: 0 };
      this._on(el, 'pointermove', (e) => {
        const r = el.getBoundingClientRect();
        T.ty = ((e.clientX - r.left) / r.width - 0.5) * 16;
        T.tx = -((e.clientY - r.top) / r.height - 0.5) * 12;
      });
      this._on(el, 'pointerleave', () => { T.tx = 0; T.ty = 0; });
      return T;
    });

    this._pars = qa('[data-par]').map((el) => ({ el: el, f: parseFloat(el.getAttribute('data-par')) || 0 }));

    this._prog = q('[data-prog]');
    this._lt = performance.now();
    const loop = (t) => { this._raf = win.requestAnimationFrame(loop); this._tick(t); };
    this._raf = win.requestAnimationFrame(loop);
  }

  _lbOpen(btn) {
    const L = this._lbx;
    if (!L || L.open) return;
    const src = btn.querySelector('img');
    if (!src) return;
    L.open = true;
    L.from = src;
    L.ret = btn;
    L.img.setAttribute('src', src.getAttribute('src'));
    L.img.setAttribute('alt', src.getAttribute('alt') || '');
    L.cap.textContent = src.getAttribute('alt') || '';
    L.el.classList.add('on');
    L.el.setAttribute('aria-hidden', 'false');
    const go = () => {
      const a = src.getBoundingClientRect(), b = L.img.getBoundingClientRect();
      if (!this._reduce && b.width && L.img.animate) {
        L.img.animate([{ transform: 'translate(' + (a.left - b.left).toFixed(1) + 'px,' + (a.top - b.top).toFixed(1) + 'px) scale(' + (a.width / b.width).toFixed(4) + ')' }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
      window.requestAnimationFrame(() => L.el.classList.add('show'));
      if (L.x) L.x.focus({ preventScroll: true });
    };
    if (L.img.complete && L.img.naturalWidth) go(); else L.img.addEventListener('load', go, { once: true });
  }

  _lbClose() {
    const L = this._lbx;
    if (!L || !L.open) return;
    L.open = false;
    const done = () => {
      L.el.classList.remove('on');
      L.el.setAttribute('aria-hidden', 'true');
      if (L.ret) L.ret.focus({ preventScroll: true });
    };
    L.el.classList.remove('show');
    const a = L.from ? L.from.getBoundingClientRect() : null, b = L.img.getBoundingClientRect();
    if (!this._reduce && a && b.width && L.img.animate) {
      const an = L.img.animate([{ transform: 'none' }, { transform: 'translate(' + (a.left - b.left).toFixed(1) + 'px,' + (a.top - b.top).toFixed(1) + 'px) scale(' + (a.width / b.width).toFixed(4) + ')' }], { duration: 420, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
      an.onfinish = () => { an.cancel(); done(); };
    } else {
      done();
    }
  }

  async _openFolder(card) {
    if (this._fxBusy) return;
    const win = window;
    const root = this._root;
    const href = card.getAttribute('href') || '#top';
    let target = null;
    try { target = root.querySelector(href); } catch (err) { target = null; }
    const jump = () => {
      if (!target) return;
      const de = document.documentElement;
      const prev = de.style.scrollBehavior;
      de.style.scrollBehavior = 'auto';
      win.scrollTo(0, Math.max(0, target.getBoundingClientRect().top + (win.scrollY || 0) - 24));
      de.style.scrollBehavior = prev;
    };
    const fx = this._fx;
    const vw = win.innerWidth, vh = win.innerHeight;
    if (!fx || this._reduce || !fx.fold.animate || vh >= 2400) { jump(); return; }
    this._fxBusy = true;
    const tc = card.querySelector('.tc');
    const cs = win.getComputedStyle(tc);
    const bgv = cs.backgroundImage && cs.backgroundImage !== 'none' ? cs.backgroundImage : cs.backgroundColor;
    fx.front.style.background = bgv;
    fx.front.style.color = cs.color;
    fx.back.style.background = bgv;
    fx.n.forEach((el) => { el.textContent = card.getAttribute('data-n') || ''; });
    fx.key.forEach((el) => { el.textContent = card.getAttribute('data-key') || ''; });
    fx.title.textContent = card.getAttribute('data-title') || '';
    const sec = target ? target.closest('section') : null;
    fx.wipe.style.background = sec ? win.getComputedStyle(sec).backgroundColor : '#ffffff';
    const r = card.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const wrap = card.closest('.fanwrap');
    const sc0 = (wrap && parseFloat(win.getComputedStyle(wrap).scale)) || 1;
    let ang = ((this._fan ? this._fan.a : 0) + parseFloat(card.getAttribute('data-a') || '0')) % 360;
    if (ang > 180) ang -= 360;
    if (ang < -180) ang += 360;
    const W = 184, Hh = 258;
    const s1 = Math.max(1.2, Math.min(vw * 0.44 / W, vh * 0.6 / Hh, 2.4));
    const pose = (x, y, rot, s) => 'translate(' + (x - W / 2).toFixed(1) + 'px,' + (y - Hh / 2).toFixed(1) + 'px) rotate(' + rot.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';
    const hero = this._hero && this._hero.el;
    let heroAnim = null;
    if (hero) {
      const hr = hero.getBoundingClientRect();
      hero.style.transformOrigin = (cx - hr.left).toFixed(0) + 'px ' + (cy - hr.top).toFixed(0) + 'px';
      heroAnim = hero.animate([{ transform: 'scale(1)', filter: 'blur(0px)' }, { transform: 'scale(1.22)', filter: 'blur(6px)' }], { duration: 760, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
    }
    fx.el.classList.add('on');
    card.style.visibility = 'hidden';
    const ease = 'cubic-bezier(.65,0,.35,1)';
    const a1 = fx.fold.animate([{ transform: pose(cx, cy, ang, sc0) }, { transform: pose(vw / 2, vh / 2 + 24, 0, s1) }], { duration: 760, easing: ease, fill: 'forwards' });
    try {
      await a1.finished;
      const a2 = fx.front.animate([{ transform: 'translateZ(2px) rotateX(0deg)' }, { transform: 'translateZ(2px) rotateX(-78deg)' }], { duration: 560, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' });
      const a3 = fx.paper.animate([{ transform: 'translateZ(1px) translateY(0)' }, { transform: 'translateZ(1px) translateY(-30%)' }], { duration: 560, delay: 140, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' });
      await a3.finished;
      const R = Math.hypot(vw, vh);
      const a4 = fx.wipe.animate([{ clipPath: 'circle(0px at ' + (vw / 2) + 'px ' + (vh / 2 - 20) + 'px)' }, { clipPath: 'circle(' + R.toFixed(0) + 'px at ' + (vw / 2) + 'px ' + (vh / 2 - 20) + 'px)' }], { duration: 620, easing: ease, fill: 'forwards' });
      await a4.finished;
      jump();
      if (heroAnim) heroAnim.cancel();
      if (hero) hero.style.transformOrigin = '';
      card.style.visibility = '';
      a1.cancel(); a2.cancel(); a3.cancel();
      fx.fold.style.opacity = '0';
      const a5 = fx.wipe.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, easing: 'ease-out', fill: 'forwards' });
      await a5.finished;
      a4.cancel(); a5.cancel();
    } catch (err) {
      jump();
    }
    if (heroAnim) heroAnim.cancel();
    if (hero) hero.style.transformOrigin = '';
    card.style.visibility = '';
    fx.fold.style.opacity = '';
    fx.el.classList.remove('on');
    this._fxBusy = false;
  }

  _count(el) {
    const end = parseFloat(el.getAttribute('data-count')) || 0;
    const dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    if (this._reduce) { el.textContent = end.toFixed(dec); return; }
    const t0 = performance.now(), dur = 1800;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 4);
      el.textContent = (end * e).toFixed(dec);
      if (k < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }

  _tick(t) {
    if (document.hidden) return;
    const win = window;
    const dt = Math.min(64, Math.max(0, t - this._lt));
    this._lt = t;
    const motion = this.props.motion !== false && !this._reduce;
    const vh = win.innerHeight || 800;
    const real = vh < 2400;
    const dy = this._sy - this._lastSy;
    this._lastSy = this._sy;
    this._vel += (dy - this._vel) * 0.15;
    const vel = real ? this._vel : 0;

    if (this._prog) {
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      this._prog.style.transform = 'scaleX(' + Math.min(1, this._sy / max).toFixed(4) + ')';
    }

    const H = this._hero;
    if (H && H.el) {
      H.mx += (H.tx - H.mx) * 0.06;
      H.my += (H.ty - H.my) * 0.06;
      H.el.style.setProperty('--mx', H.mx.toFixed(3));
      H.el.style.setProperty('--my', H.my.toFixed(3));
      if (real) {
        const y = Math.min(this._sy, 1200);
        if (H.word) {
          H.word.style.transform = 'translate3d(0,' + (y * 0.35).toFixed(1) + 'px,0)';
          H.word.style.opacity = String(Math.max(0, 1 - y / 760).toFixed(3));
        }
        if (H.bar) H.bar.style.transform = 'translate3d(0,' + (y * 0.12).toFixed(1) + 'px,0) scaleY(' + (1 + y / 1500).toFixed(3) + ')';
      }
    }

    const F = this._fan;
    if (F && F.el) {
      F.k += (F.kt - F.k) * 0.05;
      if (!F.drag) {
        F.a += F.v * dt;
        F.v *= Math.pow(0.955, dt / 16.7);
        if (Math.abs(F.v) < 0.0004) F.v = 0;
        F.a -= ((motion ? dt * 0.0045 : 0) + vel * 0.06) * F.k;
      }
      F.el.style.transform = 'rotate(' + F.a.toFixed(2) + 'deg)';
    }

    this._mqs.forEach((m) => {
      if (!m.half || t - m.at > 2000) { m.half = m.tr.scrollWidth / 2; m.at = t; }
      if (!m.half) return;
      m.k += (m.kt - m.k) * 0.06;
      if (!m.drag) {
        m.off += ((motion ? dt * m.sp : 0) + Math.abs(vel) * 0.6) * m.k + m.v * dt;
        m.v *= Math.pow(0.95, dt / 16.7);
        if (Math.abs(m.v) < 0.002) m.v = 0;
      }
      const x = ((m.off % m.half) + m.half) % m.half;
      const sk = Math.max(-8, Math.min(8, vel * 0.25)) * (m.dir < 0 ? -1 : 1);
      const tx = m.dir < 0 ? -x : x - m.half;
      m.tr.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,0,0) skewX(' + sk.toFixed(2) + 'deg)';
    });

    this._falls.forEach((f) => {
      if (!f.half || t - f.at > 2000) { f.half = f.tr.scrollHeight / 2; f.at = t; }
      if (!f.half) return;
      if (f.off < 0) f.off = f.half * f.st;
      f.k += (f.kt - f.k) * 0.06;
      f.off += ((motion ? dt * f.sp : 0) + Math.abs(vel) * 0.35) * f.k;
      const y = (f.off % f.half) - f.half;
      f.tr.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
    });

    const V = this._vg;
    if (V && real) {
      const r = V.box.getBoundingClientRect();
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
      const y = p * 60;
      V.r.forEach((g) => g.setAttribute('transform', 'translate(0 ' + (-y).toFixed(1) + ')'));
      V.l.forEach((g) => g.setAttribute('transform', 'translate(0 ' + y.toFixed(1) + ')'));
    }

    const L = this._lens;
    if (L) {
      const w = L.st.clientWidth, h = L.st.clientHeight;
      const S = Math.min(this.props.lensSize || 190, w * 0.7, h * 0.7);
      if (!L.init) { L.x = w * 0.55; L.y = h * 0.5; L.tx = L.x; L.ty = L.y; L.init = true; }
      const idle = t - L.last > 1400;
      if (idle && motion && !L.st.classList.contains('live')) {
        L.tx = w * (0.55 + 0.25 * Math.sin(t * 0.00042));
        L.ty = h * (0.5 + 0.28 * Math.sin(t * 0.00061 + 1.3));
      }
      const k = idle ? 0.04 : 0.14;
      const ox = L.x;
      L.x += (L.tx - L.x) * k;
      L.y += (L.ty - L.y) * k;
      const goal = Math.max(8, Math.min(56, 32 + (L.x - ox) * 0.6));
      L.ang += (goal - L.ang) * 0.1;
      const a = L.ang * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), hs = S / 2;
      const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map((d) => (L.x + (d[0] * c - d[1] * s) * hs).toFixed(1) + 'px ' + (L.y + (d[0] * s + d[1] * c) * hs).toFixed(1) + 'px');
      L.layer.style.clipPath = 'polygon(' + pts.join(',') + ')';
      L.frame.style.width = S.toFixed(0) + 'px';
      L.frame.style.height = S.toFixed(0) + 'px';
      L.frame.style.transform = 'translate3d(' + (L.x - hs).toFixed(1) + 'px,' + (L.y - hs).toFixed(1) + 'px,0) rotate(' + L.ang.toFixed(2) + 'deg)';
    }

    const M = this._moa;
    if (M && motion && !M.hover && M.shots.length && t > 0 && performance.now() > M.next) {
      M.go((M.i + 1) % M.shots.length);
    }

    this._tilts.forEach((T) => {
      T.rx += (T.tx - T.rx) * 0.12;
      T.ry += (T.ty - T.ry) * 0.12;
      const idle = motion && Math.abs(T.tx) + Math.abs(T.ty) < 0.01 ? Math.sin(t * 0.0012) * 3 : 0;
      T.el.style.transform = 'rotateX(' + T.rx.toFixed(2) + 'deg) rotateY(' + (T.ry + idle).toFixed(2) + 'deg)';
    });

    if (real) {
      this._pars.forEach((pp) => {
        const r = pp.el.getBoundingClientRect();
        const pr = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
        pp.el.style.transform = 'translate3d(0,' + (pr * pp.f * 600).toFixed(1) + 'px,0)';
      });
    }

  }
}
  function start() {
    const root = document.querySelector('.pf');
    if (!root) return;
    const c = new Component();
    c.renderVals();
    c._root = root;
    c._init();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
