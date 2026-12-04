(function () {
  "use strict";

  var GREETINGS = [
    { text: "দুটি হৃদয়ের এই মিলন হোক সাত জন্মের বন্ধন। ভালোবাসায় ভরে উঠুক আপনাদের প্রতিটি দিন।", from: "পরিবারের পক্ষ থেকে" },
    { text: "নতুন সংসারের প্রতিটি সকাল হোক সোনালি রোদের মতো উজ্জ্বল, প্রতিটি সন্ধ্যা হোক মঙ্গলদীপের মতো শান্ত।", from: "শুভাকাঙ্ক্ষীদের পক্ষ থেকে" },
    { text: "বিশ্বাস আর ভালোবাসার সুতোয় বাঁধা থাকুক আপনাদের পথচলা, চিরসুখী হোক এই দাম্পত্য।", from: "বন্ধুদের পক্ষ থেকে" },
    { text: "দেবতার আশীর্বাদ আর গুরুজনদের স্নেহ সবসময় ছায়া হয়ে থাকুক আপনাদের মাথার ওপর।", from: "আত্মীয়স্বজনের পক্ষ থেকে" },
    { text: "দুটি পরিবারের মিলনে আজ নতুন একটি পরিবার জন্ম নিল। সেই পরিবারে সুখ আর হাসি থাকুক চিরদিন।", from: "দুই পরিবারের পক্ষ থেকে" },
    { text: "রুচিতা ও দিপংকর, আপনাদের নতুন যাত্রা হোক মঙ্গলময়, প্রতিটি পদক্ষেপে পাশে থাকুক ভালোবাসা।", from: "বন্ধুদের পক্ষ থেকে" },
    { text: "সাত পাকের প্রতিশ্রুতি হোক জীবনভরের সঙ্গী, সুখে-দুঃখে হাত ধরে এগিয়ে চলুন দুজন।", from: "পরিবারের পক্ষ থেকে" },
    { text: "শঙ্খ আর উলুধ্বনির সুরে শুরু হোক আপনাদের স্বপ্নের সংসার, শুভ হোক শুভ বিবাহ।", from: "শুভাকাঙ্ক্ষীদের পক্ষ থেকে" }
  ];

  var TARGET = new Date("2026-12-13T17:18:50+06:00").getTime();
  var $ = function (id) { return document.getElementById(id); };
  var BN = "০১২৩৪৫৬৭৮৯";
  function bn(n) { return String(n).replace(/\d/g, function (d) { return BN[d]; }); }

  document.body.classList.add("lock");

  function petals() {
    var box = $("petals");
    for (var i = 0; i < 14; i++) {
      var p = document.createElement("i");
      p.className = "petal";
      p.style.left = Math.random() * 100 + "%";
      p.style.setProperty("--x", (Math.random() * 160 - 80) + "px");
      p.style.animationDuration = (8 + Math.random() * 8) + "s";
      p.style.animationDelay = (-Math.random() * 10) + "s";
      var s = 0.7 + Math.random() * 0.8;
      p.style.width = 12 * s + "px"; p.style.height = 16 * s + "px";
      box.appendChild(p);
    }
  }

  function reveal() {
    var els = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    els.forEach(function (e) { io.observe(e); });
  }

  $("openBtn").addEventListener("click", function () {
    var sp = $("splash");
    sp.classList.add("open");
    document.body.classList.remove("lock");
    window.scrollTo(0, 0);
    petals();
    setTimeout(reveal, 500);
    setTimeout(function () { sp.remove(); }, 1800);
  });

  var last = {};
  function setN(id, v) {
    var el = $(id), t = bn(v);
    if (last[id] !== t) {
      el.textContent = t; last[id] = t;
      el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    }
  }
  function tick() {
    var diff = TARGET - Date.now();
    if (diff <= 0) { $("cd").hidden = true; $("cd-done").hidden = false; return; }
    var s = Math.floor(diff / 1000);
    setN("cd-d", Math.floor(s / 86400));
    setN("cd-h", Math.floor(s % 86400 / 3600));
    setN("cd-m", Math.floor(s % 3600 / 60));
    setN("cd-s", s % 60);
  }
  tick(); setInterval(tick, 1000);

  var sl = $("slider"), dots = $("dots"), cur = 0, lastTouch = 0, raf = 0;
  GREETINGS.forEach(function (g, i) {
    var d = document.createElement("div");
    d.className = "card slide" + (i === 0 ? " active" : "");
    d.innerHTML = '<div class="q">❝</div><p></p><span class="from"></span>';
    d.querySelector("p").textContent = g.text;
    d.querySelector(".from").textContent = "— " + g.from;
    sl.appendChild(d);
    var b = document.createElement("button");
    b.setAttribute("aria-label", "বার্তা " + bn(i + 1));
    if (i === 0) b.className = "on";
    b.addEventListener("click", function () { lastTouch = Date.now(); go(i); });
    dots.appendChild(b);
  });
  function go(i) {
    var s = sl.children[i];
    sl.scrollTo({ left: s.offsetLeft - (sl.clientWidth - s.clientWidth) / 2, behavior: "smooth" });
  }
  function hearts(slide) {
    for (var i = 0; i < 6; i++) {
      var h = document.createElement("span");
      h.className = "heart"; h.textContent = "❤";
      h.style.left = (10 + Math.random() * 80) + "%";
      h.style.animationDelay = (i * 0.15) + "s";
      h.style.fontSize = (14 + Math.random() * 12) + "px";
      slide.appendChild(h);
      setTimeout(function (x) { return function () { x.remove(); }; }(h), 2600);
    }
  }
  function onScroll() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      var mid = sl.scrollLeft + sl.clientWidth / 2, best = 0, bd = 1e9;
      for (var i = 0; i < sl.children.length; i++) {
        var c = sl.children[i], d = Math.abs(c.offsetLeft + c.clientWidth / 2 - mid);
        if (d < bd) { bd = d; best = i; }
      }
      if (best !== cur || !sl.children[best].classList.contains("active")) {
        sl.children[cur].classList.remove("active"); dots.children[cur].classList.remove("on");
        cur = best;
        sl.children[cur].classList.add("active"); dots.children[cur].classList.add("on");
        hearts(sl.children[cur]);
      }
    });
  }
  sl.addEventListener("scroll", onScroll, { passive: true });
  sl.addEventListener("touchstart", function () { lastTouch = Date.now(); }, { passive: true });
  setInterval(function () {
    if (Date.now() - lastTouch < 8000 || document.hidden) return;
    go((cur + 1) % GREETINGS.length);
  }, 4500);

  $("cal").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" + encodeURIComponent("রুচিতা ও দিপংকর-এর শুভবিবাহ") +
    "&dates=20261213T111850Z/20261213T180000Z" +
    "&location=" + encodeURIComponent("গ্রীন প্যাসিফিক, ফজর আলী ট্রেড সেন্টার, ২নং রেল গেইট, নারায়ণগঞ্জ");

  var msg = "শুভ বিবাহ 🙏\nরুচিতা ও দিপংকর-এর বিবাহের ডিজিটাল আমন্ত্রণ।\n১৩ই ডিসেম্বর ২০২৬, রবিবার।\nআপনাদের সাদর আমন্ত্রণ:\n";
  function toast(t) {
    var el = $("toast"); el.textContent = t; el.classList.add("show");
    setTimeout(function () { el.classList.remove("show"); }, 2200);
  }
  $("wa").href = "https://wa.me/?text=" + encodeURIComponent(msg + location.href);
  $("copy").addEventListener("click", function () {
    var done = function () { toast("লিংক কপি হয়েছে ✓"); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(location.href).then(done, done);
    } else {
      var t = document.createElement("textarea"); t.value = location.href;
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch (e) {}
      t.remove(); done();
    }
  });
  if (navigator.share) {
    var ns = $("nativeShare"); ns.hidden = false;
    ns.addEventListener("click", function () {
      navigator.share({ title: "রুচিতা ও দিপংকর-এর শুভবিবাহ", text: msg, url: location.href }).catch(function () {});
    });
  }
})();