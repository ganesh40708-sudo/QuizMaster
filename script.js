
// Quiz questions for different categories

const quizData = {
    "Programming": [
        {
            question: "Which language is used for web page structure?",
            options: ["CSS", "HTML", "Python", "Java"],
            answer: "HTML"
        },
        {
            question: "Which data type stores true or false?",
            options: ["int", "float", "boolean", "string"],
            answer: "boolean"
        },
        {
            question: "Which symbol is used for single-line comments in JavaScript?",
            options: ["//", "/*", "#", "<!--"],
            answer: "//"
        }
    ],

    "General Knowledge": [
        {
            question: "What is the capital of India?",
            options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
            answer: "New Delhi"
        },
        {
            question: "Which is the largest planet?",
            options: ["Earth", "Mars", "Jupiter", "Venus"],
            answer: "Jupiter"
        },
        {
            question: "How many continents are there?",
            options: ["5", "6", "7", "8"],
            answer: "7"
        }
    ],

    "Science": [
        {
            question: "What is the chemical symbol of water?",
            options: ["CO2", "H2O", "O2", "NaCl"],
            answer: "H2O"
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Earth", "Mars", "Saturn", "Venus"],
            answer: "Mars"
        },
        {
            question: "What is the basic unit of life?",
            options: ["Atom", "Cell", "Tissue", "Organ"],
            answer: "Cell"
        }
    ],

    "Mathematics": [
        {
            question: "What is 12 × 8?",
            options: ["86", "96", "108", "88"],
            answer: "96"
        },
        {
            question: "What is the square root of 144?",
            options: ["10", "11", "12", "14"],
            answer: "12"
        },
        {
            question: "What is 25% of 200?",
            options: ["25", "40", "50", "75"],
            answer: "50"
        }
    ]
};

// Load questions created by the admin dashboard

const savedQuestions = JSON.parse(
    localStorage.getItem("quizQuestions") || "[]"
);

savedQuestions.forEach(question => {

    if (quizData[question.category]) {

        quizData[question.category].push(question);

    }

});


// Get HTML elements

const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const categoriesSection = document.getElementById("categories");

const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");
const questionNumber = document.getElementById("question-number");
const progressBar = document.getElementById("progress-bar");

const previousBtn = document.getElementById("previous-btn");
const nextBtn = document.getElementById("next-btn");

// Quiz variables

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let timeLeft = 45;
let timerInterval;

// Start quiz

document.querySelectorAll(".quiz-btn").forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;

        currentQuestions = quizData[category];

        currentQuestionIndex = 0;
        score = 0;
        userAnswers = [];

        document.getElementById("quiz-category").textContent =
            category + " Quiz";

        categoriesSection.style.display = "none";
        quizSection.style.display = "block";
        resultSection.style.display = "none";

        showQuestion();

        window.scrollTo(0, 0);
    });

});

// Display question

function startTimer() {

    clearInterval(timerInterval);

    timeLeft = 30;

    const timerElement = document.getElementById("timer");

    timerElement.textContent = "Time Left: " + timeLeft + "s";

    timerInterval = setInterval(() => {

        timeLeft--;

        timerElement.textContent = "Time Left: " + timeLeft + "s";

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            alert("Time is over!");

            if (currentQuestionIndex < currentQuestions.length - 1) {

                currentQuestionIndex++;
                showQuestion();

            } else {

                calculateResult();

            }

        }

    }, 1000);

}


function showQuestion() {
    startTimer();


    const currentQuestion =
        currentQuestions[currentQuestionIndex];

    questionElement.textContent = currentQuestion.question;

    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;

    progressBar.style.width =
        ((currentQuestionIndex + 1) / currentQuestions.length) * 100 + "%";

    optionsContainer.innerHTML = "";
    document.getElementById("answer-feedback").textContent = "";

    currentQuestion.options.forEach(option => {

        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");

        if (userAnswers[currentQuestionIndex] === option) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {

    userAnswers[currentQuestionIndex] = option;

    document.querySelectorAll(".option-btn").forEach(btn => {
        btn.classList.remove("selected");
    });

    button.classList.add("selected");

    const feedback = document.getElementById("answer-feedback");

    if (option === currentQuestion.answer) {

        feedback.textContent = "Correct Answer! Great job.";

        feedback.style.color = "green";

    } else {

        feedback.textContent = "Incorrect! Correct answer: " + currentQuestion.answer;

        feedback.style.color = "red";

    }

});

        optionsContainer.appendChild(button);

    });

    previousBtn.disabled = currentQuestionIndex === 0;

    nextBtn.textContent =
        currentQuestionIndex === currentQuestions.length - 1
        ? "Submit Quiz"
        : "Next";

}

// Next button

nextBtn.addEventListener("click", () => {

    if (userAnswers[currentQuestionIndex] === undefined) {
        alert("Please select an answer!");
        return;
    }

    if (currentQuestionIndex < currentQuestions.length - 1) {

        currentQuestionIndex++;
        showQuestion();

    } else {

        calculateResult();

    }

});

// Previous button

previousBtn.addEventListener("click", () => {

    if (currentQuestionIndex > 0) {

        currentQuestionIndex--;
        showQuestion();

    }

});

// Calculate score


function calculateResult() {

    clearInterval(timerInterval);

    score = 0;

    currentQuestions.forEach((question, index) => {

        if (userAnswers[index] === question.answer) {
            score++;
        }

    });

    const total = currentQuestions.length;

    const incorrect = total - score;

    const percentage = Math.round((score / total) * 100);

    quizSection.style.display = "none";

    resultSection.style.display = "block";

    document.getElementById("final-score").textContent =
        score + " / " + total;

    document.getElementById("correct-count").textContent =
        score;

    document.getElementById("incorrect-count").textContent =
        incorrect;

    document.getElementById("percentage").textContent =
        percentage + "%";

    document.getElementById("final-message").textContent =
        percentage === 100
        ? "Excellent! Perfect score!"
        : percentage >= 60
        ? "Great work! Keep improving."
        : "Good effort! Keep practising.";

    window.scrollTo(0, 0);

}


// Restart quiz

clearInterval(timerInterval);
document.getElementById("restart-btn").addEventListener("click", () => {

    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];

    quizSection.style.display = "block";
    resultSection.style.display = "none";

    showQuestion();

});

// Back to home

document.getElementById("home-btn").addEventListener("click", () => {

    resultSection.style.display = "none";
    categoriesSection.style.display = "block";

    window.scrollTo(0, 0);

});

// =================================
// LOGIN AND REGISTRATION SYSTEM
// =================================

let isRegistering = false;
let loggedInUser = null;

// Get HTML elements

const authSection = document.getElementById("auth-section");
const authButton = document.getElementById("auth-btn");
const authForm = document.getElementById("auth-form");

const authTitle = document.getElementById("auth-title");
const authSubtitle = document.getElementById("auth-subtitle");

const nameGroup = document.getElementById("name-group");
const nameInput = document.getElementById("username");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const authMessage = document.getElementById("auth-message");
const authSubmit = document.querySelector(".auth-submit");

const switchAuth = document.getElementById("switch-auth");
const switchText = document.getElementById("switch-text");


// Open authentication page

authButton.addEventListener("click", () => {

    if (loggedInUser !== null) {

        loggedInUser = null;

        authButton.textContent = "Login";

        authSection.style.display = "none";
        categoriesSection.style.display = "block";

        alert("You have logged out!");

    } else {

        authSection.style.display = "flex";
        categoriesSection.style.display = "none";
        quizSection.style.display = "none";
        resultSection.style.display = "none";

    }

    window.scrollTo(0, 0);

});


// Switch between login and registration

switchAuth.addEventListener("click", (event) => {

    event.preventDefault();

    isRegistering = !isRegistering;

    authForm.reset();

    authMessage.textContent = "";

    if (isRegistering) {

        authTitle.textContent = "Create Account";

        authSubtitle.textContent =
            "Join QuizMaster and start learning.";

        nameGroup.style.display = "block";

        nameInput.required = true;

        authSubmit.textContent = "Register";

        switchText.textContent =
            "Already have an account?";

        switchAuth.textContent = "Login";

    } else {

        authTitle.textContent = "Welcome Back!";

        authSubtitle.textContent =
            "Login to continue your learning journey.";

        nameGroup.style.display = "none";

        nameInput.required = false;

        authSubmit.textContent = "Login";

        switchText.textContent =
            "Don't have an account?";

        switchAuth.textContent = "Register";

    }

});


// Submit login or registration form

authForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();

    const password = passwordInput.value;

    const username = nameInput.value.trim();

    // Registration

    if (isRegistering) {

        if (username.length < 2) {

            authMessage.textContent =
                "Please enter a valid name.";

            authMessage.style.color = "red";

            return;

        }

        // Demo registration only.
        // Do not save real passwords in browser storage.

        authMessage.textContent =
            "Registration form completed! Backend account creation will be added in Step 10.";

        authMessage.style.color = "green";

        return;

    }

    // Demo login

    if (!email || password.length < 6) {

        authMessage.textContent =
            "Enter a valid email and password (at least 6 characters).";

        authMessage.style.color = "red";

        return;

    }

    // Temporary demonstration login.
    // This does NOT verify a real account.

    loggedInUser = email.split("@")[0];

    authSection.style.display = "none";

    categoriesSection.style.display = "block";

    authButton.textContent = "Logout";

    authMessage.textContent = "";

    alert("Welcome to QuizMaster, " + loggedInUser + "!");

    window.scrollTo(0, 0);

});




