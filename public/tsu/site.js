(() => {
  const one = (s, parent = document) => parent.querySelector(s);
  const all = (s, parent = document) => Array.from(parent.querySelectorAll(s));
  const zh = document.documentElement.lang.startsWith("zh");
  const controller = new AbortController();
  const listener = { signal: controller.signal };
  window.addEventListener("tsu:unload", () => controller.abort(), {once:true});
  const groups = all(".ts-group");
  const burger = one(".ts-burger");
  const nav = one(".ts-nav");
  function closeMenu() {
    groups.forEach(g => { g.open = false; });
    burger?.setAttribute("aria-expanded", "false");
    nav?.classList.remove("is-open");
  }
  burger?.addEventListener("click", () => {
    burger.setAttribute("aria-expanded", String(nav.classList.toggle("is-open")));
  });
  groups.forEach(g => g.addEventListener("toggle", () => {
    if (g.open) groups.filter(x => x !== g).forEach(x => { x.open = false; });
  }));
  document.addEventListener("click", e => {
    if (!e.target.closest(".ts-header") || e.target.closest(".ts-header a")) closeMenu();
    else if (!e.target.closest("details")) groups.forEach(g => { g.open = false; });
  },listener);
  document.addEventListener("focusin", e => {
    if (!e.target.closest(".ts-header")) closeMenu();
    else groups.forEach(g => { if (!g.contains(e.target)) g.open = false; });
  },listener);
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const current = groups.find(g => g.open);
    if (current) { current.open = false; one("summary", current).focus(); }
    else if (nav?.classList.contains("is-open")) { closeMenu(); burger.focus(); }
  },listener);
  const locale = one(".ts-lang");
  if (locale && !locale.hasAttribute("data-local")) locale.addEventListener("click", () => {
    const target = new URL(locale.href);
    target.search = location.search;
    target.hash = location.hash;
    locale.href = target.href;
  });

  const hero = one(".ts-hero");
  if (hero) {
    const panels = all(".ts-panel", hero);
    let at = 0;
    function show(step) {
      at = (at + step + panels.length) % panels.length;
      panels.forEach((p, i) => { p.hidden = i !== at; });
      one(".ts-count", hero).textContent = String(at + 1).padStart(2, "0");
      one(".ts-track span", hero).style.transform = "translateX(" + at * 100 + "%)";
    }
    all("[data-step]",hero).forEach(b => b.addEventListener("click", () => show(Number(b.dataset.step))));
    let start;
    hero.addEventListener("touchstart", e => { start = e.touches[0]; }, {passive:true});
    hero.addEventListener("touchend", e => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > Math.max(55, 2 * Math.abs(dy))) show(dx < 0 ? 1 : -1);
      start = null;
    }, {passive:true});
  }
  const archive = one("[data-archive]");
  if (archive) {
    const buttons = all("[data-filter]", archive);
    const entries = all("[data-group]",archive);
    const input = one("input",archive);
    const url = new URL(location.href);
    let group = url.searchParams.get("series") || "all";
    if (!buttons.some(b => b.dataset.filter === group)) group = "all";
    input.value = url.searchParams.get("q") || "";
    const normalise = text => text.normalize("NFKC").toLowerCase().replace(/第(\d+)期/g, "$1");
    function refresh(save) {
      buttons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.filter === group)));
      const query = normalise(input.value.trim()).split(/\s+/);
      let count = 0;
      for (const item of entries) {
        const words = normalise(item.dataset.words + " " + item.textContent);
        item.hidden = (group !== "all" && group !== item.dataset.group) ||
          !query.every(q => /^\d{1,3}$/.test(q) ? item.dataset.issue === q : words.includes(q));
        if (!item.hidden) count++;
      }
      one(".ts-empty",archive).hidden = count !== 0;
      one(".ts-report",archive).textContent = zh ? "共 " + count + " 条" : count + (count === 1 ? " result" : " results");
      if (save && /^https?:$/.test(location.protocol) && !document.body.hasAttribute("data-preview")) {
        group === "all" ? url.searchParams.delete("series") : url.searchParams.set("series", group);
        input.value.trim() ? url.searchParams.set("q",input.value.trim()) : url.searchParams.delete("q");
        history.replaceState(null,"",url);
      }
    }
    buttons.forEach(b => b.addEventListener("click", () => { group = b.dataset.filter; refresh(true); }));
    input.addEventListener("input", () => refresh(true));
    one("[data-reset]",archive).addEventListener("click", () => {
      input.value = ""; group = "all"; refresh(true); input.focus();
    });
    refresh(false);
  }
  all('.ts-prose img').forEach(img => {
    const unavailable = () => {
      img.hidden = true;
      if (img.closest("a") || img.dataset.fallback) return;
      img.dataset.fallback = "true";
      const link = document.createElement("a");
      link.textContent = "查看原图 · " + (img.alt || "图片");
      link.href = img.currentSrc || img.src;
      link.rel = "noreferrer";
      link.target = "_blank";
      img.after(link);
    };
    img.addEventListener("error", unavailable);
    if (img.complete && !img.naturalWidth) unavailable();
  });
})();
