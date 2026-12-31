(function () {
  "use strict";

  // Rotating splash text
  var splashes = [
    "Best friend ever!",
    "Friends since 2025!",
    "Grow a Garden legend!",
    "Birthday hero!",
    "Gave a whole Minecraft account!",
    "Also try being this kind!",
    "Player two forever!",
    "100% legendary!",
    "And so much more!"
  ];
  var splashEl = document.getElementById("splash");
  var splashIndex = 0;
  if (splashEl) {
    setInterval(function () {
      splashIndex = (splashIndex + 1) % splashes.length;
      splashEl.textContent = splashes[splashIndex];
    }, 3200);
  }

  // Day / night toggle
  var toggle = document.getElementById("dayNight");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var night = document.body.classList.toggle("night");
      toggle.textContent = night ? "☀️ Day" : "🌙 Night";
      toggle.setAttribute("aria-pressed", String(night));
    });
  }

  // Appreciation XP confetti
  var fx = document.getElementById("fx");
  var counter = document.getElementById("xpCounter");
  var xp = 0;
  var icons = ["❤️", "⭐", "💎", "✨", "🌱", "🎂", "⛏️"];

  function burst(x, y, count) {
    if (!fx) return;
    for (var i = 0; i < count; i++) {
      var p = document.createElement("span");
      p.className = "particle";
      p.textContent = icons[Math.floor(Math.random() * icons.length)];
      p.style.left = (x + (Math.random() * 160 - 80)) + "px";
      p.style.top = y + "px";
      p.style.setProperty("--dx", (Math.random() * 220 - 110) + "px");
      p.style.setProperty("--rot", (Math.random() * 260 - 130) + "deg");
      p.style.animationDelay = (Math.random() * 0.25) + "s";
      fx.appendChild(p);
      (function (el) { setTimeout(function () { el.remove(); }, 2100); })(p);
    }
  }

  function toast(message) {
    var old = document.querySelector(".toast");
    if (old) old.remove();
    var t = document.createElement("div");
    t.className = "toast";
    t.textContent = message;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2600);
  }

  function appreciate(event) {
    xp += 100;
    var x = window.innerWidth / 2;
    var y = window.innerHeight * 0.72;
    if (event && event.clientX) { x = event.clientX; y = event.clientY; }
    burst(x, y, 42);
    toast("🏆 Achievement: Appreciation Sent! +" + xp + " XP");
    if (counter) {
      counter.textContent = "Appreciation XP sent to ajthegamer: " + xp + " XP ❤️";
    }
  }

  ["appreciateBtn", "appreciateBtn2"].forEach(function (id) {
    var btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", appreciate);
  });

  document.addEventListener("keydown", function (event) {
    if ((event.key === "f" || event.key === "F") &&
        !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      appreciate(null);
    }
  });

  // Break / place blocks
  var blocksWrap = document.getElementById("blocks");
  var minedEl = document.getElementById("minedCount");
  var mined = 0;
  var types = [
    ["grass-b", "🌿", "Grass block"],
    ["stone-b", "", "Stone block"],
    ["wood-b", "", "Wood block"],
    ["grass-b", "🌸", "Grass block with flower"],
    ["stone-b", "", "Stone block"],
    ["diamond-b", "💎", "Diamond ore"],
    ["wood-b", "", "Wood block"],
    ["grass-b", "🌱", "Grass block with sprout"],
    ["stone-b", "", "Stone block"],
    ["grass-b", "", "Grass block"]
  ];

  if (blocksWrap) {
    types.forEach(function (type) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "block " + type[0];
      b.textContent = type[1];
      b.setAttribute("aria-label", type[2] + " — tap to break");
      b.addEventListener("click", function (event) {
        var broken = b.classList.toggle("broken");
        if (broken) {
          mined += 1;
          burst(event.clientX, event.clientY, 10);
          if (type[0] === "diamond-b") toast("💎 You found diamonds! Just like ajthegamer — rare.");
        } else {
          mined = Math.max(0, mined - 1);
        }
        if (minedEl) minedEl.textContent = "Blocks mined: " + mined;
        b.setAttribute("aria-label", type[2] + (broken ? " — tap to place back" : " — tap to break"));
      });
      blocksWrap.appendChild(b);
    });
  }

  // Hotbar selection
  document.querySelectorAll(".slot").forEach(function (slot) {
    function select() {
      document.querySelectorAll(".slot").forEach(function (s) { s.classList.remove("selected"); });
      slot.classList.add("selected");
      toast(slot.getAttribute("title"));
    }
    slot.addEventListener("click", select);
    slot.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); select(); }
    });
  });
})();
