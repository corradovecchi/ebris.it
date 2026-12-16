/* --------------------------------------------------------------------------
   Ebris Foundation Technology – gate password di Ebris Staff
   Protezione lato client (sito statico): sblocco valido per la sessione.
   -------------------------------------------------------------------------- */

(function () {
  "use strict";

  var STORAGE_KEY = "ebris-staff-auth";
  var PASSWORD = "Ebris2025";

  var root = document.documentElement;
  var page = document.getElementById("page");
  var gate = document.getElementById("gate");
  var box = document.getElementById("gate-box");
  var form = document.getElementById("gate-form");
  var input = document.getElementById("gate-password");

  if (!page || !gate || !box || !form || !input) {
    return;
  }

  function unlock(moveFocus) {
    root.classList.add("is-unlocked");
    page.removeAttribute("inert");
    gate.setAttribute("hidden", "");
    document.body.classList.remove("is-locked");

    if (moveFocus) {
      var title = document.querySelector(".ops__title");
      if (title) {
        title.setAttribute("tabindex", "-1");
        title.focus({ preventScroll: true });
      }
    }
  }

  function showError() {
    box.classList.remove("is-shaking");
    void box.offsetWidth; /* riavvia l'animazione */
    box.classList.add("is-error", "is-shaking");
    input.setAttribute("aria-invalid", "true");
    input.select();
  }

  var alreadyUnlocked = false;
  try {
    alreadyUnlocked = sessionStorage.getItem(STORAGE_KEY) === "ok";
  } catch (err) {
    alreadyUnlocked = false;
  }

  if (alreadyUnlocked) {
    unlock(false);
    return;
  }

  document.body.classList.add("is-locked");
  window.setTimeout(function () {
    input.focus({ preventScroll: true });
  }, 80);

  input.addEventListener("input", function () {
    box.classList.remove("is-error");
    input.removeAttribute("aria-invalid");
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (input.value === PASSWORD) {
      try {
        sessionStorage.setItem(STORAGE_KEY, "ok");
      } catch (err) {}
      unlock(true);
      return;
    }

    showError();
  });
})();
