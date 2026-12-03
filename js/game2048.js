/**
 * MY GAME CENTRE - Game 4: 2048 Cyber (5×5 Matrix)
 * Dynamic 5×5 grid (25 cells) number puzzle with keyboard & mobile swipe controls,
 * score tracking, one-move undo, sound effects, and win/game over detection.
 */

const Game2048 = {
    id: '2048',
    name: '2048 Cyber',
    size: 5, // STRICTLY 5x5 Grid (25 Cells)
    initialized: false,

    // Game state
    board: [], // 5x5 2D array [row][col]
    score: 0,
    bestScore: 0,
    highestTile: 2,
    hasWon: false,
    keepPlaying: false,
    isGameOver: false,
    isRunning: false,
    isPausedState: false,

    // One-move undo state
    undoState: null,

    // Newly spawned tile position for animation
    newTilePos: null,
    // Set of merged tile coordinate strings "r,c" for merge animation
    mergedTiles: new Set(),

    // Input cooldown to prevent accidental key spamming
    lastMoveTime: 0,
    moveCooldown: 100, // ms

    // Touch gesture tracking
    touchStartX: 0,
    touchStartY: 0,
    touchStartTime: 0,

    // DOM Elements cache
    elements: {},

    // ------------------------------------------------------------------------
    // Standard GameManager Lifecycle Interface
    // ------------------------------------------------------------------------
    init() {
        if (this.initialized) return;
        this.cacheElements();
        this.loadHighScore();
        this.bindEvents();
        this.newGame(false);
        this.initialized = true;
    },

    start(options = {}) {
        this.isRunning = true;
        this.isPausedState = false;
        if (!this.board || this.board.length === 0 || this.isGameOver) {
            this.newGame(false);
        } else {
            this.render();
        }
    },

    pause() {
        this.isPausedState = true;
    },

    resume() {
        if (this.isGameOver) return;
        this.isPausedState = false;
        this.updateScoreUI();
        this.updateUndoButtonUI();
        this.render();
    },

    reset(playSound = true) {
        this.newGame(playSound);
    },

    cleanup() {
        this.isPausedState = true;
        this.hideOverlays();
    },

    isActive() {
        return Boolean(this.isRunning);
    },

    isPaused() {
        return Boolean(this.isPausedState);
    },

    // ------------------------------------------------------------------------
    // Cache Elements
    // ------------------------------------------------------------------------
    cacheElements() {
        this.elements = {
            view: document.getElementById('view-2048'),
            board: document.getElementById('game2048-board'),
            scoreVal: document.getElementById('game2048-score'),
            bestVal: document.getElementById('game2048-best'),
            highestVal: document.getElementById('game2048-highest'),
            undoBtn: document.getElementById('game2048-undo-btn'),
            restartBtn: document.getElementById('game2048-restart-btn'),
            winOverlay: document.getElementById('game2048-win-overlay'),
            winRestartBtn: document.getElementById('game2048-win-restart-btn'),
            keepGoingBtn: document.getElementById('game2048-keep-going-btn'),
            gameOverOverlay: document.getElementById('game2048-gameover-overlay'),
            gameOverMsg: document.getElementById('game2048-gameover-msg'),
            gameOverRestartBtn: document.getElementById('game2048-gameover-restart-btn')
        };
    },

    // ------------------------------------------------------------------------
    // High Score Handling
    // ------------------------------------------------------------------------
    loadHighScore() {
        if (window.Storage && typeof Storage.get2048HighScore === 'function') {
            this.bestScore = Storage.get2048HighScore() || 0;
        } else {
            this.bestScore = 0;
        }
        if (this.elements.bestVal) {
            this.elements.bestVal.textContent = this.bestScore.toLocaleString();
        }
    },

    saveHighScore() {
        if (this.score > this.bestScore) {
            this.bestScore = this.score;
            if (window.Storage && typeof Storage.save2048HighScore === 'function') {
                Storage.save2048HighScore(this.bestScore);
            }
            if (this.elements.bestVal) {
                this.elements.bestVal.textContent = this.bestScore.toLocaleString();
            }
        }
    },

    // ------------------------------------------------------------------------
    // Game Initialization & Reset
    // ------------------------------------------------------------------------
    newGame(playSound = true) {
        // Initialize empty 5x5 board
        this.board = [];
        for (let r = 0; r < this.size; r++) {
            const row = [];
            for (let c = 0; c < this.size; c++) {
                row.push(0);
            }
            this.board.push(row);
        }

        this.score = 0;
        this.highestTile = 2;
        this.hasWon = false;
        this.keepPlaying = false;
        this.isGameOver = false;
        this.isRunning = true;
        this.isPausedState = false;
        this.undoState = null;
        this.newTilePos = null;
        this.mergedTiles.clear();

        this.hideOverlays();

        // Spawn two starting tiles
        this.spawnRandomTile();
        this.spawnRandomTile();

        this.updateScoreUI();
        this.updateUndoButtonUI();
        this.render();

        if (playSound && window.SoundManager) {
            SoundManager.playClick();
        }
    },

    hideOverlays() {
        if (this.elements.winOverlay) {
            this.elements.winOverlay.classList.add('hidden');
        }
        if (this.elements.gameOverOverlay) {
            this.elements.gameOverOverlay.classList.add('hidden');
        }
    },

    // ------------------------------------------------------------------------
    // Spawn Random Tile (90% 2, 10% 4)
    // ------------------------------------------------------------------------
    spawnRandomTile() {
        const emptyCells = [];
        for (let r = 0; r < this.size; r++) {
            for (let c = 0; c < this.size; c++) {
                if (this.board[r][c] === 0) {
                    emptyCells.push({ r, c });
                }
            }
        }

        if (emptyCells.length === 0) return null;

        const randomIndex = Math.floor(Math.random() * emptyCells.length);
        const { r, c } = emptyCells[randomIndex];
        // 90% chance of 2, 10% chance of 4
        const value = Math.random() < 0.9 ? 2 : 4;

        this.board[r][c] = value;
        this.newTilePos = { r, c };

        if (value > this.highestTile) {
            this.highestTile = value;
        }

        return { r, c, value };
    },

    // ------------------------------------------------------------------------
    // 5x5 Move Algorithm
    // ------------------------------------------------------------------------
    slideRow(row) {
        // Filter out zeroes
        const filtered = row.filter(val => val !== 0);
        const result = [];
        let scoreGain = 0;
        const mergedIndices = [];
        let i = 0;

        while (i < filtered.length) {
            if (i + 1 < filtered.length && filtered[i] === filtered[i + 1]) {
                const mergedVal = filtered[i] * 2;
                result.push(mergedVal);
                scoreGain += mergedVal;
                mergedIndices.push(result.length - 1);
                i += 2; // Each tile can merge at most once per move
            } else {
                result.push(filtered[i]);
                i += 1;
            }
        }

        // Pad with zeroes to preserve 5-element size
        while (result.length < this.size) {
            result.push(0);
        }

        return { result, scoreGain, mergedIndices };
    },

    cloneBoard(src) {
        return src.map(row => [...row]);
    },

    move(direction) {
        if (!this.isRunning || this.isPausedState || this.isGameOver) return false;

        // Check input cooldown
        const now = Date.now();
        if (now - this.lastMoveTime < this.moveCooldown) return false;
        this.lastMoveTime = now;

        const prevBoard = this.cloneBoard(this.board);
        const prevScore = this.score;
        const prevHighestTile = this.highestTile;

        let totalScoreGain = 0;
        let boardChanged = false;
        const newMergedTiles = new Set();

        if (direction === 'left') {
            for (let r = 0; r < this.size; r++) {
                const { result, scoreGain, mergedIndices } = this.slideRow(this.board[r]);
                totalScoreGain += scoreGain;
                mergedIndices.forEach(colIdx => newMergedTiles.add(`${r},${colIdx}`));
                for (let c = 0; c < this.size; c++) {
                    if (this.board[r][c] !== result[c]) boardChanged = true;
                    this.board[r][c] = result[c];
                }
            }
        } else if (direction === 'right') {
            for (let r = 0; r < this.size; r++) {
                const reversed = [...this.board[r]].reverse();
                const { result, scoreGain, mergedIndices } = this.slideRow(reversed);
                totalScoreGain += scoreGain;
                // Map reversed merged index back to actual column
                mergedIndices.forEach(idx => {
                    const originalCol = this.size - 1 - idx;
                    newMergedTiles.add(`${r},${originalCol}`);
                });
                const finalRow = result.reverse();
                for (let c = 0; c < this.size; c++) {
                    if (this.board[r][c] !== finalRow[c]) boardChanged = true;
                    this.board[r][c] = finalRow[c];
                }
            }
        } else if (direction === 'up') {
            for (let c = 0; c < this.size; c++) {
                const col = [];
                for (let r = 0; r < this.size; r++) col.push(this.board[r][c]);
                const { result, scoreGain, mergedIndices } = this.slideRow(col);
                totalScoreGain += scoreGain;
                mergedIndices.forEach(rowIdx => newMergedTiles.add(`${rowIdx},${c}`));
                for (let r = 0; r < this.size; r++) {
                    if (this.board[r][c] !== result[r]) boardChanged = true;
                    this.board[r][c] = result[r];
                }
            }
        } else if (direction === 'down') {
            for (let c = 0; c < this.size; c++) {
                const col = [];
                for (let r = 0; r < this.size; r++) col.push(this.board[r][c]);
                col.reverse();
                const { result, scoreGain, mergedIndices } = this.slideRow(col);
                totalScoreGain += scoreGain;
                mergedIndices.forEach(idx => {
                    const originalRow = this.size - 1 - idx;
                    newMergedTiles.add(`${originalRow},${c}`);
                });
                result.reverse();
                for (let r = 0; r < this.size; r++) {
                    if (this.board[r][c] !== result[r]) boardChanged = true;
                    this.board[r][c] = result[r];
                }
            }
        }

        // If the board did not change, the move is invalid
        if (!boardChanged) {
            return false;
        }

        // Valid move: store previous state for one-move undo
        this.undoState = {
            board: prevBoard,
            score: prevScore,
            highestTile: prevHighestTile
        };
        this.updateUndoButtonUI();

        // Apply score gain
        this.score += totalScoreGain;
        this.saveHighScore();

        // Update highest tile reached
        let currentMax = 0;
        for (let r = 0; r < this.size; r++) {
            for (let c = 0; c < this.size; c++) {
                if (this.board[r][c] > currentMax) {
                    currentMax = this.board[r][c];
                }
            }
        }
        this.highestTile = Math.max(this.highestTile, currentMax);

        // Record merged tiles for pulse animation
        this.mergedTiles = newMergedTiles;

        // Spawn a new tile
        this.spawnRandomTile();

        // Audio feedback
        if (window.SoundManager) {
            if (totalScoreGain > 0) {
                SoundManager.playMerge();
            } else {
                SoundManager.playSlide();
            }
        }

        // Check for 2048 Win condition
        if (this.highestTile >= 2048 && !this.hasWon && !this.keepPlaying) {
            this.handleWin();
        }

        // Check for Game Over condition
        if (this.checkGameOver()) {
            this.handleGameOver();
        }

        this.updateScoreUI();
        this.render();

        return true;
    },

    // ------------------------------------------------------------------------
    // Undo Last Move
    // ------------------------------------------------------------------------
    undo() {
        if (!this.undoState) return;

        this.board = this.cloneBoard(this.undoState.board);
        this.score = this.undoState.score;
        this.highestTile = this.undoState.highestTile;
        this.undoState = null;
        this.newTilePos = null;
        this.mergedTiles.clear();

        // If game over overlay was visible, dismiss it
        if (this.isGameOver) {
            this.isGameOver = false;
            if (this.elements.gameOverOverlay) {
                this.elements.gameOverOverlay.classList.add('hidden');
            }
        }

        this.updateUndoButtonUI();
        this.updateScoreUI();
        this.render();

        if (window.SoundManager) {
            SoundManager.playClick();
        }
    },

    updateUndoButtonUI() {
        if (!this.elements.undoBtn) return;
        const canUndo = this.undoState !== null && !this.isGameOver;
        this.elements.undoBtn.disabled = !canUndo;
        this.elements.undoBtn.classList.toggle('disabled', !canUndo);
    },

    updateScoreUI() {
        if (this.elements.scoreVal) {
            this.elements.scoreVal.textContent = this.score.toLocaleString();
        }
        if (this.elements.highestVal) {
            this.elements.highestVal.textContent = this.highestTile.toLocaleString();
        }
    },

    // ------------------------------------------------------------------------
    // Game Over & Win Checks
    // ------------------------------------------------------------------------
    checkGameOver() {
        // 1. Any empty cell?
        for (let r = 0; r < this.size; r++) {
            for (let c = 0; c < this.size; c++) {
                if (this.board[r][c] === 0) return false;
            }
        }

        // 2. Any adjacent matching tile horizontally?
        for (let r = 0; r < this.size; r++) {
            for (let c = 0; c < this.size - 1; c++) {
                if (this.board[r][c] === this.board[r][c + 1]) return false;
            }
        }

        // 3. Any adjacent matching tile vertically?
        for (let r = 0; r < this.size - 1; r++) {
            for (let c = 0; c < this.size; c++) {
                if (this.board[r][c] === this.board[r + 1][c]) return false;
            }
        }

        return true;
    },

    handleWin() {
        this.hasWon = true;
        if (window.SoundManager) {
            SoundManager.playWin();
        }
        if (this.elements.winOverlay) {
            this.elements.winOverlay.classList.remove('hidden');
        }
    },

    handleGameOver() {
        this.isGameOver = true;
        if (window.Storage && typeof Storage.increment2048Games === 'function') {
            Storage.increment2048Games();
        }
        if (window.SoundManager) {
            SoundManager.playCrash();
        }
        if (this.elements.gameOverMsg) {
            this.elements.gameOverMsg.textContent = 
                `Final Score: ${this.score.toLocaleString()} pts | Highest Tile: ${this.highestTile.toLocaleString()}`;
        }
        if (this.elements.gameOverOverlay) {
            this.elements.gameOverOverlay.classList.remove('hidden');
        }
        this.updateUndoButtonUI();
    },

    // ------------------------------------------------------------------------
    // Board Rendering (5x5 Grid)
    // ------------------------------------------------------------------------
    render() {
        if (!this.elements.board) return;

        let html = '';
        for (let r = 0; r < this.size; r++) {
            for (let c = 0; c < this.size; c++) {
                const val = this.board[r][c];
                const key = `${r},${c}`;

                if (val === 0) {
                    html += `<div class="game2048-cell" data-row="${r}" data-col="${c}"></div>`;
                } else {
                    let tileClass = `tile-${val}`;
                    if (val > 2048) {
                        tileClass = 'tile-super';
                    }

                    // Digit length class for font-scaling
                    let digitsClass = 'digits-1-2';
                    if (val >= 100 && val < 1000) digitsClass = 'digits-3';
                    else if (val >= 1000 && val < 10000) digitsClass = 'digits-4';
                    else if (val >= 10000) digitsClass = 'digits-5';

                    // Animation classes
                    let animClass = '';
                    if (this.mergedTiles.has(key)) {
                        animClass = 'tile-merged';
                    } else if (this.newTilePos && this.newTilePos.r === r && this.newTilePos.c === c) {
                        animClass = 'tile-new';
                    }

                    html += `
                        <div class="game2048-cell" data-row="${r}" data-col="${c}">
                            <div class="game2048-tile ${tileClass} ${digitsClass} ${animClass}" data-value="${val}">
                                ${val}
                            </div>
                        </div>
                    `;
                }
            }
        }

        this.elements.board.innerHTML = html;
    },

    // ------------------------------------------------------------------------
    // Event Binding
    // ------------------------------------------------------------------------
    bindEvents() {
        // Lifecycle event listeners via EventBus (navigation and modals)
        if (window.EventBus) {
            // Automatically resume when navigating back to 2048 view, or pause when leaving
            EventBus.on('view:change', (data) => {
                if (data && data.to === '2048') {
                    this.resume();
                } else if (data && data.from === '2048') {
                    this.pause();
                }
            });

            // Automatically resume when any modal dialog (rules, stats, confirm cancel, auth, profile) is closed
            EventBus.on('modal:close', () => {
                if (this.elements.view && !this.elements.view.classList.contains('hidden')) {
                    const isWinOpen = this.elements.winOverlay && !this.elements.winOverlay.classList.contains('hidden');
                    const isGameOverOpen = this.elements.gameOverOverlay && !this.elements.gameOverOverlay.classList.contains('hidden');
                    if (!isWinOpen && !isGameOverOpen) {
                        this.resume();
                    }
                }
            });
        }

        // Keyboard controls (Arrow keys & WASD)
        window.addEventListener('keydown', (e) => {
            // Only handle keyboard inputs when 2048 is the active view
            if (!this.elements.view || this.elements.view.classList.contains('hidden')) return;

            // Ignore when modal dialogs are active
            const modals = document.querySelectorAll('.game-modal-overlay:not(.hidden)');
            let hasExternalModal = false;
            modals.forEach(m => {
                if (m !== this.elements.winOverlay && m !== this.elements.gameOverOverlay) {
                    hasExternalModal = true;
                }
            });
            if (hasExternalModal) return;

            // If 2048's internal win or game over modal is active, do not allow moves
            if (this.elements.winOverlay && !this.elements.winOverlay.classList.contains('hidden')) return;
            if (this.elements.gameOverOverlay && !this.elements.gameOverOverlay.classList.contains('hidden')) return;

            // Auto-resume if active view and not game over
            if (this.isPausedState && !this.isGameOver) {
                this.resume();
            }

            const key = e.key;
            let moved = false;

            switch (key) {
                case 'ArrowUp':
                case 'w':
                case 'W':
                    e.preventDefault();
                    moved = this.move('up');
                    break;
                case 'ArrowDown':
                case 's':
                case 'S':
                    e.preventDefault();
                    moved = this.move('down');
                    break;
                case 'ArrowLeft':
                case 'a':
                case 'A':
                    e.preventDefault();
                    moved = this.move('left');
                    break;
                case 'ArrowRight':
                case 'd':
                case 'D':
                    e.preventDefault();
                    moved = this.move('right');
                    break;
            }
        });

        // Touch gesture controls (Mobile swipes)
        if (this.elements.board) {
            this.elements.board.addEventListener('touchstart', (e) => {
                if (e.touches.length !== 1) return;
                this.touchStartX = e.touches[0].clientX;
                this.touchStartY = e.touches[0].clientY;
                this.touchStartTime = Date.now();
            }, { passive: true });

            this.elements.board.addEventListener('touchmove', (e) => {
                // Prevent page scrolling while swiping on the 2048 board
                if (e.cancelable) {
                    e.preventDefault();
                }
            }, { passive: false });

            this.elements.board.addEventListener('touchend', (e) => {
                if (!this.touchStartX || !this.touchStartY) return;
                const touchEndX = e.changedTouches[0].clientX;
                const touchEndY = e.changedTouches[0].clientY;
                const dx = touchEndX - this.touchStartX;
                const dy = touchEndY - this.touchStartY;
                const absDx = Math.abs(dx);
                const absDy = Math.abs(dy);
                const timeDiff = Date.now() - this.touchStartTime;

                this.touchStartX = 0;
                this.touchStartY = 0;

                // Thresholds: minimum 30px swipe distance within 1000ms
                if (Math.max(absDx, absDy) > 30 && timeDiff < 1000) {
                    // Auto-resume if active view and not game over
                    if (this.isPausedState && !this.isGameOver) {
                        this.resume();
                    }

                    if (absDx > absDy) {
                        if (dx > 0) {
                            this.move('right');
                        } else {
                            this.move('left');
                        }
                    } else {
                        if (dy > 0) {
                            this.move('down');
                        } else {
                            this.move('up');
                        }
                    }
                }
            }, { passive: true });
        }

        // Action Toolbar buttons
        if (this.elements.undoBtn) {
            this.elements.undoBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.undo();
            });
        }

        if (this.elements.restartBtn) {
            this.elements.restartBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (this.score > 0 && !this.isGameOver && window.App) {
                    App.showConfirmModal(
                        'Start New 2048 Game?',
                        `Are you sure you want to restart? Your current score of ${this.score.toLocaleString()} points will be reset.`,
                        () => {
                            this.newGame(true);
                        }
                    );
                } else {
                    this.newGame(true);
                }
            });
        }

        // Win Overlay buttons
        if (this.elements.keepGoingBtn) {
            this.elements.keepGoingBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.keepPlaying = true;
                if (this.elements.winOverlay) {
                    this.elements.winOverlay.classList.add('hidden');
                }
                if (window.SoundManager) {
                    SoundManager.playClick();
                }
            });
        }

        if (this.elements.winRestartBtn) {
            this.elements.winRestartBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.newGame(true);
            });
        }

        // Game Over Overlay buttons
        if (this.elements.gameOverRestartBtn) {
            this.elements.gameOverRestartBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.newGame(true);
            });
        }
    }
};

// Global export for integration
window.Game2048 = Game2048;
