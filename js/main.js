/* global navigator */
import { initMobileNav } from "./components/nav.js";
import { initDarkMode } from "./components/darkMode.js";
import { initBackToTop } from "./components/backToTop.js";

// Shared
initMobileNav();
initDarkMode();
initBackToTop();

// Home
if (document.querySelector(".features-grid")) {
    import("./scroll_animations.js").then(({ initScrollAnimations }) => {
        initScrollAnimations();
    });

    import("./home_latest.js").then(({ initLatestPosts }) => {
        initLatestPosts();
    });
}

// Blog
if (document.getElementById("reading-progress")) {
    Promise.all([
        import("./progress_bar.js"),
        import("./blog.js"),
        import("./infinite_scroll.js")
    ]).then(([reading, comments, infiniteScroll]) => {
        reading.initBlogReading();
        comments.initBlogComments();
        infiniteScroll.initInfiniteScroll();
    });
}

// About
if (document.getElementById("github-form")) {
    import("./github_profile.js").then(({ initGitHubProfile }) => {
        initGitHubProfile();
    });
}

// Services
if (document.getElementById("service-search")) {
    Promise.all([
        import("./services_search.js"),
        import("./components/accordion.js")
    ]).then(([search, accordion]) => {
        search.initServicesSearch();
        accordion.initAccordion();
    });
}

// Team
if (document.querySelector(".team-grid")) {
    import("./team.js").then(({ initTeamPage }) => {
        initTeamPage();
    });
}

// Contact
if (document.getElementById("contact-form")) {
    import("./form_validator.js").then(({ initContactForm }) => {
        initContactForm();
    });
}

// Gallery
if (document.getElementById("lightbox")) {
    import("./gallery_lightbox.js").then(({ initGalleryLightbox }) => {
        initGalleryLightbox();
    });
}

// Register Service Worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
        try {
            const registration = await navigator.serviceWorker.register("./sw.js");

            console.log("Service Worker registered:", registration.scope);
        } catch (error) {
            console.error("Service Worker registration failed:", error);
        }
    });
}

// Show custom PWA install button when installation is available
function initPWAInstall() {
    let deferredInstallPrompt = null;
    const installButton = document.createElement("button");
    installButton.type = "button";
    installButton.id = "install-app";
    installButton.className = "install-app-button";
    installButton.textContent = "Install App";
    installButton.hidden = true;
    const navigation = document.getElementById("mobile-nav");

    if (navigation) {
        navigation.appendChild(installButton);
    } else {
        document.body.appendChild(installButton);
    }

    // Listen for the installation prompt
    window.addEventListener("beforeinstallprompt", event => {
        event.preventDefault();
        deferredInstallPrompt = event;
        installButton.hidden = false;
        console.log("PWA installation is available.");
    });

    // Show the browser installation prompt
    installButton.addEventListener("click", async () => {
        if (!deferredInstallPrompt) {
            return;
        }
        const promptEvent = deferredInstallPrompt;
        deferredInstallPrompt = null;
        try {
            const result = await promptEvent.prompt();
            console.log("Install prompt outcome:", result.outcome);
        } catch (error) {
            console.error("Installation prompt failed:", error);
        }
        installButton.hidden = true;
    });

    // Hide button after successful installation
    window.addEventListener("appinstalled", () => {
        deferredInstallPrompt = null;
        installButton.hidden = true;
        console.log("Black Pearl Solutions installed successfully.");
    });
}

initPWAInstall();
