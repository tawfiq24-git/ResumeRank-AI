
const analyzeBtn = document.getElementById("analyzeBtn");
const uploadModal = document.getElementById("uploadModal");
const closeModal = document.getElementById("closeModal");
const resumeFile = document.getElementById("resumeFile");
const fileName = document.getElementById("fileName");
const submitResume = document.getElementById("submitResume");
const uploadMessage = document.getElementById("uploadMessage");

let selectedResume = null;

analyzeBtn.addEventListener("click", () => {
    uploadModal.classList.add("active");
});

closeModal.addEventListener("click", () => {
    uploadModal.classList.remove("active");
});

uploadModal.addEventListener("click", (event) => {
    if (event.target === uploadModal) {
        uploadModal.classList.remove("active");
    }
});

resumeFile.addEventListener("change", () => {
    const file = resumeFile.files[0];
    if (!file) return;

    const valid = /\.(pdf|docx)$/i.test(file.name);

    if (!valid || file.size > 5 * 1024 * 1024) {
        selectedResume = null;
        submitResume.disabled = true;
        fileName.textContent = "No file selected";
        uploadMessage.textContent = "Select a PDF or DOCX file below 5 MB.";
        return;
    }

    selectedResume = file;
    fileName.textContent = "Selected: " + file.name;
    uploadMessage.textContent = "";
    submitResume.disabled = false;
});

function addElement(parent, tag, content, className = "") {
    const element = document.createElement(tag);
    element.textContent = content;
    if (className) element.className = className;
    parent.appendChild(element);
    return element;
}

function addList(parent, heading, items) {
    addElement(parent, "h3", heading);

    const list = document.createElement("ul");

    items.forEach(item => {
        addElement(list, "li", item);
    });

    parent.appendChild(list);
}

function showAnalysis(result) {
    let results = document.getElementById("analysisResults");

    if (!results) {
        results = document.createElement("section");
        results.id = "analysisResults";
        document.querySelector("main").appendChild(results);
    }

    results.className = "analysis-results";
    results.replaceChildren();

    addElement(results, "h2", "Your Resume Analysis");
    addElement(
        results,
        "div",
        `${result.score}/100`,
        "result-score"
    );
    addElement(results, "h3", result.rating);
    addElement(results, "p", result.analysis.summary);

    addElement(results, "h3", "Category Scores");

    const categories = result.analysis.categories;

    Object.entries(categories).forEach(([key, value]) => {
        const name = key.replace(/([A-Z])/g, " $1");
        addElement(results, "p", `${name}: ${value}/100`);
    });

    addList(results, "Strengths", result.analysis.strengths);
    addList(results, "Areas to Improve", result.analysis.improvements);
    addList(results, "Missing Sections", result.analysis.missingSections);
    addList(results, "Recommended Skills", result.analysis.recommendedSkills);

    uploadModal.classList.remove("active");
    results.scrollIntoView({ behavior: "smooth" });
}

submitResume.addEventListener("click", async () => {
     if (!selectedResume) {
        uploadMessage.textContent = "Please select a resume first.";
        return;
    }

    submitResume.disabled = true;
    submitResume.textContent = "Analyzing...";
    uploadMessage.textContent = "AI is analyzing your resume. Please wait.";

    try {
        const formData = new FormData();
        formData.append("resume", selectedResume);

        const response = await fetch(
            "https://resumerank-ai-addh.onrender.com/api/analyze",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.error || "Analysis failed.");
        }

        console.log("Resume analysis:", data);

        renderAnalysis(data);

    } catch (error) {

        console.error("Frontend analysis error:", error);

        uploadMessage.textContent = error.message;

    } finally {

        submitResume.disabled = false;
        submitResume.textContent = "Continue to Analysis";
    }
});
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function renderAnalysis(data) {
    const analysis = data.analysis;
    const results = document.getElementById("analysisResults");

    document.getElementById("overallScore").textContent = data.score;
    document.getElementById("rating").textContent = data.rating;
    document.getElementById("resultSummary").textContent =
        analysis.summary || "Your resume evaluation is ready.";

    const score = Math.max(0, Math.min(100, data.score));

    document.getElementById("scoreCircle").style.background =
        `conic-gradient(#2563eb ${score * 3.6}deg, #e2e8f0 ${score * 3.6}deg)`;

    const categories = {
        skills: "Skills",
        experience: "Experience",
        projects: "Projects",
        education: "Education",
        contactInformation: "Contact Information"
    };

    document.getElementById("categoryScores").innerHTML =
        Object.entries(categories).map(([key, label]) => {
            const value = analysis.categories[key];

            return `
                <div class="category-item">
                    <div class="category-label">
                        <span>${label}</span>
                        <span>${value}/100</span>
                    </div>
                    <div class="progress-track">
                        <div class="progress-fill"
                             style="width:${value}%"></div>
                    </div>
                </div>
            `;
        }).join("");

    function renderList(id, items) {
        document.getElementById(id).innerHTML =
            (items?.length ? items : ["No items identified."])
            .map(item => `<li>${escapeHTML(item)}</li>`)
            .join("");
    }

    renderList("strengthList", analysis.strengths);
    renderList("improvementList", analysis.improvements);
    renderList("missingList", analysis.missingSections);
    renderList("recommendedList", analysis.recommendedSkills);

    results.hidden = false;

    document.getElementById("uploadModal").classList.remove("active");

    results.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

