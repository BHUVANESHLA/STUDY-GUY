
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

const learningPage = document.createElement("div");
learningPage.id = "learningPage";
learningPage.style.display = "none";

classContainer.parentNode.insertBefore(
    learningPage,
    classContainer.nextSibling
);

// Display classes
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

// Open class subjects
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

    classSubjects[classNumber].forEach(function (subject) {
        const button = document.createElement("button");

        button.className = "class-card";
        button.textContent = subject;

        button.onclick = function () {
            openSubject(classNumber, subject);
        };

        subjectContainer.appendChild(button);
    });
}

// Connect subjects to their pages
function openSubject(classNumber, subject) {

    // Class 1
    if (classNumber === 1 && subject === "Mathematics") {
        window.location.href = "maths.html";
        return;
    }

    if (classNumber === 1 && subject === "English") {
        window.location.href = "english.html";
        return;
    }

    // Class 2
    if (classNumber === 2 && subject === "Mathematics") {
        window.location.href = "class2-maths.html";
        return;
    }

    if (classNumber === 2 && subject === "English") {
        window.location.href = "class2-english.html";
        return;
    }

    learningPage.innerHTML = `
        <button onclick="openClass(${classNumber})">
            ← Back to Subjects
        </button>
        <h2>Class ${classNumber}</h2>
        <h3>${subject}</h3>
        <p>Lessons coming soon.</p>
    `;
}

// Back to classes
function goHome() {
    learningPage.style.display = "none";
    classContainer.style.display = "grid";
}
