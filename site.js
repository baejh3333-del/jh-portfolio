/* 어/아 장치. 상태는 .is-a 클래스 하나, 움직임은 CSS 변수 --p(0=어, 1=아) 하나로 정해진다.
   스크립트가 없거나 움직임 줄이기를 켠 경우에는 CSS 기본값(--p: 1)이 완성된 화면이다. */
(() => {
  const root = document.documentElement;
  const play = root.classList.contains("play");
  const duos = [...document.querySelectorAll("[data-duo]")];
  const hero = document.querySelector("[data-hero] [data-duo]");
  const timers = new WeakMap();

  const isA = (duo) => duo.classList.contains("is-a");

  function set(duo, a) {
    clearTimeout(timers.get(duo));
    duo.classList.toggle("is-a", a);
    duo.classList.toggle("is-eo", !a);
    duo.querySelector("button.bar").setAttribute("aria-pressed", String(a));
  }

  duos.forEach((duo) => {
    const bar = duo.querySelector("button.bar");
    set(duo, !play || duo.hasAttribute("data-still"));

    let dragged = false;
    bar.addEventListener("click", () => {
      if (dragged) { dragged = false; return; }
      set(duo, !isA(duo));
    });
    bar.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      set(duo, e.key === "ArrowRight");
    });

    if (!bar.hasAttribute("data-drag")) return;

    /* 끌기: 획이 손가락을 그대로 따라오도록 실제 이동 거리로 나눈다.
       손가락이 획을 앞질러 벗어나도 놓치지 않도록 이동과 놓기는 창 전체에서 듣는다. */
    let from = null;
    bar.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      clearTimeout(timers.get(duo));
      dragged = false;
      const p = isA(duo) ? 1 : 0;
      from = { x: e.clientX, p, now: p, range: travel(duo, bar) };
      from.id = e.pointerId;
      bar.setPointerCapture(e.pointerId);
    });
    window.addEventListener("pointermove", (e) => {
      if (!from || e.pointerId !== from.id) return;
      const dx = e.clientX - from.x;
      if (!dragged && Math.abs(dx) < 5) return;
      dragged = true;
      duo.classList.add("is-dragging");
      from.now = Math.min(1, Math.max(0, from.p + dx / from.range));
      duo.style.setProperty("--p", from.now);
    });
    const drop = (e) => {
      if (!from || e.pointerId !== from.id) return;
      const a = from.now > 0.5;
      from = null;
      if (!dragged) return;
      duo.classList.remove("is-dragging");
      set(duo, a);
      duo.style.removeProperty("--p");
      setTimeout(() => { dragged = false; }, 0);
    };
    window.addEventListener("pointerup", drop);
    window.addEventListener("pointercancel", drop);
  });

  /* 어에서 아까지 획이 화면에서 실제로 움직이는 거리(px). 양 끝에 놓고 잰다. */
  function travel(duo, bar) {
    const before = duo.style.getPropertyValue("--p");
    duo.classList.add("is-dragging");
    const at = (p) => { duo.style.setProperty("--p", p); return bar.getBoundingClientRect().left; };
    const range = Math.max(1, at(1) - at(0));
    if (before) duo.style.setProperty("--p", before); else duo.style.removeProperty("--p");
    duo.classList.remove("is-dragging");
    return range;
  }

  /* 자동 재생: 어에 잠깐 머문 뒤 한 번만 아로 */
  if (play) {
    const later = (duo, ms) => timers.set(duo, setTimeout(() => set(duo, true), ms));
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    fonts.then(() => { if (!isA(hero)) later(hero, 1300); });

    const seen = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        seen.unobserve(en.target);
        later(en.target, 650);
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    duos.forEach((duo) => {
      if (duo !== hero && !duo.hasAttribute("data-still")) seen.observe(duo);
    });
  }

  /* 상단: 히어로를 지나면 작은 글자 로고가 있는 고정 막대로 */
  const top = document.querySelector("[data-top]");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => {
      top.classList.toggle("is-past", !en.isIntersecting);
    }, { rootMargin: "-72px 0px 0px 0px" }).observe(document.querySelector("[data-hero]"));
  }

  /* 포스터 크게 보기 */
  const box = document.querySelector("[data-zoom-box]");
  if (box && box.showModal) {
    const pic = box.querySelector("img");
    document.querySelectorAll("[data-zoom]").forEach((a) => {
      a.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        pic.src = a.href;
        pic.alt = a.querySelector("img").alt;
        box.showModal();
      });
    });
    box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  }
})();
