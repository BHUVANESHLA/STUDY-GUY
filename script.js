
const classContainer = document.getElementById("classContainer");

const classSubjects = {
    1: ["Mathematics", "English"],
    2: ["Mathematics", "English"],
    3: ["Mathematics", "English"],
    4: ["Mathematics", "English", "TWAU"],
    5: ["Mathematics", "English", "TWAU"],
    6: ["Mathematics", "Science", "Social Science", "English"],
    7: ["Mathematics", "Science", "Social Science", "English"],
    8: ["Mathematics", "Science", "Social Science", "English"],
    9: ["Mathematics", "Science", "Social Science", "English"],
    10: ["Mathematics", "Science", "Social Science", "English"]
};

// Create learning page
const learningPage = document.createElement("div");
learningPage.id = "learningPage";
learningPage.style.display = "none";

classContainer.parentNode.insertBefore(
    learningPage,
    classContainer.nextSibling
);

// Create class buttons
classContainer.innerHTML = "";

for (let i = 1; i <= 10; i++) {
    const card = document.createElement("button");

    card.className = "class-card";
    card.textContent = "Class " + i;

    card.onclick = function () {
        openClass(i);
    };

    classContainer.appendChild(card);
}

// Open class page
function openClass(classNumber) {

    classContainer.style.display = "none";
    learningPage.style.display = "block";

    learningPage.innerHTML = `
        <button onclick="goHome()">← Back to Classes</button>
        <h2>Class ${classNumber}</h2>
        <h3>Choose Your Subject</h3>
        <div id="subjectContainer"></div>
    `;

    const subjectContainer =
        document.getElementById("subjectContainer");

    classSubjects[classNumber].forEach(function(subject) {

        const button = document.createElement("button");

        button.className = "class-card";
        button.textContent = subject;

        button.onclick = function() {
            openSubject(classNumber, subject);
        };

        subjectContainer.appendChild(button);
    });
}

// Open subject page
function openSubject(classNumber, subject) {

    // Class 1 English page
    if (classNumber === 1 && subject === "English") {
        window.location.href = "english.html";
        return;
    }

    // Other subjects
    learningPage.innerHTML = `
        <button onclick="openClass(${classNumber})">
            ← Back to Subjects
        </button>

        <h2>Class ${classNumber}</h2>
        <h3>${subject}</h3>

        <p>Welcome to ${subject} learning!</p>

        <h3>Chapters coming soon</h3>
    `;
}

// Return to classes
function goHome() {
    learningPage.style.display = "none";
    classContainer.style.display = "grid";
}
