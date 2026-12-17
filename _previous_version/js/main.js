(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, "0");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const P = window.PROJECTS || [];
  const ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  /* ---------- Media builders ---------- */
  const groups = {}; // lightbox image groups per project

  const zoom = (p, src) => {
    const g = (groups[p.id] ||= []);
    let k = g.indexOf(src);
    if (k < 0) { g.push(src); k = g.length - 1; }
    return `data-zoom="${p.id}|${k}"`;
  };
  const alt = (p, i) => `${p.title} — screen ${i + 1}`;

  const browser = (p, srcs, extra = "") => `
    <div class="frame frame--browser">
      <div class="bar"><i></i><i></i><i></i><span>${p.url || (p.live || "").replace(/^https?:\/\//, "").replace(/\/$/, "")}</span></div>
      <div class="view">${srcs.map((s, i) => `<img src="${s}" alt="${alt(p, i)}" loading="lazy" decoding="async" class="${i === 0 ? "on" : ""}" ${zoom(p, s)}>`).join("")}${extra}</div>
    </div>`;

  const phone = (p, src, style = "") => `
    <div class="frame frame--phone" style="${style}"><img src="${src}" alt="${p.title} — mobile screen" loading="lazy" decoding="async" ${zoom(p, src)}></div>`;

  const stack = (p, imgs, extra = "") => `
    <div class="stack" data-stack>
      ${browser(p, imgs, extra)}
      ${imgs.length > 1 ? `<div class="thumbs mono">${imgs.map((_, i) => `<button class="${i === 0 ? "on" : ""}" aria-label="Show screen ${i + 1}"><span>${pad(i + 1)}</span></button>`).join("")}</div>` : ""}
    </div>`;

  const MEDIA = {
    stack: (p) => stack(p, p.images),
    bento: (p) => `<div class="bento">${p.images.map((s) => browser(p, [s])).join("")}</div>`,
    mix: (p) => `<div class="mix">${stack(p, p.images)}<div class="phones">${p.phones.map((s) => phone(p, s)).join("")}</div></div>`,
    fan: (p) => `<div class="fan">${p.phones.map((s, i) => phone(p, s, `--k:${i - 2};--a:${Math.abs(i - 2)}`)).join("")}</div>`,
    duo: (p) => `<div class="duo">${stack(p, p.images)}${phone(p, p.phones[0])}</div>`,
    cascade: (p) => `<div class="cascade">${p.images.map((s) => browser(p, [s])).join("")}</div>`,
    scan: (p) => `<div class="scan">${stack(p, p.images, '<div class="corners"><i></i><i></i><i></i><i></i></div>')}</div>`,
    compare: (p) => {
      zoom(p, p.images[0]); zoom(p, p.images[1]);
      return `
      <div class="compare frame frame--browser" data-compare>
        <div class="bar"><i></i><i></i><i></i><span>${p.live.replace(/^https?:\/\//, "")}</span></div>
        <div class="view">
          <img src="${p.images[0]}" alt="${p.title} — PDF upload workspace" loading="lazy">
          <img class="after" src="${p.images[1]}" alt="${p.title} — side-by-side HTML block editor" loading="lazy">
          <div class="handle"></div>
          <div class="labels mono"><span>01 · Drop the PDF</span><span>02 · Edit it as HTML</span></div>
          <input type="range" min="0" max="100" value="50" aria-label="Drag to compare upload screen and editor">
        </div>
      </div>
      <p class="term-caption mono">↔ Drag across the screen to compare</p>`;
    },
    terminal: () => `
      <div class="term frame--browser">
        <div class="bar"><i></i><i></i><i></i><span>repomind — ~/projects</span></div>
        <pre data-term aria-label="Example RepoMind terminal session"></pre>
      </div>
      <p class="term-caption mono">Illustrative session · live demo available on request</p>`
  };

  /* ---------- Render index + cases ---------- */
  const indexEl = $("#index");
  const casesEl = $("#cases");

  indexEl.innerHTML = P.map((p, i) => `
    <li data-f="${p.filters.join(" ")}">
      <a href="#case-${p.id}" data-peek="${(p.images || p.phones || [""])[0]}" ${!p.images && p.phones ? 'data-portrait="1"' : ""}>
        <span class="mono">No.${pad(i + 1)}</span>
        <span class="t">${p.title}</span>
        <span class="s mono knd">${p.kind}</span>
        <span class="s mono stk">${p.stack.slice(0, 3).join(" · ")}</span>
        <span class="go">${ARROW}</span>
      </a>
    </li>`).join("");

  casesEl.innerHTML = P.map((p, i) => `
    <article class="case case--${p.layout}" id="case-${p.id}" data-case="${i}">
      <div class="case__grid">
        <div class="case__info">
          <div class="case__num"><b>${pad(i + 1)}</b><span class="mono case__kind">${p.kind}</span></div>
          <h2 class="case__title" ${p.scramble ? "data-scramble" : "data-split"}>${p.title}</h2>
          <div class="case__desc-wrap">
            <p class="case__hook" data-reveal>${p.hook}</p>
            <p class="case__desc" data-reveal style="--d:.05s">${p.desc}</p>
            <ul class="case__tags mono" data-reveal style="--d:.1s">${p.stack.map((s) => `<li>${s}</li>`).join("")}</ul>
            <div class="case__links mono" data-reveal style="--d:.15s">
              ${p.live
                ? `<a class="btn" href="${p.live}" target="_blank" rel="noopener" data-magnet>Visit live site ${ARROW}</a>`
                : `<a class="btn btn--ghost" href="#contact" data-magnet>Ask for a demo ${ARROW}</a><span class="note">Private build · walkthrough on request</span>`}
            </div>
          </div>
        </div>
        <div class="case__media" data-reveal data-progress>${MEDIA[p.media](p)}</div>
      </div>
    </article>`).join("");

  /* ---------- Split text into words ---------- */
  let wi = 0;
  const splitNode = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(" "); return; }
          const w = document.createElement("span"); w.className = "w";
          const inner = document.createElement("span"); inner.className = "wi";
          inner.style.setProperty("--i", wi++);
          inner.textContent = part;
          w.append(inner); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) splitNode(n);
    });
  };
  $$("[data-split]").forEach((el) => { wi = 0; splitNode(el); });

  /* ---------- Reveal on scroll ---------- */
  const heroTitle = $(".hero__name");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      if (e.target === heroTitle && !document.documentElement.classList.contains("loaded")) return;
      e.target.classList.add("in");
      e.target.dispatchEvent(new CustomEvent("inview"));
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  $$("[data-split],[data-reveal],[data-scramble],[data-term],[data-count]").forEach((el) => io.observe(el));

  /* ---------- Loader ---------- */
  const finishLoad = () => {
    document.documentElement.classList.add("loaded");
    setTimeout(() => heroTitle.classList.add("in"), 350);
  };
  (() => {
    const cnt = $("#loaderCount"), bar = $("#loaderBar");
    if (reduce) { finishLoad(); return; }
    const dur = 1500, t0 = performance.now();
    let ready = false;
    window.addEventListener("load", () => (ready = true));
    setTimeout(() => (ready = true), 3500); // never block forever
    const tick = (t) => {
      let k = clamp((t - t0) / dur, 0, 1);
      if (!ready) k = Math.min(k, 0.9);
      const e = 1 - Math.pow(1 - k, 3);
      cnt.textContent = pad(Math.round(e * 100)).replace(/^100$/, "100");
      bar.style.setProperty("--p", e);
      if (k < 1) requestAnimationFrame(tick); else setTimeout(finishLoad, 150);
    };
    requestAnimationFrame(tick);
  })();

  /* ---------- Theme switching per section ---------- */
  const root = document.documentElement;
  const metaTheme = $('meta[name="theme-color"]');
  const PAPER = { bg: "#ece6da", fg: "#15130f", accent: "#e5481b" };
  const applyTheme = (t) => {
    root.style.setProperty("--bg", t.bg);
    root.style.setProperty("--fg", t.fg);
    root.style.setProperty("--accent", t.accent);
    metaTheme.setAttribute("content", t.bg);
  };
  const counter = $(".counter"), cNow = $("#cNow"), cBar = $("#cBar");
  const themeIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const i = e.target.dataset.case;
      if (i !== undefined) {
        applyTheme(P[i].theme);
        counter.classList.add("on");
        cNow.textContent = pad(+i + 1);
        cBar.style.setProperty("--p", (+i + 1) / P.length);
      } else {
        applyTheme(PAPER);
        counter.classList.remove("on");
      }
    });
  }, { rootMargin: "-50% 0px -50% 0px" });
  $$("[data-theme], .case, .marquee").forEach((el) => themeIO.observe(el));

  /* ---------- Scroll-linked progress (--p) ---------- */
  const progEls = $$("[data-progress]");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const vh = innerHeight;
      progEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        el.style.setProperty("--p", reduce ? 1 : clamp((vh - r.top) / (vh * 0.85), 0, 1).toFixed(3));
      });
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Image stacks (crossfade + autoplay) ---------- */
  $$("[data-stack]").forEach((st) => {
    const imgs = $$(".view img", st), btns = $$(".thumbs button", st);
    if (imgs.length < 2) return;
    let i = 0, timer = null, visible = false;
    const DUR = 4200;
    st.style.setProperty("--dur", DUR + "ms");
    const show = (n) => {
      i = (n + imgs.length) % imgs.length;
      imgs.forEach((im, k) => im.classList.toggle("on", k === i));
      btns.forEach((b, k) => { b.classList.remove("on"); if (k === i) { void b.offsetWidth; b.classList.add("on"); } });
    };
    const play = () => { clearInterval(timer); if (visible && !reduce) timer = setInterval(() => show(i + 1), DUR); };
    btns.forEach((b, k) => b.addEventListener("click", () => { show(k); play(); }));
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { show(i); play(); } else clearInterval(timer); }, { threshold: 0.3 }).observe(st);
  });

  /* ---------- Compare slider ---------- */
  $$("[data-compare]").forEach((c) => {
    const r = $("input", c);
    const set = () => c.style.setProperty("--x", r.value + "%");
    r.addEventListener("input", set);
    set();
    // gentle hint when it first appears
    c.closest(".case__media").addEventListener("inview", () => {
      if (reduce) return;
      let t0 = null;
      const anim = (t) => {
        t0 ??= t;
        const k = (t - t0) / 1600;
        if (k > 1) { r.value = 50; set(); return; }
        r.value = 50 + Math.sin(k * Math.PI * 2) * 22; set();
        requestAnimationFrame(anim);
      };
      setTimeout(() => requestAnimationFrame(anim), 600);
    }, { once: true });
  });

  /* ---------- Terminal typing ---------- */
  const TERM = [
    ["cmd", "repomind analyze github.com/acme/storefront"],
    ["out", '<span class="ok">✓</span> cloned · 1,284 files embedded into vector store'],
    ["out", '<span class="ok">✓</span> code graph built — 312 modules, 41 services'],
    ["out", '<span class="warn">!</span> 3 faults found'],
    ["out", '<span class="dim">  └ src/cart/checkout.ts:88</span>   unhandled promise rejection'],
    ["out", '<span class="dim">  └ api/orders.py:142</span>        query built from raw user input'],
    ["out", '<span class="dim">  └ lib/auth/session.js:19</span>   token never expires'],
    ["cmd", 'repomind ask "where is the discount logic?"'],
    ["out", '→ pricing/rules.ts › applyCoupon() — called from 4 places, explained below…'],
    ["cmd", "repomind fix --commit --push"],
    ["out", '<span class="ok">✓</span> patched 3 files · commit 9f2c1ab “fix: harden checkout &amp; auth” · pushed'],
    ["cmd", "repomind readme && repomind er-diagram"],
    ["out", '<span class="ok">✓</span> README.md generated   <span class="ok">✓</span> er-diagram.svg exported']
  ];
  $$("[data-term]").forEach((pre) => {
    const prompt = '<span class="p">❯</span> ';
    const caret = '<span class="caret"></span>';
    const render = (done, partial = "") => (pre.innerHTML = done.join("\n") + (done.length ? "\n" : "") + partial + caret);
    if (reduce) { render(TERM.map(([t, s]) => (t === "cmd" ? prompt + s : s))); return; }
    render([], prompt);
    pre.addEventListener("inview", async () => {
      const done = [];
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      for (const [type, text] of TERM) {
        if (type === "cmd") {
          for (let c = 1; c <= text.length; c++) { render(done, prompt + text.slice(0, c)); await wait(22 + Math.random() * 40); }
          done.push(prompt + text); await wait(380);
        } else { done.push(text); render(done); await wait(240); }
      }
      render(done, prompt);
    }, { once: true });
  });

  /* ---------- Scramble titles ---------- */
  const GLYPHS = "01ΨΦ∑λ⟨⟩|+−×#%&";
  $$("[data-scramble]").forEach((el) => {
    const final = el.textContent;
    el.addEventListener("inview", () => {
      if (reduce) return;
      const t0 = performance.now(), dur = 1400;
      const step = (t) => {
        const k = clamp((t - t0) / dur, 0, 1);
        el.textContent = [...final].map((ch, i) => (ch === " " || i / final.length < k) ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]).join("");
        if (k < 1) requestAnimationFrame(step); else el.textContent = final;
      };
      requestAnimationFrame(step);
    }, { once: true });
  });

  /* ---------- Count-up stats ---------- */
  $$("[data-count]").forEach((el) => {
    const n = +el.dataset.count;
    el.addEventListener("inview", () => {
      if (reduce) return;
      const t0 = performance.now();
      const step = (t) => {
        const k = clamp((t - t0) / 1400, 0, 1);
        el.textContent = pad(Math.round(n * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(step);
      };
      setTimeout(() => requestAnimationFrame(step), 1200);
    }, { once: true });
  });

  /* ---------- Filters ---------- */
  const rows = $$("#index li");
  $$(".chip").forEach((chip) => {
    const f = chip.dataset.filter;
    if (f !== "all") $("sup", chip).textContent = rows.filter((r) => r.dataset.f.includes(f)).length;
    chip.addEventListener("click", () => {
      $$(".chip").forEach((c) => c.classList.toggle("is-on", c === chip));
      rows.forEach((r) => r.classList.toggle("is-dim", f !== "all" && !r.dataset.f.split(" ").includes(f)));
    });
  });

  /* ---------- Cursor + index peek ---------- */
  if (fine && !reduce) {
    const cur = $(".cursor"), peek = $(".peek");
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, px = mx, py = my;
    addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    const loop = () => {
      cx += (mx - cx) * 0.25; cy += (my - cy) * 0.25;
      px += (mx - px) * 0.12; py += (my - py) * 0.12;
      cur.style.transform = `translate(${cx}px, ${cy}px)`;
      peek.style.transform = `translate(${px + 28}px, ${py - 110}px) rotate(${clamp((mx - px) * 0.08, -8, 8)}deg)`;
      requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener("mouseover", (e) => {
      const z = e.target.closest("[data-zoom], #index a");
      const l = e.target.closest("a, button, input");
      cur.classList.toggle("is-view", !!z);
      cur.classList.toggle("is-link", !z && !!l);
    });
    $$("#index a").forEach((a) => {
      a.addEventListener("mouseenter", () => {
        peek.innerHTML = a.dataset.peek
          ? `<img src="${a.dataset.peek}" alt="" class="${a.dataset.portrait ? "portrait" : ""}">`
          : `<div class="peek__term mono"><span>❯ repomind analyze</span><span>✓ 1,284 files indexed</span><span>! 3 faults found</span><span>✓ fixed · committed · pushed</span></div>`;
        peek.classList.add("on");
      });
      a.addEventListener("mouseleave", () => peek.classList.remove("on"));
    });

    // hero card parallax
    const cards = $$(".hero__float .card");
    $(".hero").addEventListener("mousemove", (e) => {
      const dx = e.clientX / innerWidth - 0.5, dy = e.clientY / innerHeight - 0.5;
      cards.forEach((c, i) => {
        const d = (i + 1) * 14;
        c.style.setProperty("--mx", `${dx * d}px`);
        c.style.setProperty("--my", `${dy * d}px`);
      });
    });

    // magnetic buttons
    document.addEventListener("mousemove", (e) => {
      const m = e.target.closest("[data-magnet], .badge");
      $$("[data-magnet].mag, .badge.mag").forEach((el) => { if (el !== m) { el.style.transform = ""; el.classList.remove("mag"); } });
      if (!m) return;
      const r = m.getBoundingClientRect();
      m.classList.add("mag");
      m.style.transition = "transform .3s cubic-bezier(.2,.7,.1,1)";
      m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
  }

  /* ---------- Services accordion ---------- */
  $$(".svc button").forEach((b) => b.addEventListener("click", () => {
    const li = b.parentElement, open = !li.classList.contains("open");
    $$(".svc").forEach((s) => { s.classList.remove("open"); $("button", s).setAttribute("aria-expanded", "false"); });
    if (open) { li.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
  }));

  /* ---------- Lightbox ---------- */
  const lb = $(".lb"), lbImg = $("#lbImg"), lbTitle = $("#lbTitle"), lbCount = $("#lbCount");
  let lbG = null, lbI = 0, lastFocus = null;
  const lbShow = (n) => {
    const g = groups[lbG];
    lbI = (n + g.length) % g.length;
    lbImg.src = g[lbI];
    lbImg.alt = `${lbTitle.textContent} — screen ${lbI + 1}`;
    lbCount.textContent = `${pad(lbI + 1)} / ${pad(g.length)}`;
  };
  const lbOpen = (id, k) => {
    lbG = id; lastFocus = document.activeElement;
    lbTitle.textContent = P.find((p) => p.id === id).title;
    lbShow(k);
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    $("#lbClose").focus();
  };
  const lbClose = () => { lb.classList.remove("open"); document.body.style.overflow = ""; lastFocus?.focus(); };
  document.addEventListener("click", (e) => {
    const z = e.target.closest("[data-zoom]");
    if (!z) return;
    const [id, k] = z.dataset.zoom.split("|");
    lbOpen(id, +k);
  });
  $("#lbClose").addEventListener("click", lbClose);
  $("#lbPrev").addEventListener("click", () => lbShow(lbI - 1));
  $("#lbNext").addEventListener("click", () => lbShow(lbI + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb__stage")) lbClose(); });
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowRight") lbShow(lbI + 1);
    if (e.key === "ArrowLeft") lbShow(lbI - 1);
  });
  let tx = 0;
  lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) lbShow(lbI + (d < 0 ? 1 : -1)); });

  /* ---------- Mobile menu ---------- */
  const burger = $(".nav__burger"), menu = $(".menu");
  const setMenu = (open) => {
    root.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.setAttribute("aria-hidden", !open);
  };
  burger.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
  $$(".menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  matchMedia("(min-width: 761px)").addEventListener("change", (e) => e.matches && setMenu(false));
  addEventListener("keydown", (e) => e.key === "Escape" && root.classList.contains("menu-open") && setMenu(false));

  /* ---------- Clock ---------- */
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
  const tickClock = () => { const t = fmt.format(new Date()); $("#clock").textContent = t; $("#clockM").textContent = t + " IST"; };
  tickClock(); setInterval(tickClock, 20000);
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Contact ---------- */
  const C = window.CONTACT || {};
  const mail = $("#mail");
  $("#mailText").textContent = C.email;
  $("#socials").innerHTML =
    `<a class="btn" href="mailto:${C.email}?subject=${encodeURIComponent("New project enquiry")}" data-magnet>Start a project ${ARROW}</a>` +
    (C.links || []).map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("");
  mail.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(C.email); } catch { location.href = `mailto:${C.email}`; return; }
    mail.classList.add("is-copied");
    setTimeout(() => mail.classList.remove("is-copied"), 1800);
  });
})();
