(function () {
  "use strict";

  var toggle = document.getElementById("lumen-theme-toggle");
  if (!toggle) return;

  toggle.addEventListener("click", function () {
    var next = document.documentElement.dataset.bsTheme === "dark" ? "light" : "dark";

    if (window.Theme) {
      window.Theme.update(next);
    } else {
      document.documentElement.dataset.bsTheme = next;
      localStorage.setItem("theme", next);
    }
  });
})();
