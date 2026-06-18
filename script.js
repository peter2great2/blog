// Elements
const timeElement = document.getElementById("time");
const yearCopy = document.getElementById("year_copy");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navCollapse = document.getElementById("mainNavigation");
const menuToggler = document.getElementById("menuToggler");

// 1. Time clock & footer year
function updateClock() {
   const now = new Date();
   if (timeElement) {
      timeElement.textContent = now.toLocaleString("en-NG", {
         weekday: "long",
         day: "2-digit",
         month: "long",
         year: "numeric",
         hour: "2-digit",
         minute: "2-digit",
         second: "2-digit",
      });
   }
   if (yearCopy) {
      yearCopy.textContent = now.getFullYear();
   }
}
updateClock();
setInterval(updateClock, 1000);

// 2. Mobile Nav Link Auto-Collapse
navLinks.forEach((link) => {
   link.addEventListener("click", () => {
      if (navCollapse && navCollapse.classList.contains("show") && window.bootstrap) {
         window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
   });
});

// Close collapse on focusout or click outside
document.addEventListener("click", (e) => {
   if (navCollapse && navCollapse.classList.contains("show") && !navCollapse.contains(e.target) && !menuToggler.contains(e.target)) {
      window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
   }
});

// 3. Project Filter System
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
   btn.addEventListener("click", () => {
      // Toggle Active Button
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
         const cardCategory = card.getAttribute("data-category");
         if (filterValue === "all" || cardCategory === filterValue) {
            card.classList.remove("hide");
         } else {
            card.classList.add("hide");
         }
      });
   });
});

// 4. Skills Intersection Observer & Animated Counter
const skillSection = document.getElementById("skills");
const skillCards = document.querySelectorAll(".skill");

if (skillSection && skillCards.length > 0) {
   const skillObserver = new IntersectionObserver(
      (entries, observer) => {
         entries.forEach((entry) => {
            if (entry.isIntersecting) {
               animateSkills();
               observer.unobserve(entry.target); // Trigger only once
            }
         });
      },
      { threshold: 0.15 }
   );

   skillObserver.observe(skillSection);
}

function animateSkills() {
   skillCards.forEach((card) => {
      const progressBar = card.querySelector(".progress-bar-fill");
      const percentageText = card.querySelector(".skill-percentage");
      
      if (progressBar && percentageText) {
         const targetPercent = parseInt(percentageText.getAttribute("data-target"), 10);
         
         // 1. Animate Width
         progressBar.style.width = targetPercent + "%";
         
         // 2. Count up text
         let currentCount = 0;
         const duration = 1500; // Match CSS transition
         const intervalTime = Math.floor(duration / targetPercent);
         
         const counter = setInterval(() => {
            currentCount++;
            percentageText.textContent = currentCount + "%";
            if (currentCount >= targetPercent) {
               clearInterval(counter);
               percentageText.textContent = targetPercent + "%"; // Clamp
            }
         }, intervalTime);
      }
   });
}

// 5. Scroll-Spy (Highlight Active Nav Link)
const sections = document.querySelectorAll("main > section");
const navObserverOptions = {
   root: null,
   threshold: 0.35, // Trigger when 35% of section is visible
   rootMargin: "-80px 0px 0px 0px" // Account for navbar height
};

const navObserver = new IntersectionObserver((entries) => {
   entries.forEach((entry) => {
      if (entry.isIntersecting) {
         const activeId = entry.target.getAttribute("id");
         
         navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${activeId}`) {
               link.classList.add("active");
            }
         });
      }
   });
}, navObserverOptions);

sections.forEach((section) => {
   navObserver.observe(section);
});

// 6. Contact Form Simulation
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm) {
   contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector("button[type='submit']");
      const originalText = submitBtn.textContent;
      
      // Loading State
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending Message...";
      
      const clientName = document.getElementById("contactName").value;
      
      setTimeout(() => {
         // Reset States
         submitBtn.disabled = false;
         submitBtn.textContent = originalText;
         
         // Success Alert
         if (formFeedback) {
            formFeedback.textContent = `Thank you, ${clientName}! Your message was simulated successfully.`;
            formFeedback.style.display = "block";
            
            // Fade out feedback
            setTimeout(() => {
               formFeedback.style.transition = "opacity 0.5s ease";
               formFeedback.style.opacity = "0";
               setTimeout(() => {
                  formFeedback.style.display = "none";
                  formFeedback.style.opacity = "1";
               }, 500);
            }, 5000);
         }
         
         contactForm.reset();
      }, 1200);
   });
}
