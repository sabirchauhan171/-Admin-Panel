document.addEventListener("DOMContentLoaded", function () {
  // Sidebar toggle (mobile)
  var burger = document.getElementById("burgerBtn");
  var sidebar = document.getElementById("sidebar");
  var overlay = document.getElementById("overlay");

  function closeSidebar() {
    sidebar && sidebar.classList.remove("open");
    overlay && overlay.classList.remove("show");
  }

  if (burger && sidebar) {
    burger.addEventListener("click", function () {
      sidebar.classList.toggle("open");
      overlay && overlay.classList.toggle("show");
    });
  }
  if (overlay) overlay.addEventListener("click", closeSidebar);

  // Dropdowns
  var dropdowns = document.querySelectorAll(".dropdown");
  dropdowns.forEach(function (dd) {
    var trigger = dd.querySelector(".dropdown-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      var wasOpen = dd.classList.contains("open");
      dropdowns.forEach(function (d) { d.classList.remove("open"); });
      if (!wasOpen) dd.classList.add("open");
    });
  });
  document.addEventListener("click", function () {
    dropdowns.forEach(function (d) { d.classList.remove("open"); });
  });

  // Card collapse / remove tools (dashboard widgets)
  document.querySelectorAll("[data-collapse]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".card");
      var body = card && card.querySelector(".card-body, .card-foot");
      if (!body) return;
      var els = card.querySelectorAll(".card-body, .card-foot");
      els.forEach(function (el) {
        el.style.display = el.style.display === "none" ? "" : "none";
      });
    });
  });
  document.querySelectorAll("[data-remove]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".card");
      if (card) card.style.display = "none";
    });
  });

  // Star toggle in mailbox
  document.querySelectorAll(".star").forEach(function (star) {
    star.addEventListener("click", function (e) {
      e.stopPropagation();
      star.classList.toggle("active");
      star.classList.toggle("bi-star");
      star.classList.toggle("bi-star-fill");
    });
  });

  // Range input live value
  document.querySelectorAll('input[type="range"][data-out]').forEach(function (r) {
    var out = document.querySelector(r.dataset.out);
    if (out) {
      out.textContent = r.value;
      r.addEventListener("input", function () { out.textContent = r.value; });
    }
  });
});
