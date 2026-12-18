// Highlight the navigation link of the section currently in view
const navigationLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("main section[id]");

function setActiveLink(sectionId) {
    navigationLinks.forEach(function(link) {
        const isActive = link.getAttribute("href") === "#" + sectionId;
        link.classList.toggle("active", isActive);
    });
}

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                setActiveLink(entry.target.id);
            }
        });
    }, {
        rootMargin: "-40% 0px -55% 0px"
    });

    sections.forEach(function(section) {
        observer.observe(section);
    });
}