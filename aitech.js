/* --------------------------------------------------------------------------
   Ebris Foundation Technology – AI Request
   Imposta il pulsante di ritorno: Home se si arriva dalla home, altrimenti
   Ebris Staff (parametro ?from=home|staff, con fallback sul referrer).
   -------------------------------------------------------------------------- */

(function () {
  "use strict";

  var back = document.getElementById("at-back");
  var label = document.getElementById("at-back-label");

  if (!back || !label) {
    return;
  }

  var from = null;
  try {
    from = new URLSearchParams(window.location.search).get("from");
  } catch (err) {
    from = null;
  }

  if (from !== "home" && from !== "staff") {
    from = /staff\.html/i.test(document.referrer) ? "staff" : "home";
  }

  if (from === "home") {
    label.textContent = "Home";
    back.href = "index.html";
    back.setAttribute("aria-label", "Torna alla home di Ebris Foundation Technology");
  } else {
    label.textContent = "Ebris Staff";
    back.href = "staff.html";
    back.setAttribute("aria-label", "Torna a Ebris Staff");
  }
})();
