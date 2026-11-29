
// Load saved questions
let questions = JSON.parse(
    localStorage.getItem("quizQuestions") || "[]"
);

const form = document.getElementById("question-form");
const questionList = document.getElementById("question-list");
const totalQuestions = document.getElementById("total-questions");
const message = document.getElementById("admin-message");

// Save questions
function saveQuestions() {
    localStorage.setItem(
        "quizQuestions",
        JSON.stringify(questions)
    );
}

// Display questions
function displayQuestions() {

    questionList.innerHTML = "";

    totalQuestions.textContent = questions.length;

    questions.forEach((q, index) => {

        const item = document.createElement("div");
        item.className = "question-item";

        const details = document.createElement("span");
        details.textContent = q.category + ": " + q.question;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {

            questions.splice(index, 1);

            saveQuestions();
            displayQuestions();

        });

        item.appendChild(details);
        item.appendChild(deleteButton);

        questionList.appendChild(item);

    });
}

// Add question
form.addEventListener("submit", (event) => {

    event.preventDefault();

    const options = [
        document.getElementById("option1").value.trim(),
        document.getElementById("option2").value.trim(),
        document.getElementById("option3").value.trim(),
        document.getElementById("option4").value.trim()
    ];

    const answerIndex = Number(
        document.getElementById("answer").value
    );

    const question = {
        category: document.getElementById("category").value,
        question: document.getElementById("question").value.trim(),
        options: options,
        answer: options[answerIndex]
    };

    if (new Set(options).size !== 4) {
        message.textContent = "Please enter four different options.";
        return;
    }

    questions.push(question);

    saveQuestions();
    displayQuestions();

    form.reset();

    message.textContent = "Question added successfully!";
    message.style.color = "green";

});

displayQuestions();
