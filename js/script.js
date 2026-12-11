/* ==========================================
   FIONA CARESS ALONDE
   PERSONAL PORTFOLIO WEBSITE
   IT 110 - FVGW1
   JSON-DRIVEN JAVASCRIPT
========================================== */

/* ==========================================
   1. SELECT HTML ELEMENTS
========================================== */

const loadingMessage = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");

const heroContent = document.getElementById("hero-content");
const heroImage = document.getElementById("hero-image");

const aboutContent = document.getElementById("about-content");
const skillsContainer = document.getElementById("skills-container");

const projectFilters = document.getElementById("project-filters");
const projectsContainer = document.getElementById("projects-container");

const galleryFilters = document.getElementById("gallery-filters");
const galleryContainer = document.getElementById("gallery-container");

const educationContainer = document.getElementById("education-container");
const contactContainer = document.getElementById("contact-container");
const footerContent = document.getElementById("footer-content");

/* ==========================================
   2. FETCH JSON DATA
========================================== */

async function loadPortfolio() {

    try {

        loadingMessage.hidden = false;
        errorMessage.hidden = true;

        const response = await fetch("./data/portfolio.json");

        if (!response.ok) {
            throw new Error(
                `Failed to load portfolio.json. Status: ${response.status}`
            );
        }

        const portfolio = await response.json();

        if (!portfolio.personalInfo) {
            throw new Error("Personal information is missing.");
        }

        renderPortfolio(portfolio);

        loadingMessage.hidden = true;

        initializeInteractions();

    } catch (error) {

        console.error("Portfolio loading error:", error);

        loadingMessage.hidden = true;

        errorMessage.textContent =
            "Oops! We couldn't load the portfolio. Please check your JSON file and refresh the page.";

        errorMessage.hidden = false;

    }

}

/* ==========================================
   3. MAIN RENDERING FUNCTION
========================================== */

function renderPortfolio(data) {

    renderHero(data.personalInfo);
    renderAbout(data.personalInfo);
    renderSkills(data.skills);
    renderProjects(data.projects);
    renderGallery(data.artworks);
    renderEducation(data.education);
    renderContact(data.personalInfo, data.socialLinks);
    renderFooter(data.footer, data.personalInfo);

    document.title =
        `${data.personalInfo.name} | Fiona's Little Creative Space`;

}

/* ==========================================
   4. REUSABLE ELEMENT CREATOR
========================================== */

function createElement(tag, className = "", text = "") {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined && text !== null) {
        element.textContent = text;
    }

    return element;

}

/* ==========================================
   5. IMAGE CREATOR
========================================== */

function createImage(src, alt, className = "") {

    const image = createElement("img", className);

    image.src = src;
    image.alt = alt;
    image.loading = "lazy";

    image.addEventListener("error", () => {

        image.classList.add("image-error");

        console.warn("Image could not be loaded:", src);

    });

    return image;

}

/* ==========================================
   6. HERO SECTION
========================================== */

function renderHero(info) {

    const label = createElement(
        "p",
        "section-label",
        info.role
    );

    const heading = createElement(
        "h1",
        "",
        `${info.name}`
    );

    heading.id = "hero-title";

    const course = createElement(
        "p",
        "hero-course",
        "Bachelor of Science in Information Technology"
    );

    const section = createElement(
        "p",
        "hero-section",
        "IT 110 - FVGW1"
    );

    const tagline = createElement(
        "p",
        "hero-tagline",
        info.tagline
    );

    const button = createElement(
        "a",
        "hero-button",
        info.ctaText || "Explore My Work"
    );

    button.href = "#projects";

    const decoration = createElement(
        "p",
        "hero-decoration-text",
        "A little creativity goes a long way. ♡"
    );

    heroContent.replaceChildren(
        label,
        heading,
        course,
        section,
        tagline,
        button,
        decoration
    );

    // Profile picture (uses heroImage from portfolio.json)
    const mascot = createImage(
        info.heroImage || info.profileImage || "images/profile.jpg",
        "Fiona's profile picture",
        "mascot-image"
    );

    mascot.loading = "eager";

    heroImage.replaceChildren(mascot);

    // Website logo
    const logo = document.getElementById("site-logo");

    if (logo) {
        logo.textContent = "Fiona ♡";
    }

}

/* ==========================================
   7. ABOUT ME SECTION
========================================== */

function renderAbout(info) {

    const introduction = createElement(
        "p",
        "about-description",
        info.about
    );

    const interestsTitle = createElement(
        "h3",
        "",
        "A Few Things I Love ♡"
    );

    const interestsList = createElement(
        "div",
        "interests-list"
    );

    (info.interests || []).forEach(interest => {

        const item = createElement(
            "span",
            "interest-tag",
            interest
        );

        interestsList.appendChild(item);

    });

    const goalsTitle = createElement(
        "h3",
        "",
        "My Goals"
    );

    const goals = createElement(
        "p",
        "about-goals",
        info.goals || ""
    );

    aboutContent.replaceChildren(
        introduction,
        interestsTitle,
        interestsList,
        goalsTitle,
        goals
    );

}

/* ==========================================
   8. SKILLS SECTION
========================================== */

function renderSkills(skills) {

    skillsContainer.replaceChildren();

    (skills || []).forEach((skill, index) => {

        const card = createElement(
            "article",
            "skill-card"
        );

        const number = createElement(
            "span",
            "skill-number",
            `0${index + 1}`
        );

        const title = createElement(
            "h3",
            "",
            skill.category
        );

        const list = createElement("ul");

        (skill.items || []).forEach(item => {

            const listItem = createElement(
                "li",
                "",
                item
            );

            list.appendChild(listItem);

        });

        card.append(
            number,
            title,
            list
        );

        skillsContainer.appendChild(card);

    });

}

/* ==========================================
   9. PROJECTS SECTION
========================================== */

function renderProjects(projects) {

    projectsContainer.replaceChildren();
    projectFilters.replaceChildren();

    const validProjects = projects || [];

    const technologies = [
        ...new Set(
            validProjects.flatMap(project =>
                project.technologies || []
            )
        )
    ];

    // Create filter button
    function createFilter(label, value, active = false) {

        const button = createElement(
            "button",
            "filter-button",
            label
        );

        button.type = "button";

        if (active) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {

            projectFilters
                .querySelectorAll("button")
                .forEach(item => item.classList.remove("active"));

            button.classList.add("active");

            displayProjects(value);

        });

        return button;

    }

    projectFilters.appendChild(
        createFilter("All Projects", "all", true)
    );

    technologies.forEach(technology => {

        projectFilters.appendChild(
            createFilter(technology, technology)
        );

    });

    // Display filtered projects
    function displayProjects(filter) {

        projectsContainer.replaceChildren();

        const filteredProjects = validProjects.filter(project => {

            return filter === "all" ||
                (project.technologies || []).includes(filter);

        });

        if (filteredProjects.length === 0) {

            projectsContainer.appendChild(
                createElement(
                    "p",
                    "empty-message",
                    "No projects found."
                )
            );

            return;

        }

        filteredProjects.forEach(project => {

            const card = createElement(
                "article",
                "project-card"
            );

            const image = createImage(
                project.image,
                project.title
            );

            const info = createElement(
                "div",
                "project-info"
            );

            const title = createElement(
                "h3",
                "",
                project.title
            );

            const description = createElement(
                "p",
                "",
                project.description
            );

            const techContainer = createElement(
                "div",
                "technologies"
            );

            (project.technologies || []).forEach(tech => {

                techContainer.appendChild(
                    createElement("span", "", tech)
                );

            });

            info.append(
                title,
                description,
                techContainer
            );

            if (project.link) {

                const link = createElement(
                    "a",
                    "project-link",
                    "View Project ↗"
                );

                link.href = project.link;
                link.target = "_blank";
                link.rel = "noopener noreferrer";

                info.appendChild(link);

            }

            card.append(image, info);

            projectsContainer.appendChild(card);

        });

    }

    displayProjects("all");

}

/* ==========================================
   10. DIGITAL ART GALLERY
========================================== */

function renderGallery(artworks) {

    galleryContainer.replaceChildren();

    (artworks || []).forEach((artwork, index) => {

        const card = createElement(
            "article",
            "artwork-card"
        );

        const image = createImage(
            artwork.image,
            artwork.title
        );

        image.loading = "lazy";
        image.tabIndex = 0;

        image.setAttribute("role", "button");

        image.setAttribute(
            "aria-label",
            `Preview ${artwork.title}`
        );

        // Click to open artwork
        image.addEventListener("click", () => {
            openArtwork(artwork);
        });

        // Keyboard accessibility
        image.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openArtwork(artwork);

            }

        });

        const info = createElement(
            "div",
            "artwork-info"
        );

        const number = createElement(
            "span",
            "artwork-number",
            `ARTWORK 0${index + 1}`
        );

        const title = createElement(
            "h3",
            "",
            artwork.title
        );

        const description = createElement(
            "p",
            "",
            artwork.description || "Digital artwork"
        );

        info.append(
            number,
            title,
            description
        );

        card.append(
            image,
            info
        );

        galleryContainer.appendChild(card);

    });

}

/* ==========================================
   11. ARTWORK LIGHTBOX
========================================== */

function openArtwork(artwork) {

    const modal = createElement(
        "div",
        "artwork-modal"
    );

    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");

    modal.setAttribute(
        "aria-label",
        artwork.title
    );

    const content = createElement(
        "div",
        "artwork-modal-content"
    );

    const closeButton = createElement(
        "button",
        "modal-close",
        "×"
    );

    closeButton.type = "button";

    closeButton.setAttribute(
        "aria-label",
        "Close artwork preview"
    );

    const image = createImage(
        artwork.image,
        artwork.title,
        "modal-image"
    );

    const title = createElement(
        "h3",
        "",
        artwork.title
    );

    const description = createElement(
        "p",
        "",
        artwork.description || "Digital illustration"
    );

    content.append(
        closeButton,
        image,
        title,
        description
    );

    modal.appendChild(content);

    document.body.appendChild(modal);

    function closeModal() {

        modal.remove();

        document.removeEventListener(
            "keydown",
            escapeHandler
        );

    }

    closeButton.addEventListener("click", closeModal);

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeModal();
        }

    });

    function escapeHandler(event) {

        if (event.key === "Escape") {
            closeModal();
        }

    }

    document.addEventListener("keydown", escapeHandler);

    closeButton.focus();

}

/* ==========================================
   12. EDUCATION SECTION
========================================== */

function renderEducation(education) {

    educationContainer.replaceChildren();

    (education || []).forEach(record => {

        const card = createElement(
            "article",
            "education-card"
        );

        const school = createElement(
            "h3",
            "",
            record.institution
        );

        const program = createElement(
            "p",
            "",
            record.program
        );

        const year = createElement(
            "p",
            "education-year",
            record.year
        );

        const description = createElement(
            "p",
            "",
            record.description || ""
        );

        card.append(
            school,
            program,
            year,
            description
        );

        educationContainer.appendChild(card);

    });

}

/* ==========================================
   13. CONTACT AND SOCIAL LINKS
========================================== */

function renderContact(info, socialLinks) {

    contactContainer.replaceChildren();

    // Your email address.
    // (Optional: add  "email": "..."  to personalInfo in portfolio.json
    //  and it will be used instead of this fallback.)
    const email = info.email || "fionacaress.alonde@carsu.edu.ph";

    const message = createElement(
        "p",
        "contact-message",
        "Let's connect! ♡"
    );

    const emailMessage = createElement(
        "p",
        "contact-message",
        "Message me in my email address: " + email
    );

    const linksContainer = createElement(
        "div",
        "social-links"
    );

    (socialLinks || []).forEach(social => {

        if (!social.url) return;

        const link = createElement(
            "a",
            "social-link",
            social.name
        );

        link.href = social.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        linksContainer.appendChild(link);

    });

    contactContainer.append(
        message,
        emailMessage,
        linksContainer
    );

}

/* ==========================================
   14. FOOTER
========================================== */

function renderFooter(footer, info) {

    const copyright = createElement(
        "p",
        "copyright",
        `© ${new Date().getFullYear()} ${
            footer?.copyright || info.name
        }`
    );

    const message = createElement(
        "p",
        "footer-message",
        footer?.message
    );

    footerContent.replaceChildren(
        copyright,
        message
    );

}

/* ==========================================
   15. FEATURE 1: MOBILE NAVIGATION
========================================== */

function initializeMobileMenu() {

    const menuButton = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (!menuButton || !navMenu) return;

    menuButton.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("show");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("show");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}

/* ==========================================
   16. FEATURE 2: DARK / LIGHT MODE
========================================== */

function initializeThemeToggle() {

    const themeButton = document.getElementById("theme-toggle");

    if (!themeButton) return;

    themeButton.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        const isDark =
            document.body.classList.contains("dark-mode");

        themeButton.textContent = isDark ? "☀" : "☾";

        themeButton.setAttribute(
            "aria-pressed",
            String(isDark)
        );

        themeButton.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );

    });

}

/* ==========================================
   17. FEATURE 3: BACK TO TOP
========================================== */

function initializeBackToTop() {

    const topButton = document.getElementById("back-to-top");

    if (!topButton) return;

    window.addEventListener("scroll", () => {

        topButton.classList.toggle(
            "show",
            window.scrollY > 300
        );

    });

    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

/* ==========================================
   18. FEATURE 4: ACTIVE NAVIGATION
========================================== */

function initializeActiveNavigation() {

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navLinks = document.querySelectorAll(
        "#nav-menu a"
    );

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            navLinks.forEach(link => {

                const active =
                    link.getAttribute("href") ===
                    `#${entry.target.id}`;

                link.classList.toggle("active", active);

            });

        });

    }, {
        threshold: 0,
        rootMargin: "-20% 0px -65% 0px"
    });

    sections.forEach(section => observer.observe(section));

}

/* ==========================================
   19. FEATURE 5: SMOOTH NAVIGATION
========================================== */

function initializeSmoothNavigation() {

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

}

/* ==========================================
   20. INITIALIZE INTERACTIONS
========================================== */

function initializeInteractions() {

    initializeMobileMenu();
    initializeThemeToggle();
    initializeBackToTop();
    initializeActiveNavigation();
    initializeSmoothNavigation();

}

/* ==========================================
   21. START WEBSITE
========================================== */

loadPortfolio();