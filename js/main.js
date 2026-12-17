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
  const arrow = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;

  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
  };

  /* ---------- small builders ---------- */
  const img = (src, alt, zoom, extra = "") =>
    `<img src="${src}" alt="${alt}" loading="lazy" decoding="async" ${zoom != null ? `data-zoom="${zoom}"` : ""} ${extra}>`;

  const bar = (p) =>
    `<div class="frame__bar"><i></i><i></i><i></i><span>${p.url || ""}</span>${p.live ? `<a class="frame__open" href="${p.live}" target="_blank" rel="noopener">Open ${arrow}</a>` : ""}</div>`;

  const frame = (p, inner, cls = "") => `<div class="frame ${cls}">${bar(p)}<div class="frame__view">${inner}</div></div>`;

  const phone = (src, alt, zoom) => `<div class="phone">${img(src, alt, zoom)}</div>`;

  // Gallery: big screen + thumbnails. Hover (or tap) a thumbnail to switch.
  const viewer = (p, list) => {
    const labels = p.labels || [];
    const main = list.map((s, i) => img(s, `${p.title} — ${labels[i] || "screen " + (i + 1)}`, i, i === 0 ? 'class="on first"' : "")).join("");
    const thumbs = list.length > 1
      ? `<div class="thumbs" role="tablist" aria-label="${p.title} screens">${list.map((s, i) => `
          <button class="thumb ${i === 0 ? "on" : ""}" role="tab" aria-selected="${i === 0}" data-k="${i}">
            <span class="thumb__img"><img src="${s}" alt="" loading="lazy" decoding="async"></span>
            <span class="thumb__lbl"><b>${pad(i + 1)}</b><span>${labels[i] || ""}</span>${p.groups ? `<em>${p.groups[i]}</em>` : ""}</span>
          </button>`).join("")}</div>`
      : "";
    return `<div class="viewer ${p.side ? "viewer--side" : ""}" data-viewer>${frame(p, main, "viewer__main")}${thumbs}</div>`;
  };

  /* ---------- MEDIA layouts ---------- */
  const MEDIA = {
    viewer: (p) => viewer(p, p.images),

    devices: (p) => {
      const n = p.images.length;
      const phones = p.phones.map((s, i) => `<div data-pp="${i ? 40 : -30}" class="phone-wrap">${phone(s, `${p.title} on mobile`, n + i)}</div>`).join("");
      return `<div class="devices ${p.flip ? "flip" : ""} ${p.tilt ? "tilt" : ""}">${viewer(p, p.images)}<div class="phones">${phones}</div></div>`;
    },

    // Coverflow of phone screens
    flow: (p) => `
      <div class="flow" data-flow>
        <div class="flow__track">${p.phones.map((s, i) => `
          <div class="flow__item" data-k="${i}">${phone(s, `${p.title} — ${p.labels[i]}`, i)}</div>`).join("")}
        </div>
        <div class="flow__ctrl">
          <button class="flow__btn" data-dir="-1" aria-label="Previous screen">←</button>
          <span class="flow__lbl"><b data-flow-n>01</b><span data-flow-l>${p.labels[0]}</span></span>
          <button class="flow__btn" data-dir="1" aria-label="Next screen">→</button>
        </div>
      </div>`,

    pair: (p) =>
      `<div class="pair ${p.scan ? "scan" : ""}">${p.images.map((s, i) =>
        `<figure data-py="${i ? -50 : 20}">${frame(p, img(s, `${p.title} — ${p.labels[i]}`, i))}<figcaption><b>${pad(i + 1)}</b>${p.labels[i]}</figcaption></figure>`).join("")}</div>`,

    fan: (p) => `<div class="fan">${p.images.map((s, i) => frame(p, img(s, `${p.title} screen ${i + 1}`, i))).join("")}</div>`,

    deck: (p) =>
      `<div class="deck"><div class="deck__cards">${p.images.map((s, i) =>
        `<div class="frame" style="--i:${i}">${bar(p)}<div class="frame__view">${img(s, `${p.title} — ${p.labels[i]}`, i)}</div></div>`).join("")}</div>
        <div class="deck__ctrl"><span class="deck__count"><b data-deck-n>01</b> / ${pad(p.images.length)} <span data-deck-l>${p.labels[0]}</span></span><button data-deck-next>Next screen <span aria-hidden="true">→</span></button></div></div>`,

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
    el.style.cssText = `position:absolute;inset:0;background:${p.theme.bg};opacity:0;display:flex`;
    el.innerHTML = s
      ? (p.media === "flow"
        ? `<img src="${s}" alt="" style="position:static;height:100%;width:auto;margin:auto;object-fit:contain;opacity:1">`
        : `<img src="${s}" alt="" style="opacity:1">`)
      : `<span style="margin:auto;color:${p.theme.ac};font:600 14px ui-monospace,monospace">&gt; repomind_</span>`;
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
  const host = (u) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
  $("#projects").innerHTML = P.map((p, i) => {
    const t = p.theme;
    const words = p.title.split(" ").map((w) => `<span class="w"><span>${w}</span></span>`).join(" ");
    const cta = p.live
      ? `<a class="live" href="${p.live}" target="_blank" rel="noopener" data-magnet>
           <span class="live__fill" aria-hidden="true"></span>
           <span class="live__top"><span class="live__tag"><i></i>Live now</span><span class="live__arrow">${arrow}</span></span>
           <span class="live__go">Visit the live site</span>
           <span class="live__url">${host(p.live)}</span>
         </a>`
      : `<div class="live live--off">
           <span class="live__top"><span class="live__tag"><i></i>Private build</span></span>
           <span class="live__go">Demo on request</span>
           <span class="live__url">Not publicly hosted</span>
         </div>`;
    return `
    <article class="proj" id="p-${p.id}" data-i="${i}" style="--bg:${t.bg};--fg:${t.fg};--ac:${t.ac};--acfg:${lum(t.ac) > .4 ? "#141414" : "#fff"}">
      <header class="proj__head">
        <div class="proj__num"><span>${pad(i + 1)} / ${pad(P.length)}</span><span class="proj__kind"><i></i>${p.kind}</span></div>
        <h2 class="proj__title">${words}</h2>
        ${cta}
      </header>
      <div class="stage" data-stage><div class="stage__inner">${MEDIA[p.media](p)}</div></div>
      <div class="proj__body">
        <div class="proj__col proj__col--about"><span class="lbl">Overview</span><p class="proj__about">${p.about}</p></div>
        <div class="proj__col"><span class="lbl">Highlights</span><ul class="proj__feat">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul></div>
        <div class="proj__col"><span class="lbl">Built with</span><ul class="proj__stack">${p.stack.map((s) => `<li>${s}</li>`).join("")}</ul></div>
      </div>
    </article>`;
  }).join("");

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Gallery controller ---------- */
  $$("[data-viewer]").forEach((root) => {
    const imgs = $$(".viewer__main .frame__view img", root);
    const thumbs = $$(".thumb", root);
    if (!thumbs.length) return;
    let cur = 0;
    const go = (k) => {
      if (k === cur) return;
      imgs.forEach((im) => im.classList.remove("on", "prev", "first"));
      imgs[cur].classList.add("prev");
      void imgs[k].offsetWidth;
      imgs[k].classList.add("on");
      thumbs.forEach((t, j) => { t.classList.toggle("on", j === k); t.setAttribute("aria-selected", j === k); });
      cur = k;
    };
    thumbs.forEach((t, k) => {
      if (finePointer) t.addEventListener("mouseenter", () => go(k));
      t.addEventListener("click", () => go(k));
      t.addEventListener("focus", () => go(k));
    });
  });

  /* ---------- Coverflow (Learnex) ---------- */
  $$("[data-flow]").forEach((root) => {
    const p = P[+root.closest(".proj").dataset.i];
    const items = $$(".flow__item", root);
    const n = $("[data-flow-n]", root), l = $("[data-flow-l]", root);
    let cur = Math.floor(items.length / 2);
    const set = (k) => {
      cur = (k + items.length) % items.length;
      items.forEach((it, j) => {
        const o = j - cur;
        it.style.setProperty("--o", o);
        it.style.setProperty("--a", Math.abs(o));
        it.classList.toggle("on", o === 0);
        it.classList.toggle("far", Math.abs(o) > 2);
      });
      n.textContent = pad(cur + 1); l.textContent = p.labels[cur];
    };
    items.forEach((it, k) => {
      if (finePointer) it.addEventListener("mouseenter", () => set(k));
      it.addEventListener("click", (e) => { if (k !== cur) { e.stopPropagation(); set(k); } });
    });
    $$(".flow__btn", root).forEach((b) => b.addEventListener("click", () => set(cur + +b.dataset.dir)));
    let sx = null;
    root.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") sx = e.clientX; });
    root.addEventListener("pointerup", (e) => { if (sx != null && Math.abs(e.clientX - sx) > 40) set(cur + (e.clientX < sx ? 1 : -1)); sx = null; });
    set(cur);
  });

  /* ---------- Deck (Quantum) ---------- */
  $$(".deck").forEach((deck) => {
    const p = P[+deck.closest(".proj").dataset.i];
    const cards = $$(".frame", deck);
    const n = $("[data-deck-n]", deck), l = $("[data-deck-l]", deck);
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
        n.textContent = pad(cur + 1); l.textContent = p.labels[cur];
        busy = false;
      }, reduce ? 0 : 380);
    });
  });

  /* ---------- Hover tilt + magnetic live cards ---------- */
  if (finePointer && !reduce) {
    $$(".viewer__main, .deck__cards").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(1600px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
    $$(".tilt").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        $$(".phone", el).forEach((ph) => { ph.style.setProperty("--ry", `${x * 24}deg`); ph.style.setProperty("--rx", `${-y * 14}deg`); });
      });
      el.addEventListener("mouseleave", () => $$(".phone", el).forEach((ph) => { ph.style.removeProperty("--ry"); ph.style.removeProperty("--rx"); }));
    });
    $$("[data-magnet]").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .06}px, ${(e.clientY - r.top - r.height / 2) * .1}px)`;
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
  }

  /* ---------- In-view triggers ---------- */
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    const el = e.target;
    if ((el.classList.contains("proj") || el.classList.contains("proj__body")) && e.isIntersecting) el.classList.add("in");
    if (el.classList.contains("fan")) el.classList.toggle("open", e.isIntersecting);
    if (el.hasAttribute("data-term") && e.isIntersecting && !el.dataset.done) {
      el.dataset.done = 1;
      $$(".term__lines p", el).forEach((p, k) => setTimeout(() => p.classList.add("on"), reduce ? 0 : 400 + k * 520));
    }
  }), { threshold: 0, rootMargin: "0px 0px -15% 0px" });
  $$(".proj, .proj__body, .fan, [data-term]").forEach((el) => io.observe(el));

  /* ---------- Scroll-linked motion ---------- */
  const stages = $$("[data-stage]");
  const projs = $$(".proj");
  const bodies = $$(".proj__body");
  const reelA = $("#reelA"), reelB = $("#reelB"), reel = $(".reel");
  const now = $(".now"), nowNum = $("#nowNum"), nowName = $("#nowName"), nowBar = $("#nowBar");
  const progress = $("#progress");
  let lastNow = -1;

  const frameTick = () => {
    const h = vh();
    progress.style.transform = `scaleX(${(scrollY / Math.max(1, document.documentElement.scrollHeight - h)).toFixed(4)})`;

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
      const through = clamp((h - r.top) / (h + r.height));
      $$("[data-py]", st).forEach((el) => {
        (el.querySelector(".frame") || el).style.setProperty("--y", `${((.5 - through) * +el.dataset.py * 1.6).toFixed(1)}px`);
      });
      $$("[data-pp]", st).forEach((el) => {
        el.querySelector(".phone").style.setProperty("--py", `${((.5 - through) * +el.dataset.pp * 2).toFixed(1)}px`);
      });
    });

    let cur = -1;
    projs.forEach((pr, i) => {
      const r = pr.getBoundingClientRect();
      if (r.top < h * .82) pr.classList.add("in");
      if (r.top < h * .55 && r.bottom > h * .45) cur = i;
    });
    bodies.forEach((b) => { if (b.getBoundingClientRect().top < h * .85) b.classList.add("in"); });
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
        ? `<img src="${s}" alt="" loading="lazy" style="${p.media === "flow" ? `object-fit:contain;background:${p.theme.bg}` : ""}">`
        : `<span class="peek__term" style="background:${p.theme.bg};color:${p.theme.ac}">&gt; repomind_</span>`;
    }).join("");
    const pics = [...inner.children];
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
  let lbList = [], lbI = 0, lbP = null, lastFocus = null;
  const lbShow = () => {
    const src = lbList[lbI];
    lb.classList.toggle("is-phone", (lbP.phones || []).includes(src));
    lbImg.classList.remove("in");
    lbImg.onload = () => lbImg.classList.add("in");
    lbImg.src = src;
    if (lbImg.complete) requestAnimationFrame(() => lbImg.classList.add("in"));
    lbCount.textContent = `${pad(lbI + 1)} / ${pad(lbList.length)}`;
  };
  const lbOpen = (p, i) => {
    lbP = p; lbList = gallery(p); lbI = i; lbTitle.textContent = p.title; lbShow();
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
    lbOpen(P[+z.closest(".proj").dataset.i], +z.dataset.zoom);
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
