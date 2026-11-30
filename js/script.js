
const defaultSkills = [
    { name: "AWS Cloud", progress: 0 },
    { name: "Linux", progress: 0 },
    { name: "Git & GitHub", progress: 0 },
    { name: "Bash Scripting", progress: 0 },
    { name: "Docker", progress: 0 },
    { name: "Jenkins", progress: 0 },
    { name: "Terraform", progress: 0 },
    { name: "Kubernetes", progress: 0 }
];

let skills = JSON.parse(
    localStorage.getItem("skillforge-skills")
) || defaultSkills;

function updateProgress(index, value) {
    skills[index].progress = Number(value);

    localStorage.setItem(
        "skillforge-skills",
        JSON.stringify(skills)
    );

    document.getElementById("value-" + index)
        .textContent = value + "%";

    document.getElementById("bar-" + index)
        .style.width = value + "%";

    updateOverallProgress();
}

function updateOverallProgress() {
    const total = skills.reduce(
        (sum, skill) => sum + skill.progress, 0
    );

    document.getElementById("overall-progress")
        .textContent = Math.round(total / skills.length) + "%";
}

function renderSkills() {
    document.getElementById("skill-list").innerHTML =
        skills.map((skill, index) => `
            <div class="card">
                <h3>${skill.name}</h3>

                <span id="value-${index}">
                    ${skill.progress}%
                </span>

                <div class="progress">
                    <div class="progress-fill"
                         id="bar-${index}"
                         style="width:${skill.progress}%">
                    </div>
                </div>

                <input type="range"
                       min="0"
                       max="100"
                       value="${skill.progress}"
                       oninput="updateProgress(${index}, this.value)">
            </div>
        `).join("");

    updateOverallProgress();
}

renderSkills();
