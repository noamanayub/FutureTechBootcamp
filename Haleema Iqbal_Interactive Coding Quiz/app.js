// 1. Core Front-end Questions Data
const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Multiple Language", 
            "Hyper Text Multi Language", 
            "Hyper Text Markup Language", 
            "Home Tool Markup Language"
        ],
        correct: 2 // Option 3 is correct
    },
    {
        question: "Which HTML tag is used to link an external CSS file?",
        options: [
            "<script>", 
            "<style>", 
            "<link>", 
            "<href>"
        ],
        correct: 2 // Option 3 is correct
    },
    {
        question: "Which CSS property changes the background color of an element?",
        options: [
            "color", 
            "background-color", 
            "bgcolor", 
            "canvas-color"
        ],
        correct: 1 // Option 2 is correct
    },
    {
        question: "Which keyword is used to declare a constant variable in JavaScript?",
        options: [
            "var", 
            "let", 
            "const", 
            "constant"
        ],
        correct: 2 // Option 3 is correct
    },
    {
        question: "How do you center items horizontally inside a Flex container?",
        options: [
            "align-items: center", 
            "justify-content: center", 
            "text-align: center", 
            "float: center"
        ],
        correct: 1 // Option 2 is correct
    }
];

// 2. Application State Variables
let currentQuestionIndex = 0;
let score = 0;
let isCurrentQuestionCleared = false;

// 3. Select DOM Elements (Using Slide-Compliant js- Prefixes)
const questionTextEl = document.querySelector('.js-question-text');
const optionButtons = document.querySelectorAll('.js-option-btn');
const feedbackMsgEl = document.querySelector('.js-feedback-msg');
const nextBtnEl = document.querySelector('.js-next-btn');
const tryBtnEl = document.querySelector('.js-try-btn');
const scoreDisplayEl = document.querySelector('.js-score-display');
const progressFillEl = document.querySelector('.js-progress-fill');

// 4. Render Current Question and Update Progress
function loadQuestion() {
    resetState();
    
    const currentQuiz = quizData[currentQuestionIndex];
    questionTextEl.textContent = `${currentQuestionIndex + 1}. ${currentQuiz.question}`;
    
    const progressPercent = (currentQuestionIndex / quizData.length) * 100;
    progressFillEl.style.width = `${progressPercent}%`;

    optionButtons.forEach((button, index) => {
        button.textContent = currentQuiz.options[index];
    });
}

// 5. Clear Previous State for New Question
function resetState() {
    isCurrentQuestionCleared = false;
    nextBtnEl.disabled = true;
    tryBtnEl.classList.add('is-hidden');
    feedbackMsgEl.textContent = "";
    feedbackMsgEl.className = "feedback-msg js-feedback-msg";

    optionButtons.forEach(button => {
        button.className = "option-btn js-option-btn";
        button.disabled = false;
    });
}

// 6. Process Selection (The IPO Loop Execution)
function handleOptionClick(e) {
    const selectedButton = e.target;
    const selectedAnswer = parseInt(selectedButton.dataset.index);
    const correctAnswer = quizData[currentQuestionIndex].correct;

    if (isCurrentQuestionCleared) return;

    if (selectedAnswer === correctAnswer) {
        isCurrentQuestionCleared = true;
        score++;
        scoreDisplayEl.textContent = score;
        
        selectedButton.classList.add('is-correct');
        feedbackMsgEl.textContent = "✓ SYSTEM CLEARED: Correct answer! Access granted to next sequence.";
        feedbackMsgEl.className = "feedback-msg js-feedback-msg is-correct-text";
        
        tryBtnEl.classList.add('is-hidden');
        nextBtnEl.disabled = false;
    } else {
        selectedButton.classList.add('is-wrong');
        feedbackMsgEl.textContent = "✗ ERROR: Wrong option selected. Access denied. Click 'TRY AGAIN'.";
        feedbackMsgEl.className = "feedback-msg js-feedback-msg is-wrong-text";
        
        optionButtons.forEach(btn => btn.disabled = true);
        tryBtnEl.classList.remove('is-hidden');
        nextBtnEl.disabled = true;
    }
}

// 7. Event Listener for 'Try Again' Reset Flow
tryBtnEl.addEventListener('click', () => {
    tryBtnEl.classList.add('is-hidden');
    feedbackMsgEl.textContent = "Retrying sequence... Choose wisely.";
    feedbackMsgEl.className = "feedback-msg js-feedback-msg";
    
    optionButtons.forEach(button => {
        button.className = "option-btn js-option-btn";
        button.disabled = false;
    });
});

// 8. Handle Progression Logic
function handleNextClick() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showFinalResults();
    }
}

// 9. Render Final Congratulations Screen
function showFinalResults() {
    progressFillEl.style.width = "100%";
    questionTextEl.textContent = "🎉 SYSTEM ULTIMATELY INITIALIZED!";
    
    document.querySelector('.options-grid').style.display = 'none';
    feedbackMsgEl.textContent = `💥 CONGRATULATIONS! You successfully cleared all protocols. Your final core score is: ${score}/${quizData.length}`;
    feedbackMsgEl.className = "feedback-msg js-feedback-msg is-correct-text";
    
    nextBtnEl.textContent = "REBOOT SYSTEM";
    nextBtnEl.disabled = false;
    currentQuestionIndex = -1;
}

// 10. Bind Nervous System Event Listeners
optionButtons.forEach(button => {
    button.addEventListener('click', handleOptionClick);
});

nextBtnEl.addEventListener('click', () => {
    if (currentQuestionIndex === -1) {
        currentQuestionIndex = 0;
        score = 0;
        scoreDisplayEl.textContent = score;
        document.querySelector('.options-grid').style.display = 'grid';
        nextBtnEl.textContent = "NEXT_SEQUENCE ➡️";
        loadQuestion();
    } else {
        handleNextClick();
    }
});

// Initial boot
loadQuestion();