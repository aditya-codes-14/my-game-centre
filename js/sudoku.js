/**
 * MY GAME CENTRE - Game 7: Sudoku
 * Core Game Engine & Lifecycle Controller
 * 
 * Features:
 * - Full GameManager lifecycle support (init, start, pause, resume, reset, cleanup, isActive, isPaused)
 * - 9x9 board representation with distinct original clues, user entries, and solution
 * - Candidate pencil notes (toggleable 1-9 sub-grid candidate notes per empty cell)
 * - Auto-cleanup of pencil notes in peer cells (row, column, 3x3 box) on number placement
 * - Undo stack restoring board values, pencil notes, and affected peer candidates
 * - Smart hints based on the verified solution
 * - Real-time conflict detection (highlights duplicate digits in row, column, and 3x3 box)
 * - Mistake tracking (3-strike counter) and elapsed time stopwatch
 * - Seamless Storage integration (gamesWon, bestTimes per difficulty) & SoundManager hooks
 * - Headless-capable architecture (fully testable without DOM elements)
 */

(function () {
    'use strict';

    const SudokuGame = {
        id: 'sudoku',
        name: 'Sudoku',
        initialized: false,

        // Difficulty Settings
        difficulty: 'medium', // 'easy', 'medium', 'hard'
        difficulties: ['easy', 'medium', 'hard'],

        // Board & Data Matrices
        initialBoard: Array.from({ length: 9 }, () => Array(9).fill(0)), // Immutable clues
        board: Array.from({ length: 9 }, () => Array(9).fill(0)),        // Active player values
        solution: Array.from({ length: 9 }, () => Array(9).fill(0)),     // Verified solution
        pencilMarks: Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => new Set())),

        // Selection & Interaction
        selectedCell: null,   // { row: 0-8, col: 0-8 } or null
        selectedDigit: null,  // 1-9 or null
        pencilMode: false,    // true = pencil notes mode, false = digit entry
        autoClearPencil: true,// auto-clear placed digit from peer candidate notes
        conflicts: new Set(), // Set of "row,col" strings for conflicting cells

        // Performance & Game Stats
        mistakes: 0,
        maxMistakes: 3,
        hintsUsed: 0,
        maxHints: 3,
        timerSeconds: 0,
        timerInterval: null,
        timerStarted: false,

        // History Stack for Undo
        history: [],

        // Lifecycle & Status Flags
        isRunning: false,
        isPausedState: false,
        manualPaused: false,
        needsFreshPuzzle: false,
        hasWon: false,
        isCompleted: false,
        lastNewRecord: false,
        hintCells: new Set(),

        // Cached DOM Elements (null-safe for headless and Stage 2 HTML)
        elements: {},
        cellElements: [],

        // ====================================================================
        // LIFECYCLE METHODS (GameManager Contract)
        // ====================================================================

        /**
         * Initializes the Sudoku engine, caches DOM, binds events, and loads stats.
         */
        init() {
            if (this.initialized) return;
            this.initialized = true;

            this.cacheElements();
            this.bindEvents();
            this.loadStats();
            this.newGame(this.difficulty, false);
            this.isRunning = false;
        },

        /**
         * Starts a new or resumes an existing game.
         * 
         * @param {'easy'|'medium'|'hard'} [difficulty]
         */
        start(difficulty) {
            if (difficulty && this.difficulties.includes(difficulty)) {
                this.difficulty = difficulty;
            }

            this.isRunning = true;

            if (this.needsFreshPuzzle || this.isBoardEmpty() || this.hasWon || this.isCompleted) {
                this.newGame(this.difficulty, false);
                return;
            }

            if (!this.manualPaused) {
                this.isPausedState = false;
                if (this.timerStarted && !this.timerInterval && !this.hasWon) {
                    this.startTimer();
                }
            }

            this.updatePauseUI();
            this.updateHUD();
            this.renderBoard();
        },

        /**
         * Pauses the game, freezing the timer and interaction.
         * 
         * @param {boolean} [isManual=false]
         */
        pause(isManual = false) {
            if (!this.isRunning || this.isCompleted) return;
            this.isPausedState = true;
            if (isManual) {
                this.manualPaused = true;
            }
            this.stopTimer();
            this.updatePauseUI();
            this.updateHUD();
        },

        /**
         * Resumes a paused game without resetting elapsed time.
         */
        resume() {
            if (!this.isRunning || this.isCompleted || this.hasWon) return;
            if (!this.isPausedState) return;

            this.isPausedState = false;
            this.manualPaused = false;
            this.updatePauseUI();
            this.updateHUD();

            if (this.timerStarted && !this.timerInterval) {
                this.startTimer();
            }
        },

        /**
         * Resets the current puzzle back to its starting state (initial clues only).
         * 
         * @param {boolean} [playSound=true]
         */
        reset(playSound = true) {
            this.stopTimer();
            this.timerSeconds = 0;
            this.timerStarted = false;
            this.mistakes = 0;
            this.hintsUsed = 0;
            this.hasWon = false;
            this.isCompleted = false;
            this.isPausedState = false;
            this.manualPaused = false;
            this.needsFreshPuzzle = false;
            this.lastNewRecord = false;
            this.selectedCell = null;
            this.selectedDigit = null;
            this.pencilMode = false;
            this.hintCells = new Set();
            this.history = [];

            // Restore board to initial given clues
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    this.board[r][c] = this.initialBoard[r][c];
                    this.pencilMarks[r][c].clear();
                }
            }

            this.hideOverlays();
            this.recomputeConflicts();
            this.updatePauseUI();
            this.updateHUD();
            this.renderBoard();

            if (playSound && window.SoundManager && typeof SoundManager.playClick === 'function') {
                SoundManager.playClick();
            }
        },

        /**
         * Prompts the user with a confirmation modal before leaving an active Sudoku puzzle.
         */
        confirmLeave() {
            if (!this.isActive()) {
                if (window.App && typeof App.navigateTo === 'function') {
                    App.navigateTo('home');
                }
                return;
            }

            const wasManualPaused = this.manualPaused;

            // Freeze timer while confirmation modal is open
            this.pause(false);

            if (window.App && typeof App.showConfirmModal === 'function') {
                App.showConfirmModal(
                    'Leave Sudoku Game?',
                    'Your current Sudoku puzzle and timer will be lost if you leave.',
                    // On Confirm ("Leave Game")
                    () => {
                        this.abandonGame();
                        App.navigateTo('home');
                    },
                    // On Cancel ("Continue Game")
                    () => {
                        if (!wasManualPaused) {
                            this.resume();
                        }
                    },
                    'Leave Game',
                    'Continue Game'
                );
            } else {
                const leave = window.confirm('Leave Sudoku Game?\n\nYour current Sudoku puzzle and timer will be lost if you leave.');
                if (leave) {
                    this.abandonGame();
                    if (window.App && typeof App.navigateTo === 'function') {
                        App.navigateTo('home');
                    }
                } else if (!wasManualPaused) {
                    this.resume();
                }
            }
        },

        /**
         * Abandons an active unfinished puzzle so reopening Sudoku starts fresh.
         * Never records an unfinished puzzle as a win.
         */
        abandonGame() {
            this.stopTimer();
            this.isRunning = false;
            this.isPausedState = false;
            this.manualPaused = false;
            this.hasWon = false;
            this.isCompleted = false;
            this.needsFreshPuzzle = true;
            this.timerSeconds = 0;
            this.timerStarted = false;
            this.mistakes = 0;
            this.hintsUsed = 0;
            this.selectedCell = null;
            this.selectedDigit = null;
            this.pencilMode = false;
            this.hintCells = new Set();
            this.history = [];
            this.conflicts = new Set();

            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    this.board[r][c] = 0;
                    this.initialBoard[r][c] = 0;
                    this.solution[r][c] = 0;
                    if (this.pencilMarks[r] && this.pencilMarks[r][c]) {
                        this.pencilMarks[r][c].clear();
                    }
                }
            }

            this.hideOverlays();
            this.updatePauseUI();
            this.updateHUD();
        },

        /**
         * Teardown active timers, intervals, and deselects cells upon view change.
         */
        cleanup() {
            this.stopTimer();
            this.isPausedState = true;
            this.selectedCell = null;
            this.selectedDigit = null;
            this.hideOverlays();
            this.updatePauseUI();
        },

        /**
         * Returns whether a game is actively in progress.
         * 
         * @returns {boolean}
         */
        isActive() {
            return Boolean(this.isRunning && this.timerStarted && !this.hasWon && !this.isCompleted);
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
        // PUZZLE SETUP & GENERATION
        // ====================================================================

        /**
         * Generates and starts a brand-new Sudoku puzzle.
         * 
         * @param {'easy'|'medium'|'hard'} [difficulty=this.difficulty]
         * @param {boolean} [playSound=true]
         */
        newGame(difficulty = this.difficulty, playSound = true) {
            if (this.difficulties.includes(difficulty)) {
                this.difficulty = difficulty;
            }

            this.stopTimer();
            this.timerSeconds = 0;
            this.timerStarted = false;
            this.mistakes = 0;
            this.hintsUsed = 0;
            this.hasWon = false;
            this.isCompleted = false;
            this.isPausedState = false;
            this.manualPaused = false;
            this.needsFreshPuzzle = false;
            this.lastNewRecord = false;
            this.selectedCell = null;
            this.selectedDigit = null;
            this.pencilMode = false;
            this.hintCells = new Set();
            this.history = [];

            // Generate puzzle using SudokuData automorphisms
            const generator = (typeof window !== 'undefined' && window.SudokuData) || (typeof SudokuData !== 'undefined' ? SudokuData : null);
            if (!generator) {
                console.error('[SudokuGame] SudokuData module not available');
                return;
            }

            const puzzleData = generator.generate(this.difficulty);

            // Populate matrices
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    const clue = puzzleData.puzzleGrid[r][c];
                    this.initialBoard[r][c] = clue;
                    this.board[r][c] = clue;
                    this.solution[r][c] = puzzleData.solutionGrid[r][c];
                    if (!this.pencilMarks[r]) this.pencilMarks[r] = [];
                    this.pencilMarks[r][c] = new Set();
                }
            }

            this.hideOverlays();
            this.recomputeConflicts();
            this.updatePauseUI();
            this.updateHUD();
            this.renderBoard();

            if (playSound && window.SoundManager && typeof SoundManager.playClick === 'function') {
                SoundManager.playClick();
            }
        },

        /**
         * Returns true if all cells on the board are empty (0).
         * 
         * @returns {boolean}
         */
        isBoardEmpty() {
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    if (this.board[r] && this.board[r][c] > 0) return false;
                }
            }
            return true;
        },

        // ====================================================================
        // CELL SELECTION & USER INPUT
        // ====================================================================

        /**
         * Selects a cell at (row, col).
         * 
         * @param {number} row - 0 to 8
         * @param {number} col - 0 to 8
         */
        selectCell(row, col) {
            if (this.isCompleted || this.hasWon || this.isPausedState) return;
            if (row < 0 || row > 8 || col < 0 || col > 8) return;

            this.selectedCell = { row, col };
            const currentVal = this.board[row][col];
            this.selectedDigit = currentVal > 0 ? currentVal : null;

            this.renderSelection();
            this.updateHUD();

            if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                SoundManager.playClick();
            }
        },

        /**
         * Clears cell selection.
         */
        deselectCell() {
            this.selectedCell = null;
            this.selectedDigit = null;
            this.renderSelection();
            this.updateHUD();
        },

        /**
         * Moves selection by delta (rowDelta, colDelta) for keyboard navigation.
         * 
         * @param {number} rowDelta - e.g. -1, 0, 1
         * @param {number} colDelta - e.g. -1, 0, 1
         */
        moveSelection(rowDelta, colDelta) {
            if (this.isCompleted || this.hasWon || this.isPausedState) return;

            if (!this.selectedCell) {
                this.selectCell(0, 0);
                this.focusCell(0, 0);
                return;
            }

            let newRow = this.selectedCell.row + rowDelta;
            let newCol = this.selectedCell.col + colDelta;

            // Clamp within 0..8
            newRow = Math.max(0, Math.min(8, newRow));
            newCol = Math.max(0, Math.min(8, newCol));

            this.selectCell(newRow, newCol);
            this.focusCell(newRow, newCol);
        },

        /**
         * Inputs a digit (1-9) into the currently selected cell or toggles pencil note.
         * 
         * @param {number} digit - 1 to 9
         * @returns {boolean} Whether action was applied
         */
        inputDigit(digit) {
            if (digit < 1 || digit > 9) return false;
            if (!this.selectedCell || this.isCompleted || this.hasWon || this.isPausedState) return false;

            const { row, col } = this.selectedCell;

            // Immutable given clues cannot be modified
            if (this.isGiven(row, col)) {
                this.selectedDigit = digit;
                this.renderSelection();
                this.updateHUD();
                return false;
            }

            // Start timer on first user move
            if (!this.timerStarted) {
                this.startTimer();
            }

            // ----------------------------------------------------------------
            // Case 1: Pencil Notes Mode
            // ----------------------------------------------------------------
            if (this.pencilMode) {
                // If a solid digit is already placed, do not edit pencil notes until erased
                if (this.board[row][col] > 0) return false;

                const currentSet = this.pencilMarks[row][col];
                const prevPencil = Array.from(currentSet);
                const hasDigit = currentSet.has(digit);

                if (hasDigit) {
                    currentSet.delete(digit);
                } else {
                    currentSet.add(digit);
                }

                const newPencil = Array.from(currentSet);

                // Record undo
                this.history.push({
                    type: 'pencil',
                    row,
                    col,
                    prevPencil,
                    newPencil
                });

                if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                    SoundManager.playClick();
                }

                this.renderCell(row, col);
                this.updateHUD();
                return true;
            }

            // ----------------------------------------------------------------
            // Case 2: Normal Digit Entry Mode
            // ----------------------------------------------------------------
            const prevValue = this.board[row][col];

            // If same digit is entered, toggle it off (erase)
            if (prevValue === digit) {
                return this.erase();
            }

            const prevPencil = Array.from(this.pencilMarks[row][col]);
            const wasHint = this.hintCells.has(`${row},${col}`);
            const clearedPeers = [];

            // Apply value
            this.board[row][col] = digit;
            this.selectedDigit = digit;
            this.pencilMarks[row][col].clear();
            this.hintCells.delete(`${row},${col}`);

            // Auto-clear placed digit from peer cells' pencil marks
            if (this.autoClearPencil) {
                const peers = this.getPeerCells(row, col);
                peers.forEach(p => {
                    if (this.pencilMarks[p.row][p.col].has(digit)) {
                        this.pencilMarks[p.row][p.col].delete(digit);
                        clearedPeers.push({ row: p.row, col: p.col, digit });
                    }
                });
            }

            // Record undo history
            this.history.push({
                type: 'value',
                row,
                col,
                prevValue,
                newValue: digit,
                prevPencil,
                wasHint,
                clearedPeers
            });

            // Evaluate correctness against verified solution
            const isCorrect = (digit === this.solution[row][col]);

            if (!isCorrect) {
                this.mistakes++;
                if (window.SoundManager && typeof SoundManager.playWrong === 'function') {
                    SoundManager.playWrong();
                }
            } else {
                if (window.SoundManager && typeof SoundManager.playMove === 'function') {
                    SoundManager.playMove(false);
                }
            }

            this.recomputeConflicts();
            this.updateHUD();
            this.renderBoard();

            // Check victory condition
            if (this.checkCompletion()) {
                return true;
            }

            return true;
        },

        /**
         * Erases user-placed digit or clears pencil marks from selected cell.
         * 
         * @returns {boolean}
         */
        erase() {
            if (!this.selectedCell || this.isCompleted || this.hasWon || this.isPausedState) return false;

            const { row, col } = this.selectedCell;
            if (this.isGiven(row, col)) return false;

            const prevValue = this.board[row][col];
            const prevPencil = Array.from(this.pencilMarks[row][col]);
            const wasHint = this.hintCells.has(`${row},${col}`);

            if (prevValue === 0 && prevPencil.length === 0) return false;

            if (prevValue > 0) {
                this.board[row][col] = 0;
                this.selectedDigit = null;
                this.hintCells.delete(`${row},${col}`);

                this.history.push({
                    type: 'erase',
                    row,
                    col,
                    prevValue,
                    prevPencil,
                    wasHint
                });
            } else {
                this.pencilMarks[row][col].clear();

                this.history.push({
                    type: 'clearPencil',
                    row,
                    col,
                    prevPencil
                });
            }

            this.recomputeConflicts();
            this.updateHUD();
            this.renderBoard();

            if (window.SoundManager && typeof SoundManager.playMove === 'function') {
                SoundManager.playMove(true);
            }

            return true;
        },

        /**
         * Toggles pencil notes mode on/off.
         * 
         * @returns {boolean} New pencilMode state
         */
        togglePencilMode() {
            if (this.isCompleted || this.hasWon || this.isPausedState) return this.pencilMode;
            this.pencilMode = !this.pencilMode;
            this.updateHUD();
            if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                SoundManager.playClick();
            }
            return this.pencilMode;
        },

        /**
         * Reverts the last action using the history stack.
         * 
         * @returns {boolean} Whether an undo was performed
         */
        undo() {
            if (this.history.length === 0 || this.isCompleted || this.hasWon || this.isPausedState) {
                return false;
            }

            const action = this.history.pop();
            const { row, col } = action;
            const key = `${row},${col}`;

            if (action.type === 'value' || action.type === 'hint') {
                this.board[row][col] = action.prevValue;
                this.pencilMarks[row][col] = new Set(action.prevPencil || []);

                if (action.type === 'hint') {
                    this.hintCells.delete(key);
                } else if (action.wasHint) {
                    this.hintCells.add(key);
                }

                // Restore auto-cleared pencil marks to peers
                if (action.clearedPeers && action.clearedPeers.length > 0) {
                    action.clearedPeers.forEach(item => {
                        this.pencilMarks[item.row][item.col].add(item.digit);
                    });
                }
            } else if (action.type === 'erase') {
                this.board[row][col] = action.prevValue;
                this.pencilMarks[row][col] = new Set(action.prevPencil || []);
                if (action.wasHint) {
                    this.hintCells.add(key);
                }
            } else if (action.type === 'pencil' || action.type === 'clearPencil') {
                this.pencilMarks[row][col] = new Set(action.prevPencil || []);
            }

            if (this.selectedCell && this.selectedCell.row === row && this.selectedCell.col === col) {
                const cur = this.board[row][col];
                this.selectedDigit = cur > 0 ? cur : null;
            }

            this.recomputeConflicts();
            this.updateHUD();
            this.renderBoard();

            if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                SoundManager.playClick();
            }

            return true;
        },

        /**
         * Reveals the correct solution digit for the selected or next logical cell.
         * 
         * @returns {{ row: number, col: number, value: number } | null}
         */
        useHint() {
            if (this.isCompleted || this.hasWon || this.isPausedState) return null;
            if (this.hintsUsed >= this.maxHints) return null;

            // Target cell: Selected cell if empty or wrong, otherwise first empty/wrong cell
            let target = null;
            if (this.selectedCell && !this.isGiven(this.selectedCell.row, this.selectedCell.col)) {
                const { row, col } = this.selectedCell;
                if (this.board[row][col] !== this.solution[row][col]) {
                    target = { row, col };
                }
            }

            if (!target) {
                for (let r = 0; r < 9; r++) {
                    for (let c = 0; c < 9; c++) {
                        if (!this.isGiven(r, c) && this.board[r][c] !== this.solution[r][c]) {
                            target = { row: r, col: c };
                            break;
                        }
                    }
                    if (target) break;
                }
            }

            if (!target) return null;

            if (!this.timerStarted) {
                this.startTimer();
            }

            const { row, col } = target;
            const correctVal = this.solution[row][col];
            const prevValue = this.board[row][col];
            const prevPencil = Array.from(this.pencilMarks[row][col]);
            const clearedPeers = [];

            // Apply hint
            this.board[row][col] = correctVal;
            this.selectedCell = { row, col };
            this.selectedDigit = correctVal;
            this.pencilMarks[row][col].clear();
            this.hintCells.add(`${row},${col}`);
            this.hintsUsed++;

            // Auto-clear placed digit from peer candidate notes
            if (this.autoClearPencil) {
                const peers = this.getPeerCells(row, col);
                peers.forEach(p => {
                    if (this.pencilMarks[p.row][p.col].has(correctVal)) {
                        this.pencilMarks[p.row][p.col].delete(correctVal);
                        clearedPeers.push({ row: p.row, col: p.col, digit: correctVal });
                    }
                });
            }

            this.history.push({
                type: 'hint',
                row,
                col,
                prevValue,
                newValue: correctVal,
                prevPencil,
                clearedPeers
            });

            if (window.SoundManager && typeof SoundManager.playCorrect === 'function') {
                SoundManager.playCorrect();
            }

            this.recomputeConflicts();
            this.updateHUD();
            this.renderBoard();

            this.checkCompletion();

            return { row, col, value: correctVal };
        },

        // ====================================================================
        // CONFLICT & COMPLETION DETECTION
        // ====================================================================

        /**
         * Recomputes all conflicting cell positions on the active board.
         */
        recomputeConflicts() {
            const validator = (typeof window !== 'undefined' && window.SudokuData) || (typeof SudokuData !== 'undefined' ? SudokuData : null);
            if (validator && typeof validator.findConflicts === 'function') {
                this.conflicts = validator.findConflicts(this.board);
            } else {
                this.conflicts = new Set();
            }
        },

        /**
         * Evaluates whether the board has been completely and correctly solved.
         * 
         * @returns {boolean}
         */
        checkCompletion() {
            if (this.isCompleted || this.hasWon) return true;

            // Verify every cell matches solution
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    if (this.board[r][c] !== this.solution[r][c]) {
                        return false;
                    }
                }
            }

            // Ensure no conflicts exist
            if (this.conflicts.size > 0) return false;

            // Victory achieved
            this.hasWon = true;
            this.isCompleted = true;
            this.manualPaused = false;
            this.stopTimer();

            // Check if this beats previous personal best before persisting
            this.lastNewRecord = false;
            if (window.Storage && typeof Storage.getSudokuStats === 'function') {
                const prevStats = Storage.getSudokuStats();
                const prevBest = prevStats && prevStats.bestTimes ? prevStats.bestTimes[this.difficulty] : null;
                this.lastNewRecord = (prevBest === null || prevBest === undefined || this.timerSeconds < prevBest);
            }

            // Persist win and best time to Storage
            if (window.Storage && typeof Storage.saveSudokuWin === 'function') {
                Storage.saveSudokuWin(this.difficulty, this.timerSeconds);
            }

            // Play victory audio
            if (window.SoundManager && typeof SoundManager.playHighScore === 'function') {
                SoundManager.playHighScore();
            } else if (window.SoundManager && typeof SoundManager.playWin === 'function') {
                SoundManager.playWin();
            }

            this.updateHUD();
            this.updatePauseUI();
            this.renderBoard();
            this.showVictoryModal();
            return true;
        },

        // ====================================================================
        // UTILITIES & QUERIES
        // ====================================================================

        /**
         * Returns whether (row, col) is an original given clue.
         * 
         * @param {number} row
         * @param {number} col
         * @returns {boolean}
         */
        isGiven(row, col) {
            return Boolean(this.initialBoard[row] && this.initialBoard[row][col] > 0);
        },

        /**
         * Returns all unique peer cell coordinates in the same row, column, and 3x3 box.
         * 
         * @param {number} row
         * @param {number} col
         * @returns {Array<{ row: number, col: number }>}
         */
        getPeerCells(row, col) {
            const peers = [];
            const seen = new Set();
            const boxR = Math.floor(row / 3) * 3;
            const boxC = Math.floor(col / 3) * 3;

            for (let i = 0; i < 9; i++) {
                // Same Row
                if (i !== col) {
                    const key = `${row},${i}`;
                    if (!seen.has(key)) { seen.add(key); peers.push({ row, col: i }); }
                }
                // Same Column
                if (i !== row) {
                    const key = `${i},${col}`;
                    if (!seen.has(key)) { seen.add(key); peers.push({ row: i, col }); }
                }
                // Same 3x3 Box
                const bi = boxR + Math.floor(i / 3);
                const bj = boxC + (i % 3);
                if (bi !== row || bj !== col) {
                    const key = `${bi},${bj}`;
                    if (!seen.has(key)) { seen.add(key); peers.push({ row: bi, col: bj }); }
                }
            }

            return peers;
        },

        /**
         * Returns remaining placements needed for each digit (1-9) to reach 9.
         * 
         * @returns {Object<number, number>} Map of digit -> count remaining
         */
        getRemainingDigitCounts() {
            const counts = {};
            for (let d = 1; d <= 9; d++) counts[d] = 9;

            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    const val = this.board[r][c];
                    if (val >= 1 && val <= 9) {
                        counts[val] = Math.max(0, counts[val] - 1);
                    }
                }
            }
            return counts;
        },

        /**
         * Formats seconds into MM:SS format.
         * 
         * @param {number} totalSeconds
         * @returns {string}
         */
        formatTime(totalSeconds) {
            const mins = Math.floor(totalSeconds / 60);
            const secs = totalSeconds % 60;
            return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        },

        // ====================================================================
        // TIMER CONTROLLER
        // ====================================================================

        startTimer() {
            this.stopTimer();
            this.timerStarted = true;

            this.timerInterval = setInterval(() => {
                if (this.isPausedState || this.isCompleted || this.hasWon) return;
                this.timerSeconds++;
                this.updateTimerUI();
            }, 1000);

            this.updateTimerUI();
        },

        stopTimer() {
            if (this.timerInterval) {
                clearInterval(this.timerInterval);
                this.timerInterval = null;
            }
        },

        // ====================================================================
        // STORAGE & STATISTICS
        // ====================================================================

        loadStats() {
            if (window.Storage && typeof Storage.getSudokuStats === 'function') {
                return Storage.getSudokuStats();
            }
            return { gamesWon: 0, bestTimes: { easy: null, medium: null, hard: null } };
        },

        // ====================================================================
        // DOM & UI MANAGERS (Null-Safe for Headless & Stage 2 HTML)
        // ====================================================================

        cacheElements() {
            // Null-safe element caching
            this.elements = {
                view: document.getElementById('view-sudoku'),
                board: document.getElementById('sudoku-board'),
                timer: document.getElementById('sudoku-timer'),
                mistakesVal: document.getElementById('sudoku-mistakes-val'),
                hintsVal: document.getElementById('sudoku-hints-val'),
                difficultyBadge: document.getElementById('sudoku-badge-difficulty'),
                pencilBtn: document.getElementById('sudoku-btn-pencil'),
                pencilStatus: document.getElementById('sudoku-pencil-status'),
                eraseBtn: document.getElementById('sudoku-btn-erase'),
                hintBtn: document.getElementById('sudoku-btn-hint'),
                undoBtn: document.getElementById('sudoku-btn-undo'),
                pauseBtn: document.getElementById('sudoku-btn-pause'),
                resumeBtn: document.getElementById('sudoku-btn-resume'),
                overlayResumeBtn: document.getElementById('sudoku-overlay-resume-btn'),
                pauseOverlay: document.getElementById('sudoku-pause-overlay'),
                restartBtn: document.getElementById('sudoku-btn-restart'),
                newGameBtn: document.getElementById('sudoku-btn-new'),
                keypadButtons: document.querySelectorAll('[data-sudoku-digit]'),
                diffButtons: document.querySelectorAll('[data-sudoku-diff]'),
                winOverlay: document.getElementById('sudoku-win-overlay'),
                newRecordBadge: document.getElementById('sudoku-new-record-badge'),
                winTitle: document.getElementById('sudoku-win-title'),
                winMsg: document.getElementById('sudoku-win-msg'),
                winDifficulty: document.getElementById('sudoku-win-difficulty'),
                winTime: document.getElementById('sudoku-win-time'),
                winMistakes: document.getElementById('sudoku-win-mistakes'),
                winHints: document.getElementById('sudoku-win-hints'),
                winPlayAgainBtn: document.getElementById('sudoku-win-play-again')
            };
        },

        isAnyModalOpen() {
            const modalIds = ['modal-confirm', 'modal-rules', 'modal-stats', 'modal-auth', 'modal-profile'];
            for (let i = 0; i < modalIds.length; i++) {
                const el = document.getElementById(modalIds[i]);
                if (el && !el.classList.contains('hidden')) {
                    return true;
                }
            }
            return false;
        },

        bindEvents() {
            // Board Cell Clicks (Event Delegation)
            if (this.elements.board) {
                this.elements.board.addEventListener('click', (e) => {
                    const cellEl = e.target.closest('.sudoku-cell');
                    if (!cellEl) return;
                    const row = parseInt(cellEl.dataset.row, 10);
                    const col = parseInt(cellEl.dataset.col, 10);
                    if (!isNaN(row) && !isNaN(col)) {
                        this.selectCell(row, col);
                    }
                });
            }

            // Number Keypad 1-9
            if (this.elements.keypadButtons && this.elements.keypadButtons.length) {
                this.elements.keypadButtons.forEach((btn) => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        if (this.isCompleted || this.hasWon || this.isPausedState) return;
                        const digit = parseInt(btn.dataset.sudokuDigit, 10);
                        if (isNaN(digit) || digit < 1 || digit > 9) return;

                        if (this.selectedCell) {
                            this.inputDigit(digit);
                        } else {
                            this.selectedDigit = (this.selectedDigit === digit) ? null : digit;
                            this.renderSelection();
                            this.updateHUD();
                            if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                                SoundManager.playClick();
                            }
                        }
                    });
                });
            }

            // Difficulty Selector Buttons
            if (this.elements.diffButtons && this.elements.diffButtons.length) {
                this.elements.diffButtons.forEach((btn) => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        const newDiff = btn.dataset.sudokuDiff;
                        if (!this.difficulties.includes(newDiff) || newDiff === this.difficulty) return;

                        if (this.timerStarted && this.history.length > 0 && !this.hasWon && !this.isCompleted && window.App) {
                            App.showConfirmModal(
                                'Switch Difficulty Mode?',
                                `Switching to ${newDiff.toUpperCase()} will start a fresh puzzle and reset your current progress. Continue?`,
                                () => {
                                    this.isRunning = true;
                                    this.newGame(newDiff, true);
                                }
                            );
                        } else {
                            this.isRunning = true;
                            this.newGame(newDiff, true);
                        }
                    });
                });
            }

            // Tool Buttons
            if (this.elements.undoBtn) {
                this.elements.undoBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.undo();
                });
            }

            if (this.elements.eraseBtn) {
                this.elements.eraseBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.erase();
                });
            }

            if (this.elements.pencilBtn) {
                this.elements.pencilBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.togglePencilMode();
                });
            }

            if (this.elements.hintBtn) {
                this.elements.hintBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.useHint();
                });
            }

            // Pause / Resume Controls
            if (this.elements.pauseBtn) {
                this.elements.pauseBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (!this.isRunning || this.isCompleted || this.hasWon) return;
                    this.pause(true);
                    if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                        SoundManager.playClick();
                    }
                });
            }

            if (this.elements.resumeBtn) {
                this.elements.resumeBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.resume();
                    if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                        SoundManager.playClick();
                    }
                });
            }

            if (this.elements.overlayResumeBtn) {
                this.elements.overlayResumeBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.resume();
                    if (window.SoundManager && typeof SoundManager.playClick === 'function') {
                        SoundManager.playClick();
                    }
                });
            }

            // Restart / New Game / Victory Play Again
            if (this.elements.restartBtn) {
                this.elements.restartBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.isRunning = true;
                    this.reset(true);
                });
            }

            if (this.elements.newGameBtn) {
                this.elements.newGameBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.isRunning = true;
                    this.newGame(this.difficulty, true);
                });
            }

            if (this.elements.winPlayAgainBtn) {
                this.elements.winPlayAgainBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.isRunning = true;
                    this.newGame(this.difficulty, true);
                });
            }

            // Keyboard controls (Arrow keys, WASD, 1-9, Backspace, P, H, U, Ctrl+Z)
            window.addEventListener('keydown', (e) => {
                if (window.App && App.currentView !== 'sudoku') return;
                if (!this.isRunning || this.isCompleted || this.isPausedState) return;
                if (this.isAnyModalOpen()) return;

                const targetTag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
                if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT') return;
                if (e.altKey || e.metaKey) return;
                if (e.ctrlKey && e.key !== 'z' && e.key !== 'Z') return;

                // Numbers 1-9
                if (!e.ctrlKey && e.key >= '1' && e.key <= '9') {
                    e.preventDefault();
                    const digit = parseInt(e.key, 10);
                    if (this.selectedCell) {
                        this.inputDigit(digit);
                    } else {
                        this.selectedDigit = (this.selectedDigit === digit) ? null : digit;
                        this.renderSelection();
                        this.updateHUD();
                    }
                    return;
                }

                // Erase (Backspace, Delete, 0)
                if (!e.ctrlKey && (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0')) {
                    e.preventDefault();
                    this.erase();
                    return;
                }

                // Arrow keys & WASD for spatial navigation
                if (!e.ctrlKey && (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W')) {
                    e.preventDefault();
                    this.moveSelection(-1, 0);
                    return;
                }
                if (!e.ctrlKey && (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S')) {
                    e.preventDefault();
                    this.moveSelection(1, 0);
                    return;
                }
                if (!e.ctrlKey && (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A')) {
                    e.preventDefault();
                    this.moveSelection(0, -1);
                    return;
                }
                if (!e.ctrlKey && (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D')) {
                    e.preventDefault();
                    this.moveSelection(0, 1);
                    return;
                }

                // Shortcuts: P (Pencil), H (Hint), Ctrl+Z / U (Undo)
                if (!e.ctrlKey && (e.key === 'p' || e.key === 'P')) {
                    e.preventDefault();
                    this.togglePencilMode();
                    return;
                }
                if (!e.ctrlKey && (e.key === 'h' || e.key === 'H')) {
                    e.preventDefault();
                    this.useHint();
                    return;
                }
                if (((e.ctrlKey && (e.key === 'z' || e.key === 'Z')) || (!e.ctrlKey && (e.key === 'u' || e.key === 'U')))) {
                    e.preventDefault();
                    this.undo();
                    return;
                }
            });

            // EventBus Navigation Integration
            if (window.EventBus) {
                EventBus.on('view:change', (data) => {
                    if (data && data.to === 'sudoku') {
                        this.start();
                    } else if (data && data.from === 'sudoku') {
                        this.cleanup();
                    }
                });

                EventBus.on('modal:close', () => {
                    if (this.elements.view && !this.elements.view.classList.contains('hidden')) {
                        const isWinOpen = this.elements.winOverlay && !this.elements.winOverlay.classList.contains('hidden');
                        if (!isWinOpen && !this.manualPaused && this.isRunning && !this.hasWon && !this.isCompleted) {
                            this.resume();
                        }
                    }
                });
            }
        },

        ensureBoardCells() {
            if (!this.elements.board) return;
            if (this.cellElements.length === 9 && this.elements.board.children.length === 81) {
                return;
            }

            this.elements.board.innerHTML = '';
            this.cellElements = Array.from({ length: 9 }, () => Array(9).fill(null));
            const fragment = document.createDocumentFragment();

            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    const cell = document.createElement('button');
                    cell.type = 'button';
                    cell.className = 'sudoku-cell';
                    cell.dataset.row = String(r);
                    cell.dataset.col = String(c);
                    cell.setAttribute('role', 'gridcell');
                    if (c === 2 || c === 5) cell.classList.add('is-box-right');
                    if (r === 2 || r === 5) cell.classList.add('is-box-bottom');

                    this.cellElements[r][c] = cell;
                    fragment.appendChild(cell);
                }
            }

            this.elements.board.appendChild(fragment);
        },

        focusCell(row, col) {
            if (this.cellElements[row] && this.cellElements[row][col]) {
                try {
                    this.cellElements[row][col].focus({ preventScroll: true });
                } catch (err) {
                    this.cellElements[row][col].focus();
                }
            }
        },

        renderBoard() {
            if (!this.elements.board) return;
            this.ensureBoardCells();

            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    this.renderCell(r, c);
                }
            }
        },

        renderCell(row, col) {
            if (!this.elements.board) return;
            this.ensureBoardCells();

            const cell = this.cellElements[row] && this.cellElements[row][col];
            if (!cell) return;

            const val = this.board[row][col];
            const isGiven = this.isGiven(row, col);
            const key = `${row},${col}`;
            const sel = this.selectedCell;
            const isSelected = Boolean(sel && sel.row === row && sel.col === col);
            const isSameBox = Boolean(sel && Math.floor(sel.row / 3) === Math.floor(row / 3) && Math.floor(sel.col / 3) === Math.floor(col / 3));
            const isPeer = Boolean(sel && !isSelected && (sel.row === row || sel.col === col || isSameBox));
            const isSameDigit = Boolean(this.selectedDigit && val === this.selectedDigit && !isSelected);
            const isConflict = this.conflicts.has(key);
            const isWrong = Boolean(!isGiven && val > 0 && val !== this.solution[row][col]);
            const isHint = Boolean(!isGiven && val > 0 && this.hintCells.has(key));

            // Toggle visual state classes
            cell.classList.toggle('is-given', isGiven);
            cell.classList.toggle('is-user', !isGiven && val > 0);
            cell.classList.toggle('is-selected', isSelected);
            cell.classList.toggle('is-peer', isPeer);
            cell.classList.toggle('is-same-digit', isSameDigit);
            cell.classList.toggle('is-conflict', isConflict);
            cell.classList.toggle('is-wrong', isWrong);
            cell.classList.toggle('is-hint', isHint);
            cell.setAttribute('aria-selected', isSelected ? 'true' : 'false');

            // Render cell content: digit OR 3x3 pencil notes OR empty
            if (val > 0) {
                cell.textContent = String(val);
            } else {
                const marks = this.pencilMarks[row] && this.pencilMarks[row][col];
                if (marks && marks.size > 0) {
                    const pencilHtml = [];
                    for (let d = 1; d <= 9; d++) {
                        const hasMark = marks.has(d);
                        const highlightCls = (hasMark && this.selectedDigit === d) ? ' is-highlighted' : '';
                        pencilHtml.push(`<span class="sudoku-pencil-note${highlightCls}">${hasMark ? d : ''}</span>`);
                    }
                    cell.innerHTML = `<span class="sudoku-pencil-grid">${pencilHtml.join('')}</span>`;
                } else {
                    cell.textContent = '';
                }
            }

            // Accessible cell label
            let stateDesc = 'empty';
            if (val > 0) {
                stateDesc = isGiven ? `given ${val}` : `entered ${val}`;
                if (isConflict || isWrong) stateDesc += ', conflict';
            } else if (this.pencilMarks[row] && this.pencilMarks[row][col] && this.pencilMarks[row][col].size > 0) {
                stateDesc = `notes ${Array.from(this.pencilMarks[row][col]).sort().join(' ')}`;
            }
            cell.setAttribute('aria-label', `Row ${row + 1} Column ${col + 1}, ${stateDesc}`);
        },

        renderSelection() {
            if (!this.elements.board) return;
            this.renderBoard();
        },

        getCorrectDigitCounts() {
            const counts = {};
            for (let d = 1; d <= 9; d++) counts[d] = 0;

            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    const val = this.board[r][c];
                    if (val >= 1 && val <= 9 && val === this.solution[r][c]) {
                        counts[val]++;
                    }
                }
            }
            return counts;
        },

        updateHUD() {
            if (this.elements.timer) {
                this.elements.timer.textContent = this.formatTime(this.timerSeconds);
            }
            if (this.elements.mistakesVal) {
                this.elements.mistakesVal.textContent = `${this.mistakes} / ${this.maxMistakes}`;
                this.elements.mistakesVal.classList.toggle('is-warning', this.mistakes >= this.maxMistakes);
            }
            if (this.elements.hintsVal) {
                this.elements.hintsVal.textContent = `${Math.max(0, this.maxHints - this.hintsUsed)}`;
            }
            if (this.elements.pencilBtn) {
                this.elements.pencilBtn.classList.toggle('active', this.pencilMode);
                this.elements.pencilBtn.setAttribute('aria-pressed', this.pencilMode ? 'true' : 'false');
            }
            if (this.elements.pencilStatus) {
                this.elements.pencilStatus.textContent = this.pencilMode ? 'ON' : 'OFF';
            }
            if (this.elements.difficultyBadge) {
                this.elements.difficultyBadge.textContent = this.difficulty.toUpperCase();
            }

            // Difficulty button active states
            if (this.elements.diffButtons && this.elements.diffButtons.length) {
                this.elements.diffButtons.forEach((btn) => {
                    const isActive = (btn.dataset.sudokuDiff === this.difficulty);
                    btn.classList.toggle('active', isActive);
                    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
                });
            }

            // Tool button disabled states
            const locked = Boolean(this.isCompleted || this.hasWon || this.isPausedState);
            if (this.elements.undoBtn) {
                this.elements.undoBtn.disabled = locked || this.history.length === 0;
            }
            if (this.elements.eraseBtn) {
                this.elements.eraseBtn.disabled = locked;
            }
            if (this.elements.pencilBtn) {
                this.elements.pencilBtn.disabled = locked;
            }
            if (this.elements.hintBtn) {
                this.elements.hintBtn.disabled = locked || this.hintsUsed >= this.maxHints;
            }

            // Keypad remaining counts & active states
            if (this.elements.keypadButtons && this.elements.keypadButtons.length) {
                const remaining = this.getRemainingDigitCounts();
                const correctCounts = this.getCorrectDigitCounts();

                this.elements.keypadButtons.forEach((btn) => {
                    const digit = parseInt(btn.dataset.sudokuDigit, 10);
                    const isDigitCompleted = correctCounts[digit] >= 9;
                    const remCount = Math.max(0, remaining[digit]);

                    btn.classList.toggle('active', this.selectedDigit === digit);
                    btn.classList.toggle('is-completed', isDigitCompleted);
                    btn.disabled = locked || isDigitCompleted;

                    const countEl = document.getElementById(`sudoku-digit-count-${digit}`);
                    if (countEl) {
                        countEl.textContent = isDigitCompleted ? '✓' : String(remCount);
                    }
                });
            }
        },

        updateTimerUI() {
            if (this.elements.timer) {
                this.elements.timer.textContent = this.formatTime(this.timerSeconds);
            }
        },

        updatePauseUI() {
            if (this.elements.view) {
                this.elements.view.classList.toggle('is-paused', this.isPausedState);
            }
            const showManualMask = Boolean(this.manualPaused && this.isPausedState && !this.hasWon && !this.isCompleted);
            if (this.elements.pauseOverlay) {
                this.elements.pauseOverlay.classList.toggle('hidden', !showManualMask);
            }
            if (this.elements.pauseBtn) {
                this.elements.pauseBtn.classList.toggle('hidden', showManualMask);
                this.elements.pauseBtn.disabled = Boolean(this.hasWon || this.isCompleted);
            }
            if (this.elements.resumeBtn) {
                this.elements.resumeBtn.classList.toggle('hidden', !showManualMask);
            }
        },

        hideOverlays() {
            if (this.elements.winOverlay) {
                this.elements.winOverlay.classList.add('hidden');
            }
            if (this.elements.pauseOverlay) {
                this.elements.pauseOverlay.classList.add('hidden');
            }
        },

        showVictoryModal() {
            if (this.elements.newRecordBadge) {
                this.elements.newRecordBadge.classList.toggle('hidden', !this.lastNewRecord);
            }
            if (this.elements.winDifficulty) {
                this.elements.winDifficulty.textContent = this.difficulty.toUpperCase();
            }
            if (this.elements.winTime) {
                this.elements.winTime.textContent = this.formatTime(this.timerSeconds);
            }
            if (this.elements.winMistakes) {
                this.elements.winMistakes.textContent = String(this.mistakes);
            }
            if (this.elements.winHints) {
                this.elements.winHints.textContent = String(this.hintsUsed);
            }
            if (this.elements.winMsg) {
                const diffLabel = this.difficulty.charAt(0).toUpperCase() + this.difficulty.slice(1);
                this.elements.winMsg.textContent = `Solved ${diffLabel} Sudoku in ${this.formatTime(this.timerSeconds)} with ${this.mistakes} mistake${this.mistakes === 1 ? '' : 's'}!`;
            }
            if (this.elements.winOverlay) {
                this.elements.winOverlay.classList.remove('hidden');
            }
        }
    };

    // Global & CommonJS Export
    if (typeof window !== 'undefined') {
        window.SudokuGame = SudokuGame;
    }
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = SudokuGame;
    }
})();
