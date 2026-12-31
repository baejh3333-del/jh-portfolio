/* 어/아 장치. 상태는 .is-a 클래스 하나, 움직임은 CSS 변수 --p(0=어, 1=아) 하나로 정해진다.
   작업 칸은 CSS 전환이, 끌 수 있는 큰 글자(첫 화면, 연락)는 아래 스위치가 --p 를 움직인다.
   스크립트가 없거나 움직임 줄이기를 켠 경우에는 CSS 기본값(--p: 1)이 완성된 화면이다. */
(() => {
  const root = document.documentElement;
  const play = root.classList.contains("play");
  const duos = [...document.querySelectorAll("[data-duo]")];
  const hero = document.querySelector("[data-hero] [data-duo]");
  const timers = new WeakMap();
  const switches = new WeakMap(); /* 끌 수 있는 장치 → 그 자리로 보내는 함수 */
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

  const top = document.querySelector("[data-top]");
  const glyph = top.querySelector(".glyph");
  let current = null;
  const isA = (duo) => duo.classList.contains("is-a");

  function set(duo, a) {
    clearTimeout(timers.get(duo));
    duo.classList.toggle("is-a", a);
    duo.classList.toggle("is-eo", !a);
    duo.querySelector("button.bar").setAttribute("aria-pressed", String(a));
    switches.get(duo)?.(a ? 1 : 0);
    if (duo === current) glyph.style.setProperty("--p", Number(a));
  }

  /* 물음표의 윗반원을 먼저 감고, S자로 휜 목을 펴서 느낌표로 잇는다.
     점과 아랫단은 고정해 중간에 손을 멈춰도 획의 굵기가 유지된다. */
  function punctuation(p) {
    const angle = Math.PI * Math.max(0, 1 - p * 2);
    const q = Math.min(1, (1 - p) * 2);
    const x = 140 + 90 * q, y = 140 * q;
    const neck = 195 + 75 * q, mid = (neck + y) / 2;
    const stem = `M140 340V${neck} C140 ${neck - 29} ${140 + 18*q} ${mid + 10} ${140 + 45*q} ${mid} S${x} ${y + 29} ${x} ${y}`;
    return angle ? stem + ` A90 90 0 0 0 ${140 + 90*Math.cos(angle)} ${140 - 90*Math.sin(angle)}` : stem;
  }

  duos.forEach((duo) => {
    const bar = duo.querySelector("button.bar");
    set(duo, !play || duo.hasAttribute("data-still"));

    let dragged = false;
    const touch = () => {
      clearTimeout(timers.get(duo));
      duo.classList.add("is-touched");
    };
    bar.addEventListener("click", () => {
      if (dragged) { dragged = false; return; }
      touch();
      set(duo, !isA(duo));
    });
    bar.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      touch();
      set(duo, e.key === "ArrowRight");
    });

    if (!bar.hasAttribute("data-drag")) return;

    /* 두 자리 스위치. 누르면 살짝 눌리고, 끌면 손을 그대로 따라오고, 놓으면 그 속도를 이어받아
       멈춤쇠에 한 번 닿고 앉는다. --p 는 0과 1을 넘지 않는다. */
    const STIFF = 49, DAMP = 8.4;       /* 용수철과 마찰: 한 번 건너는 데 약 0.4초 */
    const BOUNCE = 0.3, SOFT = 0.6;     /* 되튐 비율, 이보다 느리게 닿으면 그대로 멈춘다 */
    const GIVE = 0.025, FLICK = 0.12;   /* 누를 때의 유격, 놓을 때 내다보는 시간(초) */
    let x = isA(duo) ? 1 : 0, v = 0, goal = x, frame = 0, last = 0;
    let held = null;

    const mark = duo.querySelector(".mark path");
    const place = (p) => {
      x = p;
      duo.style.setProperty("--p", p);
      mark.setAttribute("d", punctuation(p));
    };
    const halt = () => { cancelAnimationFrame(frame); frame = 0; };

    function tick(now) {
      const h = clamp(now - last, 0, 32) / 4000;
      last = now;
      for (let i = 0; i < 4; i++) {
        v += (STIFF * (goal - x) - DAMP * v) * h;
        x += v * h;
        if (x < 0 || x > 1) {
          x = clamp(x, 0, 1);
          v = Math.abs(v) < SOFT ? 0 : clamp(-v * BOUNCE, -SOFT, SOFT);
        }
      }
      const done = Math.abs(goal - x) < 0.001 && Math.abs(v) < 0.02;
      if (done) v = 0;
      place(done ? goal : x);
      frame = done ? 0 : requestAnimationFrame(tick);
    }

    function go(to) {
      goal = to;
      if (still.matches) { halt(); v = 0; place(to); return; }
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    duo.style.transition = "none"; /* 여기서부터 --p 는 스크립트가 움직인다 */
    place(x);
    switches.set(duo, go);

    bar.addEventListener("pointerdown", (e) => {
      if (e.button || held || !e.isPrimary) return;
      touch();
      dragged = false;
      held = { id: e.pointerId, x: e.clientX, y: e.clientY };
      bar.setPointerCapture(e.pointerId);
      if (frame) { halt(); v = 0; } /* 움직이던 중이면 그 자리에서 잡힌다 */
      else if (!still.matches) go(x ? 1 - GIVE : GIVE);
    });

    /* 손가락이 획을 앞질러 벗어나도 놓치지 않도록 이동과 놓기는 창 전체에서 듣는다. */
    window.addEventListener("pointermove", (e) => {
      if (!held || e.pointerId !== held.id) return;
      if (!dragged) {
        const dx = Math.abs(e.clientX - held.x);
        if (dx < 5 || dx < Math.abs(e.clientY - held.y)) return; /* 세로로 움직이면 스크롤이다 */
        dragged = true;
        halt();
        v = 0;
        duo.classList.add("is-dragging");
        /* 시작점의 5px만 빼서 한 번에 멀리 움직여도 거리를 잃지 않는다 */
        held.x += Math.sign(e.clientX - held.x) * 5;
        held.p = x;
        held.range = travel();
        held.t = e.timeStamp - 16;
      }
      const p = clamp(held.p + (e.clientX - held.x) / held.range, 0, 1);
      const dt = Math.max(1, e.timeStamp - held.t) / 1000;
      v = clamp(v * 0.4 + ((p - x) / dt) * 0.6, -12, 12);
      held.t = e.timeStamp;
      place(p);
    });

    const drop = (e) => {
      if (!held || e.pointerId !== held.id) return;
      const { t } = held;
      held = null;
      duo.classList.remove("is-dragging");
      if (e.type !== "pointerup") { v = 0; dragged = false; } /* 취소되면 원래 자리로 */
      if (!dragged) { go(isA(duo) ? 1 : 0); return; }
      if (e.timeStamp - t > 80) v = 0; /* 멈췄다 놓으면 던진 것이 아니다 */
      set(duo, x + v * FLICK > 0.5);
      setTimeout(() => { dragged = false; }, 0);
    };
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((type) => window.addEventListener(type, drop));

    /* 어에서 아까지 획이 화면에서 실제로 움직이는 거리(px). 양 끝에 놓고 잰다. */
    function travel() {
      const from = x;
      const at = (p) => { place(p); return bar.getBoundingClientRect().left; };
      const range = Math.max(1, at(1) - at(0));
      place(from);
      return range;
    }
  });

  /* 자동 재생: 어에 잠깐 머문 뒤 한 번만 아로 */
  if (play) {
    const later = (duo, ms) => {
      if (!duo.classList.contains("is-touched")) timers.set(duo, setTimeout(() => set(duo, true), ms));
    };
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    fonts.then(() => { if (!isA(hero)) later(hero, 1300); });

    const seen = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        seen.unobserve(en.target);
        later(en.target, 420);
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    duos.forEach((duo) => {
      if (duo !== hero && !duo.hasAttribute("data-still")) seen.observe(duo);
    });
  }

  /* 상단의 작은 글자는 읽고 있는 작품의 획과 같은 방향으로 넘어간다. */
  const nav = [...top.querySelectorAll("nav a")];
  const sections = nav.map(a => document.querySelector(a.hash));
  const projects = [...document.querySelectorAll(".work")];
  let selected = -1, pending = false;
  function follow() {
    pending = false;
    const edge = top.offsetHeight;
    const y = edge + innerHeight * .22;
    const past = hero.getBoundingClientRect().bottom <= edge + 1;
    const atEnd = Math.ceil(scrollY + innerHeight) >= root.scrollHeight;
    const index = atEnd ? sections.length - 1 : sections.reduce((n, section, i) => section.getBoundingClientRect().top <= y ? i : n, -1);
    const project = index === 0 && projects.find(el => {
      const { top, bottom } = el.getBoundingClientRect();
      return top <= y && bottom > y;
    });
    const duo = project ? project.querySelector(".duo") : null;
    top.classList.toggle("is-past", past);
    if (selected !== index) {
      selected = index;
      nav.forEach((a, i) => i === index ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current"));
    }
    if (duo !== current) {
      current = duo;
      if (duo) glyph.style.setProperty("--p", Number(isA(duo)));
      else glyph.style.removeProperty("--p");
    }
  }
  function schedule() {
    if (!pending) requestAnimationFrame(follow);
    pending = true;
  }
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("load", schedule);
  follow();

  /* 원본 비율로 넘겨 보기. 한 작품에서 탭 한 번으로 진입하고 안에서 모두 넘길 수 있다. */
  const box = document.querySelector("[data-zoom-box]");
  if (box?.showModal) {
    const pic = box.querySelector("img");
    const arrows = box.querySelectorAll("[data-dir]");
    const count = box.querySelector("output");
    let images, index, start;
    function show(offset) {
      index = (index + offset + images.length) % images.length;
      pic.src = images[index].src;
      pic.alt = images[index].alt;
      count.textContent = images.length === 1 ? "" : (index + 1) + " / " + images.length;
      arrows.forEach(b => b.hidden = images.length === 1);
    }
    projects.forEach(project => {
      const group = [...project.querySelectorAll(".duo-a img")];
      group.forEach((img, i) => {
        const a = img.closest("a");
        const link = a || document.createElement("a");
        if (!a) {
          link.href = img.src;
          link.dataset.zoom = "";
          link.setAttribute("aria-label", img.alt + " 크게 보기");
          img.replaceWith(link);
          link.append(img);
        }
        link.tabIndex = i === 0 ? 0 : -1;
        link.setAttribute("aria-haspopup", "dialog");
        link.addEventListener("focus", () => {
          const duo = project.querySelector(".duo");
          if (!isA(duo)) set(duo, true);
        });
        link.addEventListener("click", e => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          images = group;
          index = i;
          show(0);
          box.showModal();
        });
      });
    });
    arrows.forEach(b => b.addEventListener("click", () => show(Number(b.dataset.dir))));
    box.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") show(-1);
      if (e.key === "ArrowRight") show(1);
    });
    pic.addEventListener("pointerdown", e => {
      if (!e.isPrimary || e.button) return;
      start = e.clientX;
      pic.setPointerCapture(e.pointerId);
    });
    pic.draggable = false;
    pic.addEventListener("pointerup", e => {
      if (!pic.hasPointerCapture(e.pointerId)) return;
      const dx = e.clientX - start;
      if (Math.abs(dx) > 44) show(Math.sign(-dx));
    });
    box.addEventListener("click", e => { if (e.target === box) box.close(); });
  }

  const copy = document.querySelector(".copy");
  if (navigator.clipboard?.writeText) {
    const address = document.querySelector(".mail a");
    let reset;
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(address.textContent);
        copy.textContent = "복사됨";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(address);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        copy.textContent = "선택됨";
      }
      clearTimeout(reset);
      reset = setTimeout(() => { copy.textContent = "복사"; }, 1800);
    });
  }
})();
