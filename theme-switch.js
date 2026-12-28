// Light and dark as one switch, like pawabase.com. Mintlify draws a menu button; a press on it flips the theme instead.
(function () {
  function flip() {
    var root = document.documentElement;
    var next = root.classList.contains("dark") ? "light" : "dark";
    try { localStorage.setItem("isDarkMode", next); } catch (e) {}
    root.classList.remove("dark", "light");
    root.classList.add(next);
    root.style.colorScheme = next;
    // the site's own theme state listens for this
    window.dispatchEvent(new StorageEvent("storage", { key: "isDarkMode", newValue: next }));
  }
  ["pointerdown", "click", "keydown"].forEach(function (type) {
    window.addEventListener(type, function (event) {
      if (!event.target.closest || !event.target.closest("#theme-preference-menu-trigger")) return;
      if (type === "keydown" && event.key !== "Enter" && event.key !== " " && event.key !== "ArrowDown") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (type === "click" || (type === "keydown" && event.key !== "ArrowDown")) flip();
    }, true);
  });
})();
