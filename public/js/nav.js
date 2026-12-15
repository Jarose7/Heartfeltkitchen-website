// Mobile hamburger menu. On screens 900px and narrower the desktop nav links
// and the Submit an Inquiry pill are hidden (see style.css), and this button
// opens a drop-down panel with the same links instead.
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var panel = document.getElementById("mobile-nav");
  if (!toggle || !panel) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.classList.toggle("is-open", open);
    panel.hidden = !open;
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) { setOpen(false); toggle.focus(); }
  });

  // Close if the window is widened back to desktop size while open.
  window.matchMedia("(min-width: 901px)").addEventListener("change", function (e) {
    if (e.matches) setOpen(false);
  });
})();
