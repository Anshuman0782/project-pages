(() => {
  const P = window.PROJECTS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, "0");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const vh = () => window.innerHeight;

  const firstImg = (p) => (p.images && p.images[0]) || (p.phones && p.phones[0]) || null;
  const gallery = (p) => [...(p.images || []), ...(p.phones || [])];
  const arrow = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;

  // readable text colour on top of the accent
  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
  };

  /* ---------- small builders ---------- */
  const img = (src, alt, zoom, extra = "") =>
    `<img src="${src}" alt="${alt}" loading="lazy" decoding="async" ${zoom != null ? `data-zoom="${zoom}"` : ""} ${extra}>`;

  const frame = (p, inner, cls = "") =>
    `<div class="frame ${cls}"><div class="frame__bar"><i></i><i></i><i></i><span>${p.url || ""}</span></div><div class="frame__view">${inner}</div></div>`;

  const phone = (src, alt, zoom) => `<div class="phone">${img(src, alt, zoom)}</div>`;

  const slides = (p, list) => {
    const imgs = list.map((s, i) => img(s, `${p.title} screen ${i + 1}`, i, i === 0 ? 'class="on"' : "")).join("");
    const tabs = list.length > 1
      ? `<div class="tabs" role="tablist" aria-label="${p.title} screens">${list.map((_, i) => `<button role="tab" aria-label="Screen ${i + 1}"><i></i></button>`).join("")}</div>`
      : "";
    return `<div class="slides" data-slides>${frame(p, imgs)}${tabs}</div>`;
  };

  /* ---------- MEDIA layouts ---------- */
  const MEDIA = {
    slides: (p) => slides(p, p.images),

    bento: (p) => {
      const caps = ["Storefront", "Shop", "Product range", "Admin · Products", "Admin · Inventory"];
      return `<div class="bento">${p.images.map((s, i) =>
        `<div class="cell"><span class="cap">${caps[i]}</span><div class="frame__view">${img(s, `${p.title} — ${caps[i]}`, i)}</div></div>`).join("")}</div>`;
    },

    devices: (p) => {
      const n = p.images.length;
      const phones = p.phones.map((s, i) => `<div data-pp="${i ? 40 : -30}" class="phone-wrap">${phone(s, `${p.title} on mobile`, n + i)}</div>`).join("");
      return `<div class="devices ${p.flip ? "flip" : ""} ${p.tilt ? "tilt tilt-area" : ""}">${slides(p, p.images)}<div class="phones">${phones}</div></div>`;
    },

    phones: (p) =>
      `<div class="phones-wrap"><div class="phones-row">${p.phones.map((s, i) => phone(s, `${p.title} screen ${i + 1}`, i)).join("")}</div></div>`,

    pair: (p) =>
      `<div class="pair ${p.scan ? "scan" : ""}">${p.images.map((s, i) =>
        `<figure data-py="${i ? -50 : 20}">${frame(p, img(s, `${p.title} — ${p.labels[i]}`, i))}<figcaption><b>${pad(i + 1)}</b>${p.labels[i]}</figcaption></figure>`).join("")}</div>`,

    fan: (p) => `<div class="fan">${p.images.map((s, i) => frame(p, img(s, `${p.title} screen ${i + 1}`, i))).join("")}</div>`,

    deck: (p) =>
      `<div class="deck"><div class="deck__cards">${p.images.map((s, i) =>
        `<div class="frame" style="--i:${i}"><div class="frame__bar"><i></i><i></i><i></i><span>${p.url}</span></div><div class="frame__view">${img(s, `${p.title} screen ${i + 1}`, i)}</div></div>`).join("")}</div>
        <div class="deck__ctrl"><span class="deck__count"><span data-deck-n>01</span> / ${pad(p.images.length)}</span><button data-deck-next>Next screen <span aria-hidden="true">→</span></button></div></div>`,

    terminal: () => `
      <div class="term" data-term>
        <div class="term__side"><b>acme/shop-api</b><span class="on">Ask the repo</span><span>Find bugs</span><span>ER diagram</span><span>Generate README</span><span>Commit &amp; push</span></div>
        <div class="term__main">
          <div class="term__ask">Why do logins fail after an hour?</div>
          <div class="term__lines">
            <p class="dim">→ cloning github.com/acme/shop-api</p>
            <p class="ok">✓ indexed 412 files into the vector store</p>
            <p class="dim">→ tracing routes/login.js → middleware/auth.js</p>
            <p class="warn">! middleware/auth.js:42 — token expiry is never checked</p>
            <p>  Expired tokens fall through to a refresh call that silently fails.</p>
            <p class="ok">✓ patch written · tests passing</p>
            <p class="ok">✓ committed &amp; pushed  fix(auth): validate token expiry</p>
            <p><span class="term__caret"></span></p>
          </div>
        </div>
      </div>`
  };

  /* ---------- Intro ---------- */
  const introImgs = $("#introImgs");
  P.forEach((p) => {
    const s = firstImg(p);
    const el = document.createElement("div");
    el.style.cssText = `position:absolute;inset:0;background:${p.theme.bg};opacity:0`;
    if (s) el.innerHTML = p.media === "phones"
      ? `<img src="${s}" alt="" style="position:static;height:100%;width:auto;margin:auto;object-fit:contain;opacity:1">`
      : `<img src="${s}" alt="" style="opacity:1">`;
    else el.innerHTML = `<span style="position:absolute;inset:0;display:grid;place-items:center;color:${p.theme.ac};font:600 14px ui-monospace,monospace">&gt; repomind_<\/span>`;
    if (p.media === "phones") el.style.display = "flex";
    introImgs.appendChild(el);
  });

  /* ---------- Reel ---------- */
  const reelSrc = P.filter((p) => p.images).map((p) => p.images);
  const rowA = reelSrc.map((l) => l[0]);
  const rowB = reelSrc.map((l) => l[1] || l[0]).reverse();
  $("#reelA").innerHTML = [...rowA, ...rowA.slice(0, 3)].map((s) => `<img src="${s}" alt="">`).join("");
  $("#reelB").innerHTML = [...rowB, ...rowB.slice(0, 3)].map((s) => `<img src="${s}" alt="">`).join("");

  /* ---------- Index ---------- */
  $("#indexList").innerHTML = P.map((p, i) => `
    <li><a class="index__row" href="#p-${p.id}" data-i="${i}">
      <span class="n">${pad(i + 1)}</span><span class="t">${p.title}</span>
      <span class="k">${p.kind}</span><span class="s">${p.stack.slice(0, 3).join(", ")}</span><span class="a" aria-hidden="true">↘</span>
    </a></li>`).join("");

  /* ---------- Projects ---------- */
  $("#projects").innerHTML = P.map((p, i) => {
    const t = p.theme;
    const words = p.title.split(" ").map((w) => `<span class="w"><span>${w}</span></span>`).join(" ");
    const link = p.live
      ? `<a class="proj__link" href="${p.live}" target="_blank" rel="noopener">Visit live site ${arrow}</a>`
      : `<span class="proj__private">Private build — demo on request</span>`;
    return `
    <article class="proj" id="p-${p.id}" data-i="${i}" style="--bg:${t.bg};--fg:${t.fg};--ac:${t.ac};--linkfg:${lum(t.ac) > .4 ? "#141414" : "#fff"}">
      <header class="proj__head">
        <span class="proj__num">${pad(i + 1)} / ${pad(P.length)}</span>
        <h2 class="proj__title">${words}</h2>
        <div class="proj__info">
          <p class="proj__kind"><i></i>${p.kind}</p>
          <p class="proj__desc">${p.desc}</p>
          <ul class="proj__stack">${p.stack.map((s) => `<li>${s}</li>`).join("")}</ul>
          ${link}
        </div>
      </header>
      <div class="stage" data-stage><div class="stage__inner">${MEDIA[p.media](p)}</div></div>
    </article>`;
  }).join("");

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Slides controller ---------- */
  const slideCtl = [];
  $$("[data-slides]").forEach((root) => {
    const imgs = $$(".frame__view img", root);
    const tabs = $(".tabs", root);
    if (!tabs) return;
    const btns = $$("button", tabs);
    const st = { i: 0, hover: false, vis: false };
    const sync = () => tabs.classList.toggle("paused", st.hover || !st.vis);
    const go = (n) => {
      st.i = (n + imgs.length) % imgs.length;
      imgs.forEach((im, k) => im.classList.toggle("on", k === st.i));
      btns.forEach((b, k) => {
        b.classList.remove("on");
        b.classList.toggle("done", k < st.i);
        b.setAttribute("aria-selected", k === st.i);
      });
      void btns[st.i].offsetWidth; // restart the fill animation
      btns[st.i].classList.add("on");
    };
    btns.forEach((b, k) => {
      b.addEventListener("click", () => go(k));
      $("i", b).addEventListener("animationend", () => go(st.i + 1));
    });
    root.addEventListener("mouseenter", () => { st.hover = true; sync(); });
    root.addEventListener("mouseleave", () => { st.hover = false; sync(); });
    go(0); sync();
    slideCtl.push({ root, set: (v) => { st.vis = v; sync(); } });
  });

  /* ---------- Deck (Quantum) ---------- */
  $$(".deck").forEach((deck) => {
    const cards = $$(".frame", deck);
    const n = $("[data-deck-n]", deck);
    let order = cards.map((_, i) => i), busy = false, cur = 0;
    const layout = () => order.forEach((c, pos) => cards[c].style.setProperty("--i", pos));
    $("[data-deck-next]", deck).addEventListener("click", () => {
      if (busy) return; busy = true;
      const top = cards[order[0]];
      top.classList.add("out");
      setTimeout(() => {
        order.push(order.shift());
        top.classList.remove("out");
        layout();
        cur = (cur + 1) % cards.length;
        n.textContent = pad(cur + 1);
        busy = false;
      }, reduce ? 0 : 380);
    });
  });

  /* ---------- Tilt (QR phone) ---------- */
  if (finePointer) $$(".tilt").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      $$(".phone", el).forEach((ph) => { ph.style.setProperty("--ry", `${x * 24}deg`); ph.style.setProperty("--rx", `${-y * 14}deg`); });
    });
    el.addEventListener("mouseleave", () => $$(".phone", el).forEach((ph) => { ph.style.removeProperty("--ry"); ph.style.removeProperty("--rx"); }));
  });

  /* ---------- In-view triggers ---------- */
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    const el = e.target;
    if (el.classList.contains("proj") && e.isIntersecting) el.classList.add("in");
    if (el.classList.contains("fan")) el.classList.toggle("open", e.isIntersecting);
    if (el.hasAttribute("data-term") && e.isIntersecting && !el.dataset.done) {
      el.dataset.done = 1;
      $$(".term__lines p", el).forEach((p, k) => setTimeout(() => p.classList.add("on"), reduce ? 0 : 400 + k * 520));
    }
    const s = slideCtl.find((c) => c.root === el);
    if (s) s.set(e.isIntersecting);
  }), { threshold: 0, rootMargin: "0px 0px -18% 0px" });
  $$(".proj, .fan, [data-term]").forEach((el) => io.observe(el));
  slideCtl.forEach((c) => io.observe(c.root));

  /* ---------- Scroll-linked motion ---------- */
  const stages = $$("[data-stage]");
  const projs = $$(".proj");
  const reelA = $("#reelA"), reelB = $("#reelB"), reel = $(".reel");
  const now = $(".now"), nowNum = $("#nowNum"), nowName = $("#nowName"), nowBar = $("#nowBar");
  let lastNow = -1;

  const frameTick = () => {
    const h = vh();

    // reel rows drift in opposite directions
    const rr = reel.getBoundingClientRect();
    if (rr.bottom > 0 && rr.top < h) {
      const p = (h - rr.top) / (h + rr.height);
      const maxA = reelA.scrollWidth - innerWidth, maxB = reelB.scrollWidth - innerWidth;
      reelA.style.transform = `translate3d(${-p * maxA * .55}px,0,0)`;
      reelB.style.transform = `translate3d(${-(1 - p) * maxB * .55}px,0,0)`;
    }

    stages.forEach((st) => {
      const r = st.getBoundingClientRect();
      if (r.bottom < -100 || r.top > h + 100) return;
      const enter = clamp((h - r.top) / (h * .75));
      st.style.setProperty("--ci", `${((1 - enter) * 6).toFixed(2)}%`);
      st.style.setProperty("--si", (.93 + enter * .07).toFixed(4));
      const through = clamp((h - r.top) / (h + r.height)); // 0 → 1 while passing

      $$("[data-py]", st).forEach((el) => {
        const target = el.classList.contains("cell") ? el : el.querySelector(".frame") || el;
        target.style.setProperty("--y", `${((.5 - through) * +el.dataset.py * 1.6).toFixed(1)}px`);
      });
      $$("[data-pp]", st).forEach((el) => {
        const ph = el.querySelector(".phone");
        ph.style.setProperty("--py", `${((.5 - through) * +el.dataset.pp * 2).toFixed(1)}px`);
      });
      const row = $(".phones-row", st);
      if (row) {
        const over = row.scrollWidth - st.clientWidth;
        const k = clamp(through * 1.5 - .25);
        row.style.setProperty("--px", `${over > 0 ? (-over * k).toFixed(1) : (-over / 2).toFixed(1)}px`);
      }
    });

    // current-project pill
    let cur = -1;
    projs.forEach((pr, i) => {
      const r = pr.getBoundingClientRect();
      if (r.top < h * .82) pr.classList.add("in");
      if (r.top < h * .55 && r.bottom > h * .45) cur = i;
    });
    now.classList.toggle("on", cur >= 0);
    if (cur >= 0) {
      if (cur !== lastNow) { nowNum.textContent = `${pad(cur + 1)}/${pad(P.length)}`; nowName.textContent = P[cur].title; lastNow = cur; }
      const r = projs[cur].getBoundingClientRect();
      nowBar.style.transform = `scaleX(${clamp((h * .5 - r.top) / r.height).toFixed(3)})`;
    }
  };

  let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { frameTick(); ticking = false; }); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  frameTick();

  /* ---------- Index hover preview ---------- */
  if (finePointer) {
    const peek = $(".peek"), inner = $(".peek__in");
    inner.innerHTML = P.map((p) => {
      const s = firstImg(p);
      return s
        ? `<img src="${s}" alt="" loading="lazy" style="${p.media === "phones" ? `object-fit:contain;background:${p.theme.bg}` : ""}">`
        : `<img alt="" style="background:${p.theme.bg}">`;
    }).join("");
    const pics = $$("img", inner);
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, on = false;
    const move = () => {
      x += (tx - x) * .14; y += (ty - y) * .14;
      const rot = clamp((tx - x) * .04, -8, 8);
      peek.style.transform = `translate3d(${x}px,${y}px,0) rotate(${rot}deg)`;
      raf = on || Math.abs(tx - x) > .5 ? requestAnimationFrame(move) : 0;
    };
    $("#indexList").addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(move); });
    $$(".index__row").forEach((row) => {
      row.addEventListener("mouseenter", (e) => {
        if (!on) { x = tx = e.clientX; y = ty = e.clientY; }
        on = true; peek.classList.add("on");
        pics.forEach((im, k) => im.classList.toggle("on", k === +row.dataset.i));
      });
    });
    $("#indexList").addEventListener("mouseleave", () => { on = false; peek.classList.remove("on"); });
  }

  /* ---------- Lightbox ---------- */
  const lb = $(".lb"), lbImg = $("#lbImg"), lbTitle = $("#lbTitle"), lbCount = $("#lbCount");
  let lbList = [], lbI = 0, lastFocus = null;
  const lbShow = () => { lbImg.src = lbList[lbI]; lbCount.textContent = `${pad(lbI + 1)} / ${pad(lbList.length)}`; };
  const lbOpen = (p, i) => {
    lbList = gallery(p); lbI = i; lbTitle.textContent = p.title; lbShow();
    lastFocus = document.activeElement;
    lb.hidden = false; requestAnimationFrame(() => lb.classList.add("on"));
    document.body.style.overflow = "hidden"; $("#lbClose").focus();
  };
  const lbClose = () => {
    lb.classList.remove("on"); document.body.style.overflow = "";
    setTimeout(() => { lb.hidden = true; }, 300);
    lastFocus && lastFocus.focus();
  };
  const lbStep = (d) => { lbI = (lbI + d + lbList.length) % lbList.length; lbShow(); };
  document.addEventListener("click", (e) => {
    const z = e.target.closest("[data-zoom]");
    if (!z) return;
    const pr = z.closest(".proj");
    lbOpen(P[+pr.dataset.i], +z.dataset.zoom);
  });
  $("#lbClose").addEventListener("click", lbClose);
  $("#lbPrev").addEventListener("click", () => lbStep(-1));
  $("#lbNext").addEventListener("click", () => lbStep(1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb__stage")) lbClose(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowRight") lbStep(1);
    if (e.key === "ArrowLeft") lbStep(-1);
  });

  /* ---------- Intro sequence ---------- */
  const intro = $(".intro");
  const introEls = [...introImgs.children];
  const name = $("#introName"), num = $("#introNum");
  document.body.classList.add("is-loading");

  const loaded = Promise.race([
    Promise.all([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      ...$$("img", introImgs).map((im) => im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; }))
    ]),
    new Promise((r) => setTimeout(r, 4000))
  ]);

  const step = reduce ? 0 : 150;
  const cycle = new Promise((done) => {
    let k = 0;
    const show = () => {
      introEls.forEach((el, j) => { el.style.opacity = j === k ? 1 : 0; });
      name.textContent = P[k].title; num.textContent = pad(k + 1);
      if (++k < P.length) setTimeout(show, step); else setTimeout(done, step * 2);
    };
    setTimeout(show, reduce ? 0 : 350);
  });

  Promise.all([loaded, cycle]).then(() => {
    intro.classList.add("is-done");
    document.body.classList.remove("is-loading");
    setTimeout(() => document.body.classList.add("is-ready"), reduce ? 0 : 350);
    setTimeout(() => intro.remove(), 1400);
  });
})();
