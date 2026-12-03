const today = document.getElementById("today");
const year = document.getElementById("year");
if (today) today.textContent = new Intl.DateTimeFormat("en", {weekday:"short", month:"short", day:"numeric"}).format(new Date()).toUpperCase();
if (year) year.textContent = new Date().getFullYear();
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}
