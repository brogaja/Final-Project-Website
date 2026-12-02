const quiz = document.querySelector("#game-quiz");
const artwork = document.querySelector(".hero-art");

if (artwork) {
    const images = Array.from(artwork.querySelectorAll("img"));
    const link = artwork.querySelector("figcaption a");
    const label = artwork.querySelector(".featured-game");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = 0;
    let timer;

    function scheduleSlide() {
        clearTimeout(timer);
        if (!motion.matches && !document.hidden && document.activeElement !== link) {
            timer = setTimeout(advanceSlide, 5000);
        }
    }

    function finishSlide() {
        images.forEach((image, index) => {
            image.hidden = index !== current;
            image.classList.remove("slide-in", "slide-out");
            image.removeAttribute("aria-hidden");
        });
        scheduleSlide();
    }

    function advanceSlide() {
        const previous = images[current];
        current = (current + 1) % images.length;
        const next = images[current];
        next.hidden = false;
        link.href = next.dataset.guide;
        label.textContent = next.dataset.name;
        if (motion.matches) {
            finishSlide();
            return;
        }
        previous.setAttribute("aria-hidden", "true");
        previous.classList.add("slide-out");
        next.classList.add("slide-in");
    }

    artwork.addEventListener("animationend", event => {
        if (event.animationName === "slide-in") finishSlide();
    });
    motion.addEventListener("change", finishSlide);
    document.addEventListener("visibilitychange", finishSlide);
    link.addEventListener("focus", () => clearTimeout(timer));
    link.addEventListener("blur", scheduleSlide);
    scheduleSlide();
}

const quizScore = document.querySelector("#quiz-score");
const questions = [
    {
        input: "#outer-wilds-answer",
        feedback: "#outer-wilds-feedback",
        answer: "loop",
        explanation: "The solar system is caught in a repeating time loop."
    },
    {
        input: "#tunic-answer",
        feedback: "#tunic-feedback",
        answer: "manual",
        explanation: "You find the instruction manual one page at a time."
    },
    {
        input: "#animal-well-answer",
        feedback: "#animal-well-feedback",
        answer: "wand",
        explanation: "The bubble wand is one of the tools you can find in the well."
    }
];

// Check each selected answer and show the total for this attempt.
function gradeQuiz(event) {
    event.preventDefault();
    let score = 0;

    for (const question of questions) {
        const input = document.querySelector(question.input);
        const feedback = document.querySelector(question.feedback);

        if (input.value === question.answer) {
            score += 1;
            feedback.textContent = "Correct! " + question.explanation;
        } else {
            feedback.textContent = "Incorrect. " + question.explanation;
        }
    }

    quizScore.textContent = "You got " + score + " out of " + questions.length + " correct.";
}

// Clear the previous score and explanations when an answer changes.
function clearQuizFeedback() {
    for (const question of questions) {
        document.querySelector(question.feedback).textContent = "";
    }
    quizScore.textContent = "";
}

if (quiz) {
    quiz.addEventListener("submit", gradeQuiz);
    for (const question of questions) {
        document.querySelector(question.input).addEventListener("change", clearQuizFeedback);
    }
    quiz.hidden = false;
}

const feedbackForm = document.querySelector("#feedback-form");
const feedbackStatus = document.querySelector("#feedback-status");

// Confirm that the practice feedback form passed the browser's checks.
function checkFeedback(event) {
    event.preventDefault();
    const name = document.querySelector("#name").value.trim();
    const favorite = document.querySelector("#favorite-game").selectedOptions[0].textContent;
    const comment = document.querySelector("#comments").value.trim();
    feedbackStatus.textContent = name + " selected " + favorite + "." + (comment ? " Feedback: " + comment : "");
}

// Remove the confirmation when the practice form changes or resets.
function clearFeedbackStatus() {
    feedbackStatus.textContent = "";
}

if (feedbackForm) {
    feedbackForm.addEventListener("submit", checkFeedback);
    feedbackForm.addEventListener("input", clearFeedbackStatus);
    feedbackForm.addEventListener("reset", clearFeedbackStatus);
    feedbackForm.hidden = false;
}
