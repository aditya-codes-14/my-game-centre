/**
 * MY GAME CENTRE - Game 6: Quiz Game (Cyber Trivia Challenge)
 * 
 * Core Game Engine & Lifecycle Module
 * 
 * Features:
 * - Compatible with GameManager lifecycle (init, start, pause, resume, reset, cleanup, isActive, isPaused)
 * - 300 offline questions across 6 categories (General Knowledge, Science, Technology,
 *   Computer Programming, Sports, Mathematics) plus 'All Categories' mode
 * - 3 difficulty tiers with calibrated question timers (Easy 20s, Medium 15s, Hard 10s)
 * - Dynamic scoring: Base score (100/150/200) + time bonus (10 pts/sec) with streak multipliers (1.0x, 1.2x, 1.5x)
 * - Fisher-Yates randomized round selection (10 questions) and answer option shuffling
 * - Duplicate-answer prevention, countdown timer leak prevention, and keyboard accessibility
 * - Full integration with Storage (high scores, rounds played, correct answers) and SoundManager
 */

(function () {
    'use strict';

    const QuizGame = {
        id: 'quiz',
        name: 'Quiz Game',
        initialized: false,

        // Configuration
        categories: [
            'all',
            'General Knowledge',
            'Science',
            'Technology',
            'Computer Programming',
            'Sports',
            'Mathematics'
        ],

        difficulties: {
            easy: { basePoints: 100, timeLimit: 20 },
            medium: { basePoints: 150, timeLimit: 15 },
            hard: { basePoints: 200, timeLimit: 10 }
        },

        // Active State
        category: 'all',
        difficulty: 'medium',
        roundQuestions: [],
        currentQuestionIndex: 0,
        score: 0,
        streak: 0,
        maxStreak: 0,
        correctAnswers: 0,
        incorrectAnswers: 0,
        timeRemaining: 0,
        roundTotalTime: 0,

        // Internal controls
        timerInterval: null,
        feedbackTimeout: null,
        isFeedbackActive: false,
        feedbackStartTime: 0,
        feedbackDuration: 0,
        feedbackRemainingTime: 0,
        isAnswerLocked: false,
        isRunning: false,
        isPausedState: false,
        isCompleted: false,

        // Cached DOM Elements
        elements: {},

        // ====================================================================
        // LIFECYCLE METHODS (GameManager Contract)
        // ====================================================================

        /**
         * Initialize the Quiz Game engine, cache DOM elements, bind events, and load stats.
         */
        init() {
            if (this.initialized) return;
            this.initialized = true;

            this.cacheElements();
            this.bindEvents();
            this.loadStats();
        },

        /**
         * Start a new 10-question round with the chosen category and difficulty.
         * 
         * @param {string} [category] - Target category name or 'all'
         * @param {string} [difficulty] - 'easy', 'medium', or 'hard'
         */
        start(category, difficulty) {
            if (category) this.category = category;
            if (difficulty && this.difficulties[difficulty]) this.difficulty = difficulty;

            // Stop any existing timers or timeouts
            this.stopTimer();
            if (this.feedbackTimeout) {
                clearTimeout(this.feedbackTimeout);
                this.feedbackTimeout = null;
            }
            this.isFeedbackActive = false;
            this.feedbackStartTime = 0;
            this.feedbackDuration = 0;
            this.feedbackRemainingTime = 0;

            // Reset round performance counters
            this.score = 0;
            this.streak = 0;
            this.maxStreak = 0;
            this.correctAnswers = 0;
            this.incorrectAnswers = 0;
            this.currentQuestionIndex = 0;
            this.roundTotalTime = 0;
            this.isAnswerLocked = false;
            this.isPausedState = false;
            this.isCompleted = false;

            // Select and prepare 10 questions for this round
            this.roundQuestions = this.selectRoundQuestions(this.category, this.difficulty);

            if (this.roundQuestions.length === 0) {
                console.warn('[QuizGame] No questions available for selection:', this.category, this.difficulty);
                return;
            }

            this.isRunning = true;
            this.showScreen('play');
            this.showQuestion();

            if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                SoundManager.playClick();
            }
        },

        /**
         * Pause the active question timer and freeze interaction.
         */
        pause() {
            if (!this.isRunning || this.isCompleted) return;
            if (this.isPausedState) return; // Prevent duplicate pause invocations

            this.isPausedState = true;
            this.stopTimer();

            // If question feedback was currently active, capture remaining delay and freeze timeout
            if (this.isFeedbackActive) {
                const elapsed = Date.now() - this.feedbackStartTime;
                this.feedbackRemainingTime = Math.max(200, this.feedbackDuration - elapsed);
                if (this.feedbackTimeout) {
                    clearTimeout(this.feedbackTimeout);
                    this.feedbackTimeout = null;
                }
            }

            this.updatePauseUI();
        },

        /**
         * Resume the active question timer without resetting elapsed time.
         */
        resume() {
            if (!this.isRunning || this.isCompleted) return;
            if (!this.isPausedState) return; // Prevent duplicate resume invocations

            this.isPausedState = false;
            this.updatePauseUI();

            // If answer feedback was in progress when paused, resume the remaining feedback delay
            if (this.isFeedbackActive) {
                if (this.feedbackTimeout) {
                    clearTimeout(this.feedbackTimeout);
                    this.feedbackTimeout = null;
                }
                const delay = this.feedbackRemainingTime > 0 ? this.feedbackRemainingTime : 1000;
                this.feedbackStartTime = Date.now();
                this.feedbackDuration = delay;
                this.feedbackTimeout = setTimeout(() => {
                    this.isFeedbackActive = false;
                    this.feedbackTimeout = null;
                    this.feedbackRemainingTime = 0;
                    this.nextQuestion();
                }, delay);
                return;
            }

            // Normal question: Resume countdown timer from exact remaining seconds
            if (!this.isAnswerLocked && this.timeRemaining > 0) {
                this.startTimer();
            }
        },

        /**
         * Reset the quiz state and return to the setup screen.
         */
        reset() {
            this.stopTimer();
            if (this.feedbackTimeout) {
                clearTimeout(this.feedbackTimeout);
                this.feedbackTimeout = null;
            }
            this.isFeedbackActive = false;
            this.feedbackStartTime = 0;
            this.feedbackDuration = 0;
            this.feedbackRemainingTime = 0;

            this.isRunning = false;
            this.isPausedState = false;
            this.isCompleted = false;
            this.isAnswerLocked = false;
            this.roundQuestions = [];
            this.currentQuestionIndex = 0;
            this.score = 0;
            this.streak = 0;
            this.correctAnswers = 0;
            this.incorrectAnswers = 0;

            if (this.elements.explanationBanner) {
                this.elements.explanationBanner.classList.remove('show', 'correct', 'wrong');
                this.elements.explanationBanner.classList.add('hidden');
            }

            this.loadStats();
            this.showScreen('setup');

            if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                SoundManager.playClick();
            }
        },

        /**
         * Prompts the user with a confirmation modal before leaving an active quiz.
         */
        confirmLeave() {
            if (!this.isActive()) {
                if (window.App && typeof App.navigateTo === 'function') {
                    App.navigateTo('home');
                }
                return;
            }

            // Pause quiz timer while modal is open
            this.pause();

            if (window.App && typeof App.showConfirmModal === 'function') {
                App.showConfirmModal(
                    'Leave Quiz Game?',
                    'Your current quiz will be ended if you leave.',
                    // On Confirm ("Leave Game")
                    () => {
                        this.reset();
                        App.navigateTo('home');
                    },
                    // On Cancel ("Continue")
                    () => {
                        this.resume();
                    },
                    'Leave Game',
                    'Continue'
                );
            } else {
                // Browser fallback
                const leave = window.confirm('Leave Quiz Game?\n\nYour current quiz will be ended if you leave.');
                if (leave) {
                    this.reset();
                    if (window.App && typeof App.navigateTo === 'function') {
                        App.navigateTo('home');
                    }
                } else {
                    this.resume();
                }
            }
        },

        /**
         * Teardown active timers, timeouts, and temporary locks upon view navigation.
         * If an active quiz was in progress when leaving the view, end and reset it.
         */
        cleanup() {
            this.stopTimer();
            if (this.feedbackTimeout) {
                clearTimeout(this.feedbackTimeout);
                this.feedbackTimeout = null;
            }
            this.isFeedbackActive = false;
            this.feedbackStartTime = 0;
            this.feedbackDuration = 0;
            this.feedbackRemainingTime = 0;

            if (this.isRunning) {
                this.reset();
            }

            if (this.elements.explanationBanner) {
                this.elements.explanationBanner.classList.remove('show', 'correct', 'wrong');
                this.elements.explanationBanner.classList.add('hidden');
            }
        },

        /**
         * Returns whether a round is actively in progress.
         * 
         * @returns {boolean}
         */
        isActive() {
            return Boolean(this.isRunning && !this.isCompleted);
        },

        /**
         * Returns whether the game is currently paused.
         * 
         * @returns {boolean}
         */
        isPaused() {
            return Boolean(this.isPausedState);
        },

        // ====================================================================
        // QUESTION SELECTION & FISHER-YATES SHUFFLING
        // ====================================================================

        /**
         * Selects 10 questions matching the category and difficulty, shuffling
         * both question order and answer options while preserving correct answers.
         * 
         * @param {string} category
         * @param {string} difficulty
         * @returns {Array} Array of 10 prepared question objects
         */
        selectRoundQuestions(category, difficulty) {
            const masterBank = window.QUIZ_QUESTIONS || [];
            if (!Array.isArray(masterBank) || masterBank.length === 0) {
                return [];
            }

            // Filter by category and difficulty
            let pool = masterBank.filter(q => {
                const matchCat = (category === 'all' || !category) || (q.category === category);
                const matchDiff = (!difficulty) || (q.difficulty === difficulty);
                return matchCat && matchDiff;
            });

            // Fallback 1: If pool < 10, relax difficulty filter within same category
            if (pool.length < 10 && category !== 'all') {
                pool = masterBank.filter(q => q.category === category);
            }

            // Fallback 2: If still < 10, pull from the entire master bank
            if (pool.length < 10) {
                pool = masterBank.slice();
            }

            // Shuffle the candidate question pool with Fisher-Yates
            const shuffledPool = this.shuffleArray(pool.slice());

            // Take the first 10 questions for the round
            const selected10 = shuffledPool.slice(0, 10);

            // Deep clone and shuffle answer options for each question
            return selected10.map(q => {
                // Attach original correctness flag to each option
                const optionsWithMeta = q.options.map((optText, origIdx) => ({
                    text: optText,
                    isCorrect: origIdx === q.answer
                }));

                // Shuffle the 4 answer options with Fisher-Yates
                const shuffledOptionsWithMeta = this.shuffleArray(optionsWithMeta);

                // Determine the new index of the correct option
                const newCorrectIndex = shuffledOptionsWithMeta.findIndex(opt => opt.isCorrect);

                return {
                    id: q.id,
                    category: q.category,
                    topic: q.topic || q.category,
                    difficulty: q.difficulty,
                    question: q.question,
                    explanation: q.explanation,
                    options: shuffledOptionsWithMeta.map(opt => opt.text),
                    answer: newCorrectIndex
                };
            });
        },

        /**
         * Implements the unbiased Fisher-Yates shuffle algorithm on an array.
         * 
         * @param {Array} array
         * @returns {Array} New shuffled array
         */
        shuffleArray(array) {
            const arr = array.slice();
            for (let i = arr.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
            return arr;
        },

        // ====================================================================
        // QUESTION FLOW & ANSWER EVALUATION
        // ====================================================================

        /**
         * Presents the current question to the user and starts the countdown timer.
         */
        showQuestion() {
            if (!this.isRunning || this.currentQuestionIndex >= this.roundQuestions.length) {
                this.endRound();
                return;
            }

            // Clear any lingering feedback timers or flags from previous questions
            if (this.feedbackTimeout) {
                clearTimeout(this.feedbackTimeout);
                this.feedbackTimeout = null;
            }
            this.isFeedbackActive = false;
            this.feedbackStartTime = 0;
            this.feedbackDuration = 0;
            this.feedbackRemainingTime = 0;

            const currentQ = this.roundQuestions[this.currentQuestionIndex];
            this.isAnswerLocked = false;

            // Reset timer to full duration for this difficulty
            const diffConfig = this.difficulties[this.difficulty] || this.difficulties.medium;
            this.timeRemaining = diffConfig.timeLimit;

            this.updateHUD();
            this.renderQuestion(currentQ);
            this.startTimer();
        },

        /**
         * Process user answer selection.
         * 
         * @param {number} selectedIndex - Index (0 to 3) of chosen option
         */
        submitAnswer(selectedIndex) {
            // Guard: Prevent double-clicks, paused state, or submissions when round is not active
            if (this.isAnswerLocked || !this.isRunning || this.isPausedState) {
                return;
            }

            this.isAnswerLocked = true;
            this.stopTimer();

            const currentQ = this.roundQuestions[this.currentQuestionIndex];
            const isCorrect = (selectedIndex === currentQ.answer);

            if (isCorrect) {
                this.streak++;
                if (this.streak > this.maxStreak) {
                    this.maxStreak = this.streak;
                }
                this.correctAnswers++;

                const pointsAwarded = this.calculatePoints();
                this.score += pointsAwarded;

                if (window.SoundManager && typeof SoundManager.playCorrect === 'function') {
                    SoundManager.playCorrect();
                }

                this.renderAnswerFeedback(selectedIndex, currentQ.answer, true, pointsAwarded);
            } else {
                this.streak = 0;
                this.incorrectAnswers++;

                if (window.SoundManager && typeof SoundManager.playWrong === 'function') {
                    SoundManager.playWrong();
                }

                this.renderAnswerFeedback(selectedIndex, currentQ.answer, false, 0);
            }

            this.updateHUD();

            // Advance to next question after feedback window
            this.isFeedbackActive = true;
            this.feedbackDuration = 1300;
            this.feedbackStartTime = Date.now();
            this.feedbackRemainingTime = 1300;

            if (this.feedbackTimeout) {
                clearTimeout(this.feedbackTimeout);
                this.feedbackTimeout = null;
            }

            this.feedbackTimeout = setTimeout(() => {
                this.isFeedbackActive = false;
                this.feedbackTimeout = null;
                this.feedbackRemainingTime = 0;
                this.nextQuestion();
            }, 1300);
        },

        /**
         * Handles question expiration when the countdown timer hits 0.
         */
        handleTimeout() {
            if (this.isAnswerLocked || !this.isRunning || this.isPausedState) {
                return;
            }

            this.isAnswerLocked = true;
            this.stopTimer();

            this.streak = 0;
            this.incorrectAnswers++;

            if (window.SoundManager && typeof SoundManager.playWrong === 'function') {
                SoundManager.playWrong();
            }

            const currentQ = this.roundQuestions[this.currentQuestionIndex];
            this.renderTimeoutFeedback(currentQ.answer);
            this.updateHUD();

            this.isFeedbackActive = true;
            this.feedbackDuration = 1500;
            this.feedbackStartTime = Date.now();
            this.feedbackRemainingTime = 1500;

            if (this.feedbackTimeout) {
                clearTimeout(this.feedbackTimeout);
                this.feedbackTimeout = null;
            }

            this.feedbackTimeout = setTimeout(() => {
                this.isFeedbackActive = false;
                this.feedbackTimeout = null;
                this.feedbackRemainingTime = 0;
                this.nextQuestion();
            }, 1500);
        },

        /**
         * Advances index and displays next question or ends round if complete.
         */
        nextQuestion() {
            this.currentQuestionIndex++;
            if (this.currentQuestionIndex >= this.roundQuestions.length) {
                this.endRound();
            } else {
                this.showQuestion();
            }
        },

        /**
         * Concludes the 10-question round, saves stats, evaluates high score,
         * and presents the results screen.
         */
        endRound() {
            this.stopTimer();
            this.isRunning = false;
            this.isCompleted = true;
            this.isAnswerLocked = true;

            const previousStats = this.getStats();
            const isNewHighScore = (this.score > previousStats.highScore);

            // Persist round results in Storage
            this.saveResult(this.score, this.correctAnswers);

            // Audio fanfare
            if (isNewHighScore && this.score > 0) {
                if (window.SoundManager && typeof SoundManager.playHighScore === 'function') {
                    SoundManager.playHighScore();
                }
            } else {
                if (window.SoundManager && typeof SoundManager.playWin === 'function') {
                    SoundManager.playWin();
                }
            }

            this.renderResults(isNewHighScore);
            this.showScreen('results');
        },

        // ====================================================================
        // SCORING & TIMER LOGIC
        // ====================================================================

        /**
         * Calculates score for a correct answer using base points, remaining seconds,
         * and streak multipliers.
         * 
         * @returns {number} Points earned
         */
        calculatePoints() {
            const diffConfig = this.difficulties[this.difficulty] || this.difficulties.medium;
            const basePoints = diffConfig.basePoints;
            const timeBonus = Math.max(0, this.timeRemaining) * 10;

            let streakMultiplier = 1.0;
            if (this.streak >= 5) {
                streakMultiplier = 1.5;
            } else if (this.streak >= 3) {
                streakMultiplier = 1.2;
            }

            return Math.round((basePoints + timeBonus) * streakMultiplier);
        },

        /**
         * Starts the interval countdown timer.
         */
        startTimer() {
            this.stopTimer();
            this.updateTimerUI();

            this.timerInterval = setInterval(() => {
                if (this.isPausedState || this.isAnswerLocked || !this.isRunning) {
                    return;
                }

                this.timeRemaining--;
                this.roundTotalTime++;
                this.updateTimerUI();

                // Audible tick warning in the final 5 seconds
                if (this.timeRemaining <= 5 && this.timeRemaining > 0) {
                    if (window.SoundManager && typeof SoundManager.playTick === 'function') {
                        SoundManager.playTick();
                    }
                }

                if (this.timeRemaining <= 0) {
                    this.stopTimer();
                    this.handleTimeout();
                }
            }, 1000);
        },

        /**
         * Stops and clears the active countdown interval.
         */
        stopTimer() {
            if (this.timerInterval) {
                clearInterval(this.timerInterval);
                this.timerInterval = null;
            }
        },

        // ====================================================================
        // STATISTICS & STORAGE INTEGRATION
        // ====================================================================

        /**
         * Retrieves quiz stats from Storage or defaults.
         * 
         * @returns {Object} { highScore, totalGames, totalCorrect }
         */
        getStats() {
            if (window.Storage && typeof Storage.getQuizStats === 'function') {
                return Storage.getQuizStats();
            }
            return { highScore: 0, totalGames: 0, totalCorrect: 0 };
        },

        /**
         * Saves a completed round score and correct answer count to Storage.
         * 
         * @param {number} score
         * @param {number} correctCount
         */
        saveResult(score, correctCount) {
            if (window.Storage && typeof Storage.saveQuizResult === 'function') {
                Storage.saveQuizResult(score, correctCount);
            }
            this.loadStats();
        },

        /**
         * Loads and updates high score display from Storage.
         * 
         * @returns {Object}
         */
        loadStats() {
            const stats = this.getStats();
            if (this.elements.setupHighScore) {
                this.elements.setupHighScore.textContent = stats.highScore.toLocaleString();
            }
            return stats;
        },

        // ====================================================================
        // DOM & SCREEN MANAGERS (Null-Safe for Future HTML Integration)
        // ====================================================================

        /**
         * Caches DOM references cleanly.
         */
        cacheElements() {
            this.elements = {
                view: document.getElementById('view-quiz'),
                setupScreen: document.getElementById('quiz-setup-screen'),
                playScreen: document.getElementById('quiz-play-screen'),
                resultsScreen: document.getElementById('quiz-results-screen'),

                // Setup screen controls
                categoryPills: document.querySelectorAll('[data-quiz-category]'),
                categorySelect: document.getElementById('quiz-category-select'),
                diffButtons: document.querySelectorAll('[data-quiz-diff]'),
                startBtn: document.getElementById('quiz-start-btn'),
                setupHighScore: document.getElementById('quiz-setup-highscore'),

                // Play screen controls & HUD
                playHomeBtn: document.getElementById('quiz-play-home-btn'),
                qCurrent: document.getElementById('quiz-q-current'),
                qTotal: document.getElementById('quiz-q-total'),
                scoreVal: document.getElementById('quiz-score-val'),
                streakVal: document.getElementById('quiz-streak-val'),
                timerVal: document.getElementById('quiz-timer-val'),
                timerPill: document.getElementById('quiz-timer-pill'),
                badgeCategory: document.getElementById('quiz-badge-category'),
                badgeDifficulty: document.getElementById('quiz-badge-difficulty'),
                progressBar: document.getElementById('quiz-progress-bar'),

                // Question card & options
                questionCard: document.getElementById('quiz-question-card'),
                questionText: document.getElementById('quiz-question-text'),
                optionsContainer: document.getElementById('quiz-options-container'),
                explanationBanner: document.getElementById('quiz-explanation-banner'),
                explanationText: document.getElementById('quiz-explanation-text'),

                // Results screen
                finalScore: document.getElementById('quiz-final-score'),
                newHighScoreBadge: document.getElementById('quiz-new-highscore-badge'),
                resultCorrect: document.getElementById('quiz-result-correct'),
                resultIncorrect: document.getElementById('quiz-result-incorrect'),
                resultAccuracy: document.getElementById('quiz-result-accuracy'),
                resultTime: document.getElementById('quiz-result-time'),
                resultRank: document.getElementById('quiz-result-rank'),
                playAgainBtn: document.getElementById('quiz-play-again-btn'),
                resultsHomeBtn: document.getElementById('quiz-results-home-btn')
            };
        },

        /**
         * Toggles visible screen between 'setup', 'play', and 'results'.
         * 
         * @param {'setup'|'play'|'results'} screenName
         */
        showScreen(screenName) {
            const screens = {
                setup: this.elements.setupScreen,
                play: this.elements.playScreen,
                results: this.elements.resultsScreen
            };

            Object.keys(screens).forEach(key => {
                const el = screens[key];
                if (el) {
                    if (key === screenName) {
                        el.classList.remove('hidden');
                    } else {
                        el.classList.add('hidden');
                    }
                }
            });

            if (screenName === 'setup') {
                this.loadStats();
            }
        },

        /**
         * Updates HUD elements: question numbers, score, streak, badges, and progress bar.
         */
        updateHUD() {
            if (this.elements.qCurrent) {
                this.elements.qCurrent.textContent = (this.currentQuestionIndex + 1);
            }
            if (this.elements.qTotal) {
                this.elements.qTotal.textContent = this.roundQuestions.length || 10;
            }
            if (this.elements.scoreVal) {
                this.elements.scoreVal.textContent = this.score.toLocaleString();
            }
            if (this.elements.streakVal) {
                this.elements.streakVal.textContent = this.streak;
            }
            if (this.elements.badgeDifficulty) {
                this.elements.badgeDifficulty.textContent = this.difficulty.toUpperCase();
            }
            if (this.elements.badgeCategory) {
                const currentQ = this.roundQuestions[this.currentQuestionIndex];
                this.elements.badgeCategory.textContent = currentQ ? currentQ.category : this.category;
            }
            if (this.elements.progressBar) {
                const total = this.roundQuestions.length || 10;
                const progressPct = ((this.currentQuestionIndex) / total) * 100;
                this.elements.progressBar.style.width = `${progressPct}%`;
            }
        },

        /**
         * Updates countdown timer text and warning pulse styling.
         */
        updateTimerUI() {
            if (this.elements.timerVal) {
                this.elements.timerVal.textContent = Math.max(0, this.timeRemaining);
            }
            if (this.elements.timerPill) {
                this.elements.timerPill.classList.toggle('warning', this.timeRemaining <= 5 && this.timeRemaining > 0);
                this.elements.timerPill.classList.toggle('expired', this.timeRemaining <= 0);
            }
        },

        /**
         * Renders question prompt text and constructs the 4 answer option buttons.
         * 
         * @param {Object} q - Question object
         */
        renderQuestion(q) {
            if (this.elements.questionText) {
                this.elements.questionText.textContent = q.question;
            }

            // Hide previous explanation banner
            if (this.elements.explanationBanner) {
                this.elements.explanationBanner.classList.remove('show', 'correct', 'wrong');
                this.elements.explanationBanner.classList.add('hidden');
            }

            // Construct option buttons
            if (this.elements.optionsContainer) {
                this.elements.optionsContainer.innerHTML = '';
                const optionLetters = ['A', 'B', 'C', 'D'];

                q.options.forEach((optText, idx) => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'quiz-option-btn';
                    btn.dataset.optionIndex = idx;
                    btn.innerHTML = `
                        <span class="option-key">${optionLetters[idx]}</span>
                        <span class="option-text">${optText}</span>
                    `;

                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        this.submitAnswer(idx);
                    });

                    this.elements.optionsContainer.appendChild(btn);
                });
            }
        },

        /**
         * Visually highlights chosen answer vs correct answer and reveals explanation banner.
         * 
         * @param {number} selectedIndex
         * @param {number} correctIndex
         * @param {boolean} isCorrect
         * @param {number} pointsAwarded
         */
        renderAnswerFeedback(selectedIndex, correctIndex, isCorrect, pointsAwarded) {
            // Disable all option buttons to prevent double-clicks
            if (this.elements.optionsContainer) {
                const buttons = this.elements.optionsContainer.querySelectorAll('.quiz-option-btn');
                buttons.forEach((btn, idx) => {
                    btn.disabled = true;
                    btn.style.pointerEvents = 'none';

                    if (idx === correctIndex) {
                        btn.classList.add('correct');
                    }
                    if (idx === selectedIndex && !isCorrect) {
                        btn.classList.add('wrong');
                    }
                });
            }

            // Reveal explanation banner
            if (this.elements.explanationBanner) {
                const currentQ = this.roundQuestions[this.currentQuestionIndex];
                this.elements.explanationBanner.classList.remove('hidden');
                this.elements.explanationBanner.classList.add('show', isCorrect ? 'correct' : 'wrong');

                if (this.elements.explanationText) {
                    const statusText = isCorrect 
                        ? `<strong>Correct! +${pointsAwarded} pts</strong>` 
                        : `<strong>Incorrect!</strong>`;
                    this.elements.explanationText.innerHTML = `${statusText} — ${currentQ.explanation}`;
                }
            }
        },

        /**
         * Visually handles timeout: highlights correct answer and reveals explanation.
         * 
         * @param {number} correctIndex
         */
        renderTimeoutFeedback(correctIndex) {
            if (this.elements.optionsContainer) {
                const buttons = this.elements.optionsContainer.querySelectorAll('.quiz-option-btn');
                buttons.forEach((btn, idx) => {
                    btn.disabled = true;
                    btn.style.pointerEvents = 'none';
                    if (idx === correctIndex) {
                        btn.classList.add('correct');
                    }
                });
            }

            if (this.elements.explanationBanner) {
                const currentQ = this.roundQuestions[this.currentQuestionIndex];
                this.elements.explanationBanner.classList.remove('hidden');
                this.elements.explanationBanner.classList.add('show', 'wrong');

                if (this.elements.explanationText) {
                    this.elements.explanationText.innerHTML = `<strong>Time's up!</strong> — ${currentQ.explanation}`;
                }
            }
        },

        /**
         * Populates the final results screen.
         * 
         * @param {boolean} isNewHighScore
         */
        renderResults(isNewHighScore) {
            const total = this.roundQuestions.length || 10;
            const accuracy = Math.round((this.correctAnswers / total) * 100);

            if (this.elements.finalScore) {
                this.elements.finalScore.textContent = this.score.toLocaleString();
            }
            if (this.elements.newHighScoreBadge) {
                this.elements.newHighScoreBadge.classList.toggle('hidden', !isNewHighScore);
            }
            if (this.elements.resultCorrect) {
                this.elements.resultCorrect.textContent = `${this.correctAnswers} / ${total}`;
            }
            if (this.elements.resultIncorrect) {
                this.elements.resultIncorrect.textContent = this.incorrectAnswers;
            }
            if (this.elements.resultAccuracy) {
                this.elements.resultAccuracy.textContent = `${accuracy}%`;
            }
            if (this.elements.resultTime) {
                const mins = Math.floor(this.roundTotalTime / 60);
                const secs = this.roundTotalTime % 60;
                this.elements.resultTime.textContent = `${mins}m ${secs.toString().padStart(2, '0')}s`;
            }
            if (this.elements.resultRank) {
                this.elements.resultRank.textContent = this.getRankTitle(accuracy);
            }
            if (this.elements.progressBar) {
                this.elements.progressBar.style.width = '100%';
            }
        },

        /**
         * Maps accuracy percentage to a cyberpunk rank title.
         * 
         * @param {number} accuracy
         * @returns {string}
         */
        getRankTitle(accuracy) {
            if (accuracy === 100) return 'CYBER SAGE - Flawless Victory!';
            if (accuracy >= 80) return 'NEURAL MASTER - Exceptional Intelligence!';
            if (accuracy >= 60) return 'TECHNO WIZARD - Solid Knowledge!';
            if (accuracy >= 40) return 'DATA OPERATIVE - Keep Training!';
            return 'REBOOT REQUIRED - Try Again!';
        },

        /**
         * Updates UI elements when game is paused or resumed.
         */
        updatePauseUI() {
            if (this.elements.view) {
                this.elements.view.classList.toggle('is-paused', this.isPausedState);
            }
        },

        // ====================================================================
        // EVENT BINDINGS (Setup Buttons, Keyboard, EventBus)
        // ====================================================================

        /**
         * Binds controls, keyboard shortcuts, and EventBus listeners.
         */
        bindEvents() {
            // Setup Screen: Start Quiz Button
            if (this.elements.startBtn) {
                this.elements.startBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.start(this.category, this.difficulty);
                });
            }

            // Setup Screen: Category Selector (Dropdown or Pills)
            if (this.elements.categorySelect) {
                this.elements.categorySelect.addEventListener('change', (e) => {
                    this.category = e.target.value;
                });
            }

            if (this.elements.categoryPills && this.elements.categoryPills.length > 0) {
                this.elements.categoryPills.forEach(pill => {
                    pill.addEventListener('click', (e) => {
                        e.preventDefault();
                        const cat = pill.dataset.quizCategory;
                        if (!cat) return;
                        this.category = cat;

                        this.elements.categoryPills.forEach(p => p.classList.toggle('active', p === pill));
                        if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                            SoundManager.playClick();
                        }
                    });
                });
            }

            // Setup Screen: Difficulty Selector Buttons
            if (this.elements.diffButtons && this.elements.diffButtons.length > 0) {
                this.elements.diffButtons.forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        const diff = btn.dataset.quizDiff;
                        if (!diff || !this.difficulties[diff]) return;
                        this.difficulty = diff;

                        this.elements.diffButtons.forEach(b => b.classList.toggle('active', b === btn));
                        if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                            SoundManager.playClick();
                        }
                    });
                });
            }

            // Play Screen: Home Button (with Leave Confirmation)
            if (this.elements.playHomeBtn) {
                this.elements.playHomeBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.confirmLeave();
                });
            }

            // Results Screen: Play Again Button
            if (this.elements.playAgainBtn) {
                this.elements.playAgainBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.reset();
                });
            }

            // Results Screen: Home Button
            if (this.elements.resultsHomeBtn) {
                this.elements.resultsHomeBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (window.App && typeof App.navigateTo === 'function') {
                        App.navigateTo('home');
                    }
                });
            }

            // Keyboard Controls: 1-4 and A-D
            window.addEventListener('keydown', (e) => {
                // Ignore if not in Quiz view
                if (window.App && App.currentView !== 'quiz') return;
                if (!this.isRunning || this.isAnswerLocked || this.isPausedState) return;

                // Numbers 1 to 4
                if (['1', '2', '3', '4'].includes(e.key)) {
                    const idx = parseInt(e.key, 10) - 1;
                    this.submitAnswer(idx);
                    return;
                }

                // Letters A, B, C, D (case-insensitive)
                const lower = e.key.toLowerCase();
                const keyMap = { 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
                if (keyMap.hasOwnProperty(lower)) {
                    this.submitAnswer(keyMap[lower]);
                }
            });

            // EventBus Navigation & Modal Integration
            if (window.EventBus) {
                EventBus.on('view:change', (data) => {
                    if (data && data.to === 'quiz') {
                        if (this.isCompleted || this.isRunning) {
                            this.reset();
                        } else {
                            this.loadStats();
                        }
                    } else if (data && data.from === 'quiz') {
                        this.cleanup();
                    }
                });

                EventBus.on('modal:close', () => {
                    if (this.elements.view && !this.elements.view.classList.contains('hidden')) {
                        const isResultsOpen = this.elements.resultsScreen && !this.elements.resultsScreen.classList.contains('hidden');
                        if (this.isRunning && !isResultsOpen) {
                            this.resume();
                        }
                    }
                });
            }
        }
    };

    // Expose QuizGame to window
    if (typeof window !== 'undefined') {
        window.QuizGame = QuizGame;
    }

    // CommonJS export for test runners
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = QuizGame;
    }
})();
