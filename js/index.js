AOS.init({
  duration: 900,
  once: true
});

// THEME TOGGLE
const toggle = document.getElementById("themeToggle");
toggle.onclick = () => {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";

  html.setAttribute("data-theme", isDark ? "light" : "dark");
  toggle.textContent = isDark ? "🌙" : "☀️";
};

// CERTIFICATE MODAL
const modal = document.getElementById("certModal");
const frame = document.getElementById("certFrame");

function openCert(src) {
  frame.src = src;
  modal.classList.add("show");
}

function closeCert() {
  frame.src = "";
  modal.classList.remove("show");
}

// CLOSE ON OUTSIDE CLICK
modal.addEventListener("click", e => {
  if (e.target === modal) closeCert();
});
