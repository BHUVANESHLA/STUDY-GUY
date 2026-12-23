
const classContainer = document.getElementById("classContainer");

// Clear old class buttons
classContainer.innerHTML = "";

// Subjects for each class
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

// Create Classes 1–10
for (let i = 1; i <= 10; i++) {
    const card = document.createElement("button");

    card.className = "class-card";
    card.textContent = "Class " + i;

    card.onclick = function () {
        openClass(i);
    };

    classContainer.appendChild(card);
}

// Show subjects
function openClass(classNumber) {
    const subjects = classSubjects[classNumber];

    let message = "📚 STUDY GUY'S\n";
    message += "CLASS " + classNumber + "\n\n";
    message += "Choose your subject:\n\n";

    subjects.forEach(function(subject, index) {
        message += (index + 1) + ". " + subject + "\n";
    });

    alert(message);
}
