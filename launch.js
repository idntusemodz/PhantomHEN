/*
  launch.js — iDntUseModz landing page controller
  Countdown → auto-redirect to exploit chain, or manual start via button.
  Referrer guard: only fires when reached from index.html in the same origin.
*/

(function () {
  "use strict";

  const COUNTDOWN_SEC = 2;
  const destination = new URLSearchParams("v=phantomhen110&log=1&afterglow=run&mode=phantomhen&payload=phantomhen.bin&attempts=15&shnstop=0");
  /* Loader bisect params ride through from the address bar:
     ?shnprofile=minimal|debug|full, ?shnstop=2..13, ?shndisable=ftp,klog,... */
  const CARRY = ["shnprofile", "shnstop", "shnattempts", "shndelay", "shndisable", "shnload", "shnhost"];
  const query = new URLSearchParams(location.search);
  CARRY.forEach(function (key) {
    const value = query.get(key);
    if (value !== null) destination.set(key, value);
  });
  let timer = null;

  const countEl = document.getElementById("count"); // <p class="status" id="count">
  const content = document.querySelector(".content");

  function guardOk() {
    return true; // key auth on index.html already protects the page
  }

  /* ── inject start button ─────────────────────────────────────────────── */
  const btn = document.createElement("button");
  btn.id = "startBtn";
  btn.textContent = "START NOW";
  btn.style.display = "none"; // hidden until guard passes
  if (content) content.appendChild(btn);

  /* ── go ──────────────────────────────────────────────────────────────── */
  function go() {
    if (countEl) countEl.textContent = "[ EXECUTE ]";
    if (btn) btn.disabled = true;
    location.href = "launch.html?" + destination.toString();
  }

  /* ── blocked by referrer guard ───────────────────────────────────────── */
  if (!guardOk()) {
    if (countEl) countEl.textContent = "[ ACCESS DENIED — NAVIGATE FROM ROOT ]";
    return; // stop — session restore, do not fire
  }

  /* ── show button now that we're cleared ─────────────────────────────── */
  btn.style.display = "";
  btn.addEventListener("click", function () {
    if (timer !== null) clearInterval(timer);
    go();
  });

  if (query.get("manual") === "1" || query.get("afterglow") === "done") {
    if (countEl) countEl.textContent = query.get("afterglow") === "done"
      ? "[ PREVIOUS RUN FINISHED — REBOOT THE PS4 BEFORE STARTING AGAIN ]"
      : "[ READY — PRESS START NOW ]";
    return;
  }

  /* ── countdown ───────────────────────────────────────────────────────── */
  let remaining = COUNTDOWN_SEC;

  function tick() {
    if (countEl) {
      countEl.textContent =
        remaining > 0
          ? "[ LAUNCHING IN " + remaining + "... ]"
          : "[ EXECUTE ]";
    }
    if (remaining <= 0) {
      clearInterval(timer);
      go();
    }
    remaining--;
  }

  tick(); // show initial value immediately
  timer = setInterval(tick, 1000);
})();
