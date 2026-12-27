(() => {
  const cfg = window.BLX_CONFIG || {};
  const $ = s => document.querySelectorAll(s);

  $("[data-link]").forEach(a => {
    a.href = cfg[a.dataset.link] || "#";
    a.target = "_blank";
    a.rel = "noopener";
  });
  $("[data-stat]").forEach(el => el.textContent = cfg.stats?.[el.dataset.stat] ?? el.textContent);

  // Live-Mitgliederzahl; bei jedem Fehler bleibt der statische Wert stehen
  if (cfg.liveStatsApiUrl) {
    fetch(cfg.liveStatsApiUrl)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(d => {
        const n = Number(d.members ?? d.memberCount ?? d.member_count);
        if (n > 0) document.querySelector('[data-stat="members"]').textContent = n.toLocaleString("de-DE");
      })
      .catch(() => {});
  }

  const burger = document.querySelector(".burger");
  const menu = document.querySelector(".menu");
  const setMenu = open => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  };
  burger.onclick = () => setMenu(!menu.classList.contains("open"));
  menu.onclick = e => { if (e.target.closest("a")) setMenu(false); };

  document.getElementById("agb-open").onclick = () => document.getElementById("agb").showModal();

  // Store und Shop-Pakete: erst Hinweis auf die Discord-Mitgliedschaft
  const gate = document.getElementById("gate");
  const go = document.getElementById("gate-go");
  go.target = "_blank";
  go.rel = "noopener";
  $('[data-link="webStoreUrl"], [data-link="shopPackagesUrl"]').forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    go.href = a.href;
    gate.showModal();
  }));
  gate.querySelectorAll("a").forEach(a => a.addEventListener("click", () => gate.close()));

  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.15 });
    $(".reveal").forEach(el => io.observe(el));
  }
})();
