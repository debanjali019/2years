// Quiz questions and answers configuration
const quizData = {
    questions: [
        {
            question: "What was the first gift that I gave you?",
            options: ["Handmade card", "Jacket", "Myself", "Perfume"],
            correctAnswer: 2 // Index of correct answer (0-based) - UPDATE THIS
        },
        {
            question: "What is my favourite colour?",
            options: ["Black", "Red", "Brown", "Pink"],
            correctAnswer: 0 // Index of correct answer (0-based) - UPDATE THIS
        },
        {
            question: "Where did we go on our first date?",
            options: ["Coffee shop", "Park", "Movie theater", "Restaurant"],
            correctAnswer: 2 // UPDATE THIS with correct index
        },
        {
            question: "What is the song that you said you're going to sing for me (maybe during proposal)?",
            options: ["O Maahi", "Tujhme Rab dikhta hai", "Aankhein Khuli", "Tere Bin"],
            correctAnswer: 1 // UPDATE THIS with correct index
        },
        {
            question: "What's my favorite food?",
            options: ["Pizza", "Burger", "Chicken", "Panipuri"],
            correctAnswer: 2 // UPDATE THIS with correct index
        },
        {
            question: "What colour will be my wedding lehenga?",
            options: ["Red", "Orange", "Pink", "Ivory"],
            correctAnswer: 2 // UPDATE THIS with correct index
        },
        {
            question: "What's the name of the plushie that you gave me?",
            options: ["Momo", "Cookie", "Jimin", "Oreo"],
            correctAnswer: 0 // UPDATE THIS with correct index
        },
        {
            question: "What's something I am scared of?",
            options: ["Leech", "Spiders", "Heights", "Dark"],
            correctAnswer: 0 // UPDATE THIS with correct index
        },
        {
            question: "What activity do you think I'll enjoy doing together the most?",
            options: ["Cooking", "Watching movies", "Traveling", "Talking"],
            correctAnswer: 2 // UPDATE THIS with correct index
        },
        {
            question: "What's my dream vacation destination with you?",
            options: ["Santorini", "Switzerland", "Japan", "Malaysia"],
            correctAnswer: 0 // UPDATE THIS with correct index
        },
        {
            question: "What's something I'll absolutely do on our first vacation together?",
            options: ["Overpack", "Cry", "Forget my tickets", "All of the above"],
            correctAnswer: 1 // UPDATE THIS with correct index
        },
        {
            question: "What's type of ring do you think I want?",
            options: ["Gold", "Emerald", "Diamond", "Platinum"],
            correctAnswer: 3 // UPDATE THIS with correct index
        },
        {
            question: "What do I love most about you?",
            options: ["Sense of humour", "Your kindness", "You being respectful", "Looks"],
            correctAnswer: 2 // UPDATE THIS with correct index
        },
        {
            question: "If I suddenly asked you for money, why do you I will do that?",
            options: ["Signing up for a course", "Got stranded in an unknown place", "I want food", "Shopping"],
            correctAnswer: 3 // UPDATE THIS with correct index
        },
        {
            question: "What do you think was my favourite moment in bed?",
            options: ["Eye Contact", "I love You's", "Hair grab", "Cuddles"],
            correctAnswer: 2 // UPDATE THIS with correct index
        }
    ],
    currentQuestion: 0,
    correctAnswers: 0,
    wrongAttempts: 0  // Track total wrong answer clicks
};

// Question-specific cat GIFs mapping
// Format: [wrongGif, correctGif]
const questionGifs = [
    { wrong: "Images/Cat Meme GIF (1).gif", correct: "Images/Best Friends Cats GIF.gif" }, // Q1
    { wrong: "Images/No Way Cat GIF.gif", correct: "Images/Best Friends Cats GIF.gif" },   // Q2
    { wrong: "Images/Shocked Cat GIF.gif", correct: "Images/Best Friends Cats GIF.gif" },  // Q3
    { wrong: "Images/Sad Cat GIF.gif", correct: "Images/Best Friends Cats GIF.gif" },      // Q4
    { wrong: "Images/Sad Cat GIF.gif", correct: "Images/Best Friends Cats GIF.gif" },      // Q5
    { wrong: "Images/No Way Cat GIF.gif", correct: "Images/Best Friends Cats GIF.gif" },   // Q6
    { wrong: "Images/Cute Cat GIF.gif", correct: "Images/Best Friends Cats GIF.gif" },     // Q7
    { wrong: "Images/Shocked Cat GIF.gif", correct: "Images/Best Friends Cats GIF.gif" },  // Q8
    { wrong: "Images/Sad Cat GIF.gif", correct: "Images/Best Friends Cats GIF.gif" },      // Q9
    { wrong: "Images/cat fight GIF (2).gif", correct: "Images/Best Friends Cats GIF.gif" }, // Q10
    { wrong: "Images/cat fight GIF (2).gif", correct: "Images/Best Friends Cats GIF.gif" }, // Q11
    { wrong: "Images/cat fight GIF (2).gif", correct: "Images/Best Friends Cats GIF.gif" }, // Q12
    { wrong: "Images/Cat Meme GIF (1).gif", correct: "Images/Best Friends Cats GIF.gif" }, // Q13
    { wrong: "Images/Cat Meme GIF (1).gif", correct: "Images/Best Friends Cats GIF.gif" }, // Q14
    { wrong: "Images/No Way Cat GIF.gif", correct: "Images/gif.gif" }    // Q15
];

// DOM elements
let startQuizBtn, dashboard, quizContainer, questionContainer, questionCounter;
let catGifModal, catGifImage, closeCatBtn;
let backgroundMusic, musicToggleBtn, musicIcon;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    startQuizBtn = document.querySelector('.start-quiz-btn');
    dashboard = document.querySelector('.dashboard');
    quizContainer = document.getElementById('quizContainer');
    questionContainer = document.getElementById('questionContainer');
    questionCounter = document.getElementById('questionCounter');
    catGifModal = document.getElementById('catGifModal');
    catGifImage = document.getElementById('catGifImage');
    closeCatBtn = document.getElementById('closeCatBtn');
    backgroundMusic = document.getElementById('backgroundMusic');
    musicToggleBtn = document.getElementById('musicToggleBtn');
    musicIcon = document.getElementById('musicIcon');
    
    if (startQuizBtn) {
        startQuizBtn.addEventListener('click', startQuiz);
    }
    
    if (closeCatBtn) {
        closeCatBtn.addEventListener('click', closeCatModal);
    }
    
    // Close modal when clicking outside
    if (catGifModal) {
        catGifModal.addEventListener('click', function(e) {
            if (e.target === catGifModal || e.target.classList.contains('cat-gif-overlay')) {
                closeCatModal();
            }
        });
    }
    
    // Music toggle functionality
    if (musicToggleBtn && backgroundMusic) {
        // Try to play music (may require user interaction on some browsers)
        backgroundMusic.volume = 0.3; // Set volume to 30%
        
        musicToggleBtn.addEventListener('click', function() {
            if (backgroundMusic.paused) {
                backgroundMusic.play().catch(err => {
                    console.log('Autoplay prevented. User interaction required.');
                });
                musicIcon.textContent = '🔊';
                musicToggleBtn.classList.add('playing');
            } else {
                backgroundMusic.pause();
                musicIcon.textContent = '🔇';
                musicToggleBtn.classList.remove('playing');
            }
        });
        
        // Update icon based on music state
        backgroundMusic.addEventListener('play', function() {
            musicIcon.textContent = '🔊';
            musicToggleBtn.classList.add('playing');
        });
        
        backgroundMusic.addEventListener('pause', function() {
            musicIcon.textContent = '🔇';
            musicToggleBtn.classList.remove('playing');
        });
        
        // Try to start playing on page load (may not work due to browser autoplay policies)
        setTimeout(() => {
            backgroundMusic.play().catch(err => {
                // Autoplay was prevented - user will need to click the button
                console.log('Autoplay prevented. Click the music button to start.');
            });
        }, 500);
    }
});

// Start quiz function
function startQuiz() {
    dashboard.style.display = 'none';
    quizContainer.style.display = 'block';
    quizData.currentQuestion = 0;
    quizData.correctAnswers = 0;
    quizData.wrongAttempts = 0;
    loadQuestion();
}

// Load current question
function loadQuestion() {
    const question = quizData.questions[quizData.currentQuestion];
    questionCounter.textContent = `Question ${quizData.currentQuestion + 1} of ${quizData.questions.length}`;
    
    questionContainer.innerHTML = `
        <div class="question-text">${question.question}</div>
        <div class="options-container">
            ${question.options.map((option, index) => `
                <button class="option-btn" data-answer="${index}">
                    ${String.fromCharCode(97 + index)}) ${option}
                </button>
            `).join('')}
        </div>
    `;
    
    // Add event listeners to option buttons
    const optionButtons = questionContainer.querySelectorAll('.option-btn');
    optionButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            checkAnswer(parseInt(this.dataset.answer));
        });
    });
}

// Check answer
function checkAnswer(selectedAnswer) {
    const question = quizData.questions[quizData.currentQuestion];
    const questionIndex = quizData.currentQuestion;
    
    if (selectedAnswer === question.correctAnswer) {
        // Correct answer - show specific GIF for this question
        const correctGif = questionGifs[questionIndex].correct;
        showCatGif(correctGif, true);
        
        // After showing correct GIF, move to next question
        setTimeout(() => {
            closeCatModal();
            quizData.correctAnswers++;
            quizData.currentQuestion++;
            
            if (quizData.currentQuestion < quizData.questions.length) {
                loadQuestion();
            } else {
                showQuizComplete();
            }
        }, 2000); // Show correct GIF for 2 seconds before moving on
    } else {
        // Wrong answer - increment wrong attempts and show specific GIF for this question
        quizData.wrongAttempts++;
        const wrongGif = questionGifs[questionIndex].wrong;
        showCatGif(wrongGif, false);
    }
}

// Show cat GIF modal with specific GIF
function showCatGif(gifPath, isCorrect = false) {
    catGifImage.src = gifPath;
    catGifModal.style.display = 'flex';
    
    // Update message and button visibility based on correctness
    const messageElement = document.querySelector('.cat-message');
    if (messageElement) {
        if (isCorrect) {
            messageElement.textContent = "Correct! Great job! ❤️";
        } else {
            messageElement.textContent = "Oops! Try again! ";
        }
    }
    
    // Hide close button for correct answers (auto-closes), show for wrong answers
    if (closeCatBtn) {
        if (isCorrect) {
            closeCatBtn.style.display = 'none';
        } else {
            closeCatBtn.style.display = 'block';
        }
    }
}

// Close cat GIF modal
function closeCatModal() {
    catGifModal.style.display = 'none';
}

// Show quiz complete screen
function showQuizComplete() {
    const percentage = Math.round((quizData.correctAnswers / quizData.questions.length) * 100);
    const hasLowWrongAttempts = quizData.wrongAttempts <= 7;
    
    questionContainer.innerHTML = `
        <div class="quiz-complete">
            <h2>Quiz Complete! 🎉</h2>
            <div class="scoreboard">
                <p class="score-text">You got ${quizData.correctAnswers} out of ${quizData.questions.length} questions correct!</p>
                <p class="percentage-text">Score: ${percentage}%</p>
                <p class="wrong-attempts">Wrong attempts: ${quizData.wrongAttempts}</p>
            </div>
            <div class="result-message ${hasLowWrongAttempts ? 'passing' : 'failing'}">
                ${hasLowWrongAttempts ? `
                    <p class="result-text">Okay maan gyi tum pyaar karte ho, here's an oscar winning performance for you</p>
                    <video id="finalVideo" class="result-video" controls autoplay>
                        <source src="Images/video1.mp4" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                ` : `
                    <img src="Images/cat fight GIF (2).gif" alt="Cat Fight" class="result-cat-gif">
                    <p class="result-text">See I knew tum mujhse pyar nahi karte</p>
                `}
            </div>
            <button class="start-quiz-btn" onclick="location.reload()">Back to Home</button>
        </div>
    `;
    
    // Auto-reload when video ends (if video exists)
    const video = document.getElementById('finalVideo');
    if (video) {
        video.addEventListener('ended', function() {
            // Video has ended, do nothing or add any post-video action
        });
    }
}
