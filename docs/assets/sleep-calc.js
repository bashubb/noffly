/* Noffly sleep calculator. Counts 90-minute sleep cycles; runs in the browser. */
(function (root) {
  "use strict";
  var CYCLE = 90, DAY = 1440;
  function mod(m) { return ((m % DAY) + DAY) % DAY; }
  function parseHM(s) {
    var m = /^(\d{1,2}):(\d{2})$/.exec(String(s || "").trim());
    if (!m) return null;
    var h = +m[1], mi = +m[2];
    return h < 24 && mi < 60 ? h * 60 + mi : null;
  }
  /* wake-up time (minutes after midnight) -> bedtimes for 6..3 cycles */
  function bedtimes(wake, fall) {
    return [6, 5, 4, 3].map(function (c) { return { cycles: c, sleep: c * CYCLE, time: mod(wake - c * CYCLE - fall) }; });
  }
  /* bedtime -> wake-up times for 3..6 cycles */
  function wakeups(bed, fall) {
    return [3, 4, 5, 6].map(function (c) { return { cycles: c, sleep: c * CYCLE, time: mod(bed + fall + c * CYCLE) }; });
  }
  function dur(min) { var h = Math.floor(min / 60), m = min % 60; return h + " h" + (m ? " " + m + " min" : ""); }
  function clock(min) {
    var d = new Date(2000, 0, 1, 0, 0); d.setMinutes(mod(min));
    return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  root.SleepMath = { bedtimes: bedtimes, wakeups: wakeups, parseHM: parseHM, dur: dur, mod: mod };
  if (typeof document === "undefined") return;

  var $ = function (id) { return document.getElementById(id); };
  var modeEls = document.querySelectorAll('input[name="mode"]');
  var timeEl = $("time"), fallEl = $("fall"), list = $("times"), head = $("res-head"), res = $("res"), cta = $("tool-cta"),
      ctaTxt = $("cta-time"), timeErr = $("time-err"), fallErr = $("fall-err"), nowBtn = $("now");
  var chosen = null;

  function mode() { return document.querySelector('input[name="mode"]:checked').value; }

  function labelFor() {
    $("time-label").firstChild.textContent = mode() === "wake" ? "I want to wake up at " : "I am going to bed at ";
    nowBtn.hidden = mode() !== "bed";
  }

  function update() {
    labelFor();
    var t = parseHM(timeEl.value), f = fallEl.value.trim() === "" ? 15 : Number(fallEl.value);
    var badF = !(Number.isInteger(f) && f >= 0 && f <= 120);
    timeEl.setAttribute("aria-invalid", t === null && timeEl.value !== "" ? "true" : "false");
    timeErr.textContent = t === null && timeEl.value !== "" ? "Enter a time." : "";
    fallEl.setAttribute("aria-invalid", badF ? "true" : "false");
    fallErr.textContent = badF ? "Enter whole minutes from 0 to 120." : "";
    chosen = null; cta.hidden = true;
    if (t === null || badF) { res.hidden = true; return; }
    res.hidden = false; list.replaceChildren();
    var rows = mode() === "wake" ? bedtimes(t, f) : wakeups(t, f);
    head.textContent = mode() === "wake" ? "Go to bed at one of these times" : "Wake up at one of these times";
    rows.forEach(function (r) {
      var li = document.createElement("li");
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-pressed", "false");
      var a = document.createElement("span"); a.className = "t-big"; a.textContent = clock(r.time);
      var tg = document.createElement("span"); tg.className = "t-tag" + (r.cycles === 5 ? " best" : ""); tg.textContent = r.cycles === 5 ? "Suggested" : r.sleep >= 420 ? "7 h or more" : "Short night";
      var a = document.createElement("span"); a.className = "t-big"; a.textContent = clock(r.time);
      var s = document.createElement("span"); s.className = "t-sub"; s.textContent = dur(r.sleep) + " · " + r.cycles + " cycles";
      var cy = document.createElement("div"); cy.className = "cyc"; cy.setAttribute("aria-hidden", "true");
      for (var q = 0; q < 6; q++) { var ci = document.createElement("i"); if (q >= r.cycles) ci.className = "off"; cy.appendChild(ci); }
      b.appendChild(tg); b.appendChild(a); b.appendChild(s); b.appendChild(cy);
      b.addEventListener("click", function () {
        Array.prototype.forEach.call(list.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        chosen = mode() === "wake" ? r.time : t;
        ctaTxt.textContent = clock(chosen);
        cta.hidden = false;
      });
      li.appendChild(b); list.appendChild(li);
    });
    if (mode() === "bed") { chosen = t; ctaTxt.textContent = clock(t); cta.hidden = false; }
  }

  Array.prototype.forEach.call(modeEls, function (e) { e.addEventListener("change", update); });
  timeEl.addEventListener("input", update); fallEl.addEventListener("input", update);
  nowBtn.addEventListener("click", function () { var d = new Date(); timeEl.value = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); update(); });
  update();
})(typeof window !== "undefined" ? window : globalThis);
