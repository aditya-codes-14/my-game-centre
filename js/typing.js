/**
 * MY GAME CENTRE - Game 6: Typing Speed Test
 * 
 * Core Game Engine & GameManager Integration Module
 * 
 * Key Features:
 * - Full GameManager lifecycle support (init, start, pause, resume, reset, cleanup, isActive, isPaused)
 * - Timer begins on first typed character (not on passage display)
 * - Cumulative accuracy and keystroke tracking: typos permanently count in error statistics
 *   even when subsequently corrected via Backspace
 * - Immediate test completion upon finishing the entire passage
 * - Universal input handling: physical keyboards, Backspace, and mobile virtual keyboards (Gboard/iOS)
 * - Storage integration: personal best WPM, best accuracy, and total tests completed
 * - Cyberpunk sound effects via SoundManager synthesizer
 */

(function () {
    'use strict';

    const TypingGame = {
        id: 'typing',
        name: 'Typing Speed Test',
        initialized: false,

        // Configuration
        selectedDifficulty: 'medium', // 'easy', 'medium', 'hard'
        selectedDuration: 60,         // 30 or 60 seconds

        // Active Passage & Text State
        currentPassage: null,
        passageText: '',
        charStates: [],               // 'pending' | 'correct' | 'incorrect'
        currentIndex: 0,
        charSpans: [],

        // Keystroke & Timing Tracking
        hasStarted: false,            // Starts on first typed character
        startTime: null,
        endTime: null,
        totalKeystrokes: 0,           // Cumulative keystrokes typed
        totalErrors: 0,               // Cumulative incorrect keystrokes (permanent)
        timeRemaining: 60,
        elapsedSeconds: 0,

        // Live and Final Metrics
        currentWpm: 0,
        grossWpm: 0,
        currentAccuracy: 100,

        // Game Loop & Status
        timerInterval: null,
        isRunning: false,
        isPausedState: false,
        isCompleted: false,

        // Virtual Keyboard & Input Buffer Synchronization
        lastInputValue: '',

        // Cached DOM Elements
        elements: {},

        // --------------------------------------------------------------------
        // GameManager Lifecycle Interface
        // --------------------------------------------------------------------

        init() {
            if (this.initialized) return;

            this.cacheElements();
            this.bindEvents();
            this.loadStats();
            this.showScreen('setup');

            this.initialized = true;
        },

        start(options = {}) {
            this.isRunning = true;
            this.isPausedState = false;

            if (options.difficulty) {
                this.selectedDifficulty = options.difficulty;
            }
            if (options.duration) {
                this.selectedDuration = parseInt(options.duration, 10) || 60;
            }

            // If test was already completed or not yet set up, return to setup screen
            if (this.isCompleted || !this.passageText) {
                this.showScreen('setup');
                this.updateSetupControlsUI();
            } else if (this.hasStarted && !this.timerInterval) {
                this.startCountdownTimer();
                this.focusInput();
            }
        },

        pause() {
            this.isPausedState = true;
            this.stopCountdownTimer();
            if (this.elements.hiddenInput) {
                this.elements.hiddenInput.blur();
            }
        },

        resume() {
            if (this.isCompleted) return;

            this.isPausedState = false;
            if (this.isRunning && this.hasStarted && !this.timerInterval) {
                this.startCountdownTimer();
                this.focusInput();
            }
        },

        reset(playSound = true) {
            this.stopCountdownTimer();
            this.setupTest(this.selectedDifficulty, this.selectedDuration);
            if (playSound && window.SoundManager && typeof SoundManager.playClick === 'function') {
                SoundManager.playClick();
            }
        },

        cleanup() {
            this.pause();
            this.isPausedState = true;
            this.stopCountdownTimer();
            if (this.elements.hiddenInput) {
                this.elements.hiddenInput.blur();
            }
        },

        isActive() {
            return Boolean(this.isRunning && this.hasStarted && !this.isCompleted);
        },

        isPaused() {
            return Boolean(this.isPausedState);
        },

        // --------------------------------------------------------------------
        // DOM Element Caching
        // --------------------------------------------------------------------

        cacheElements() {
            this.elements = {
                view: document.getElementById('view-typing'),

                // Primary Screens
                setupScreen: document.getElementById('typing-setup-screen'),
                playScreen: document.getElementById('typing-play-screen'),
                resultsScreen: document.getElementById('typing-results-screen'),

                // Setup Screen Controls
                startBtn: document.getElementById('typing-start-btn'),
                diffButtons: document.querySelectorAll('.typing-diff-btn'),
                timeButtons: document.querySelectorAll('.typing-time-btn'),
                setupBestWpm: document.getElementById('typing-setup-best-wpm'),
                setupBestAcc: document.getElementById('typing-setup-best-acc'),
                setupTotalTests: document.getElementById('typing-setup-total-tests'),

                // Play Screen HUD
                timerDisplay: document.getElementById('typing-timer-display'),
                liveWpm: document.getElementById('typing-live-wpm'),
                liveAccuracy: document.getElementById('typing-live-accuracy'),
                liveProgress: document.getElementById('typing-live-progress'),
                badgeDifficulty: document.getElementById('typing-badge-difficulty'),
                passageTitle: document.getElementById('typing-passage-title'),

                // Play Screen Text Area & Input
                passageDisplay: document.getElementById('typing-passage-display'),
                hiddenInput: document.getElementById('typing-hidden-input'),

                // Play Screen Actions
                btnRestart: document.getElementById('typing-btn-restart'),
                btnNewPassage: document.getElementById('typing-btn-new-passage'),
                btnQuit: document.getElementById('typing-btn-quit'),

                // Results Screen Elements
                resultWpm: document.getElementById('typing-result-wpm'),
                resultGrossWpm: document.getElementById('typing-result-gross-wpm'),
                resultAccuracy: document.getElementById('typing-result-accuracy'),
                resultCharsCorrect: document.getElementById('typing-result-chars-correct'),
                resultCharsIncorrect: document.getElementById('typing-result-chars-incorrect'),
                resultTotalChars: document.getElementById('typing-result-total-chars'),
                resultTime: document.getElementById('typing-result-time'),
                resultRating: document.getElementById('typing-result-rating'),
                resultBadge: document.getElementById('typing-result-badge'),
                resultHighScoreBanner: document.getElementById('typing-result-high-score-banner'),

                // Results Screen Actions
                btnPlayAgain: document.getElementById('typing-btn-play-again'),
                btnChangeMode: document.getElementById('typing-btn-change-mode'),
                btnHome: document.getElementById('typing-btn-home')
            };
        },

        // --------------------------------------------------------------------
        // Event Binding
        // --------------------------------------------------------------------

        bindEvents() {
            // Difficulty Selection Buttons
            if (this.elements.diffButtons && this.elements.diffButtons.length > 0) {
                this.elements.diffButtons.forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        const diff = btn.dataset.difficulty || 'medium';
                        this.setDifficulty(diff);
                        if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                            SoundManager.playClick();
                        }
                    });
                });
            }

            // Duration Selection Buttons
            if (this.elements.timeButtons && this.elements.timeButtons.length > 0) {
                this.elements.timeButtons.forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        const time = parseInt(btn.dataset.time, 10) || 60;
                        this.setDuration(time);
                        if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                            SoundManager.playClick();
                        }
                    });
                });
            }

            // Start Test Button
            if (this.elements.startBtn) {
                this.elements.startBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                        SoundManager.playClick();
                    }
                    this.setupTest(this.selectedDifficulty, this.selectedDuration);
                });
            }

            // Play Screen Controls
            if (this.elements.btnRestart) {
                this.elements.btnRestart.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.restartCurrentPassage();
                });
            }

            if (this.elements.btnNewPassage) {
                this.elements.btnNewPassage.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.setupTest(this.selectedDifficulty, this.selectedDuration);
                });
            }

            if (this.elements.btnQuit) {
                this.elements.btnQuit.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.quitToSetup();
                });
            }

            // Results Screen Controls
            if (this.elements.btnPlayAgain) {
                this.elements.btnPlayAgain.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                        SoundManager.playClick();
                    }
                    this.setupTest(this.selectedDifficulty, this.selectedDuration);
                });
            }

            if (this.elements.btnChangeMode) {
                this.elements.btnChangeMode.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                        SoundManager.playClick();
                    }
                    this.quitToSetup();
                });
            }

            if (this.elements.btnHome) {
                this.elements.btnHome.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                        SoundManager.playClick();
                    }
                    if (window.App && typeof App.navigateTo === 'function') {
                        App.navigateTo('home');
                    } else {
                        window.location.hash = '#home';
                    }
                });
            }

            // Universal Input Handling (Physical Keyboard & Virtual Mobile Keyboard)
            this.bindInputEvents();

            // EventBus Navigation and Modal Lifecycle Synchronization
            this.bindEventBus();
        },

        bindInputEvents() {
            if (!this.elements.hiddenInput) return;

            const inputEl = this.elements.hiddenInput;

            // Primary input event: catches regular keystrokes, Backspace, composition, and mobile Gboard/iOS
            inputEl.addEventListener('input', (e) => {
                this.handleInput(e);
            });

            // Prevent cheating via clipboard paste or text drag-and-drop
            inputEl.addEventListener('paste', (e) => {
                e.preventDefault();
            });
            inputEl.addEventListener('drop', (e) => {
                e.preventDefault();
            });

            // Prevent Enter from submitting forms or creating unwanted newlines
            inputEl.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                } else if (e.key === 'Tab') {
                    // Prevent Tab from losing focus out of the typing container
                    e.preventDefault();
                    this.restartCurrentPassage();
                } else if (e.key === 'Escape') {
                    e.preventDefault();
                    this.quitToSetup();
                }
            });

            // Refocus hidden input on clicking anywhere in the passage or play container
            if (this.elements.passageDisplay) {
                this.elements.passageDisplay.addEventListener('click', () => {
                    this.focusInput();
                });
            }

            if (this.elements.playScreen) {
                this.elements.playScreen.addEventListener('click', (e) => {
                    // If not clicking an explicit button, keep focus on input
                    if (!e.target.closest('button')) {
                        this.focusInput();
                    }
                });
            }
        },

        bindEventBus() {
            if (typeof window !== 'undefined' && window.EventBus) {
                // View transitions
                EventBus.on('view:change', (data) => {
                    if (data && data.to === 'typing') {
                        this.loadStats();
                        if (this.isCompleted) {
                            this.showScreen('results');
                        } else if (this.isRunning && this.hasStarted) {
                            this.resume();
                        } else {
                            this.showScreen('setup');
                            this.updateSetupControlsUI();
                        }
                    } else if (data && data.from === 'typing') {
                        this.pause();
                    }
                });

                // Modal open/close pause management
                EventBus.on('modal:open', () => {
                    if (this.isActive()) {
                        this.pause();
                    }
                });

                EventBus.on('modal:close', () => {
                    if (this.elements.view && !this.elements.view.classList.contains('hidden')) {
                        const isResultsOpen = this.elements.resultsScreen && !this.elements.resultsScreen.classList.contains('hidden');
                        if (this.isRunning && this.hasStarted && !isResultsOpen) {
                            this.resume();
                        }
                    }
                });
            }
        },

        // --------------------------------------------------------------------
        // Screen Navigation & UI Updates
        // --------------------------------------------------------------------

        showScreen(screenName) {
            if (this.elements.setupScreen) {
                this.elements.setupScreen.classList.toggle('hidden', screenName !== 'setup');
            }
            if (this.elements.playScreen) {
                this.elements.playScreen.classList.toggle('hidden', screenName !== 'play');
            }
            if (this.elements.resultsScreen) {
                this.elements.resultsScreen.classList.toggle('hidden', screenName !== 'results');
            }
        },

        setDifficulty(diff) {
            this.selectedDifficulty = diff;
            this.updateSetupControlsUI();
        },

        setDuration(seconds) {
            this.selectedDuration = seconds;
            this.updateSetupControlsUI();
        },

        updateSetupControlsUI() {
            if (this.elements.diffButtons) {
                this.elements.diffButtons.forEach(btn => {
                    const isMatch = btn.dataset.difficulty === this.selectedDifficulty;
                    btn.classList.toggle('active', isMatch);
                    btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
                });
            }

            if (this.elements.timeButtons) {
                this.elements.timeButtons.forEach(btn => {
                    const isMatch = parseInt(btn.dataset.time, 10) === this.selectedDuration;
                    btn.classList.toggle('active', isMatch);
                    btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
                });
            }
        },

        loadStats() {
            if (typeof Storage === 'undefined' || typeof Storage.getTypingStats !== 'function') {
                return { bestWpm: 0, bestAccuracy: 0, totalTests: 0 };
            }

            const stats = Storage.getTypingStats();

            if (this.elements.setupBestWpm) {
                this.elements.setupBestWpm.textContent = `${stats.bestWpm || 0} WPM`;
            }
            if (this.elements.setupBestAcc) {
                this.elements.setupBestAcc.textContent = `${stats.bestAccuracy || 0}%`;
            }
            if (this.elements.setupTotalTests) {
                this.elements.setupTotalTests.textContent = `${stats.totalTests || 0}`;
            }

            return stats;
        },

        focusInput() {
            if (!this.elements.hiddenInput) return;
            try {
                this.elements.hiddenInput.focus({ preventScroll: true });
            } catch (err) {
                this.elements.hiddenInput.focus();
            }
        },

        // --------------------------------------------------------------------
        // Test Setup & Passage Preparation
        // --------------------------------------------------------------------

        setupTest(difficulty = 'medium', duration = 60) {
            this.stopCountdownTimer();

            this.selectedDifficulty = difficulty;
            this.selectedDuration = duration;

            // Obtain passage from TypingData bank
            let passage = null;
            if (window.TypingData && typeof TypingData.getRandomPassage === 'function') {
                passage = TypingData.getRandomPassage(this.selectedDifficulty);
            } else {
                // Fallback safe passage in case data module hasn't finished loading
                passage = {
                    id: 'fallback-01',
                    title: 'System Terminal',
                    difficulty: this.selectedDifficulty,
                    text: 'clean code and fast typing build the foundation of every reliable modern cyberpunk system'
                };
            }

            this.currentPassage = passage;
            this.passageText = passage.text;

            // Reset test progress and state
            this.charStates = new Array(this.passageText.length).fill('pending');
            this.currentIndex = 0;

            // Requirement 1: Timer does NOT start here. It begins on first typed character!
            this.hasStarted = false;
            this.startTime = null;
            this.endTime = null;

            // Requirement 2: Cumulative keystrokes and errors tracking
            this.totalKeystrokes = 0;
            this.totalErrors = 0;

            this.timeRemaining = this.selectedDuration;
            this.elapsedSeconds = 0;
            this.currentWpm = 0;
            this.grossWpm = 0;
            this.currentAccuracy = 100;

            this.isRunning = true;
            this.isPausedState = false;
            this.isCompleted = false;
            this.lastInputValue = '';

            // Render passage text into spans
            this.renderPassage();

            // Reset HUD
            this.updateHUD();

            // Clear and refocus input buffer
            if (this.elements.hiddenInput) {
                this.elements.hiddenInput.value = '';
                this.elements.hiddenInput.disabled = false;
            }

            // Switch to play screen
            this.showScreen('play');
            this.focusInput();
        },

        restartCurrentPassage() {
            if (!this.currentPassage) {
                this.setupTest(this.selectedDifficulty, this.selectedDuration);
                return;
            }

            this.stopCountdownTimer();

            this.charStates = new Array(this.passageText.length).fill('pending');
            this.currentIndex = 0;
            this.hasStarted = false;
            this.startTime = null;
            this.endTime = null;
            this.totalKeystrokes = 0;
            this.totalErrors = 0;
            this.timeRemaining = this.selectedDuration;
            this.elapsedSeconds = 0;
            this.currentWpm = 0;
            this.grossWpm = 0;
            this.currentAccuracy = 100;
            this.isCompleted = false;
            this.isPausedState = false;
            this.lastInputValue = '';

            this.renderPassage();
            this.updateHUD();

            if (this.elements.hiddenInput) {
                this.elements.hiddenInput.value = '';
                this.elements.hiddenInput.disabled = false;
            }

            this.focusInput();
            if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                SoundManager.playClick();
            }
        },

        quitToSetup() {
            this.pause();
            this.showScreen('setup');
            this.updateSetupControlsUI();
            this.loadStats();
        },

        // --------------------------------------------------------------------
        // Passage Rendering & Visual Updates
        // --------------------------------------------------------------------

        renderPassage() {
            if (!this.elements.passageDisplay) return;

            const container = this.elements.passageDisplay;
            container.innerHTML = '';
            container.scrollTop = 0;

            const frag = document.createDocumentFragment();
            this.charSpans = [];

            for (let i = 0; i < this.passageText.length; i++) {
                const span = document.createElement('span');
                span.className = 'char pending';
                span.dataset.index = i;

                const char = this.passageText[i];
                if (char === ' ') {
                    span.classList.add('char-space');
                    span.textContent = ' ';
                } else {
                    span.textContent = char;
                }

                if (i === 0) {
                    span.classList.add('current');
                }

                frag.appendChild(span);
                this.charSpans.push(span);
            }

            container.appendChild(frag);

            // Update passage title badge if present
            if (this.elements.passageTitle && this.currentPassage) {
                this.elements.passageTitle.textContent = this.currentPassage.title || 'Cyber Terminal';
            }

            // Update difficulty badge
            if (this.elements.badgeDifficulty) {
                this.elements.badgeDifficulty.textContent = this.selectedDifficulty.toUpperCase();
                this.elements.badgeDifficulty.className = `badge-diff badge-${this.selectedDifficulty}`;
            }
        },

        updateCharSpan(index) {
            if (!this.charSpans || !this.charSpans[index]) return;

            const span = this.charSpans[index];
            span.classList.remove('pending', 'correct', 'incorrect', 'current');

            const state = this.charStates[index] || 'pending';

            if (index < this.currentIndex) {
                span.classList.add(state === 'incorrect' ? 'incorrect' : 'correct');
            } else if (index === this.currentIndex) {
                span.classList.add('current');
                this.scrollCurrentIntoView(span);
            } else {
                span.classList.add('pending');
            }
        },

        scrollCurrentIntoView(span) {
            if (!span || !this.elements.passageDisplay) return;

            const container = this.elements.passageDisplay;
            const spanTop = span.offsetTop;
            const spanBottom = spanTop + span.offsetHeight;
            const containerTop = container.scrollTop;
            const containerBottom = containerTop + container.clientHeight;

            if (spanBottom > containerBottom - 24) {
                container.scrollTop = spanBottom - container.clientHeight + 48;
            } else if (spanTop < containerTop + 24) {
                container.scrollTop = Math.max(0, spanTop - 24);
            }
        },

        // --------------------------------------------------------------------
        // Universal Input Handling (Requirement 2 & Requirement 4)
        // --------------------------------------------------------------------

        handleInput(e) {
            if (this.isCompleted || this.isPausedState) return;
            if (!this.elements.hiddenInput) return;

            // Requirement 1: Timer starts upon first typed character
            if (!this.hasStarted) {
                this.startCountdownTimer();
            }

            const currentVal = this.elements.hiddenInput.value;
            const lastVal = this.lastInputValue;

            // Calculate common prefix between previous buffer and new buffer
            let commonLen = 0;
            const minLen = Math.min(currentVal.length, lastVal.length);
            while (commonLen < minLen && currentVal[commonLen] === lastVal[commonLen]) {
                commonLen++;
            }

            const backspacesNeeded = lastVal.length - commonLen;
            const charsAdded = currentVal.slice(commonLen);

            const prevIndex = this.currentIndex;

            // Handle Backspace operations
            if (backspacesNeeded > 0) {
                for (let b = 0; b < backspacesNeeded; b++) {
                    if (this.currentIndex > 0) {
                        this.currentIndex--;
                        // Reset visual state for this position so player can re-type it
                        this.charStates[this.currentIndex] = 'pending';
                        // Requirement 2: totalKeystrokes and totalErrors are NOT decremented!
                        // Correcting a typo improves passage progress but retains error in accuracy calculations.
                    }
                }
            }

            // Handle Character Insertions
            if (charsAdded.length > 0) {
                for (let c = 0; c < charsAdded.length; c++) {
                    if (this.currentIndex >= this.passageText.length) {
                        break;
                    }

                    const char = charsAdded[c];
                    const expectedChar = this.passageText[this.currentIndex];

                    // Every typed character counts towards total keystrokes
                    this.totalKeystrokes++;

                    if (char === expectedChar) {
                        this.charStates[this.currentIndex] = 'correct';
                        if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                            SoundManager.playClick();
                        }
                    } else {
                        // Mistake made: permanently increment error counter
                        this.totalErrors++;
                        this.charStates[this.currentIndex] = 'incorrect';
                        if (window.SoundManager && typeof SoundManager.playWrong === 'function') {
                            SoundManager.playWrong();
                        }
                    }

                    this.currentIndex++;
                }
            }

            // Store current input value for subsequent diff
            this.lastInputValue = currentVal;

            // Refresh character span visuals for affected index range
            const minIndex = Math.max(0, Math.min(prevIndex, this.currentIndex) - 1);
            const maxIndex = Math.min(this.passageText.length - 1, Math.max(prevIndex, this.currentIndex) + 1);
            for (let i = minIndex; i <= maxIndex; i++) {
                this.updateCharSpan(i);
            }

            // Update live WPM and Accuracy
            this.updateLiveStats();

            // Requirement 3: If entire passage completed before time expires, immediately finish!
            if (this.currentIndex >= this.passageText.length) {
                this.completeTest('completed');
            }
        },

        // --------------------------------------------------------------------
        // Timing & Live HUD Updates
        // --------------------------------------------------------------------

        startCountdownTimer() {
            if (this.timerInterval) return;

            this.hasStarted = true;
            if (!this.startTime) {
                this.startTime = Date.now();
            }

            this.timerInterval = setInterval(() => {
                if (this.isPausedState || this.isCompleted) return;

                const secondsElapsed = Math.max(1, Math.floor((Date.now() - this.startTime) / 1000));
                this.elapsedSeconds = secondsElapsed;
                this.timeRemaining = Math.max(0, this.selectedDuration - secondsElapsed);

                this.updateHUD();

                // Sound pulse on final 5 seconds
                if (this.timeRemaining <= 5 && this.timeRemaining > 0) {
                    if (window.SoundManager && typeof SoundManager.playTick === 'function') {
                        SoundManager.playTick();
                    }
                }

                // Time expired check
                if (this.timeRemaining <= 0) {
                    this.completeTest('time_up');
                }
            }, 1000);

            this.updateHUD();
        },

        stopCountdownTimer() {
            if (this.timerInterval) {
                clearInterval(this.timerInterval);
                this.timerInterval = null;
            }
        },

        updateLiveStats() {
            const secondsElapsed = this.startTime ? Math.max(1, (Date.now() - this.startTime) / 1000) : 1;
            const minutesElapsed = secondsElapsed / 60;

            // Net WPM: ((totalKeystrokes - totalErrors) / 5) / minutes
            const netWords = Math.max(0, (this.totalKeystrokes - this.totalErrors) / 5);
            this.currentWpm = Math.max(0, Math.round(netWords / minutesElapsed));

            // Gross WPM: (totalKeystrokes / 5) / minutes
            const grossWords = this.totalKeystrokes / 5;
            this.grossWpm = Math.max(0, Math.round(grossWords / minutesElapsed));

            // Requirement 2: Accuracy calculation counting all keystrokes and mistakes
            if (this.totalKeystrokes > 0) {
                const correctKeystrokes = Math.max(0, this.totalKeystrokes - this.totalErrors);
                this.currentAccuracy = Math.max(0, Math.min(100, Math.round((correctKeystrokes / this.totalKeystrokes) * 100)));
            } else {
                this.currentAccuracy = 100;
            }

            this.updateHUD();
        },

        updateHUD() {
            // Timer Display
            if (this.elements.timerDisplay) {
                this.elements.timerDisplay.textContent = `${this.timeRemaining}s`;
                this.elements.timerDisplay.classList.toggle('timer-urgent', this.timeRemaining <= 10 && this.hasStarted);
            }

            // Live WPM
            if (this.elements.liveWpm) {
                this.elements.liveWpm.textContent = `${this.currentWpm}`;
            }

            // Live Accuracy
            if (this.elements.liveAccuracy) {
                this.elements.liveAccuracy.textContent = `${this.currentAccuracy}%`;
            }

            // Live Progress (% of passage typed)
            if (this.elements.liveProgress) {
                const progressPct = this.passageText.length > 0
                    ? Math.round((this.currentIndex / this.passageText.length) * 100)
                    : 0;
                this.elements.liveProgress.textContent = `${progressPct}%`;
            }
        },

        // --------------------------------------------------------------------
        // Test Completion & Results (Requirement 3 & Storage Integration)
        // --------------------------------------------------------------------

        completeTest(reason = 'completed') {
            if (this.isCompleted) return;

            this.isCompleted = true;
            this.isRunning = false;
            this.endTime = Date.now();

            this.stopCountdownTimer();

            // Disable input buffer
            if (this.elements.hiddenInput) {
                this.elements.hiddenInput.disabled = true;
                this.elements.hiddenInput.blur();
            }

            // Calculate precise elapsed test duration
            const totalDurationSeconds = this.startTime
                ? Math.max(1, Math.round((this.endTime - this.startTime) / 1000))
                : 1;
            const actualDuration = Math.min(this.selectedDuration, totalDurationSeconds);
            const elapsedMinutes = actualDuration / 60;

            // Final WPM calculations
            const netWords = Math.max(0, (this.totalKeystrokes - this.totalErrors) / 5);
            const finalNetWpm = Math.max(0, Math.round(netWords / elapsedMinutes));

            const grossWords = this.totalKeystrokes / 5;
            const finalGrossWpm = Math.max(0, Math.round(grossWords / elapsedMinutes));

            // Final Accuracy calculation (Requirement 2)
            let finalAccuracy = 100;
            if (this.totalKeystrokes > 0) {
                const correctKeystrokes = Math.max(0, this.totalKeystrokes - this.totalErrors);
                finalAccuracy = Math.max(0, Math.min(100, Math.round((correctKeystrokes / this.totalKeystrokes) * 100)));
            }

            // Character breakdown counts
            const correctChars = this.charStates.filter(s => s === 'correct').length;
            const totalTypedChars = this.totalKeystrokes;
            const totalMistakes = this.totalErrors;

            // Check previous personal bests from Storage
            const previousStats = this.loadStats();
            const isNewBestWpm = finalNetWpm > (previousStats.bestWpm || 0);
            const isNewBestAcc = finalAccuracy > (previousStats.bestAccuracy || 0);

            // Save to Storage via existing project methods
            if (typeof Storage !== 'undefined' && typeof Storage.saveTypingResult === 'function') {
                Storage.saveTypingResult(finalNetWpm, finalAccuracy);
            }

            // Refresh stored stats
            this.loadStats();

            // Sound celebration
            if (isNewBestWpm && window.SoundManager && typeof SoundManager.playHighScore === 'function') {
                SoundManager.playHighScore();
            } else if (window.SoundManager && typeof SoundManager.playWin === 'function') {
                SoundManager.playWin();
            }

            // Render Results Screen
            this.renderResults({
                netWpm: finalNetWpm,
                grossWpm: finalGrossWpm,
                accuracy: finalAccuracy,
                correctChars,
                totalMistakes,
                totalKeystrokes: totalTypedChars,
                durationSeconds: actualDuration,
                isNewBestWpm,
                isNewBestAcc,
                reason
            });

            this.showScreen('results');
        },

        renderResults(results) {
            // Net WPM
            if (this.elements.resultWpm) {
                this.elements.resultWpm.textContent = `${results.netWpm}`;
            }

            // Gross WPM
            if (this.elements.resultGrossWpm) {
                this.elements.resultGrossWpm.textContent = `${results.grossWpm} WPM`;
            }

            // Accuracy %
            if (this.elements.resultAccuracy) {
                this.elements.resultAccuracy.textContent = `${results.accuracy}%`;
            }

            // Character counts
            if (this.elements.resultCharsCorrect) {
                this.elements.resultCharsCorrect.textContent = `${results.correctChars}`;
            }
            if (this.elements.resultCharsIncorrect) {
                this.elements.resultCharsIncorrect.textContent = `${results.totalMistakes}`;
            }
            if (this.elements.resultTotalChars) {
                this.elements.resultTotalChars.textContent = `${results.totalKeystrokes}`;
            }

            // Time Taken
            if (this.elements.resultTime) {
                this.elements.resultTime.textContent = `${results.durationSeconds}s`;
            }

            // Cyberpunk Speed Rating & Badge
            const rank = this.getSpeedRank(results.netWpm);
            if (this.elements.resultRating) {
                this.elements.resultRating.textContent = rank.title;
            }
            if (this.elements.resultBadge) {
                this.elements.resultBadge.textContent = rank.badge;
            }

            // High Score Banner
            if (this.elements.resultHighScoreBanner) {
                this.elements.resultHighScoreBanner.classList.toggle('hidden', !results.isNewBestWpm);
            }
        },

        getSpeedRank(wpm) {
            if (wpm >= 120) {
                return { title: 'Singularity Overdrive', badge: 'CYBER GOD' };
            }
            if (wpm >= 100) {
                return { title: 'Neural Architect', badge: 'MASTER OPERATIVE' };
            }
            if (wpm >= 80) {
                return { title: 'Elite Infiltrator', badge: 'CYBER NINJA' };
            }
            if (wpm >= 60) {
                return { title: 'Data Stream Hacker', badge: 'GRID RUNNER' };
            }
            if (wpm >= 40) {
                return { title: 'Terminal Operator', badge: 'CODE RUNNER' };
            }
            return { title: 'Initiate User', badge: 'CYBER NOVICE' };
        }
    };

    // Expose TypingGame globally to window
    if (typeof window !== 'undefined') {
        window.TypingGame = TypingGame;
    }

    // CommonJS export for Node test runners
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = TypingGame;
    }
})();
