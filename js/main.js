(function () {
  "use strict";

  var S = window.SITE;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = pickLanguage();
  var activeTab = "film";

  function $(sel) { return document.querySelector(sel); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function t(key) { return S.text[lang][key]; }
  // A field can be plain text or { cs: "...", en: "..." }.
  function L(v) { return (v && typeof v === "object") ? (v[lang] || "") : (v || ""); }

  /* ---------- Language ---------- */

  function pickLanguage() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl === "cs" || fromUrl === "en") return fromUrl;
    try {
      var saved = localStorage.getItem("lang");
      if (saved === "cs" || saved === "en") return saved;
    } catch (e) {}
    var nav = (navigator.language || "cs").toLowerCase();
    return (nav.indexOf("cs") === 0 || nav.indexOf("sk") === 0) ? "cs" : "en";
  }

  function setLanguage(next) {
    lang = next;
    try { localStorage.setItem("lang", next); } catch (e) {}
    render();
    if (current) renderDetail(current.kind, current.item);
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLanguage(b.dataset.lang); });
  });

  /* ---------- Links (YouTube detection) ---------- */

  function youtubeId(url) {
    if (!url) return "";
    var m = url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
    return m ? m[1] : "";
  }
  function linkText(url, status) {
    if (!url) {
      if (status === "request") return t("linkRequest");
      if (status === "production") return t("linkProduction");
      return t("linkNone");
    }
    if (youtubeId(url)) return t("linkYouTube");
    if (/vimeo\.com/.test(url)) return t("linkVimeo");
    return t("linkOther");
  }

  /* ---------- Stills (fall back to an empty frame if a file is missing) ---------- */

  function still(src, cls) {
    var box = el("div", "still" + (cls ? " " + cls : ""));
    if (src) {
      var img = el("img");
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", function () { img.remove(); box.classList.add("still--empty"); });
      img.src = src;
      box.appendChild(img);
    } else {
      box.classList.add("still--empty");
    }
    return box;
  }

  /* ---------- Render ---------- */

  function render() {
    document.documentElement.lang = lang;
    document.title = t("pageTitle");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("metaDescription"));

    document.querySelectorAll("[data-t]").forEach(function (n) { n.textContent = t(n.dataset.t); });
    document.querySelectorAll("[data-t-aria]").forEach(function (n) { n.setAttribute("aria-label", t(n.dataset.tAria)); });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    document.querySelectorAll("[data-about]").forEach(function (n) { n.hidden = !S.showAbout; });

    renderFilms();
    renderWork();
    renderAlso();
    renderReels();
    if (S.showAbout) renderAbout();
    renderContact();
    selectTab(activeTab, false);
  }

  function renderFilms() {
    var list = $("#film-list");
    list.textContent = "";
    S.films.forEach(function (f) {
      var row = el("a", "film");
      row.href = "#film-" + f.slug;
      row.setAttribute("aria-label", t("openFilm") + ": " + L(f.title) + (f.year ? " (" + f.year + ")" : ""));

      var h1 = el("div", "film__head film__head--title");
      h1.appendChild(el("span", "film__title", L(f.title)));
      if (f.year) h1.appendChild(el("span", "film__year", f.year));

      var h2 = el("div", "film__head");
      h2.appendChild(el("span", "film__label", t("position")));
      h2.appendChild(el("span", "film__value", L(f.role)));

      var h3 = el("div", "film__head");
      h3.appendChild(el("span", "film__label", t("linkLabel")));
      h3.appendChild(el("span", "film__value" + (f.link || f.linkStatus === "request" ? "" : " film__value--muted"), linkText(f.link, f.linkStatus)));

      row.appendChild(h1); row.appendChild(h2); row.appendChild(h3);
      var stills = f.stills || [];
      for (var i = 0; i < 3; i++) row.appendChild(still(stills[i], "film__still"));
      list.appendChild(row);
    });
  }

  function projectLink(p) {
    return p.link || (p.youtube ? "https://youtu.be/" + p.youtube : "");
  }

  function renderWork() {
    var grid = $("#work-grid");
    grid.textContent = "";
    S.projects.forEach(function (p, i) {
      var item = el("a", "work__item" + (i === 0 ? " work__item--latest" : ""));
      item.href = "#prace-" + p.slug;
      var title = L(p.title);
      item.setAttribute("aria-label", t("openProject") + ": " + title);

      if (i === 0) item.appendChild(el("span", "work__latest", t("latestWork")));

      var yt = youtubeId(projectLink(p));
      // Tile picture: own thumbnail if set, otherwise the first still, otherwise the YouTube thumbnail.
      var first = p.thumb || (p.stills || [])[0] || (yt ? "https://i.ytimg.com/vi/" + yt + "/hqdefault.jpg" : "");
      var thumb = still(first, "work__thumb");
      var thumbImg = thumb.querySelector("img");
      if (thumbImg && p.heroFocus && !p.thumb) thumbImg.style.objectPosition = p.heroFocus;
      thumb.appendChild(el("span", "work__play", t("openProject")));
      item.appendChild(thumb);

      var meta = el("div", "work__meta");
      meta.appendChild(el("span", "work__title", title));
      meta.appendChild(el("span", "work__year", p.year || ""));
      meta.appendChild(el("span", "work__type", L(p.type)));
      meta.appendChild(el("span", "work__role", L(p.role)));
      item.appendChild(meta);

      grid.appendChild(item);
    });
  }

  function renderAlso() {
    var box = $("#also");
    var list = $("#also-list");
    var items = S.credits || [];
    box.hidden = !items.length;
    list.textContent = "";
    items.forEach(function (c) {
      var li = el("li", "also__item");
      li.appendChild(el("span", "also__name", L(c.title)));
      li.appendChild(el("span", "also__detail", L(c.detail)));
      li.appendChild(el("span", "also__role", L(c.role)));
      li.appendChild(el("span", "also__year", c.year || ""));
      list.appendChild(li);
    });
  }

  function renderReels() {
    var grid = $("#reel-grid");
    grid.textContent = "";
    var canHover = window.matchMedia("(hover: hover)").matches && !reduceMotion;
    (S.reels || []).forEach(function (r) {
      var item = el("div", "reel");
      var btn = el("button", "reel__frame");
      btn.type = "button";
      btn.setAttribute("aria-label", t("playVideo") + ": " + L(r.title));

      if (r.poster) {
        var img = el("img");
        img.alt = ""; img.loading = "lazy"; img.src = r.poster;
        img.addEventListener("error", function () { img.remove(); });
        btn.appendChild(img);
      }
      var eps = r.episodes && r.episodes.length ? r.episodes : null;
      var firstVideo = r.video || (eps && eps[0].video);
      if (!r.poster && eps && eps[0].poster) {
        var pimg = el("img");
        pimg.alt = ""; pimg.loading = "lazy"; pimg.src = eps[0].poster;
        pimg.addEventListener("error", function () { pimg.remove(); });
        btn.appendChild(pimg);
      }
      if (eps && eps.length > 1) btn.appendChild(el("span", "reel__count", t(eps.length < 5 ? "seriesCountFew" : "seriesCount").replace("{n}", eps.length)));
      var vid = null;
      if (firstVideo) {
        vid = document.createElement("video");
        vid.muted = true; vid.loop = true; vid.playsInline = true;
        vid.preload = "none";
        vid.setAttribute("aria-hidden", "true");
        vid.src = firstVideo;
        vid.addEventListener("error", function () { vid.remove(); vid = null; });
        btn.appendChild(vid);
        if (canHover) {
          btn.addEventListener("mouseenter", function () { if (vid) { btn.classList.add("is-playing"); vid.play().catch(function () {}); } });
          btn.addEventListener("mouseleave", function () { if (vid) { btn.classList.remove("is-playing"); vid.pause(); vid.currentTime = 0; } });
        }
      }
      btn.appendChild(el("span", "work__play", t("play")));
      btn.addEventListener("click", function () {
        if (eps) openReelSeries(eps, 0, btn);
        else if (r.video) openReel(r.video, btn);
        else if (r.link) window.open(r.link, "_blank", "noopener");
      });
      item.appendChild(btn);

      var meta = el("div", "reel__meta");
      meta.appendChild(el("span", "reel__title", L(r.title)));
      var sub = [L(r.type), r.year].filter(Boolean).join(", ");
      if (sub) meta.appendChild(el("span", "reel__type", sub));
      if (L(r.role)) meta.appendChild(el("span", "reel__role", L(r.role)));
      if (r.link) {
        var a = el("a", "reel__link", /instagram\.com/.test(r.link) ? t("openInstagram") : /facebook\.com/.test(r.link) ? t("openFacebook") : t("openLink"));
        a.href = r.link; a.target = "_blank"; a.rel = "noopener";
        meta.appendChild(a);
      }
      item.appendChild(meta);
      grid.appendChild(item);
    });
  }

  function renderAbout() {
    var bio = $("#bio");
    bio.textContent = "";
    t("bio").forEach(function (para) { bio.appendChild(el("p", null, para)); });
    var gear = $("#gear");
    gear.textContent = "";
    var photo = $("#about-photo");
    if (photo && S.aboutPhoto) { photo.src = S.aboutPhoto; photo.hidden = false; }
    var gt = $(".about__gear-title");
    if (gt) gt.hidden = !t("gearTitle");
    S.gear.forEach(function (g) {
      var row = el("div");
      row.appendChild(el("dt", null, L(g.label)));
      row.appendChild(el("dd", null, L(g.value)));
      gear.appendChild(row);
    });
  }

  function renderContact() {
    var c = S.contact;
    var email = $("#email");
    email.textContent = c.email;
    email.href = "mailto:" + c.email;

    var meta = $("#contact-meta");
    meta.textContent = "";
    function add(label, value, href) {
      if (!value) return;
      var row = el("div");
      row.appendChild(el("dt", null, label));
      var dd = el("dd");
      if (href) {
        var a = el("a", null, value);
        a.href = href;
        if (href.indexOf("http") === 0) { a.target = "_blank"; a.rel = "noopener"; }
        dd.appendChild(a);
      } else {
        dd.textContent = value;
      }
      row.appendChild(dd);
      meta.appendChild(row);
    }
    add(t("phone"), c.phone, c.phone ? "tel:" + c.phone.replace(/\s+/g, "") : null);
    add(t("instagram"), c.instagram ? c.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "@").replace(/\/$/, "") : "", c.instagram);
    add(t("ico"), c.ico);
  }

  /* ---------- Tabs ---------- */

  var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-tab]"));

  function selectTab(name, focus) {
    activeTab = name;
    tabs.forEach(function (b) {
      var on = b.dataset.tab === name;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute("aria-controls")).hidden = !on;
      if (on && focus) b.focus();
    });
  }

  tabs.forEach(function (b, i) {
    b.addEventListener("click", function () { selectTab(b.dataset.tab, false); });
    b.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      selectTab(next.dataset.tab, true);
    });
  });

  document.querySelectorAll("[data-tab-link]").forEach(function (a) {
    a.addEventListener("click", function () { selectTab(a.dataset.tabLink, false); });
  });

  /* ---------- Detail pages (films and other work share one page) ---------- */

  var KINDS = {
    film: {
      list: function () { return S.films; }, tab: "film",
      back: "back", prev: "prevFilm", next: "nextFilm", play: "playFilm", about: "synopsisTitle",
      facts: function (f) { return [[t("year"), f.year], [t("runtime"), L(f.runtime)], [t("genre"), L(f.genre)], [t("myRole"), L(f.role)]]; },
      text: function (f) { return L(f.synopsis); }
    },
    prace: {
      list: function () { return S.projects; }, tab: "other",
      back: "backWork", prev: "prevProject", next: "nextProject", play: "playVideo", about: "aboutProject",
      facts: function (p) { return [[t("year"), p.year], [t("typeLabel"), L(p.type)], [t("myRole"), L(p.role)], [t("productionLabel"), L(p.production)]]; },
      text: function (p) { return L(p.about); }
    }
  };

  var page = $("#film-page");
  var pageBody = $("#fp-body");
  var current = null; // { kind, item }
  var openedFromSite = false;
  var lastRow = null;

  function findItem(kind, slug) {
    var list = KINDS[kind].list();
    for (var i = 0; i < list.length; i++) if (list[i].slug === slug) return list[i];
    return null;
  }

  function renderDetail(kind, f) {
    var K = KINDS[kind];
    var list = K.list();
    var idx = list.indexOf(f);
    $("#fp-back-label").textContent = t(K.back);
    $("#fp-count").textContent = (idx + 1) + " / " + list.length;
    pageBody.textContent = "";

    // Top: first still, big, with the title over it
    var hero = el("header", "fp-hero");
    var heroStill = still((f.stills || [])[0], "fp-hero__still");
    var heroImg = heroStill.querySelector("img");
    if (heroImg && f.heroFocus) heroImg.style.objectPosition = f.heroFocus;
    hero.appendChild(heroStill);
    var heroText = el("div", "fp-hero__text");
    var h = el("h2", "fp-hero__title" + (L(f.title).length > 16 ? " fp-hero__title--long" : ""), L(f.title));
    h.id = "fp-title";
    var titleWrap = el("div", "fp-hero__titles");
    titleWrap.appendChild(h);
    if (L(f.tagline)) titleWrap.appendChild(el("p", "fp-hero__tagline", L(f.tagline)));
    heroText.appendChild(titleWrap);

    var link = kind === "prace" ? projectLink(f) : f.link;
    var yt = youtubeId(link);
    // A video file hosted on the site plays in the site's own player.
    if (f.video && !(f.episodes && f.episodes.length)) {
      var play = el("button", "btn btn--primary fp-hero__action", t(K.play));
      play.type = "button";
      play.addEventListener("click", function () { openReel(f.video, play, false); });
      heroText.appendChild(play);
    }
    // A series has its own episode list below, so it gets no single play button.
    else if (link && !(f.episodes && f.episodes.length)) {
      var act = el(yt ? "button" : "a", "btn btn--primary fp-hero__action", yt ? t(K.play) : (/instagram\.com/.test(link) ? t("openInstagram") : t("openLink")));
      if (yt) {
        act.type = "button";
        act.addEventListener("click", function () { openPlayer(yt, act); });
      } else {
        act.href = link; act.target = "_blank"; act.rel = "noopener";
        act.classList.remove("btn--primary");
      }
      heroText.appendChild(act);
    }
    hero.appendChild(heroText);
    pageBody.appendChild(hero);

    // Facts
    var facts = el("dl", "fp-facts");
    K.facts(f).forEach(function (pair) {
      if (!pair[1]) return;
      var d = el("div");
      d.appendChild(el("dt", null, pair[0]));
      d.appendChild(el("dd", null, pair[1]));
      facts.appendChild(d);
    });
    pageBody.appendChild(facts);

    // Text + crew
    var cols = el("div", "fp-cols");
    var text = el("div", "fp-text");
    if (K.text(f)) {
      text.appendChild(el("h3", "fp-h", t(K.about)));
      text.appendChild(el("p", null, K.text(f)));
    }
    if (L(f.approach)) {
      text.appendChild(el("h3", "fp-h", t("approachTitle")));
      text.appendChild(el("p", null, L(f.approach)));
    }
    cols.appendChild(text);

    var crew = (f.credits || []).filter(function (c) { return c.name; });
    if (crew.length) {
      var side = el("div", "fp-crew");
      side.appendChild(el("h3", "fp-h", t("creditsTitle")));
      var dl = el("dl");
      crew.forEach(function (c) {
        var d = el("div");
        d.appendChild(el("dt", null, L(c.role)));
        d.appendChild(el("dd", null, c.name));
        dl.appendChild(d);
      });
      side.appendChild(dl);
      cols.appendChild(side);
    }
    pageBody.appendChild(cols);

    // Episode list (for series): each row plays its episode
    if (f.episodes && f.episodes.length) {
      var eps = el("section", "fp-eps");
      eps.appendChild(el("h3", "fp-h", t("episodesTitle")));
      var ol = el("ol", "fp-eps__list");
      f.episodes.forEach(function (ep, n) {
        var li = el("li");
        var btn = el("button", "fp-eps__item");
        btn.type = "button";
        btn.appendChild(el("span", "fp-eps__num", String(n + 1)));
        btn.appendChild(el("span", "fp-eps__title", L(ep.title)));
        btn.appendChild(el("span", "fp-eps__len", ep.length || ""));
        btn.setAttribute("aria-label", t("playVideo") + ": " + L(ep.title));
        btn.addEventListener("click", function () { openPlayer(ep.youtube, btn); });
        li.appendChild(btn);
        ol.appendChild(li);
      });
      eps.appendChild(ol);
      pageBody.appendChild(eps);
    }

    // All stills (shown only once at least one extra still loads)
    var stills = f.stills || [];
    if (stills.length > 1) {
      var gal = el("section", "fp-stills");
      gal.appendChild(el("h3", "fp-h", t("stillsTitle")));
      var grid = el("div", "fp-stills__grid");
      gal.hidden = true;
      stills.slice(1).forEach(function (src) {
        var box = still(src, "fp-stills__item");
        var im = box.querySelector("img");
        if (im) {
          // The gallery starts hidden, and lazy images inside hidden boxes never load.
          im.loading = "eager";
          if (im.complete && im.naturalWidth) gal.hidden = false;
          im.addEventListener("load", function () { gal.hidden = false; });
        }
        grid.appendChild(box);
      });
      gal.appendChild(grid);
      pageBody.appendChild(gal);
    }

    // Previous / next
    if (list.length > 1) {
      var nav = el("nav", "fp-nav");
      nav.setAttribute("aria-label", t(K.tab === "film" ? "tabFilm" : "tabOther"));
      var prev = list[(idx - 1 + list.length) % list.length];
      var next = list[(idx + 1) % list.length];
      [[prev, t(K.prev), "fp-nav__prev"], [next, t(K.next), "fp-nav__next"]].forEach(function (x) {
        var a = el("a", x[2]);
        a.href = "#" + kind + "-" + x[0].slug;
        a.appendChild(el("span", "fp-nav__label", x[1]));
        a.appendChild(el("span", "fp-nav__title", L(x[0].title)));
        nav.appendChild(a);
      });
      pageBody.appendChild(nav);
    }
  }

  function showDetail(kind, f) {
    current = { kind: kind, item: f };
    renderDetail(kind, f);
    if (!page.open) {
      if (typeof page.showModal === "function") page.showModal(); else page.setAttribute("open", "");
      document.documentElement.classList.add("is-locked");
    }
    page.scrollTop = 0;
    page.classList.remove("is-scrolled");
    $("#fp-back").focus();
  }

  function hideDetail() {
    current = null;
    if (page.open) page.close();
    document.documentElement.classList.remove("is-locked");
    if (lastRow) lastRow.focus({ preventScroll: true });
  }

  // Back button and Esc: step back in history if we opened it, so the browser's
  // own back button and ours behave the same.
  function requestClose() {
    if (openedFromSite) history.back();
    else { history.replaceState(null, "", location.pathname + location.search + "#work"); hideDetail(); }
  }

  $("#fp-back").addEventListener("click", requestClose);
  page.addEventListener("scroll", function () {
    page.classList.toggle("is-scrolled", page.scrollTop > 40);
  }, { passive: true });
  page.addEventListener("cancel", function (e) { e.preventDefault(); requestClose(); });

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#film-"], a[href^="#prace-"]');
    if (!a) return;
    if (page.open) {
      // Previous / next: swap without adding history entries,
      // so the back button always returns to the list.
      e.preventDefault();
      history.replaceState(null, "", a.getAttribute("href"));
      route();
      return;
    }
    lastRow = a;
    openedFromSite = true;
  });

  function route() {
    var m = location.hash.match(/^#(film|prace)-(.+)$/);
    var f = m ? findItem(m[1], decodeURIComponent(m[2])) : null;
    if (f) {
      if (activeTab !== KINDS[m[1]].tab) selectTab(KINDS[m[1]].tab, false);
      showDetail(m[1], f);
    } else if (page.open) {
      openedFromSite = false;
      hideDetail();
    }
  }
  window.addEventListener("hashchange", route);

  /* ---------- Video player ---------- */

  var player = $("#player");
  var frame = $("#player-frame");
  var lastTrigger = null;

  function openPlayer(id, trigger) {
    lastTrigger = trigger;
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0&modestbranding=1";
    iframe.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.title = "YouTube video";
    frame.textContent = "";
    frame.appendChild(iframe);
    if (typeof player.showModal === "function") player.showModal();
    else player.setAttribute("open", "");
  }

  // Vertical reels play from the site's own files, with sound, in a tall player.
  function openReel(src, trigger, vertical) {
    lastTrigger = trigger;
    var v = document.createElement("video");
    v.src = src; v.controls = true; v.autoplay = true; v.playsInline = true;
    frame.textContent = "";
    frame.appendChild(v);
    if (vertical !== false) player.classList.add("player--vertical");
    if (typeof player.showModal === "function") player.showModal();
    else player.setAttribute("open", "");
    v.play().catch(function () {});
  }

  // A series of vertical videos: one player with previous / next, arrow keys and swipe.
  var series = null;
  function openReelSeries(list, index, trigger) {
    lastTrigger = trigger;
    series = { list: list, i: index };
    player.classList.add("player--vertical", "player--series");
    var v = document.createElement("video");
    v.controls = true; v.playsInline = true;
    var nav = el("div", "player__series");
    var prev = el("button", "player__step", "\u2039 " + t("prevVideo"));
    var next = el("button", "player__step", t("nextVideo") + " \u203a");
    prev.type = next.type = "button";
    var label = el("p", "player__caption");
    label.setAttribute("aria-live", "polite");
    nav.appendChild(prev); nav.appendChild(label); nav.appendChild(next);
    frame.textContent = "";
    frame.appendChild(v);
    var old = player.querySelector(".player__series");
    if (old) old.remove();
    player.appendChild(nav);

    function show(i) {
      series.i = (i + list.length) % list.length;
      var ep = list[series.i];
      v.src = ep.video;
      if (ep.poster) v.poster = ep.poster; else v.removeAttribute("poster");
      label.textContent = (series.i + 1) + " / " + list.length + "  " + L(ep.title);
      v.play().catch(function () {});
    }
    series.show = show;
    prev.addEventListener("click", function () { show(series.i - 1); });
    next.addEventListener("click", function () { show(series.i + 1); });
    v.addEventListener("ended", function () { if (series && series.i < list.length - 1) show(series.i + 1); });
    var x0 = null;
    v.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    v.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) show(series.i + (dx < 0 ? 1 : -1));
    });

    if (typeof player.showModal === "function") player.showModal();
    else player.setAttribute("open", "");
    show(index);
  }
  player.addEventListener("keydown", function (e) {
    if (!series || !player.open) return;
    if (e.key === "ArrowRight") { e.preventDefault(); series.show(series.i + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); series.show(series.i - 1); }
  });

  function closePlayer() {
    frame.textContent = "";
    if (player.open) player.close();
  }

  player.addEventListener("close", function () {
    frame.textContent = "";
    player.classList.remove("player--vertical", "player--series");
    var nav = player.querySelector(".player__series");
    if (nav) nav.remove();
    series = null;
    if (lastTrigger) lastTrigger.focus();
  });
  player.addEventListener("click", function (e) { if (e.target === player) closePlayer(); });
  $("#player-close").addEventListener("click", closePlayer);

  /* ---------- Showreel with sound, full screen ---------- */

  var showreelBtn = $("#play-showreel");
  if (S.showreel && showreelBtn) {
    showreelBtn.hidden = false;
    showreelBtn.addEventListener("click", function () {
      openReel(S.showreel, showreelBtn, false);
      var v = frame.querySelector("video");
      if (!v) return;
      v.muted = false;
      var heroVid = $(".hero__video");
      if (heroVid) heroVid.pause();
      // Go full screen straight away (must happen inside the click).
      // If the browser refuses, the video still plays in the player window.
      try {
        if (v.requestFullscreen) v.requestFullscreen().catch(function () {});
        else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen();
        else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
      } catch (e) {}
      var wasFull = false;
      function onFs() {
        var fs = document.fullscreenElement || document.webkitFullscreenElement;
        if (fs === v) { wasFull = true; return; }
        if (wasFull) done();
      }
      function done() {
        document.removeEventListener("fullscreenchange", onFs);
        document.removeEventListener("webkitfullscreenchange", onFs);
        closePlayer();
      }
      document.addEventListener("fullscreenchange", onFs);
      document.addEventListener("webkitfullscreenchange", onFs);
      v.addEventListener("webkitendfullscreen", done); // iPhone
      v.addEventListener("ended", function () {
        var fs = document.fullscreenElement || document.webkitFullscreenElement;
        if (fs && document.exitFullscreen) document.exitFullscreen().catch(function () {});
        else done();
      });
      player.addEventListener("close", function resume() {
        player.removeEventListener("close", resume);
        document.removeEventListener("fullscreenchange", onFs);
        document.removeEventListener("webkitfullscreenchange", onFs);
        if (heroVid && !reduceMotion) heroVid.play().catch(function () {});
      });
    });
  }

  /* ---------- Hero loop ---------- */

  var canvas = $(".hero__grain");
  var video = $(".hero__video");
  var small = window.matchMedia("(max-width: 900px)").matches;
  var loopSrc = (small && S.heroLoopMobile) ? S.heroLoopMobile : S.heroLoop;
  if (loopSrc) {
    if (reduceMotion && S.heroStill) {
      // Visitors who turn off motion get a still frame instead of the loop.
      var heroStill = new Image();
      heroStill.onload = function () { video.poster = S.heroStill; video.classList.add("is-ready"); canvas.style.display = "none"; };
      heroStill.src = S.heroStill;
      loopSrc = null;
    } else {
      video.autoplay = true;
      video.addEventListener("playing", function () {
        video.classList.add("is-ready");
        setTimeout(function () { canvas.style.display = "none"; }, 1300);
      }, { once: true });
    }
    if (loopSrc) { video.src = loopSrc; video.play().catch(function () {}); }
  }

  /* ---------- Timecode: "01:" + the visitor's real clock, like a Resolve timeline starting at 01 ---------- */

  var tcEl = $(".hud__tc");
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function tick() {
    var d = new Date();
    tcEl.textContent = "01:" + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Film grain behind the hero (while the loop loads, or if there is none) ---------- */

  var ctx = canvas.getContext("2d");
  var W = 240, H = 135;
  canvas.width = W; canvas.height = H;
  var img = ctx.createImageData(W, H);

  function grain() {
    var d = img.data;
    for (var i = 0; i < d.length; i += 4) {
      var x = (i / 4) % W, y = Math.floor(i / 4 / W);
      var dx = x / W - 0.5, dy = y / H - 0.45;
      var v = Math.max(0, 1 - (dx * dx + dy * dy) * 2.6);
      var n = Math.random() * 34 * v + 6 * v;
      d[i] = n; d[i + 1] = n; d[i + 2] = n * 0.96; d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }

  var lastGrain = 0;
  function grainLoop(now) {
    if (now - lastGrain > 70) { grain(); lastGrain = now; }
    if (!video.classList.contains("is-ready")) requestAnimationFrame(grainLoop);
  }
  grain();
  if (!reduceMotion) requestAnimationFrame(grainLoop);

  /* ---------- Go ---------- */

  $("#year").textContent = new Date().getFullYear();
  render();
  route();
})();
