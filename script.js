const siteHeader = document.getElementById("siteHeader");
const timeElement = document.getElementById("time");
const yearCopy = document.getElementById("year_copy");
const menuToggler = document.getElementById("menuToggler");
const siteNav = document.getElementById("mainNavigation");
const navLinks = document.querySelectorAll(".nav-link");

// 1. Header subtle hairline on scroll
function syncHeaderBorder() {
   if (!siteHeader) return;
   siteHeader.classList.toggle("scrolled", window.scrollY > 12);
}
syncHeaderBorder();
window.addEventListener("scroll", syncHeaderBorder, { passive: true });

// 2. Clock & footer year
function updateClock() {
   const now = new Date();
   if (timeElement) {
      timeElement.textContent = now.toLocaleString("en-NG", {
         weekday: "short",
         day: "2-digit",
         month: "short",
         year: "numeric",
         hour: "2-digit",
         minute: "2-digit",
         timeZone: "Africa/Lagos",
      }) + " WAT";
   }
   if (yearCopy) {
      yearCopy.textContent = now.getFullYear();
   }
}
updateClock();
setInterval(updateClock, 30000);

// 3. Mobile navigation toggle (no Bootstrap required)
function setMenuOpen(open) {
   if (!siteNav || !menuToggler) return;
   siteNav.classList.toggle("open", open);
   menuToggler.setAttribute("aria-expanded", String(open));
}

if (menuToggler && siteNav) {
   menuToggler.addEventListener("click", () => {
      const isOpen = menuToggler.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
   });

   navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
   });

   document.addEventListener("click", (event) => {
      if (
         siteNav.classList.contains("open") &&
         !siteNav.contains(event.target) &&
         !menuToggler.contains(event.target)
      ) {
         setMenuOpen(false);
      }
   });

   document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuOpen(false);
   });
}

// 4. Scroll-spy for active navigation link
const observedSections = document.querySelectorAll("main > section[id]");
if (observedSections.length > 0 && "IntersectionObserver" in window) {
   const navObserver = new IntersectionObserver(
      (entries) => {
         entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
               link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
         });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
   );

   observedSections.forEach((section) => navObserver.observe(section));
}

// 5. Project category filter
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
   btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
         const isActive = b === btn;
         b.classList.toggle("active", isActive);
         b.setAttribute("aria-selected", String(isActive));
      });

      projectCards.forEach((card) => {
         const category = card.getAttribute("data-category");
         card.hidden = filter !== "all" && category !== filter;
      });
   });
});

// 6. Quiet skill bar reveal on scroll
const skillsSection = document.getElementById("skills");
const skillFills = document.querySelectorAll(".skill-fill");

function revealSkills() {
   skillFills.forEach((fill) => {
      const percent = fill.getAttribute("data-percent");
      if (percent) fill.style.width = `${percent}%`;
   });
}

if (skillsSection && skillFills.length > 0) {
   if ("IntersectionObserver" in window) {
      const skillObserver = new IntersectionObserver(
         (entries, observer) => {
            if (entries.some((entry) => entry.isIntersecting)) {
               revealSkills();
               observer.disconnect();
            }
         },
         { threshold: 0.2 }
      );
      skillObserver.observe(skillsSection);
   } else {
      revealSkills();
   }
}

// 7. Editorial article reader modal
const articles = {
   "professional-site": {
      meta: "Web Development · 5 min read",
      title: "What makes a personal website feel professional?",
      paragraphs: [
         "A personal site rarely fails because it lacks features or animation. More often, it tries to say too much at once. Strong spacing, restrained color, and readable typography immediately signal care before a visitor finishes the first paragraph.",
         "Start with clarity on the opening screen: who you are, what you make, and where a reader can go next. Every section underneath should earn its space—selected work that proves your range, short notes that show how you think, and a straightforward way to reach you.",
         "When you strip away noise, small details do the heavy lifting: aligned baselines, consistent margins, honest copy, and fast load times on a phone screen. Simplicity is what makes a portfolio feel calm, trustworthy, and built to last.",
      ],
   },
   "design-trust": {
      meta: "Branding · 4 min read",
      title: "Design is trust before it is decoration.",
      paragraphs: [
         "People decide how they feel about a brand within seconds of landing on its page. Before they read a feature list or compare prices, they notice whether the page feels steady, legible, and intentional.",
         "Decorative effects can grab attention briefly, yet clutter quietly raises doubt. Good visual design does the opposite: it removes friction, establishes hierarchy, and lets the actual message stand forward with confidence.",
         "Whether you are building a small business site or refreshing a personal blog, treat every visual choice as a promise to the reader. Keep the palette cohesive, let words breathe, and make the next action obvious.",
      ],
   },
   "better-images": {
      meta: "Photography · 6 min read",
      title: "Why better images improve every portfolio.",
      image: {
         src: "assets/photography2.jpeg",
         alt: "Fujifilm X-T3 camera held against soft city bokeh at night",
      },
      paragraphs: [
         "Words explain what you do, but imagery makes the work feel tangible. A single crisp, well-lit photograph or cleanly framed screenshot often communicates more credibility than three paragraphs of description.",
         "Consistency matters as much as resolution. Mixing clashing stock graphics beside real project screenshots makes even great code feel fragmented. Choosing calm crops, uniform aspect ratios, and authentic photography brings an entire page together.",
         "Whenever possible, let real work carry the visual weight. Good framing doesn't require expensive gear—it asks for steady light, simple backgrounds, and a willingness to edit out anything that distracts from the subject.",
      ],
   },
};

const articleDialog = document.getElementById("articleDialog");
const dialogMeta = document.getElementById("dialogMeta");
const dialogTitle = document.getElementById("dialogTitle");
const dialogFigure = document.getElementById("dialogFigure");
const dialogImage = document.getElementById("dialogImage");
const dialogBody = document.getElementById("dialogBody");
const dialogClose = document.getElementById("dialogClose");
const articleTriggers = document.querySelectorAll(".article-trigger");

function openArticle(key) {
   const article = articles[key];
   if (!article || !articleDialog) return;

   dialogMeta.textContent = article.meta;
   dialogTitle.textContent = article.title;

   if (article.image) {
      dialogImage.src = article.image.src;
      dialogImage.alt = article.image.alt;
      dialogFigure.hidden = false;
   } else {
      dialogFigure.hidden = true;
      dialogImage.src = "";
      dialogImage.alt = "";
   }

   dialogBody.replaceChildren(
      ...article.paragraphs.map((text) => {
         const p = document.createElement("p");
         p.textContent = text;
         return p;
      })
   );

   articleDialog.showModal();
   articleDialog.scrollTop = 0;
}

articleTriggers.forEach((trigger) => {
   trigger.addEventListener("click", () => {
      openArticle(trigger.getAttribute("data-article"));
   });
});

if (dialogClose && articleDialog) {
   dialogClose.addEventListener("click", () => articleDialog.close());
   articleDialog.addEventListener("click", (event) => {
      if (event.target === articleDialog) {
         articleDialog.close();
      }
   });
}

// 8. Contact form feedback (no backend wired yet)
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
   contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("contactName");
      const name = nameInput ? nameInput.value.trim() : "there";

      formFeedback.textContent = `Thanks, ${name}. This static form isn’t connected to a mail server yet—please email Peter2great2@gmail.com directly.`;
      formFeedback.hidden = false;
      contactForm.reset();
   });
}
