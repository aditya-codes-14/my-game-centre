/**
 * MY GAME CENTRE - Core Application Controller
 * Handles SPA navigation, modal dialogs, audio toggle, and game lifecycle management.
 */

const GameManager = {
    games: new Map(),
    activeGame: null,

    register(game) {
        if (!game || !game.id) return;
        this.games.set(game.id, game);
    },

    get(id) {
        return this.games.get(id) || null;
    },

    setActiveGame(id) {
        // Suspend previous game cleanly if changing view
        if (this.activeGame && this.activeGame.id !== id) {
            if (typeof this.activeGame.cleanup === 'function') {
                this.activeGame.cleanup();
            } else if (typeof this.activeGame.pause === 'function') {
                this.activeGame.pause();
            }
        }
        this.activeGame = this.games.get(id) || null;
    },

    getActiveGame() {
        return this.activeGame;
    },

    pauseActive() {
        if (this.activeGame && typeof this.activeGame.pause === 'function') {
            if (typeof this.activeGame.isActive === 'function') {
                if (this.activeGame.isActive()) {
                    this.activeGame.pause();
                }
            } else {
                this.activeGame.pause();
            }
        }
    },

    resumeActive() {
        if (this.activeGame && typeof this.activeGame.resume === 'function') {
            if (typeof this.activeGame.isActive === 'function' && typeof this.activeGame.isPaused === 'function') {
                if (this.activeGame.isActive() && this.activeGame.isPaused()) {
                    this.activeGame.resume();
                }
            } else {
                this.activeGame.resume();
            }
        }
    }
};

const App = {
    initialized: false,
    currentView: 'home',
    confirmCallback: null,
    cancelCallback: null,

    // Cached elements
    elements: {},

    init() {
        if (this.initialized) return;
        this.initialized = true;

        this.cacheElements();
        this.bindEvents();
        this.updateSoundButtonUI();

        // Register all available games with GameManager
        GameManager.register(TicTacToe);
        GameManager.register(SnakeGame);
        GameManager.register(RPS);
        GameManager.register(Game2048);
        GameManager.register(MemoryGame);
        if (typeof QuizGame !== 'undefined') {
            GameManager.register(QuizGame);
        }
        if (typeof TypingGame !== 'undefined') {
            GameManager.register(TypingGame);
        }
        if (typeof SudokuGame !== 'undefined') {
            GameManager.register(SudokuGame);
        }
        if (typeof RacingGame !== 'undefined') {
            GameManager.register(RacingGame);
        }

        // Initialize games
        TicTacToe.init();
        SnakeGame.init();
        RPS.init();
        Game2048.init();
        MemoryGame.init();
        if (typeof QuizGame !== 'undefined' && typeof QuizGame.init === 'function') {
            QuizGame.init();
        }
        if (typeof TypingGame !== 'undefined' && typeof TypingGame.init === 'function') {
            TypingGame.init();
        }
        if (typeof SudokuGame !== 'undefined' && typeof SudokuGame.init === 'function') {
            SudokuGame.init();
        }
        if (typeof RacingGame !== 'undefined' && typeof RacingGame.init === 'function') {
            RacingGame.init();
        }

        // Handle initial URL hash or default to home
        const initialHash = window.location.hash.replace('#', '');
        if (['tictactoe', 'snake', 'rps', '2048', 'memory', 'quiz', 'typing', 'sudoku', 'racing'].includes(initialHash)) {
            this.navigateTo(initialHash, false);
        } else {
            this.navigateTo('home', false);
        }
    },

    cacheElements() {
        this.elements = {
            views: {
                home: document.getElementById('view-home'),
                tictactoe: document.getElementById('view-tictactoe'),
                snake: document.getElementById('view-snake'),
                rps: document.getElementById('view-rps'),
                '2048': document.getElementById('view-2048'),
                memory: document.getElementById('view-memory'),
                quiz: document.getElementById('view-quiz'),
                typing: document.getElementById('view-typing'),
                sudoku: document.getElementById('view-sudoku'),
                racing: document.getElementById('view-racing')
            },
            navLinks: document.querySelectorAll('.nav-link[data-view]'),
            navGamesBtn: document.getElementById('nav-games-btn'),
            gamesDropdown: document.getElementById('games-dropdown'),
            soundToggleBtn: document.getElementById('sound-toggle-btn'),
            statsBtn: document.getElementById('stats-modal-btn'),
            
            // Confirm Modal
            confirmModal: document.getElementById('modal-confirm'),
            confirmTitle: document.getElementById('confirm-title'),
            confirmMessage: document.getElementById('confirm-message'),
            confirmOkBtn: document.getElementById('confirm-btn-ok'),
            confirmCancelBtn: document.getElementById('confirm-btn-cancel'),

            // Rules Modal
            rulesModal: document.getElementById('modal-rules'),
            rulesTitle: document.getElementById('rules-title'),
            rulesContent: document.getElementById('rules-content'),
            rulesCloseBtn: document.getElementById('rules-close-btn'),

            // Stats Modal
            statsModal: document.getElementById('modal-stats'),
            statsContent: document.getElementById('stats-content'),
            statsCloseBtn: document.getElementById('stats-close-btn'),
            statsResetAllBtn: document.getElementById('stats-reset-all-btn'),

            // Toast
            toast: document.getElementById('toast-notification')
        };
    },

    bindEvents() {
        // Navigation clicks
        this.elements.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const view = link.dataset.view;
                // Confirm leave if user is in an active Quiz, Sudoku, or Racing game
                if (this.currentView === 'quiz' && view === 'home' && window.QuizGame && typeof QuizGame.isActive === 'function' && QuizGame.isActive()) {
                    QuizGame.confirmLeave();
                    return;
                }
                if (this.currentView === 'sudoku' && view === 'home' && window.SudokuGame && typeof SudokuGame.isActive === 'function' && SudokuGame.isActive()) {
                    SudokuGame.confirmLeave();
                    return;
                }
                if (this.currentView === 'racing' && view === 'home' && window.RacingGame && typeof RacingGame.isActive === 'function' && RacingGame.isActive()) {
                    RacingGame.confirmLeave();
                    return;
                }
                this.navigateTo(view);
            });
        });

        // Games Catalog Dropdown button
        if (this.elements.navGamesBtn) {
            this.elements.navGamesBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleGamesDropdown();
            });
        }

        // Close Games dropdown when clicking anywhere outside
        document.addEventListener('click', (e) => {
            if (!this.elements.gamesDropdown || this.elements.gamesDropdown.classList.contains('hidden')) return;
            if (this.elements.navGamesBtn && this.elements.navGamesBtn.contains(e.target)) return;
            if (this.elements.gamesDropdown.contains(e.target)) return;
            this.toggleGamesDropdown(true);
        });

        // Upcoming game cards / dropdown items click feedback
        document.querySelectorAll('[data-upcoming-game]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const gameNames = {
                    '2048': '2048',
                    'quiz': 'Quiz Game',
                    'typing': 'Typing Speed Test',
                    'sudoku': 'Sudoku',
                    'memory': 'Memory Match',
                    'racing': 'Car Racing'
                };
                const name = gameNames[btn.dataset.upcomingGame] || 'Game';
                this.showToast(`${name} is preparing for launch in the next milestone!`);
                this.toggleGamesDropdown(true);
                SoundManager.playClick();
            });
        });

        // Homepage Game Card Play buttons
        document.querySelectorAll('.game-card [data-play-game]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const game = btn.dataset.playGame;
                this.navigateTo(game);
            });
        });

        // "Home" button inside all games
        document.querySelectorAll('.btn-home-nav').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                // Confirm leave if user is in an active Quiz, Sudoku, or Racing game
                if (this.currentView === 'quiz' && window.QuizGame && typeof QuizGame.isActive === 'function' && QuizGame.isActive()) {
                    QuizGame.confirmLeave();
                    return;
                }
                if (this.currentView === 'sudoku' && window.SudokuGame && typeof SudokuGame.isActive === 'function' && SudokuGame.isActive()) {
                    SudokuGame.confirmLeave();
                    return;
                }
                if (this.currentView === 'racing' && window.RacingGame && typeof RacingGame.isActive === 'function' && RacingGame.isActive()) {
                    RacingGame.confirmLeave();
                    return;
                }
                this.navigateTo('home');
            });
        });

        // "How to Play" buttons inside games
        document.querySelectorAll('[data-rules-for]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const gameKey = btn.dataset.rulesFor;
                this.showRulesModal(gameKey);
            });
        });

        // Sound toggle
        this.elements.soundToggleBtn.addEventListener('click', () => {
            const enabled = SoundManager.toggleSound();
            this.updateSoundButtonUI();
            this.showToast(enabled ? 'Sound Effects Enabled' : 'Sound Effects Muted');
        });

        // Stats button
        this.elements.statsBtn.addEventListener('click', () => {
            this.showStatsModal();
        });

        // Confirm modal buttons
        this.elements.confirmOkBtn.addEventListener('click', () => {
            if (this.confirmCallback) {
                this.confirmCallback();
            }
            this.hideConfirmModal();
        });

        this.elements.confirmCancelBtn.addEventListener('click', () => {
            if (this.cancelCallback) {
                this.cancelCallback();
            }
            this.hideConfirmModal();
            SoundManager.playClick();
        });

        // Close on modal backdrop click
        [this.elements.confirmModal, this.elements.rulesModal, this.elements.statsModal].forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    if (modal === this.elements.confirmModal) {
                        if (this.cancelCallback) {
                            this.cancelCallback();
                        }
                        this.hideConfirmModal();
                    } else {
                        modal.classList.add('hidden');
                        SoundManager.playClick();
                        if (window.EventBus) {
                            const modalId = modal === this.elements.rulesModal ? 'rules' : 'stats';
                            EventBus.emit('modal:close', { modalId });
                        }
                    }
                }
            });
        });

        // Rules modal close
        this.elements.rulesCloseBtn.addEventListener('click', () => {
            this.elements.rulesModal.classList.add('hidden');
            SoundManager.playClick();
            if (window.EventBus) {
                EventBus.emit('modal:close', { modalId: 'rules' });
            }
        });

        // Stats modal close
        this.elements.statsCloseBtn.addEventListener('click', () => {
            this.elements.statsModal.classList.add('hidden');
            SoundManager.playClick();
            if (window.EventBus) {
                EventBus.emit('modal:close', { modalId: 'stats' });
            }
        });

        // Reset all stats
        this.elements.statsResetAllBtn.addEventListener('click', () => {
            this.showConfirmModal(
                'Reset All Website Statistics?',
                'This will erase all recorded wins, losses, draws, and high scores across all games including 2048.',
                () => {
                    Storage.resetAllStats();
                    TicTacToe.loadScores();
                    SnakeGame.loadHighScore();
                    RPS.loadScores();
                    if (window.Game2048 && typeof Game2048.loadHighScore === 'function') {
                        Game2048.loadHighScore();
                    }
                    if (window.MemoryGame && typeof MemoryGame.loadBestMoves === 'function') {
                        MemoryGame.loadBestMoves();
                    }
                    if (window.QuizGame && typeof QuizGame.loadStats === 'function') {
                        QuizGame.loadStats();
                    }
                    if (window.TypingGame && typeof TypingGame.loadStats === 'function') {
                        TypingGame.loadStats();
                    }
                    if (window.SudokuGame && typeof SudokuGame.loadStats === 'function') {
                        SudokuGame.loadStats();
                    }
                    if (window.RacingGame && typeof RacingGame.loadStats === 'function') {
                        RacingGame.loadStats();
                    }
                    this.renderStatsContent();
                    SoundManager.playClick();
                    this.showToast('All gaming statistics have been reset.');
                }
            );
        });

        // Close modals with Escape key
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (this.cancelCallback) {
                    this.cancelCallback();
                }
                const anyOpen = !this.elements.confirmModal.classList.contains('hidden') ||
                                !this.elements.rulesModal.classList.contains('hidden') ||
                                !this.elements.statsModal.classList.contains('hidden');
                this.hideConfirmModal();
                this.elements.rulesModal.classList.add('hidden');
                this.elements.statsModal.classList.add('hidden');
                if (this.elements.gamesDropdown && !this.elements.gamesDropdown.classList.contains('hidden')) {
                    this.toggleGamesDropdown(true);
                }
                if (anyOpen && window.EventBus) {
                    EventBus.emit('modal:close', { modalId: 'all' });
                }
            }
        });

        // Handle browser Back / Forward buttons
        window.addEventListener('popstate', (e) => {
            const view = (e.state && e.state.view) || 'home';
            this.navigateTo(view, false);
        });
    },

    navigateTo(viewName, pushHistory = true) {
        if (!this.elements.views[viewName]) {
            viewName = 'home';
        }

        // Close games catalog dropdown if open
        this.toggleGamesDropdown(true);

        const previousView = this.currentView;

        // Switch active game via GameManager (cleans up previous game cleanly)
        GameManager.setActiveGame(viewName);

        this.currentView = viewName;

        // Toggle active views
        Object.keys(this.elements.views).forEach(key => {
            const viewEl = this.elements.views[key];
            if (key === viewName) {
                viewEl.classList.remove('hidden');
                viewEl.classList.add('active');
            } else {
                viewEl.classList.add('hidden');
                viewEl.classList.remove('active');
            }
        });

        // Update active nav links
        this.elements.navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.view === viewName);
        });

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Update history
        if (pushHistory) {
            history.pushState({ view: viewName }, '', viewName === 'home' ? '#' : `#${viewName}`);
        }

        if (window.EventBus) {
            EventBus.emit('view:change', { from: previousView, to: viewName });
        }

        SoundManager.playClick();
    },

    updateSoundButtonUI() {
        const isEnabled = SoundManager.isEnabled();
        this.elements.soundToggleBtn.setAttribute('aria-label', isEnabled ? 'Mute Sound' : 'Enable Sound');
        this.elements.soundToggleBtn.innerHTML = isEnabled 
            ? `<span class="icon">🔊</span><span class="btn-text">Sound: ON</span>`
            : `<span class="icon">🔇</span><span class="btn-text">Sound: OFF</span>`;
        this.elements.soundToggleBtn.classList.toggle('muted', !isEnabled);
    },

    toggleGamesDropdown(forceClose = false) {
        if (!this.elements.gamesDropdown || !this.elements.navGamesBtn) return;
        const isCurrentlyOpen = !this.elements.gamesDropdown.classList.contains('hidden');
        const shouldOpen = forceClose ? false : !isCurrentlyOpen;
        this.elements.gamesDropdown.classList.toggle('hidden', !shouldOpen);
        this.elements.navGamesBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    },

    showConfirmModal(title, message, onConfirm, onCancel = null, confirmText = 'Confirm', cancelText = 'Cancel') {
        GameManager.pauseActive();
        if (window.EventBus) {
            EventBus.emit('modal:open', { modalId: 'confirm' });
        }
        this.confirmCallback = onConfirm;
        this.cancelCallback = onCancel;
        this.elements.confirmTitle.textContent = title;
        this.elements.confirmMessage.textContent = message;
        if (this.elements.confirmOkBtn) {
            this.elements.confirmOkBtn.textContent = confirmText;
        }
        if (this.elements.confirmCancelBtn) {
            this.elements.confirmCancelBtn.textContent = cancelText;
        }
        this.elements.confirmModal.classList.remove('hidden');
    },

    hideConfirmModal() {
        this.confirmCallback = null;
        this.cancelCallback = null;
        if (this.elements.confirmOkBtn) {
            this.elements.confirmOkBtn.textContent = 'Confirm';
        }
        if (this.elements.confirmCancelBtn) {
            this.elements.confirmCancelBtn.textContent = 'Cancel';
        }
        this.elements.confirmModal.classList.add('hidden');
        if (window.EventBus) {
            EventBus.emit('modal:close', { modalId: 'confirm' });
        }
    },

    showRulesModal(gameKey) {
        GameManager.pauseActive();
        if (window.EventBus) {
            EventBus.emit('modal:open', { modalId: 'rules', gameKey });
        }
        SoundManager.playClick();
        let title = '';
        let html = '';

        if (gameKey === 'tictactoe') {
            title = 'How to Play: Advanced Tic-Tac-Toe';
            html = `
                <div class="rules-block">
                    <h4>🎯 Objective</h4>
                    <p>Connect consecutive matching symbols in a straight line horizontally, vertically, or diagonally.</p>
                </div>
                <div class="rules-block">
                    <h4>📏 Board Sizes & Winning Conditions</h4>
                    <ul>
                        <li><strong>3×3 Board:</strong> Connect 3 symbols in a row.</li>
                        <li><strong>4×4 Board:</strong> Connect 4 symbols in a row.</li>
                        <li><strong>5×5 Board:</strong> Connect 5 symbols in a row.</li>
                        <li><strong>6×6 to 8×8 Boards:</strong> Connect N symbols in a row (or choose Custom).</li>
                        <li><strong>Custom Board:</strong> Choose dimensions from 3×3 up to 10×10 and adjust your winning condition length!</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>🕹️ Modes</h4>
                    <ul>
                        <li><strong>vs Computer:</strong> Challenge our smart AI engine!</li>
                        <li><strong>Two Players:</strong> Play together on the same screen (Player 1 = X, Player 2 = O).</li>
                    </ul>
                </div>
            `;
        } else if (gameKey === 'snake') {
            title = 'How to Play: Snake';
            html = `
                <div class="rules-block">
                    <h4>🎯 Objective</h4>
                    <p>Control the hungry cyber-snake, eat neon apples, grow longer, and set the highest score without crashing!</p>
                </div>
                <div class="rules-block">
                    <h4>⌨️ Controls</h4>
                    <ul>
                        <li><strong>Keyboard:</strong> Arrow Keys or WASD to change direction.</li>
                        <li><strong>Spacebar:</strong> Pause / Resume or Start match.</li>
                        <li><strong>Touch / Mobile:</strong> On-screen D-Pad buttons or direct swipe gestures across the canvas.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>🍎 Scoring & Difficulty</h4>
                    <ul>
                        <li><strong>Red Apple:</strong> +10 points & snake grows by 1 segment.</li>
                        <li><strong>Golden Diamond Star:</strong> Spawns every 5 food items! Worth +30 points before it expires.</li>
                        <li><strong>Speed:</strong> Game speed gradually increases as your score climbs!</li>
                        <li><strong>Game Over:</strong> Colliding with the canvas walls or your own body ends the round.</li>
                    </ul>
                </div>
            `;
        } else if (gameKey === 'rps') {
            title = 'How to Play: Rock Paper Scissors';
            html = `
                <div class="rules-block">
                    <h4>🎯 Rules of Engagement</h4>
                    <ul>
                        <li>✊ <strong>Rock</strong> crushes ✌️ <strong>Scissors</strong></li>
                        <li>✌️ <strong>Scissors</strong> cuts ✋ <strong>Paper</strong></li>
                        <li>✋ <strong>Paper</strong> covers ✊ <strong>Rock</strong></li>
                        <li>Identical weapons result in a Draw!</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>👥 Two-Player Pass & Play Flow</h4>
                    <ol>
                        <li>Player 1 chooses Rock, Paper, or Scissors in secret.</li>
                        <li>Player 1's choice is instantly concealed behind the <strong>Pass the Device</strong> screen.</li>
                        <li>Hand the device to Player 2 and tap Continue.</li>
                        <li>Player 2 locks in their choice.</li>
                        <li>Both selections are revealed simultaneously with the round outcome!</li>
                    </ol>
                </div>
            `;
        } else if (gameKey === '2048') {
            title = 'How to Play: 2048 Cyber (5×5 Matrix)';
            html = `
                <div class="rules-block">
                    <h4>🎯 Objective</h4>
                    <p>Slide numbers across the futuristic 5×5 cyber grid. Merge matching numbers to double their value and reach the legendary <strong>2048</strong> tile (and keep going beyond!)</p>
                </div>
                <div class="rules-block">
                    <h4>📏 5×5 Cyber Matrix</h4>
                    <p>Features 25 dynamic cells (expanded beyond classic 4×4) allowing for deeper strategy, bigger merges, and epic scores!</p>
                </div>
                <div class="rules-block">
                    <h4>⌨️ Controls</h4>
                    <ul>
                        <li><strong>Desktop:</strong> Arrow Keys (↑, ↓, ←, →) or WASD.</li>
                        <li><strong>Mobile / Touch:</strong> Swipe in any direction across the 5×5 board.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>⚡ Merging Rules & Scoring</h4>
                    <ul>
                        <li>When two tiles of equal value collide during a slide, they merge into one tile with their combined sum (2+2=4, 4+4=8, etc.).</li>
                        <li>Each tile can merge only once per move.</li>
                        <li>After every valid slide, a new tile (90% chance of 2, 10% chance of 4) spawns in a vacant cell.</li>
                        <li>Merged values are added directly to your current score.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>↩️ Strategy & Undo</h4>
                    <ul>
                        <li>Use the <strong>Undo Move</strong> button to roll back an accidental slide (one-move undo).</li>
                        <li>Keep your highest-value tiles safely positioned in a corner or along the perimeter!</li>
                    </ul>
                </div>
            `;
        } else if (gameKey === 'memory') {
            title = 'How to Play: Memory Match';
            html = `
                <div class="rules-block">
                    <h4>🎯 Objective</h4>
                    <p>Flip and match pairs of glowing cyber glyphs across the matrix in the fewest moves and fastest time!</p>
                </div>
                <div class="rules-block">
                    <h4>🎴 Flipping &amp; Matching</h4>
                    <ul>
                        <li>Click, tap, or press <strong>Space / Enter</strong> on any face-down card to flip it over.</li>
                        <li>Flip a second card to reveal its symbol.</li>
                        <li><strong>Match:</strong> If the glyphs match, they stay locked face-up permanently.</li>
                        <li><strong>Mismatch:</strong> If they differ, both cards flip back face-down after a brief moment.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>⚙️ Difficulty Modes</h4>
                    <ul>
                        <li><strong>Easy:</strong> 12 Cards (6 Pairs) | 4 Columns</li>
                        <li><strong>Medium:</strong> 16 Cards (8 Pairs) | 4 Columns</li>
                        <li><strong>Hard:</strong> 24 Cards (12 Pairs) | 6 Columns (4 on Mobile)</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>⭐ Star Rating System</h4>
                    <ul>
                        <li>⭐⭐⭐ <strong>3 Stars:</strong> Flawless recall (Easy ≤ 10, Medium ≤ 16, Hard ≤ 28 moves).</li>
                        <li>⭐⭐ <strong>2 Stars:</strong> Within 1.5× the target moves.</li>
                        <li>⭐ <strong>1 Star:</strong> Standard completion.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>⌨️ Accessibility Controls</h4>
                    <ul>
                        <li><strong>Arrow Keys:</strong> Move focus through the card grid.</li>
                        <li><strong>Spacebar / Enter:</strong> Flip the focused card.</li>
                    </ul>
                </div>
            `;
        } else if (gameKey === 'quiz') {
            title = 'How to Play: Cyber Trivia Challenge';
            html = `
                <div class="rules-block">
                    <h4>🎯 Objective</h4>
                    <p>Test your knowledge across 6 categories, maintain answer streaks, beat the countdown timer, and achieve the highest knowledge rank!</p>
                </div>
                <div class="rules-block">
                    <h4>⚙️ Category &amp; Difficulty Setup</h4>
                    <ul>
                        <li>Choose <strong>All Categories</strong> (300 questions) or specialize in any of the 6 disciplines: General Knowledge, Science, Technology, Computer Programming, Sports, or Mathematics.</li>
                        <li><strong>Easy:</strong> 20 seconds per question | 100 base points.</li>
                        <li><strong>Medium:</strong> 15 seconds per question | 150 base points.</li>
                        <li><strong>Hard:</strong> 10 seconds per question | 200 base points.</li>
                        <li>Each round consists of exactly <strong>10 randomized questions</strong> with four answer options.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>⚡ Scoring &amp; Streak Multipliers</h4>
                    <ul>
                        <li>Each question awards base points plus <strong>10 bonus points per remaining second</strong>.</li>
                        <li>Consecutive correct answers build your streak and unlock multipliers:
                            <ul>
                                <li>1–2 correct answers: <strong>1.0×</strong> multiplier</li>
                                <li>3–4 correct answers: <strong>1.2×</strong> multiplier</li>
                                <li>5+ correct answers: <strong>1.5×</strong> multiplier</li>
                            </ul>
                        </li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>⏱️ Timers &amp; Explanations</h4>
                    <ul>
                        <li>An audible warning tick alerts you in the <strong>final 5 seconds</strong>.</li>
                        <li>If the timer reaches 0, the question counts as incorrect and the correct answer is revealed.</li>
                        <li>Every answered question provides an instant factual explanation.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>⌨️ Keyboard Shortcuts</h4>
                    <ul>
                        <li>Press number keys <strong>1, 2, 3, 4</strong> or letters <strong>A, B, C, D</strong> to select answer options rapidly.</li>
                    </ul>
                </div>
            `;
        } else if (gameKey === 'typing') {
            title = 'How to Play: Typing Speed Test';
            html = `
                <div class="rules-block">
                    <h4>🎯 Objective</h4>
                    <p>Test your typing speed and precision under cyber pressure! Type the target passage as quickly and accurately as possible before time runs out.</p>
                </div>
                <div class="rules-block">
                    <h4>⚙️ Modes &amp; Difficulty Tiers</h4>
                    <ul>
                        <li><strong>Duration:</strong> Choose <strong>30 Seconds</strong> (Sprint mode) or <strong>60 Seconds</strong> (Standard benchmark).</li>
                        <li><strong>Easy:</strong> High-frequency words, smooth rhythm, lowercase, and simple punctuation.</li>
                        <li><strong>Medium:</strong> Cyberpunk narrative, tech history, mixed case, commas, hyphens, and quotes.</li>
                        <li><strong>Hard:</strong> Real programming code, async handlers, shell commands, regex, and symbols.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>⏱️ Timer Behavior</h4>
                    <ul>
                        <li>The timer begins <strong>on your very first typed character</strong>, not when the passage is displayed. Take your time to read before typing!</li>
                        <li>If you complete the entire passage before time runs out, the test finishes immediately.</li>
                        <li>Audible warning ticks alert you in the <strong>final 5 seconds</strong>.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>🎯 Accuracy &amp; Keystroke Tracking</h4>
                    <ul>
                        <li>Every typed character counts toward your total keystrokes.</li>
                        <li>Mistyped characters are highlighted in red and permanently count in your accuracy calculation.</li>
                        <li>Using <strong>Backspace</strong> moves your cursor back to correct mistakes, restoring your progress in the passage, but original typos are retained in your accuracy percentage.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>⌨️ Controls &amp; Shortcuts</h4>
                    <ul>
                        <li>Click the text area or type anywhere to focus the input buffer.</li>
                        <li>Press <kbd>Tab</kbd> to quickly restart the current passage.</li>
                        <li>Press <kbd>Escape</kbd> to exit back to the setup screen.</li>
                    </ul>
                </div>
            `;
        } else if (gameKey === 'sudoku') {
            title = 'How to Play: Sudoku';
            html = `
                <div class="rules-block">
                    <h4>🎯 Objective</h4>
                    <p>Fill every cell in the 9×9 grid with digits <strong>1–9</strong> so that every row, every column, and every 3×3 box contains each digit exactly once.</p>
                </div>
                <div class="rules-block">
                    <h4>⚙️ Difficulty Modes &amp; Timer</h4>
                    <ul>
                        <li><strong>Easy, Medium &amp; Hard:</strong> Choose your challenge level at any time; each puzzle guarantees a single unique solution.</li>
                        <li><strong>Stopwatch Timer:</strong> Starts automatically when you place your first digit or note, and pauses cleanly if you pause or open a modal.</li>
                        <li><strong>Mistake Counter:</strong> Wrong entries are highlighted immediately and tracked in the Mistakes counter.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>✏️ Pencil Notes, Hints &amp; Undo</h4>
                    <ul>
                        <li><strong>Pencil Mode (P):</strong> Toggle candidate notes inside empty cells to track possible digits. Placing a final digit automatically clears it from peer pencil notes.</li>
                        <li><strong>Smart Hints (H):</strong> Up to <strong>3 hints</strong> per puzzle reveal the verified digit for the selected cell (or next open cell).</li>
                        <li><strong>Undo (U / Ctrl+Z) &amp; Erase:</strong> Step backward through digits and pencil edits at any time, or press <strong>Backspace / Delete</strong> to clear a cell.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>⌨️ Controls</h4>
                    <ul>
                        <li>Click or tap any cell and use the on-screen <strong>1–9 keypad</strong>, or type digits <strong>1–9</strong> on your keyboard.</li>
                        <li>Use <strong>Arrow Keys</strong> or <strong>WASD</strong> to move across the 9×9 grid.</li>
                    </ul>
                </div>
            `;
        } else if (gameKey === 'racing') {
            title = 'How to Play: Car Racing';
            html = `
                <div class="rules-block">
                    <h4>🎯 Objective</h4>
                    <p>Speed down the 4-lane neon highway, weave safely past slower traffic and cyber barriers, build overtake bonuses, and set new records!</p>
                </div>
                <div class="rules-block">
                    <h4>🏁 Game Modes</h4>
                    <ul>
                        <li><strong>Endless Survival:</strong> Drive as far as possible without crashing as traffic speed and density escalate. Records your highest score.</li>
                        <li><strong>Time Challenge (01:50):</strong> Race against a <strong>1 minute 50 second</strong> countdown to cover the maximum distance! Crashing ends the run early.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>⚡ Scoring &amp; Difficulty</h4>
                    <ul>
                        <li>Your score climbs continuously with <strong>Distance Travelled (m)</strong> plus bonus points for every vehicle safely overtaken (+25 pts, or +35 pts while boosting).</li>
                        <li>Every 250 m increases your <strong>Level</strong>, boosting cruising speed and traffic challenge while keeping at least one safe lane open.</li>
                    </ul>
                </div>
                <div class="rules-block">
                    <h4>⌨️ Keyboard &amp; Touch Controls</h4>
                    <ul>
                        <li><strong>Desktop:</strong> <strong>Left / Right Arrows</strong> or <strong>A / D</strong> to steer, <strong>Up / W</strong> to Turbo Boost, <strong>Down / S</strong> to Brake, and <strong>Space</strong> to Start/Pause/Resume.</li>
                        <li><strong>Mobile / Touch:</strong> Hold the <strong>Steer Left / Right</strong>, <strong>Boost</strong>, and <strong>Brake</strong> buttons below the track, or drag left/right across the highway canvas.</li>
                    </ul>
                </div>
            `;
        }

        this.elements.rulesTitle.textContent = title;
        this.elements.rulesContent.innerHTML = html;
        this.elements.rulesModal.classList.remove('hidden');
    },

    showStatsModal() {
        GameManager.pauseActive();
        if (window.EventBus) {
            EventBus.emit('modal:open', { modalId: 'stats' });
        }
        SoundManager.playClick();
        this.renderStatsContent();
        this.elements.statsModal.classList.remove('hidden');
        if (this.elements.statsContent && typeof this.elements.statsContent.focus === 'function') {
            this.elements.statsContent.focus();
        }
    },

    renderStatsContent() {
        const tttPvc = Storage.getTTTScores('pvc');
        const tttPvp = Storage.getTTTScores('pvp');
        const snakeHigh = Storage.getSnakeHighScore();
        const snakeGames = Storage.getSnakeTotalGames();
        const rpsPvc = Storage.getRPSScores('pvc');
        const rpsPvp = Storage.getRPSScores('pvp');
        const game2048High = Storage.get2048HighScore();
        const game2048Games = Storage.get2048TotalGames();
        const memoryStats = Storage.getMemoryStats();
        const quizStats = Storage.getQuizStats();
        const typingStats = Storage.getTypingStats();
        const sudokuStats = Storage.getSudokuStats();
        const racingStats = Storage.getRacingStats();
        const formatSudokuTime = (secs) => {
            if (secs === null || secs === undefined) return '--';
            const mins = Math.floor(secs / 60);
            const rem = secs % 60;
            return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
        };

        this.elements.statsContent.innerHTML = `
            <div class="stats-card">
                <h3>🎮 Tic-Tac-Toe</h3>
                <div class="stats-row">
                    <span>vs Computer:</span>
                    <strong>${tttPvc.wins} Wins | ${tttPvc.losses} Losses | ${tttPvc.draws} Draws</strong>
                </div>
                <div class="stats-row">
                    <span>Two Players:</span>
                    <strong>P1: ${tttPvp.p1Wins} | P2: ${tttPvp.p2Wins} | Draws: ${tttPvp.draws}</strong>
                </div>
            </div>

            <div class="stats-card">
                <h3>🐍 Snake Arcade</h3>
                <div class="stats-row">
                    <span>All-Time High Score:</span>
                    <strong class="highlight-cyan">${snakeHigh} pts</strong>
                </div>
                <div class="stats-row">
                    <span>Games Played:</span>
                    <strong>${snakeGames}</strong>
                </div>
            </div>

            <div class="stats-card">
                <h3>✂️ Rock Paper Scissors</h3>
                <div class="stats-row">
                    <span>vs Computer:</span>
                    <strong>${rpsPvc.wins} Wins | ${rpsPvc.losses} Losses | ${rpsPvc.draws} Draws</strong>
                </div>
                <div class="stats-row">
                    <span>Two Players:</span>
                    <strong>P1: ${rpsPvp.p1Wins} | P2: ${rpsPvp.p2Wins} | Draws: ${rpsPvp.draws}</strong>
                </div>
            </div>

            <div class="stats-card">
                <h3>2048 Game</h3>
                <div class="stats-row">
                    <span>All-Time High Score:</span>
                    <strong class="highlight-cyan">${game2048High.toLocaleString()} pts</strong>
                </div>
                <div class="stats-row">
                    <span>Games Played:</span>
                    <strong>${game2048Games}</strong>
                </div>
            </div>

            <div class="stats-card">
                <h3>🎴 Memory Match</h3>
                <div class="stats-row">
                    <span>Games Won:</span>
                    <strong class="highlight-cyan">${memoryStats.gamesWon}</strong>
                </div>
                <div class="stats-row">
                    <span>Best Moves (Easy):</span>
                    <strong>${memoryStats.bestMoves && memoryStats.bestMoves.easy !== null ? memoryStats.bestMoves.easy + ' moves' : '--'}</strong>
                </div>
                <div class="stats-row">
                    <span>Best Moves (Medium):</span>
                    <strong>${memoryStats.bestMoves && memoryStats.bestMoves.medium !== null ? memoryStats.bestMoves.medium + ' moves' : '--'}</strong>
                </div>
                <div class="stats-row">
                    <span>Best Moves (Hard):</span>
                    <strong>${memoryStats.bestMoves && memoryStats.bestMoves.hard !== null ? memoryStats.bestMoves.hard + ' moves' : '--'}</strong>
                </div>
            </div>

            <div class="stats-card">
                <h3>Quiz Game</h3>
                <div class="stats-row">
                    <span>All-Time High Score:</span>
                    <strong class="highlight-cyan">${quizStats.highScore.toLocaleString()} pts</strong>
                </div>
                <div class="stats-row">
                    <span>Games Played:</span>
                    <strong>${quizStats.totalGames}</strong>
                </div>
                <div class="stats-row">
                    <span>Total Correct Answers:</span>
                    <strong>${quizStats.totalCorrect}</strong>
                </div>
            </div>

            <div class="stats-card">
                <h3>⌨️ Typing Speed Test</h3>
                <div class="stats-row">
                    <span>Personal Best Speed:</span>
                    <strong class="highlight-cyan">${typingStats.bestWpm || 0} WPM</strong>
                </div>
                <div class="stats-row">
                    <span>Best Accuracy:</span>
                    <strong>${typingStats.bestAccuracy || 0}%</strong>
                </div>
                <div class="stats-row">
                    <span>Tests Completed:</span>
                    <strong>${typingStats.totalTests || 0}</strong>
                </div>
            </div>

            <div class="stats-card">
                <h3>🧩 Sudoku</h3>
                <div class="stats-row">
                    <span>Puzzles Solved:</span>
                    <strong class="highlight-cyan">${sudokuStats.gamesWon || 0}</strong>
                </div>
                <div class="stats-row">
                    <span>Best Time (Easy):</span>
                    <strong>${sudokuStats.bestTimes ? formatSudokuTime(sudokuStats.bestTimes.easy) : '--'}</strong>
                </div>
                <div class="stats-row">
                    <span>Best Time (Medium):</span>
                    <strong>${sudokuStats.bestTimes ? formatSudokuTime(sudokuStats.bestTimes.medium) : '--'}</strong>
                </div>
                <div class="stats-row">
                    <span>Best Time (Hard):</span>
                    <strong>${sudokuStats.bestTimes ? formatSudokuTime(sudokuStats.bestTimes.hard) : '--'}</strong>
                </div>
            </div>

            <div class="stats-card">
                <h3>🏎️ Car Racing</h3>
                <div class="stats-row">
                    <span>Endless High Score:</span>
                    <strong class="highlight-cyan">${(racingStats.endlessHighScore || 0).toLocaleString()} pts</strong>
                </div>
                <div class="stats-row">
                    <span>Time Challenge Best Dist:</span>
                    <strong>${(racingStats.challengeBestDistance || 0).toLocaleString()} m</strong>
                </div>
                <div class="stats-row">
                    <span>Total Races:</span>
                    <strong>${racingStats.totalRaces || 0}</strong>
                </div>
            </div>
        `;
    },

    showToast(message) {
        const toast = this.elements.toast;
        toast.textContent = message;
        toast.classList.remove('hidden');
        toast.classList.add('visible');

        setTimeout(() => {
            toast.classList.remove('visible');
            setTimeout(() => toast.classList.add('hidden'), 300);
        }, 2200);
    }
};

// Expose to window for global access
window.EventBus = EventBus;
window.GameManager = GameManager;
window.Storage = Storage;
window.SoundManager = SoundManager;
window.TicTacToe = TicTacToe;
window.SnakeGame = SnakeGame;
window.RPS = RPS;
window.Game2048 = Game2048;
window.MemoryGame = MemoryGame;
if (typeof QuizGame !== 'undefined') {
    window.QuizGame = QuizGame;
}
if (typeof TypingGame !== 'undefined') {
    window.TypingGame = TypingGame;
}
if (typeof SudokuGame !== 'undefined') {
    window.SudokuGame = SudokuGame;
}
if (typeof RacingGame !== 'undefined') {
    window.RacingGame = RacingGame;
}
window.App = App;

// Start application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
