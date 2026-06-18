const timeElement = document.getElementById("time");
const yearCopy = document.getElementById("year_copy");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navCollapse = document.getElementById("mainNavigation");

function updateClock() {
   const now = new Date();
   timeElement.textContent = now.toLocaleString("en-NG", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
   });
   yearCopy.textContent = now.getFullYear();
}

navLinks.forEach((link) => {
   link.addEventListener("click", () => {
      if (navCollapse.classList.contains("show") && window.bootstrap) {
         window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
   });
});

updateClock();
setInterval(updateClock, 1000);
