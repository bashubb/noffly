/* Noffly bedtime scroll calculator. Plain arithmetic, done in the browser. */
(function (root) {
  "use strict";

  function calc(minPerNight, nightsPerWeek) {
    var perYearHours = minPerNight * nightsPerWeek * 52 / 60;
    return { hoursYear: perYearHours, daysYear: perYearHours / 24, workdaysYear: perYearHours / 8, hours10: perYearHours * 10 };
  }

  function num(s, min, max) {
    s = String(s == null ? "" : s).trim().replace(",", ".");
    if (!/^\d+(\.\d+)?$/.test(s)) return null;
    var v = parseFloat(s);
    return v >= min && v <= max ? v : null;
  }

  root.ScrollMath = { calc: calc, num: num };
  if (typeof document === "undefined") return;

  var $ = function (id) { return document.getElementById(id); };
  var mins = $("mins"), nights = $("nights"), want = $("want");
  var out = $("out"), cta = $("tool-cta");
  function r1(x) { return (Math.round(x * 10) / 10).toLocaleString("en-US"); }
  function r0(x) { return Math.round(x).toLocaleString("en-US"); }

  function err(el, id, msg) { el.setAttribute("aria-invalid", msg ? "true" : "false"); $(id).textContent = msg || ""; }

  function update() {
    var m = num(mins.value, 1, 600), n = num(nights.value, 1, 7), w = want.value.trim() === "" ? 0 : num(want.value, 0, 600);
    err(mins, "mins-err", mins.value.trim() !== "" && m === null ? "Enter minutes between 1 and 600." : "");
    err(nights, "nights-err", nights.value.trim() !== "" && n === null ? "Enter a number of nights from 1 to 7." : "");
    err(want, "want-err", want.value.trim() !== "" && w === null ? "Enter minutes between 0 and 600." : "");
    if (m === null || n === null || w === null) { out.hidden = true; cta.hidden = true; return; }
    var c = calc(m, n);
    out.hidden = false;
    $("o-hours").textContent = r0(c.hoursYear);
    $("o-days").textContent = r1(c.daysYear);
    $("o-work").textContent = r1(c.workdaysYear);
    $("o-10").textContent = r0(c.hours10);
    var saved = $("o-saved");
    if (w < m) {
      var s = calc(m - w, n);
      saved.hidden = false;
      saved.textContent = "Cutting it to " + r0(w) + " minutes gives you back " + r0(s.hoursYear) + " hours a year.";
    } else saved.hidden = true;
    cta.hidden = false;
  }
  [mins, nights, want].forEach(function (e) { e.addEventListener("input", update); });
  update();
})(typeof window !== "undefined" ? window : globalThis);
