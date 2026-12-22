
const classContainer = document.getElementById("classContainer");

for (let i = 1; i <= 12; i++) {

    const card = document.createElement("button");

    card.className = "class-card";
    card.textContent = "Class " + i;

    card.onclick = function() {
        openClass(i);
    };

    classContainer.appendChild(card);
}

function openClass(classNumber) {

    const subjects = [
        "Mathematics",
        "Science",
        "English",
        "Social Science",
        "Hindi",
        "Computer Science"
    ];

    let message = "CLASS " + classNumber + "\n\n";
    message += "Choose your subject:\n\n";

    subjects.forEach(function(subject, index) {
        message += (index + 1) + ". " + subject + "\n";
    });

    alert(message);
}
