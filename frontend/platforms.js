
const platforms = [
    {
        name: "FlowCV",
        tag: "Free PDF option",
        description: "A resume builder with customizable templates and a live editing experience.",
        freePDF: true,
        openSource: false,
        templates: "100+ templates",
        export: "PDF",
        features: "Resume import, customization, live preview",
        website: "https://flowcv.com/"
    },
    {
        name: "Canva",
        tag: "Design focused",
        description: "A visual design platform with a large collection of resume templates.",
        freePDF: true,
        openSource: false,
        templates: "Thousands of design templates",
        export: "PDF, JPG, PNG and other formats",
        features: "Drag-and-drop editor, graphics, custom fonts",
        website: "https://www.canva.com/resumes/"
    },
    {
        name: "Resume.com",
        tag: "Free option",
        description: "A resume and cover letter builder offering professional templates.",
        freePDF: true,
        openSource: false,
        templates: "Professional templates",
        export: "PDF and plain text",
        features: "Multiple resumes, editing and cover letters",
        website: "https://www.resume.com/"
    },
    {
        name: "Reactive Resume",
        tag: "Open source",
        description: "An open-source resume builder focused on customization and privacy.",
        freePDF: true,
        openSource: true,
        templates: "18 templates",
        export: "PDF, DOCX, ODT, Markdown and JSON",
        features: "Resume checks, custom sections, self-hosting",
        website: "https://rxresu.me/"
    }
];

const platformGrid = document.getElementById("platformGrid");
const searchInput = document.getElementById("searchPlatform");
const freeFilter = document.getElementById("freeFilter");
const platformCount = document.getElementById("platformCount");

function renderPlatforms() {
    const search = searchInput.value.toLowerCase().trim();
    const filter = freeFilter.value;

    const filtered = platforms.filter(platform => {
        const matchesSearch =
            platform.name.toLowerCase().includes(search) ||
            platform.description.toLowerCase().includes(search) ||
            platform.features.toLowerCase().includes(search);

        const matchesFilter =
            filter === "all" ||
            (filter === "free" && platform.freePDF) ||
            (filter === "open" && platform.openSource);

        return matchesSearch && matchesFilter;
    });

    platformCount.textContent =
        `Showing ${filtered.length} of ${platforms.length} platforms`;

    if (filtered.length === 0) {
        platformGrid.innerHTML =
            `<div class="no-results">No matching platforms found.</div>`;
        return;
    }

    platformGrid.innerHTML = filtered.map(platform => `
        <article class="platform-card">
            <div class="platform-card-top">
                <h2>${platform.name}</h2>
                <span class="platform-tag">${platform.tag}</span>
            </div>

            <p class="platform-description">
                ${platform.description}
            </p>

            <div class="platform-details">
                <p><strong>Templates:</strong> ${platform.templates}</p>
                <p><strong>Export formats:</strong> ${platform.export}</p>
                <p><strong>Key features:</strong> ${platform.features}</p>
            </div>

            <div class="platform-card-footer">
                <span class="plan-label">
                    ${platform.freePDF ? "Free PDF option" : "Check plan"}
                </span>

                <a class="visit-platform"
                   href="${platform.website}"
                   target="_blank"
                   rel="noopener noreferrer">
                    Visit Website ↗
                </a>
            </div>
        </article>
    `).join("");
}

searchInput.addEventListener("input", renderPlatforms);
freeFilter.addEventListener("change", renderPlatforms);

renderPlatforms();
