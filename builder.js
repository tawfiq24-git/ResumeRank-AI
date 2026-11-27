
function getField(id) {
    return document.getElementById(id).value.trim();
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function formatParagraph(value, placeholder) {
    if (!value) return `<p>${placeholder}</p>`;

    return value
        .split("\n")
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => `<p>${escapeHTML(line)}</p>`)
        .join("");
}

function formatList(value, placeholder) {
    if (!value) return `<p>${placeholder}</p>`;

    const items = value.split("\n")
        .map(line => line.trim())
        .filter(Boolean);

    return `<ul>${items.map(item =>
        `<li>${escapeHTML(item)}</li>`
    ).join("")}</ul>`;
}

function formatEntries(value, placeholder) {
    if (!value) return `<p>${placeholder}</p>`;

    const entries = value.split(/\n\s*\n/);

    return entries.map(entry => {
        const lines = entry.split("\n")
            .map(line => line.trim())
            .filter(Boolean);

        if (!lines.length) return "";

        const heading = escapeHTML(lines[0]);
        const details = lines.slice(1)
            .map(line => `<li>${escapeHTML(line)}</li>`)
            .join("");

        return `
            <div class="entry">
                <strong>${heading}</strong>
                ${details ? `<ul>${details}</ul>` : ""}
            </div>
        `;
    }).join("");
}

function updatePreview() {
    document.getElementById("previewName").textContent =
        getField("fullName") || "Your Name";

    document.getElementById("previewJobTitle").textContent =
        getField("jobTitle") || "Professional Title";

    const contact = [
        getField("email"),
        getField("phone"),
        getField("location")
    ].filter(Boolean);

    const linkedin = getField("linkedin");

    if (linkedin) {
        contact.push(linkedin);
    }

    document.getElementById("previewContact").innerHTML =
        contact.length
            ? contact.map(item => `<span>${escapeHTML(item)}</span>`).join(" | ")
            : "Email | Phone | Location";

    document.getElementById("previewSummary").innerHTML =
        formatParagraph(getField("summary"), "Your professional summary will appear here.");

    document.getElementById("previewSkills").innerHTML =
        formatList(getField("skills"), "Your skills will appear here.");

    document.getElementById("previewExperience").innerHTML =
        formatEntries(getField("experience"), "Your work experience will appear here.");

    document.getElementById("previewEducation").innerHTML =
        formatEntries(getField("education"), "Your education will appear here.");

    document.getElementById("previewCertifications").innerHTML =
        formatList(getField("certifications"), "Your certifications will appear here.");

    document.getElementById("previewAchievements").innerHTML =
        formatList(getField("achievements"), "Your achievements will appear here.");
}

document.getElementById("generateResume").addEventListener("click", () => {
    updatePreview();

    document.getElementById("resumePreview").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

document.getElementById("downloadPDF").addEventListener("click", () => {
    updatePreview();
    window.print();
});

const inputFields = [
    "fullName", "jobTitle", "email", "phone", "location",
    "linkedin", "summary", "skills", "experience",
    "education", "certifications", "achievements"
];

inputFields.forEach(id => {
    document.getElementById(id).addEventListener("input", updatePreview);
});


// Add an AI improvement button after each resume text field
const aiSections = [
    { id: "summary", label: "Professional Summary" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Work Experience" },
    { id: "education", label: "Education" },
    { id: "certifications", label: "Certifications" },
    { id: "achievements", label: "Achievements" }
];

aiSections.forEach(section => {
    const textarea = document.getElementById(section.id);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "ai-improve-btn";
    button.textContent = "✦ Improve with AI";

    textarea.insertAdjacentElement("afterend", button);

    button.addEventListener("click", async () => {
        const originalText = textarea.value.trim();

        if (!originalText) {
            alert("Enter some content first.");
            textarea.focus();
            return;
        }

        button.disabled = true;
        button.textContent = "Improving...";

        try {
            const response = await fetch("https://resumerank-ai-addh.onrender.com/api/improve", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    section: section.id,
                    text: originalText
                })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || "AI improvement failed.");
            }

            textarea.value = data.improvedText;
            updatePreview();

            button.textContent = "✓ Improved";

        } catch (error) {
            alert(error.message);
            button.textContent = "✦ Improve with AI";

        } finally {
            button.disabled = false;
        }
    });
});

updatePreview();

