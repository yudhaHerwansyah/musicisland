/* ===== Edit this part ===== */
var WA_NUMBER =
  "60127728866"; /* business WhatsApp number, international format, no + */
var SOCIAL = {
  instagram:
    "https://www.instagram.com/musicislandcreation/" /* replace with your Instagram profile link */,
  website:
    "https://musicic.netlify.app/" /* replace with your website address */,
};

/* Firebase (free database for customer reviews).
   Paste the values from Firebase Console > Project settings > Your apps > SDK setup.
   Step-by-step guide: see README.txt. While projectId is empty, reviews are only
   saved in each visitor's own browser. */
var FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
};
/* Prices. Edit the numbers, names and features freely.
   price    = regular price (before discount)
   discount = percent off for this package (0 = no discount); the website
              calculates the final price and shows the old price crossed out
   badge    = optional label such as "Best value" (also highlights the card) */
var CURRENCY = {
  symbol: "RM",
  locale: "en-MY",
}; /* e.g. { symbol: "RM", locale: "en-MY" } */
var PRICE_NOTE =
  "All prices are per project as listed. Discounts are already applied to the prices shown.";
var PACKAGES = [
  {
    name: "Single Production",
    service: "Music Production",
    desc: "One complete song, from idea to finished recording.",
    price: 2000,
    discount: 0,
    unit: "per song",
    features: [
      "Arrangement & composition",
      "Vocal and instrument recording",
      "Basic mix included",
      "2 rounds of revisions",
    ],
  },
  {
    name: "Mix & Master",
    service: "Mixing & Mastering",
    desc: "Polish a song you already recorded.",
    price: 4000,
    discount: 10,
    unit: "per song",
    features: [
      "Mixing from stems or multitrack",
      "Mastering for streaming",
      "Vocal tuning & editing",
      "2 rounds of revisions",
    ],
  },
  {
    name: "Mix & Master EP",
    service: "Mixing & Mastering",
    desc: "Three songs mixed and mastered to sound like one release.",
    price: 7000,
    discount: 20,
    unit: "3 songs",
    features: [
      "Mixing for 3 songs",
      "Consistent mastering across the EP",
      "Vocal tuning & editing",
      "2 rounds of revisions per song",
    ],
  },
  {
    name: "Music Video",
    service: "Videography",
    desc: "A cinematic video for your single.",
    price: 3000,
    discount: 0,
    unit: "per video",
    features: [
      "Concept & storyboard",
      "1 shooting day",
      "Cinematic edit & color grade",
      "2 rounds of revisions",
    ],
  },
  {
    name: "Live Session",
    service: "Videography",
    desc: "A live performance filmed in the studio.",
    price: 2000,
    discount: 10,
    unit: "per session",
    features: [
      "Up to 3 cameras",
      "Multitrack audio synced to video",
      "1 edited video",
      "1 round of revisions",
    ],
  },
  {
    name: "Complete Release",
    service: "Production + Mixing + Video",
    desc: "Everything you need to release one single.",
    price: 8000,
    discount: 20,
    unit: "1 song + 1 music video",
    badge: "Best value",
    features: [
      "Single Production",
      "Mix & Master",
      "Music Video",
      "Priority scheduling",
    ],
  },
];
/* Team. photo = picture in the images/team/ folder (square works best).
   If the file is missing, the person's initials are shown instead. */
var TEAM = [
  {
    name: "Angie Chai",
    role: "Music Producer",
    bio: "Leads the arrangement and musical direction of every project, from rough demo to finished song.",
    photo: "images/team/member1.jpg",
    tags: ["Arrangement", "Keys"],
  },
  {
    name: "Jech",
    role: "Vocal Director",
    bio: "Directs vocal recording and harmonies so every singer sounds comfortable and strong.",
    photo: "images/team/member2.webp",
    tags: ["Vocals", "Songwriting"],
  },
  {
    name: "Didi",
    role: "Mixing & Mastering Engineer",
    bio: "Polishes recordings into balanced sound that is ready to release on every streaming platform.",
    photo: "images/team/member3.jpg",
    tags: ["Mixing", "Mastering"],
  },
  // {
  //   name: "Salsa Wijaya",
  //   role: "Videographer & Editor",
  //   bio: "Shoots and edits music videos, live sessions, and aftermovies with a cinematic feel.",
  //   photo: "images/team/member-4.jpg",
  //   tags: ["Cinematography", "Editing"],
  // },
];
/* Music samples.
   Put your MP3 files in the audio/ folder and set "file" to the path.
   Until the file exists, the player plays a short demo beat instead,
   so you can always test the layout. */
var TRACKS = [
  {
    title: "City Lights",
    genre: "Pop ballad",
    svc: "Music Production",
    bpm: 78,
    file: "audio/city-lights.mp3",
  },
  {
    title: "Pier at Dusk",
    genre: "Lo-fi",
    svc: "Music Production",
    bpm: 84,
    file: "audio/pier-at-dusk.mp3",
  },
  {
    title: "Night Waves",
    genre: "EDM",
    svc: "Mixing & Mastering",
    bpm: 122,
    file: "audio/night-waves.mp3",
  },
  {
    title: "Coming Home",
    genre: "Acoustic",
    svc: "Mixing & Mastering",
    bpm: 92,
    file: "audio/coming-home.mp3",
  },
];
/* Video portfolio.
   Paste a normal YouTube link in "url" (youtube.com/watch, youtu.be or
   youtube.com/shorts all work). The thumbnail is loaded from YouTube
   automatically. Example: "https://www.youtube.com/watch?v=XXXXXXXXXXX" */
var VIDEOS = [
  {
    title: 'Music video "City Lights"',
    kind: "Music video",
    desc: "Shot at night in the city center, with warm color and bokeh lights.",
    url: "https://youtu.be/e_04ZrNroTo?si=qXGUriJWdOWZrTCN",
  },
  {
    title: "Acoustic live session",
    kind: "Live session",
    desc: "Live studio recording with three cameras and multitrack audio.",
    url: "https://youtu.be/Nr0HQZYD6mE?si=7sdUULIew2kXiIBo",
  },
  {
    title: "Music festival aftermovie",
    kind: "Aftermovie",
    desc: "Two days of the event captured with gimbal cameras and a drone.",
    url: "https://youtu.be/4tyT9B9joDk?si=Ap80O5widzSFqgus",
  },
  {
    title: 'Lyric video "Coming Home"',
    kind: "Lyric video",
    desc: "Kinetic typography that follows the lyrics, made for a single release.",
    url: "https://youtu.be/wTNJZEcHdPw?si=dRu3XHgLzZ2nvR2-",
  },
];
/* ===== End ===== */

/* Built-in demo beats, used only while an MP3 in the audio/ folder is missing. */
var DEMO = [
  {
    bpm: 78,
    wave: "triangle",
    chords: [
      [57, 60, 64],
      [53, 57, 60],
      [48, 52, 55],
      [55, 59, 62],
    ],
    kick: [0],
    snare: [2],
    hat: 0,
    bass: "half",
  },
  {
    bpm: 84,
    wave: "sine",
    chords: [
      [50, 53, 57, 60],
      [55, 58, 62, 65],
      [48, 52, 55, 59],
      [57, 60, 64, 67],
    ],
    kick: [0, 2],
    snare: [1, 3],
    hat: 2,
    bass: "half",
  },
  {
    bpm: 122,
    wave: "sawtooth",
    chords: [
      [57, 60, 64],
      [53, 57, 60],
      [48, 52, 55],
      [55, 59, 62],
    ],
    kick: [0, 1, 2, 3],
    snare: [1, 3],
    hat: 2,
    bass: "four",
  },
  {
    bpm: 92,
    wave: "triangle",
    chords: [
      [52, 55, 59],
      [48, 52, 55],
      [50, 54, 57],
      [55, 59, 62],
    ],
    kick: [0],
    snare: [],
    hat: 0,
    bass: "half",
  },
];

/* Price helpers */
function money(n) {
  return CURRENCY.symbol + " " + Math.round(n).toLocaleString(CURRENCY.locale);
}
function finalPrice(p) {
  return Math.round((p.price * (100 - (p.discount || 0))) / 100);
}

var $ = function (s) {
  return document.querySelector(s);
};
function add(parent, child) {
  if (child == null) return;
  if (Array.isArray(child))
    child.forEach(function (c) {
      add(parent, c);
    });
  else parent.append(child);
}
function h(tag, attrs) {
  var e = document.createElement(tag);
  attrs = attrs || {};
  Object.keys(attrs).forEach(function (k) {
    if (k === "class") e.className = attrs[k];
    else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
    else e.setAttribute(k, attrs[k]);
  });
  for (var i = 2; i < arguments.length; i++) {
    add(e, arguments[i]);
  }
  return e;
}
function waUrl(text) {
  return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
}
var REDUCE =
  window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

(function () {
  $("#footWa").textContent = WA_NUMBER.replace(
    /^(\d{2})(\d{3})(\d{4})(\d+)$/,
    "+$1 $2-$3-$4",
  );
  var t = $("#topWa");
  t.href = waUrl(
    "Hello MIC, I'm interested in your music and video services. Could I ask a few questions first?",
  );
  t.target = "_blank";
  t.rel = "noopener";
})();

/* ---- social icons ---- */
(function () {
  var ICON = {
    Instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="f" cx="17.3" cy="6.7" r="1.1"/></svg>',
    WhatsApp:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l1.6-4.7A9 9 0 1 1 8 19.5L3 21z"/><path class="f" d="M9.2 7.8c-.4.3-.8 1-.7 1.8.3 2.4 3.2 5.2 5.6 5.7.8.2 1.5-.2 1.8-.7.2-.4.1-.7-.2-.9l-1.5-.8c-.3-.1-.6 0-.8.3l-.4.5c-1.1-.4-2.2-1.4-2.7-2.5l.5-.5c.2-.2.3-.5.1-.8l-.7-1.6c-.2-.3-.6-.4-.9-.1z"/></svg>',
    Website:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.2 3 3.2 15 0 18M12 3c-3.2 3-3.2 15 0 18"/></svg>',
  };
  var items = [
    ["Instagram", SOCIAL.instagram],
    ["WhatsApp", waUrl("Hello MIC, I'd like to ask about your services.")],
    ["Website", SOCIAL.website],
  ];
  document.querySelectorAll("[data-soc]").forEach(function (box) {
    items.forEach(function (it) {
      var a = h("a", {
        href: it[1],
        target: "_blank",
        rel: "noopener",
        "aria-label": "MIC on " + it[0],
        title: it[0],
      });
      a.innerHTML = ICON[it[0]];
      box.append(a);
    });
  });
})();

/* ---- hero island ---- */
(function () {
  var svg = $("#island"),
    ns = "http://www.w3.org/2000/svg",
    N = 14;
  function path(k) {
    var base = 36 + k * 17,
      irr = (N - k) / N,
      d = "";
    for (var i = 0; i <= 120; i++) {
      var a = (i / 120) * Math.PI * 2;
      var n =
        Math.sin(a * 3 + 1.2) * 0.1 +
        Math.sin(a * 5 + 0.4) * 0.06 +
        Math.sin(a * 2 + 2.1) * 0.08;
      var r = base * (1 + n * irr * 1.7);
      d +=
        (i ? "L" : "M") +
        (300 + Math.cos(a) * r * 1.1).toFixed(1) +
        " " +
        (300 + Math.sin(a) * r * 0.94).toFixed(1);
    }
    return d + "Z";
  }
  for (var k = N - 1; k >= 1; k--) {
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", path(k));
    p.setAttribute("class", "ring");
    p.style.animationDelay = -(N - k) * 0.32 + "s";
    svg.appendChild(p);
  }
  var land = document.createElementNS(ns, "path");
  land.setAttribute("d", path(0));
  land.setAttribute("class", "land");
  svg.appendChild(land);
  var sun = document.createElementNS(ns, "circle");
  sun.setAttribute("cx", "360");
  sun.setAttribute("cy", "262");
  sun.setAttribute("r", "11");
  sun.setAttribute("class", "sun-dot");
  svg.appendChild(sun);
})();

/* ---- team slider ---- */
function avatar(m, ini) {
  var av = h("div", { class: "avatar", "aria-hidden": "true" });
  if (m.photo) {
    var img = h("img", { src: m.photo, alt: "", loading: "lazy" });
    img.addEventListener("error", function () {
      img.remove();
      av.textContent = ini;
    });
    av.append(img);
  } else {
    av.textContent = ini;
  }
  return av;
}
(function () {
  var tw = $("#teamTrack"),
    dots = $("#tDots"),
    prev = $("#tPrev"),
    next = $("#tNext"),
    count = $("#tCount"),
    idx = 0,
    raf = 0;
  TEAM.forEach(function (m, i) {
    var ini = m.name
      .split(" ")
      .map(function (x) {
        return x[0];
      })
      .slice(0, 2)
      .join("");
    tw.append(
      h(
        "article",
        {
          class: "slide",
          role: "group",
          "aria-roledescription": "slide",
          "aria-label": i + 1 + " of " + TEAM.length,
        },
        h(
          "div",
          { class: "slide-in" },
          avatar(m, ini),
          h(
            "div",
            { class: "slide-tx" },
            h("span", { class: "role" }, m.role),
            h("h3", {}, m.name),
            h("p", {}, m.bio),
            h(
              "div",
              { class: "hero-meta" },
              m.tags.map(function (t) {
                return h("span", { class: "chip" }, t);
              }),
            ),
          ),
        ),
      ),
    );
    dots.append(
      h("button", {
        class: "dot",
        type: "button",
        "aria-label": "Go to team member " + (i + 1),
        onclick: function () {
          go(i);
        },
      }),
    );
  });
  var slides = [].slice.call(tw.children),
    dotEls = [].slice.call(dots.children);
  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    tw.scrollTo({
      left: slides[i].offsetLeft,
      behavior: REDUCE ? "auto" : "smooth",
    });
  }
  function sync() {
    var step =
      slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : 1;
    idx = Math.max(
      0,
      Math.min(slides.length - 1, Math.round(tw.scrollLeft / step)),
    );
    dotEls.forEach(function (d, i) {
      d.setAttribute("aria-current", i === idx ? "true" : "false");
    });
    count.textContent = idx + 1 + " / " + slides.length;
    prev.disabled = idx === 0;
    next.disabled = idx === slides.length - 1;
  }
  tw.addEventListener(
    "scroll",
    function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(sync);
    },
    { passive: true },
  );
  window.addEventListener("resize", sync);
  prev.addEventListener("click", function () {
    go(idx - 1);
  });
  next.addEventListener("click", function () {
    go(idx + 1);
  });
  tw.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(idx + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(idx - 1);
    }
  });
  sync();
})();

/* ---- sample player ---- */
var Player = (function () {
  var ctx = null,
    noiseBuf = null,
    cur = null;
  var PLAY =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
  var PAUSE =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>';
  function fmt(s) {
    s = Math.max(0, Math.round(s));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function plan(t) {
    var bar = 240 / t.bpm;
    var bars = 4 * Math.max(1, Math.round(16 / (bar * 4)));
    return { bar: bar, bars: bars, dur: bar * bars };
  }
  function freq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }
  function tone(m, at, len, wave, vol, out) {
    var o = ctx.createOscillator(),
      g = ctx.createGain();
    o.type = wave;
    o.frequency.value = freq(m);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(vol, at + 0.04);
    g.gain.setValueAtTime(vol, at + Math.max(0.05, len - 0.12));
    g.gain.linearRampToValueAtTime(0.0001, at + len);
    o.connect(g);
    g.connect(out);
    o.start(at);
    o.stop(at + len + 0.05);
  }
  function kick(at, out) {
    var o = ctx.createOscillator(),
      g = ctx.createGain();
    o.frequency.setValueAtTime(140, at);
    o.frequency.exponentialRampToValueAtTime(42, at + 0.14);
    g.gain.setValueAtTime(0.7, at);
    g.gain.exponentialRampToValueAtTime(0.001, at + 0.22);
    o.connect(g);
    g.connect(out);
    o.start(at);
    o.stop(at + 0.25);
  }
  function noise(at, len, vol, hp, out) {
    var s = ctx.createBufferSource(),
      f = ctx.createBiquadFilter(),
      g = ctx.createGain();
    s.buffer = noiseBuf;
    f.type = "highpass";
    f.frequency.value = hp;
    g.gain.setValueAtTime(vol, at);
    g.gain.exponentialRampToValueAtTime(0.001, at + len);
    s.connect(f);
    f.connect(g);
    g.connect(out);
    s.start(at);
    s.stop(at + len + 0.02);
  }
  function synth(t, out) {
    var p = plan(t),
      spb = 60 / t.bpm,
      t0 = ctx.currentTime + 0.1;
    for (var b = 0; b < p.bars; b++) {
      var ch = t.chords[b % t.chords.length],
        s = t0 + b * p.bar;
      ch.forEach(function (n) {
        tone(
          n,
          s,
          p.bar * 0.98,
          t.wave,
          t.wave === "sawtooth" ? 0.035 : 0.07,
          out,
        );
      });
      for (var k = 0; k < 4; k++) {
        var at = s + k * spb;
        if (t.bass === "four" || k % 2 === 0)
          tone(ch[0] - 12, at, spb * 0.9, "sine", 0.2, out);
        if (t.kick.indexOf(k) > -1) kick(at, out);
        if (t.snare.indexOf(k) > -1) noise(at, 0.16, 0.32, 1400, out);
        for (var q = 0; q < t.hat; q++)
          noise(at + (q * spb) / t.hat, 0.05, 0.12, 7000, out);
      }
    }
    return p.dur;
  }
  function reset(c) {
    if (!c) return;
    c.btn.innerHTML = PLAY;
    c.btn.setAttribute("aria-label", "Play " + c.t.title);
    c.li.classList.remove("on");
    c.bar.style.width = "0";
    c.time.textContent = "0:00 / " + fmt(c.dur);
  }
  function stop() {
    if (!cur) return;
    var c = cur;
    cur = null;
    cancelAnimationFrame(c.raf);
    if (c.audio) {
      c.audio.pause();
      c.audio = null;
    }
    if (c.master) {
      try {
        c.master.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
      } catch (e) {}
      var m = c.master;
      c.master = null;
      setTimeout(function () {
        try {
          m.disconnect();
        } catch (e) {}
      }, 300);
    }
    reset(c);
  }
  /* The MP3 could not be loaded: switch this track to the demo beat. */
  function markFailed(c) {
    c.failed = true;
    c.demoTag.hidden = false;
    if (cur !== c) {
      c.dur = plan(c.demo).dur;
      c.time.textContent = "0:00 / " + fmt(c.dur);
    }
  }
  function fail(c) {
    if (cur !== c || c.failed) return;
    markFailed(c);
    start(c);
  }
  function start(c) {
    stop();
    cur = c;
    c.btn.innerHTML = PAUSE;
    c.btn.setAttribute("aria-label", "Pause " + c.t.title);
    c.li.classList.add("on");
    var t0;
    if (!c.failed) {
      var a = new Audio(c.t.file);
      c.audio = a;
      a.addEventListener("loadedmetadata", function () {
        if (isFinite(a.duration)) c.dur = a.duration;
      });
      a.addEventListener("ended", stop);
      a.addEventListener("error", function () {
        fail(c);
      });
      a.play().catch(function () {
        fail(c);
      });
      c.pos = function () {
        return a.currentTime;
      };
    } else {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate);
        var d = noiseBuf.getChannelData(0);
        for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      ctx.resume();
      var m = ctx.createGain();
      m.gain.value = 0.9;
      m.connect(ctx.destination);
      c.master = m;
      t0 = ctx.currentTime + 0.1;
      c.dur = synth(c.demo, m);
      c.pos = function () {
        return ctx.currentTime - t0;
      };
    }
    (function tick() {
      if (cur !== c) return;
      var p = Math.max(0, c.pos());
      if (p >= c.dur + 0.2) {
        stop();
        return;
      }
      c.bar.style.width = Math.min(100, (p / c.dur) * 100) + "%";
      c.time.textContent = fmt(p) + " / " + fmt(c.dur);
      c.raf = requestAnimationFrame(tick);
    })();
  }
  function render(list) {
    var ul = $("#trackList");
    list.forEach(function (t, i) {
      var demo = Object.assign(
        {},
        DEMO[i % DEMO.length],
        t.bpm ? { bpm: t.bpm } : {},
      );
      var c = { t: t, demo: demo, dur: plan(demo).dur, failed: !t.file };
      c.btn = h("button", {
        class: "play",
        type: "button",
        "aria-label": "Play " + t.title,
      });
      c.btn.innerHTML = PLAY;
      c.bar = h("i");
      c.time = h("span", { class: "mono" }, "0:00 / " + fmt(c.dur));
      c.demoTag = h("span", { class: "tag" }, "Demo preview");
      c.demoTag.hidden = !c.failed;
      c.btn.addEventListener("click", function () {
        if (cur === c) stop();
        else start(c);
      });
      c.li = h(
        "li",
        { class: "trk" },
        c.btn,
        h(
          "div",
          { class: "trk-main" },
          h(
            "div",
            { class: "trk-top" },
            h("strong", {}, t.title),
            h("span", { class: "tag" }, t.genre),
            c.demoTag,
          ),
          h(
            "div",
            { class: "trk-meta mono" },
            h("span", {}, t.svc),
            t.bpm ? h("span", {}, t.bpm + " BPM") : null,
            c.time,
          ),
          h("div", { class: "prog" }, c.bar),
        ),
      );
      ul.append(c.li);
      if (t.file) {
        /* read the real duration, or detect a missing file early */
        var probe = new Audio();
        probe.preload = "metadata";
        probe.addEventListener("loadedmetadata", function () {
          if (isFinite(probe.duration) && !c.failed) {
            c.dur = probe.duration;
            if (cur !== c) c.time.textContent = "0:00 / " + fmt(c.dur);
          }
        });
        probe.addEventListener("error", function () {
          markFailed(c);
        });
        probe.src = t.file;
      }
    });
  }
  return { render: render };
})();
Player.render(TRACKS);

/* ---- video portfolio (YouTube links) ---- */
(function () {
  var g = $("#videoGrid");
  var PLAYSVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
  function ytId(url) {
    url = String(url || "").trim();
    var m = url.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtube-nocookie\.com\/embed\/)([A-Za-z0-9_-]{11})/,
    );
    if (m) return m[1];
    return /^[A-Za-z0-9_-]{11}$/.test(url) ? url : "";
  }
  VIDEOS.forEach(function (v) {
    var id = ytId(v.url);
    var thumb = h("div", { class: "thumb" + (id ? "" : " empty") });
    var link = null;
    if (id) {
      var watch = "https://www.youtube.com/watch?v=" + id;
      var img = h("img", {
        src: "https://i.ytimg.com/vi/" + id + "/maxresdefault.jpg",
        alt: "",
        loading: "lazy",
      });
      var usedFallback = false;
      var useHq = function () {
        if (usedFallback) return;
        usedFallback = true;
        img.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
      };
      /* YouTube answers with a tiny grey image when there is no HD thumbnail */
      img.addEventListener("load", function () {
        if (img.naturalWidth <= 120) useHq();
      });
      img.addEventListener("error", function () {
        if (usedFallback) img.hidden = true;
        else useHq();
      });
      var btn = h("button", {
        class: "thumb-btn",
        type: "button",
        "aria-label": "Play video: " + v.title,
      });
      btn.innerHTML = '<span class="pl">' + PLAYSVG + "</span>";
      btn.addEventListener("click", function () {
        /* YouTube refuses to play inside a page opened from a local file,
           so open it on YouTube instead. Online, it plays right here. */
        if (location.protocol === "file:") {
          window.open(watch, "_blank", "noopener");
          return;
        }
        thumb.textContent = "";
        thumb.classList.add("playing");
        thumb.append(
          h("iframe", {
            src:
              "https://www.youtube-nocookie.com/embed/" +
              id +
              "?autoplay=1&rel=0",
            title: v.title,
            allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
            allowfullscreen: "",
            referrerpolicy: "strict-origin-when-cross-origin",
          }),
        );
      });
      thumb.append(img, btn);
      link = h(
        "a",
        {
          class: "btn ghost sm",
          href: watch,
          target: "_blank",
          rel: "noopener",
        },
        "Watch on YouTube",
      );
    } else {
      thumb.append(
        h("span", { class: "empty-msg" }, "Add a YouTube link in script.js"),
      );
    }
    g.append(
      h(
        "article",
        { class: "vid" },
        thumb,
        h(
          "div",
          { class: "vid-b" },
          h("span", { class: "role" }, v.kind),
          h("h3", {}, v.title),
          h("p", {}, v.desc),
          link,
        ),
      ),
    );
  });
})();

/* ---- pricing ---- */
(function () {
  var grid = $("#priceGrid");
  PACKAGES.forEach(function (p, i) {
    var amount = h(
      "div",
      { class: "amount" },
      h("span", { class: "now" }, money(finalPrice(p))),
    );
    if (p.discount) {
      amount.append(
        h(
          "span",
          { class: "disc" },
          h("span", { class: "was" }, money(p.price)),
          h("span", { class: "off" }, "-" + p.discount + "%"),
        ),
      );
    }
    grid.append(
      h(
        "article",
        { class: "pkg" + (p.badge ? " best" : "") },
        p.badge ? h("span", { class: "badge" }, p.badge) : null,
        h("span", { class: "role" }, p.service),
        h("h3", {}, p.name),
        h("p", { class: "desc" }, p.desc),
        amount,
        p.unit ? h("div", { class: "unit" }, p.unit) : null,
        h(
          "ul",
          {},
          p.features.map(function (f) {
            return h("li", {}, f);
          }),
        ),
        h(
          "a",
          {
            class: "btn" + (p.badge ? "" : " ghost"),
            href: "#pesan",
            "data-pkg": String(i),
          },
          "Choose this package",
        ),
      ),
    );
  });
  $("#priceNote").textContent = PRICE_NOTE;
})();

/* ---- order form ---- */
(function () {
  var sel = $("#oPkg");
  PACKAGES.forEach(function (p, i) {
    sel.append(
      h("option", { value: String(i) }, p.name + " · " + money(finalPrice(p))),
    );
  });
  function pkg() {
    return PACKAGES[Number(sel.value)] || PACKAGES[0];
  }
  function renderPick() {
    var p = pkg(),
      box = $("#oPick");
    box.textContent = "";
    var price = h("span", { class: "pk-price" });
    if (p.discount) price.append(h("s", {}, money(p.price)));
    price.append(money(finalPrice(p)));
    box.append(
      h("b", {}, p.name),
      price,
      h(
        "small",
        {},
        p.service +
          (p.discount ? " · " + p.discount + "% discount applied" : ""),
      ),
    );
  }
  function msg() {
    var n = $("#oName").value.trim(),
      p = pkg(),
      gn = $("#oGenre").value.trim(),
      d = $("#oDate").value,
      r = $("#oRef").value.trim(),
      br = $("#oBrief").value.trim();
    var L = [
      "Hello MIC (Music Island Creation), I would like to order a package.",
      "",
      "Name: " + (n || "-"),
      "Package: " + p.name + " (" + p.service + ")",
      "Price: " +
        money(finalPrice(p)) +
        (p.discount
          ? " (" + p.discount + "% off, regular price " + money(p.price) + ")"
          : ""),
    ];
    if (gn) L.push("Genre/project type: " + gn);
    if (d)
      L.push(
        "Target completion date: " +
          new Date(d + "T00:00:00").toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          }),
      );
    if (r) L.push("Reference: " + r);
    L.push("", "Brief:", br || "-");
    return L.join("\n");
  }
  function sync() {
    var t = msg();
    renderPick();
    $("#oPrev").textContent = t;
    $("#waSend").href = waUrl(t);
    return t;
  }
  ["#oName", "#oPkg", "#oGenre", "#oDate", "#oRef", "#oBrief"].forEach(
    function (s) {
      $(s).addEventListener("input", sync);
      $(s).addEventListener("change", sync);
    },
  );
  $("#waSend").addEventListener("click", function (e) {
    var ok = true;
    $("#eName").textContent = "";
    $("#eBrief").textContent = "";
    if (!$("#oName").value.trim()) {
      $("#eName").textContent = "Please enter your name.";
      ok = false;
    }
    if ($("#oBrief").value.trim().length < 10) {
      $("#eBrief").textContent =
        "Describe your project in at least one sentence.";
      ok = false;
    }
    var st = $("#oStatus");
    if (!ok) {
      e.preventDefault();
      st.className = "status bad";
      st.textContent = "Please complete the highlighted fields.";
      return;
    }
    st.className = "status ok";
    st.textContent = "Opening WhatsApp...";
  });
  $("#copyMsg").addEventListener("click", function () {
    var t = sync(),
      st = $("#oStatus");
    function fallback() {
      var r = document.createRange();
      r.selectNodeContents($("#oPrev"));
      var s = getSelection();
      s.removeAllRanges();
      s.addRange(r);
      st.className = "status";
      st.textContent = "Message selected, copy it manually.";
    }
    try {
      navigator.clipboard.writeText(t).then(function () {
        st.className = "status ok";
        st.textContent = "Message copied.";
      }, fallback);
    } catch (e) {
      fallback();
    }
  });
  /* "Choose this package" buttons in the pricing section */
  $("#priceGrid").addEventListener("click", function (e) {
    var a = e.target.closest("[data-pkg]");
    if (!a) return;
    sel.value = a.getAttribute("data-pkg");
    sync();
  });
  sync();
})();

/* ---- reviews (public, stored in Firebase Firestore) ---- */
(function () {
  var items = [],
    col = null,
    state = "loading"; /* loading | ready | off | error */
  var MSG = {
    loading: "Loading reviews...",
    ready: "No reviews yet. Be the first to write one.",
    off: "Reviews are not connected yet. Add your Firebase settings in script.js (see README.txt).",
    error:
      "Reviews could not be loaded right now. Please refresh the page or try again later.",
  };
  function starStr(n) {
    return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n);
  }
  function render() {
    var box = $("#revList");
    box.textContent = "";
    if (!items.length) box.append(h("div", { class: "empty" }, MSG[state]));
    items.forEach(function (r) {
      var when = r.createdAt
        ? new Date(r.createdAt).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })
        : "";
      box.append(
        h(
          "article",
          { class: "rv" },
          h(
            "div",
            { class: "rv-h" },
            h("strong", {}, r.name),
            h(
              "span",
              { class: "stars", "aria-label": r.rating + " out of 5 stars" },
              starStr(r.rating),
            ),
          ),
          h("p", {}, r.text),
          h(
            "div",
            { class: "rv-f" },
            h("span", {}, r.service),
            h("span", {}, when),
          ),
        ),
      );
    });
    var rated = items.filter(function (r) {
      return r.rating > 0;
    });
    if (rated.length) {
      var avg =
        rated.reduce(function (s, r) {
          return s + r.rating;
        }, 0) / rated.length;
      $("#avgNum").textContent = avg.toFixed(1);
      $("#avgStars").textContent = starStr(Math.round(avg));
      $("#avgCount").textContent =
        rated.length + (rated.length === 1 ? " review" : " reviews");
    } else {
      $("#avgNum").textContent = "–";
      $("#avgStars").textContent = "";
      $("#avgCount").textContent = "No reviews yet";
    }
  }

  if (!FIREBASE_CONFIG.projectId) {
    state = "off";
    console.warn(
      "MIC: fill in FIREBASE_CONFIG in script.js to enable reviews.",
    );
  } else if (!window.firebase) {
    state = "error";
  } else {
    try {
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      col = firebase.firestore().collection("reviews");
    } catch (e) {
      state = "error";
    }
  }
  render();

  if (col) {
    var timer = setTimeout(function () {
      if (state === "loading") {
        state = "error";
        render();
      }
    }, 10000);
    col
      .orderBy("createdAt", "desc")
      .limit(200)
      .onSnapshot(
        function (snap) {
          clearTimeout(timer);
          state = "ready";
          items = snap.docs.map(function (d) {
            var x = d.data();
            return {
              name: String(x.name || "Anonymous"),
              rating: Number(x.rating) || 0,
              service: String(x.service || ""),
              text: String(x.text || ""),
              createdAt: Number(x.createdAt) || 0,
            };
          });
          render();
        },
        function () {
          clearTimeout(timer);
          state = "error";
          render();
        },
      );
  }

  var busy = false;
  $("#revForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    if (busy) return;
    var st = $("#rStatus"),
      name = $("#rName").value.trim(),
      text = $("#rText").value.trim(),
      svc = $("#rSvc").value;
    var checked = document.querySelector('input[name="rate"]:checked'),
      rating = checked ? Number(checked.value) : 0;
    st.className = "status bad";
    if (!name) {
      st.textContent = "Please enter your name.";
      return;
    }
    if (!rating) {
      st.textContent = "Please choose a star rating.";
      return;
    }
    if (text.length < 10) {
      st.textContent = "Please write at least 10 characters.";
      return;
    }
    if (!col) {
      st.textContent =
        state === "off"
          ? "Reviews are not connected yet. Add your Firebase settings in script.js."
          : "Reviews are unavailable right now. Please try again later.";
      return;
    }
    busy = true;
    $("#rSubmit").disabled = true;
    st.className = "status";
    st.textContent = "Sending...";
    try {
      await col.add({
        name: name.slice(0, 40),
        rating: rating,
        service: svc,
        text: text.slice(0, 500),
        createdAt: Date.now(),
      });
      st.className = "status ok";
      st.textContent = "Thank you, your review is now live.";
      $("#rName").value = "";
      $("#rText").value = "";
      if (checked) checked.checked = false;
    } catch (err) {
      st.className = "status bad";
      st.textContent =
        "Your review could not be sent. Please check your connection and try again.";
    }
    busy = false;
    $("#rSubmit").disabled = false;
  });
})();
