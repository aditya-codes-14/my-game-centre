/**
 * MY GAME CENTRE - Game 5: Memory Match (Cyberpunk Card-Matching Arcade)
 * Features 3 difficulty tiers (Easy 12, Medium 16, Hard 24), responsive 3D card flips,
 * timer, move tracking, 3-star rating system, spatial keyboard & touch navigation,
 * local storage statistics persistence, and full GameManager lifecycle support.
 */

const MemoryGame = {
    id: 'memory',
    name: 'Memory Match',
    initialized: false,

    // Difficulty settings
    difficulty: 'medium', // 'easy', 'medium', 'hard'
    difficulties: {
        easy: { pairs: 6, totalCards: 12, cols: 4, starTargets: { three: 10, two: 15 } },
        medium: { pairs: 8, totalCards: 16, cols: 4, starTargets: { three: 16, two: 24 } },
        hard: { pairs: 12, totalCards: 24, cols: 6, starTargets: { three: 28, two: 42 } }
    },

    // 12 Cyberpunk Glyphs
    glyphs: [
        { id: 'bolt', icon: '⚡', name: 'Quantum Bolt' },
        { id: 'disk', icon: '💾', name: 'Neural Disk' },
        { id: 'droid', icon: '🤖', name: 'Cyber Droid' },
        { id: 'core', icon: '🔋', name: 'Plasma Core' },
        { id: 'shield', icon: '🛡️', name: 'Firewall Shield' },
        { id: 'matrix', icon: '🧬', name: 'Bio Matrix' },
        { id: 'thruster', icon: '🚀', name: 'Hyper Thruster' },
        { id: 'sat', icon: '🛰️', name: 'Orbital Sat' },
        { id: 'crystal', icon: '💎', name: 'Cyber Crystal' },
        { id: 'sphere', icon: '🔮', name: 'Holo Sphere' },
        { id: 'trigger', icon: '🕹️', name: 'Arc Trigger' },
        { id: 'key', icon: '🔑', name: 'Crypto Key' }
    ],

    // Game state
    cards: [], // Array of card objects
    flippedCards: [], // Currently open cards (max 2)
    matchedPairsCount: 0,
    totalPairs: 8,
    moves: 0,
    timerSeconds: 0,
    timerInterval: null,
    timerStarted: false,
    isLocked: false, // Prevents clicks during mismatch flip-back animation
    isRunning: false,
    isPausedState: false,
    hasWon: false,
    isCompleted: false,

    // DOM Elements cache
    elements: {},

    // ------------------------------------------------------------------------
    // GameManager Lifecycle Interface
    // ------------------------------------------------------------------------
    init() {
        if (this.initialized) return;
        this.cacheElements();
        this.bindEvents();
        this.loadBestMoves();
        this.newGame(this.difficulty, false);
        this.initialized = true;
    },

    start(options = {}) {
        this.isRunning = true;
        this.isPausedState = false;
        if (this.cards.length === 0 || this.hasWon || this.isCompleted) {
            this.newGame(this.difficulty, false);
        } else if (this.timerStarted && !this.timerInterval && !this.hasWon) {
            this.startTimer();
        }
    },

    pause() {
        this.isPausedState = true;
        this.stopTimer();
        if (this.hasWon) {
            this.isCompleted = true;
        }
    },

    resume() {
        if (this.hasWon || this.isCompleted) {
            this.newGame(this.difficulty, false);
            return;
        }
        this.isPausedState = false;
        // Resume timer only if game was already actively started by flipping a card
        if (this.timerStarted && !this.timerInterval) {
            this.startTimer();
        }
    },

    reset(playSound = true) {
        this.newGame(this.difficulty, playSound);
    },

    cleanup() {
        this.isPausedState = true;
        this.stopTimer();
        this.hideOverlays();
        if (this.hasWon) {
            this.isCompleted = true;
        }
    },

    isActive() {
        return Boolean(this.isRunning && this.timerStarted && !this.hasWon && !this.isCompleted);
    },

    isPaused() {
        return Boolean(this.isPausedState);
    },

    // ------------------------------------------------------------------------
    // Cache DOM Elements
    // ------------------------------------------------------------------------
    cacheElements() {
        this.elements = {
            view: document.getElementById('view-memory'),
            board: document.getElementById('memory-board'),
            movesVal: document.getElementById('memory-moves'),
            pairsVal: document.getElementById('memory-pairs'),
            timerVal: document.getElementById('memory-timer'),
            bestVal: document.getElementById('memory-best'),
            diffEasyBtn: document.getElementById('memory-diff-easy'),
            diffMediumBtn: document.getElementById('memory-diff-medium'),
            diffHardBtn: document.getElementById('memory-diff-hard'),
            restartBtn: document.getElementById('memory-restart-btn'),
            shuffleBtn: document.getElementById('memory-shuffle-btn'),
            winOverlay: document.getElementById('memory-win-overlay'),
            winMsg: document.getElementById('memory-win-msg'),
            winStars: document.getElementById('memory-win-stars'),
            winPlayAgainBtn: document.getElementById('memory-win-play-again')
        };
    },

    // ------------------------------------------------------------------------
    // Statistics & Best Moves Loading
    // ------------------------------------------------------------------------
    loadBestMoves() {
        if (!this.elements.bestVal) return;
        let best = null;
        if (window.Storage && typeof Storage.getMemoryStats === 'function') {
            const stats = Storage.getMemoryStats();
            if (stats && stats.bestMoves) {
                best = stats.bestMoves[this.difficulty];
            }
        }
        this.elements.bestVal.textContent = best !== null && best !== undefined ? `${best} moves` : '--';
    },

    // ------------------------------------------------------------------------
    // Game Initialization & Shuffle Engine
    // ------------------------------------------------------------------------
    newGame(difficulty = 'medium', playSound = true) {
        this.difficulty = difficulty;
        const config = this.difficulties[this.difficulty] || this.difficulties.medium;
        this.totalPairs = config.pairs;
        this.matchedPairsCount = 0;
        this.moves = 0;
        this.isLocked = false;
        this.isRunning = true;
        this.isPausedState = false;
        this.hasWon = false;
        this.isCompleted = false;
        this.flippedCards = [];

        this.stopTimer();
        this.timerStarted = false;
        this.timerSeconds = 0;
        this.updateTimerUI();
        this.updateMovesUI();
        this.updatePairsUI();
        this.updateDifficultyToggleUI();
        this.loadBestMoves();
        this.hideOverlays();

        // Generate and shuffle cards
        this.generateCards(config.pairs);
        this.renderBoard();

        if (playSound && window.SoundManager) {
            SoundManager.playClick();
        }
    },

    generateCards(pairCount) {
        // Select required number of distinct glyphs
        const selectedGlyphs = this.glyphs.slice(0, pairCount);
        const cardDeck = [];

        selectedGlyphs.forEach((glyph, index) => {
            // Duplicate each glyph twice to create matching pair
            cardDeck.push({
                pairId: glyph.id,
                icon: glyph.icon,
                name: glyph.name,
                isFlipped: false,
                isMatched: false
            });
            cardDeck.push({
                pairId: glyph.id,
                icon: glyph.icon,
                name: glyph.name,
                isFlipped: false,
                isMatched: false
            });
        });

        // Fisher-Yates shuffle algorithm
        for (let i = cardDeck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [cardDeck[i], cardDeck[j]] = [cardDeck[j], cardDeck[i]];
        }

        // Assign index identifiers
        this.cards = cardDeck.map((card, idx) => ({ ...card, index: idx }));
    },

    restartMatch(playSound = true) {
        // Reset the current board layout (same card positions, all face down)
        this.stopTimer();
        this.timerStarted = false;
        this.timerSeconds = 0;
        this.moves = 0;
        this.matchedPairsCount = 0;
        this.isLocked = false;
        this.hasWon = false;
        this.isCompleted = false;
        this.flippedCards = [];

        this.cards.forEach(card => {
            card.isFlipped = false;
            card.isMatched = false;
        });

        this.updateTimerUI();
        this.updateMovesUI();
        this.updatePairsUI();
        this.hideOverlays();
        this.renderBoard();

        if (playSound && window.SoundManager) {
            SoundManager.playClick();
        }
    },

    hideOverlays() {
        if (this.elements.winOverlay) {
            this.elements.winOverlay.classList.add('hidden');
        }
    },

    // ------------------------------------------------------------------------
    // Timer System
    // ------------------------------------------------------------------------
    startTimer() {
        if (this.timerInterval) return;
        this.timerInterval = setInterval(() => {
            this.timerSeconds++;
            this.updateTimerUI();
        }, 1000);
    },

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    },

    formatTime(totalSeconds) {
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    },

    updateTimerUI() {
        if (this.elements.timerVal) {
            this.elements.timerVal.textContent = this.formatTime(this.timerSeconds);
        }
    },

    updateMovesUI() {
        if (this.elements.movesVal) {
            this.elements.movesVal.textContent = this.moves;
        }
    },

    updatePairsUI() {
        if (this.elements.pairsVal) {
            this.elements.pairsVal.textContent = `${this.matchedPairsCount} / ${this.totalPairs}`;
        }
    },

    updateDifficultyToggleUI() {
        const buttons = {
            easy: this.elements.diffEasyBtn,
            medium: this.elements.diffMediumBtn,
            hard: this.elements.diffHardBtn
        };

        Object.keys(buttons).forEach(key => {
            if (buttons[key]) {
                const isActive = (key === this.difficulty);
                buttons[key].classList.toggle('active', isActive);
                buttons[key].setAttribute('aria-pressed', isActive ? 'true' : 'false');
            }
        });
    },

    // ------------------------------------------------------------------------
    // Card Flip & Match Logic
    // ------------------------------------------------------------------------
    flipCard(index) {
        if (this.isLocked || this.isPausedState || this.hasWon) return;

        const card = this.cards[index];
        if (!card || card.isMatched || card.isFlipped) return;

        // Start timer exactly when the first card is successfully flipped
        if (!this.timerStarted) {
            this.timerStarted = true;
            this.startTimer();
        }

        // Flip card face up
        card.isFlipped = true;
        this.flippedCards.push(card);

        // Update DOM element for 3D flip animation
        const cardEl = this.elements.board.querySelector(`[data-card-index="${index}"]`);
        if (cardEl) {
            cardEl.classList.add('flipped');
            cardEl.setAttribute('aria-pressed', 'true');
        }

        // Sound effect
        if (window.SoundManager) {
            SoundManager.playCardFlip();
        }

        // Check if two cards are currently flipped
        if (this.flippedCards.length === 2) {
            this.moves++;
            this.updateMovesUI();
            this.evaluateFlippedPair();
        }
    },

    evaluateFlippedPair() {
        const [card1, card2] = this.flippedCards;
        const isMatch = (card1.pairId === card2.pairId);

        if (isMatch) {
            // MATCH FOUND
            card1.isMatched = true;
            card2.isMatched = true;
            this.matchedPairsCount++;
            this.updatePairsUI();

            const card1El = this.elements.board.querySelector(`[data-card-index="${card1.index}"]`);
            const card2El = this.elements.board.querySelector(`[data-card-index="${card2.index}"]`);

            if (card1El) card1El.classList.add('matched');
            if (card2El) card2El.classList.add('matched');

            if (window.SoundManager) {
                SoundManager.playMerge();
            }

            this.flippedCards = [];

            // Check Victory Condition
            if (this.matchedPairsCount === this.totalPairs) {
                this.handleWin();
            }
        } else {
            // MISMATCH
            this.isLocked = true; // Lock further clicks during delay

            const card1El = this.elements.board.querySelector(`[data-card-index="${card1.index}"]`);
            const card2El = this.elements.board.querySelector(`[data-card-index="${card2.index}"]`);

            if (card1El) card1El.classList.add('mismatch');
            if (card2El) card2El.classList.add('mismatch');

            if (window.SoundManager) {
                SoundManager.playWrong();
            }

            // Flip back after ~800 milliseconds
            setTimeout(() => {
                if (card1El) {
                    card1El.classList.remove('flipped', 'mismatch');
                    card1El.setAttribute('aria-pressed', 'false');
                }
                if (card2El) {
                    card2El.classList.remove('flipped', 'mismatch');
                    card2El.setAttribute('aria-pressed', 'false');
                }

                card1.isFlipped = false;
                card2.isFlipped = false;
                this.flippedCards = [];
                this.isLocked = false;
            }, 800);
        }
    },

    // ------------------------------------------------------------------------
    // Victory & Star Rating Handling
    // ------------------------------------------------------------------------
    handleWin() {
        this.hasWon = true;
        this.isCompleted = true;
        this.stopTimer();
        this.timerStarted = false;

        // Calculate Star Rating
        const config = this.difficulties[this.difficulty];
        let stars = '⭐';
        let starCount = 1;
        if (this.moves <= config.starTargets.three) {
            stars = '⭐⭐⭐';
            starCount = 3;
        } else if (this.moves <= config.starTargets.two) {
            stars = '⭐⭐';
            starCount = 2;
        }

        // Save victory to Storage
        if (window.Storage && typeof Storage.saveMemoryWin === 'function') {
            Storage.saveMemoryWin(this.difficulty, this.moves);
        }

        // Audio celebration
        if (window.SoundManager) {
            SoundManager.playWin();
        }

        // Populate Victory Dialog
        const diffName = this.difficulty.charAt(0).toUpperCase() + this.difficulty.slice(1);
        const formattedTime = this.formatTime(this.timerSeconds);

        if (this.elements.winMsg) {
            this.elements.winMsg.innerHTML = `
                Completed <strong>${diffName}</strong> in <strong>${this.moves}</strong> moves!
                <br>Elapsed Time: <strong>${formattedTime}</strong>
            `;
        }
        if (this.elements.winStars) {
            this.elements.winStars.textContent = stars;
            this.elements.winStars.setAttribute('aria-label', `${starCount} out of 3 stars`);
        }

        this.loadBestMoves();

        if (this.elements.winOverlay) {
            this.elements.winOverlay.classList.remove('hidden');
        }
    },

    // ------------------------------------------------------------------------
    // DOM Board Rendering
    // ------------------------------------------------------------------------
    renderBoard() {
        if (!this.elements.board) return;

        const config = this.difficulties[this.difficulty];
        this.elements.board.style.setProperty('--memory-cols', config.cols);
        this.elements.board.setAttribute('data-difficulty', this.difficulty);

        let html = '';
        this.cards.forEach((card, idx) => {
            const flippedClass = card.isFlipped || card.isMatched ? 'flipped' : '';
            const matchedClass = card.isMatched ? 'matched' : '';
            const isPressed = card.isFlipped || card.isMatched ? 'true' : 'false';

            html += `
                <div class="memory-card ${flippedClass} ${matchedClass}" 
                     data-card-index="${idx}" 
                     role="button" 
                     tabindex="0" 
                     aria-pressed="${isPressed}"
                     aria-label="Card ${idx + 1}: ${card.isMatched ? card.name : 'Hidden'}">
                    <div class="memory-card-inner">
                        <div class="memory-card-face memory-card-front" aria-hidden="true">
                            <span class="card-back-icon">🎴</span>
                        </div>
                        <div class="memory-card-face memory-card-back" aria-hidden="true">
                            <span class="glyph-icon">${card.icon}</span>
                            <span class="glyph-label">${card.name}</span>
                        </div>
                    </div>
                </div>
            `;
        });

        this.elements.board.innerHTML = html;
    },

    // ------------------------------------------------------------------------
    // Spatial Keyboard Grid Navigation
    // ------------------------------------------------------------------------
    navigateGrid(currentIdx, key) {
        const config = this.difficulties[this.difficulty];
        const cols = config.cols;
        const total = this.cards.length;
        let targetIdx = currentIdx;

        switch (key) {
            case 'ArrowRight':
                targetIdx = (currentIdx + 1) % total;
                break;
            case 'ArrowLeft':
                targetIdx = (currentIdx - 1 + total) % total;
                break;
            case 'ArrowDown':
                targetIdx = currentIdx + cols;
                if (targetIdx >= total) targetIdx = targetIdx % cols;
                break;
            case 'ArrowUp':
                targetIdx = currentIdx - cols;
                if (targetIdx < 0) {
                    const remainder = currentIdx % cols;
                    const maxRows = Math.floor(total / cols);
                    targetIdx = (maxRows - 1) * cols + remainder;
                    if (targetIdx >= total) targetIdx -= cols;
                }
                break;
            default:
                return;
        }

        const targetEl = this.elements.board.querySelector(`[data-card-index="${targetIdx}"]`);
        if (targetEl) {
            targetEl.focus();
        }
    },

    // ------------------------------------------------------------------------
    // Event Binding
    // ------------------------------------------------------------------------
    bindEvents() {
        // Lifecycle event listeners via EventBus (navigation and modals)
        if (window.EventBus) {
            // Automatically resume when navigating back to memory view, or pause when leaving
            EventBus.on('view:change', (data) => {
                if (data && data.to === 'memory') {
                    if (this.hasWon || this.isCompleted) {
                        this.newGame(this.difficulty, false);
                    } else {
                        this.resume();
                    }
                } else if (data && data.from === 'memory') {
                    this.pause();
                    if (this.hasWon) {
                        this.isCompleted = true;
                    }
                }
            });

            // Automatically resume timer when modal dialogs close while in memory view
            EventBus.on('modal:close', () => {
                if (this.elements.view && !this.elements.view.classList.contains('hidden')) {
                    const isWinOpen = this.elements.winOverlay && !this.elements.winOverlay.classList.contains('hidden');
                    if (!isWinOpen) {
                        this.resume();
                    }
                }
            });
        }

        // Board Card Clicks & Touches (Event Delegation)
        if (this.elements.board) {
            this.elements.board.addEventListener('click', (e) => {
                const cardEl = e.target.closest('.memory-card');
                if (!cardEl) return;
                const index = parseInt(cardEl.dataset.cardIndex, 10);
                if (!isNaN(index)) {
                    this.flipCard(index);
                }
            });

            // Keyboard navigation on grid
            this.elements.board.addEventListener('keydown', (e) => {
                const cardEl = e.target.closest('.memory-card');
                if (!cardEl) return;
                const index = parseInt(cardEl.dataset.cardIndex, 10);

                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.flipCard(index);
                } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
                    e.preventDefault();
                    this.navigateGrid(index, e.key);
                }
            });
        }

        // Difficulty Toggle Buttons
        const diffButtons = [
            { btn: this.elements.diffEasyBtn, diff: 'easy' },
            { btn: this.elements.diffMediumBtn, diff: 'medium' },
            { btn: this.elements.diffHardBtn, diff: 'hard' }
        ];

        diffButtons.forEach(({ btn, diff }) => {
            if (btn) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (this.difficulty === diff) return;

                    if (this.moves > 0 && !this.hasWon && window.App) {
                        App.showConfirmModal(
                            'Switch Difficulty Mode?',
                            `Switching to ${diff.toUpperCase()} will end your current progress. Do you wish to continue?`,
                            () => {
                                this.newGame(diff, true);
                            }
                        );
                    } else {
                        this.newGame(diff, true);
                    }
                });
            }
        });

        // Restart Match Button (Same Card Positions)
        if (this.elements.restartBtn) {
            this.elements.restartBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.restartMatch(true);
            });
        }

        // New Shuffle Button (Freshly Shuffled Deck)
        if (this.elements.shuffleBtn) {
            this.elements.shuffleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.newGame(this.difficulty, true);
            });
        }

        // Victory Overlay Play Again Button
        if (this.elements.winPlayAgainBtn) {
            this.elements.winPlayAgainBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.newGame(this.difficulty, true);
            });
        }
    }
};

// Global export for integration
window.MemoryGame = MemoryGame;
