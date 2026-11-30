
const allQuestions = [

    // HTML
    {
        category: "HTML",
        question: "What does HTML stand for?",
        answers: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"],
        correct: 0,
        hint: "It structures web pages.",
        explanation: "HTML stands for Hyper Text Markup Language."
    },
    {
        category: "HTML",
        question: "Which tag creates a hyperlink?",
        answers: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1,
        hint: "It stands for anchor.",
        explanation: "The a tag creates hyperlinks."
    },
    {
        category: "HTML",
        question: "Which tag displays an image?",
        answers: ["<picture>", "<image>", "<img>", "<src>"],
        correct: 2,
        hint: "It is a self-closing image element.",
        explanation: "The img tag displays images."
    },
    {
        category: "HTML",
        question: "Which tag creates the largest heading?",
        answers: ["<h6>", "<head>", "<h1>", "<heading>"],
        correct: 2,
        hint: "It is the first heading level.",
        explanation: "The h1 tag represents the highest-level heading."
    },
    {
        category: "HTML",
        question: "Which attribute provides alternative text for an image?",
        answers: ["src", "alt", "href", "title"],
        correct: 1,
        hint: "It describes an image if it cannot load.",
        explanation: "The alt attribute provides alternative text for images."
    },

    // CSS
    {
        category: "CSS",
        question: "Which language styles web pages?",
        answers: ["HTML", "Python", "CSS", "Java"],
        correct: 2,
        hint: "It controls colors and layouts.",
        explanation: "CSS stands for Cascading Style Sheets."
    },
    {
        category: "CSS",
        question: "Which property changes background color?",
        answers: ["color", "background-color", "font-color", "bg"],
        correct: 1,
        hint: "Its name includes background.",
        explanation: "background-color changes an element's background."
    },
    {
        category: "CSS",
        question: "How do you enable Flexbox?",
        answers: ["position: flex", "display: flex", "flex: true", "align: flex"],
        correct: 1,
        hint: "Use the display property.",
        explanation: "display: flex enables Flexbox."
    },
    {
        category: "CSS",
        question: "Which property changes text size?",
        answers: ["font-size", "text-style", "font-weight", "text-size"],
        correct: 0,
        hint: "It starts with font.",
        explanation: "font-size controls text size."
    },
    {
        category: "CSS",
        question: "Which symbol selects a class in CSS?",
        answers: ["#", ".", "*", "&"],
        correct: 1,
        hint: "It is a small dot.",
        explanation: "A dot selects class selectors in CSS."
    },

    // JAVASCRIPT
    {
        category: "JavaScript",
        question: "Which language makes websites interactive?",
        answers: ["HTML", "CSS", "JavaScript", "SQL"],
        correct: 2,
        hint: "It handles button clicks and events.",
        explanation: "JavaScript adds interactivity to websites."
    },
    {
        category: "JavaScript",
        question: "Which keyword declares a reassignable variable?",
        answers: ["const", "let", "fixed", "static"],
        correct: 1,
        hint: "It is commonly used for changing values.",
        explanation: "let declares a block-scoped reassignable variable."
    },
    {
        category: "JavaScript",
        question: "Which method selects an element by ID?",
        answers: ["getElementById()", "getClass()", "queryAll()", "selectId()"],
        correct: 0,
        hint: "The method name contains Element and Id.",
        explanation: "getElementById() selects an element using its ID."
    },
    {
        category: "JavaScript",
        question: "Which operator checks strict equality?",
        answers: ["=", "==", "===", "!="],
        correct: 2,
        hint: "It uses three equal signs.",
        explanation: "=== checks both value and data type."
    },
    {
        category: "JavaScript",
        question: "Which method adds an item to the end of an array?",
        answers: ["pop()", "push()", "shift()", "remove()"],
        correct: 1,
        hint: "It is the opposite of removing the last item.",
        explanation: "push() adds one or more items to the end of an array."
    }

];


// ELEMENTS

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const usernameInput = document.getElementById("username");
const categorySelect = document.getElementById("category");

const startButton = document.getElementById("start-btn");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");

const questionNumber = document.getElementById("question-number");
const categoryLabel = document.getElementById("category-label");

const progress = document.getElementById("progress");
const progressText = document.getElementById("progress-text");

const hintButton = document.getElementById("hint-btn");
const hintElement = document.getElementById("hint");

const feedback = document.getElementById("feedback");

const prevButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");


// VARIABLES

let questions = [];
let currentQuestion = 0;
let username = "";
let selectedAnswers = [];


// START QUIZ

startButton.addEventListener("click", startQuiz);

function startQuiz() {

    username = usernameInput.value.trim();

    if (!username) {
        alert("Please enter your name!");
        usernameInput.focus();
        return;
    }

    const category = categorySelect.value;

    questions = allQuestions.filter(q =>
        category === "All" || q.category === category
    );

    currentQuestion = 0;

    selectedAnswers = new Array(questions.length).fill(null);

    document.getElementById("welcome").textContent =
        "Hello, " + username + "!";

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();

}


// DISPLAY QUESTION

function showQuestion() {

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    categoryLabel.textContent = q.category;

    const percent = Math.round(
        ((currentQuestion + 1) / questions.length) * 100
    );

    progress.style.width = percent + "%";
    progressText.textContent = percent + "%";

    answersElement.innerHTML = "";

    feedback.className = "feedback hidden";
    hintElement.classList.add("hidden");
    hintElement.textContent = q.hint;

    hintButton.disabled = false;
    hintButton.textContent = "💡 Show Hint";

    q.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-btn";

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        answersElement.appendChild(button);

    });

    prevButton.disabled = currentQuestion === 0;

    nextButton.textContent =
        currentQuestion === questions.length - 1
        ? "Finish Quiz 🏆"
        : "Next →";

    if (selectedAnswers[currentQuestion] !== null) {
        showFeedback();
    }

}


// SELECT ANSWER

function selectAnswer(index) {

    if (selectedAnswers[currentQuestion] !== null) {
        return;
    }

    selectedAnswers[currentQuestion] = index;

    showFeedback();

}


// FEEDBACK

function showFeedback() {

    const q = questions[currentQuestion];

    const selected = selectedAnswers[currentQuestion];

    const buttons = answersElement.children;

    Array.from(buttons).forEach((button, index) => {

        button.disabled = true;

        if (index === q.correct) {
            button.classList.add("correct");
        }

        if (index === selected && index !== q.correct) {
            button.classList.add("wrong");
        }

    });

    feedback.classList.remove("hidden");

    if (selected === q.correct) {

        feedback.className = "feedback good";
        feedback.textContent = "🎉 Correct! " + q.explanation;

    } else {

        feedback.className = "feedback bad";
        feedback.textContent = "❌ Incorrect! " + q.explanation;

    }

    hintButton.disabled = true;

}


// HINT

hintButton.addEventListener("click", () => {

    hintElement.classList.remove("hidden");

    hintButton.textContent = "Hint Revealed 💡";

});


// NEXT

nextButton.addEventListener("click", () => {

    if (selectedAnswers[currentQuestion] === null) {

        feedback.className = "feedback bad";
        feedback.classList.remove("hidden");
        feedback.textContent = "⚠️ Please select an answer first!";

        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        showQuestion();

    } else {

        showResult();

    }

});


// PREVIOUS

prevButton.addEventListener("click", () => {

    if (currentQuestion > 0) {

        currentQuestion--;
        showQuestion();

    }

});


// RESULT

function showResult() {

    const total = questions.length;

    const correct = questions.filter((q, index) =>
        selectedAnswers[index] === q.correct
    ).length;

    const wrong = total - correct;

    const percentage = Math.round((correct / total) * 100);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    document.getElementById("percentage").textContent =
        percentage + "%";

    document.getElementById("correct").textContent = correct;
    document.getElementById("wrong").textContent = wrong;
    document.getElementById("total").textContent = total;

    let message;

    if (percentage === 100) {
        message = "Perfect Score! You're a Web Development Champion! 🏆";
    } else if (percentage >= 70) {
        message = "Excellent work, " + username + "! 🔥";
    } else if (percentage >= 40) {
        message = "Good effort! Keep learning and improving! 💪";
    } else {
        message = "Keep practising! You can do better! 📚";
    }

    document.getElementById("result-message").textContent = message;

    showReview();

}


// ANSWER REVIEW

function showReview() {

    const review = document.getElementById("review");

    review.innerHTML = "";

    questions.forEach((q, index) => {

        const selected = selectedAnswers[index];

        const isCorrect = selected === q.correct;

        const item = document.createElement("div");

        item.className = "review-item";

        if (!isCorrect) {
            item.classList.add("incorrect");
        }

        const title = document.createElement("strong");
        title.textContent = `${index + 1}. ${q.question}`;

        const yourAnswer = document.createElement("small");
        yourAnswer.textContent =
            "Your answer: " +
            (selected === null ? "Not answered" : q.answers[selected]);

        const correctAnswer = document.createElement("small");
        correctAnswer.textContent =
            "Correct answer: " + q.answers[q.correct];

        const status = document.createElement("small");
        status.textContent = isCorrect ? "✅ Correct" : "❌ Incorrect";

        item.append(title, yourAnswer, correctAnswer, status);

        review.appendChild(item);

    });

}


// RESTART

document.getElementById("restart-btn").addEventListener("click", () => {

    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");

    usernameInput.value = username;
    categorySelect.value = "All";

});
