/**
 * MY GAME CENTRE - Local Storage & State Management
 * Handles persistent storage for scores, high scores, and user preferences.
 */

const STORAGE_KEYS = {
    TTT_PVC: 'mgc_ttt_pvc_scores',
    TTT_PVP: 'mgc_ttt_pvp_scores',
    SNAKE_HIGHSCORE: 'mgc_snake_highscore',
    SNAKE_TOTAL_GAMES: 'mgc_snake_total_games',
    RPS_PVC: 'mgc_rps_pvc_scores',
    RPS_PVP: 'mgc_rps_pvp_scores',
    SOUND_ENABLED: 'mgc_sound_enabled',

    // Game 4: 2048
    GAME_2048_HIGHSCORE: 'mgc_2048_highscore',
    GAME_2048_TOTAL_GAMES: 'mgc_2048_total_games',

    // Game 5: Quiz Game
    QUIZ_HIGHSCORE: 'mgc_quiz_highscore',
    QUIZ_TOTAL_GAMES: 'mgc_quiz_total_games',
    QUIZ_TOTAL_CORRECT: 'mgc_quiz_total_correct',

    // Game 6: Typing Speed Test
    TYPING_BEST_WPM: 'mgc_typing_best_wpm',
    TYPING_BEST_ACCURACY: 'mgc_typing_best_accuracy',
    TYPING_TOTAL_TESTS: 'mgc_typing_total_tests',

    // Game 7: Sudoku
    SUDOKU_GAMES_WON: 'mgc_sudoku_games_won',
    SUDOKU_BEST_TIMES: 'mgc_sudoku_best_times',

    // Game 8: Memory Match
    MEMORY_BEST_MOVES: 'mgc_memory_best_moves',
    MEMORY_GAMES_WON: 'mgc_memory_games_won',

    // Game 9: Car Racing
    RACING_ENDLESS_HIGHSCORE: 'mgc_racing_endless_highscore',
    RACING_CHALLENGE_BEST_DIST: 'mgc_racing_challenge_best_dist',
    RACING_TOTAL_RACES: 'mgc_racing_total_races'
};

// Memory fallback in case localStorage is restricted or throws an error
const memoryStore = {};

const Storage = {
    isAvailable() {
        try {
            const testKey = '__mgc_test__';
            localStorage.setItem(testKey, testKey);
            localStorage.removeItem(testKey);
            return true;
        } catch (e) {
            return false;
        }
    },

    get(key, defaultValue = null) {
        if (this.isAvailable()) {
            try {
                const item = localStorage.getItem(key);
                return item !== null ? JSON.parse(item) : defaultValue;
            } catch (e) {
                console.warn(`Storage get error for ${key}:`, e);
                return defaultValue;
            }
        }
        return memoryStore.hasOwnProperty(key) ? memoryStore[key] : defaultValue;
    },

    set(key, value) {
        if (this.isAvailable()) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (e) {
                console.warn(`Storage set error for ${key}:`, e);
            }
        }
        memoryStore[key] = value;
        return true;
    },

    remove(key) {
        if (this.isAvailable()) {
            try {
                localStorage.removeItem(key);
            } catch (e) {
                console.warn(`Storage remove error for ${key}:`, e);
            }
        }
        delete memoryStore[key];
    },

    // Tic-Tac-Toe Scores
    getTTTScores(mode = 'pvc') {
        const key = mode === 'pvp' ? STORAGE_KEYS.TTT_PVP : STORAGE_KEYS.TTT_PVC;
        if (mode === 'pvp') {
            return this.get(key, { p1Wins: 0, p2Wins: 0, draws: 0 });
        }
        return this.get(key, { wins: 0, losses: 0, draws: 0 });
    },

    saveTTTScores(mode, scores) {
        const key = mode === 'pvp' ? STORAGE_KEYS.TTT_PVP : STORAGE_KEYS.TTT_PVC;
        this.set(key, scores);
    },

    resetTTTScores(mode) {
        if (mode === 'pvp') {
            const initial = { p1Wins: 0, p2Wins: 0, draws: 0 };
            this.set(STORAGE_KEYS.TTT_PVP, initial);
            return initial;
        } else {
            const initial = { wins: 0, losses: 0, draws: 0 };
            this.set(STORAGE_KEYS.TTT_PVC, initial);
            return initial;
        }
    },

    // Snake High Score
    getSnakeHighScore() {
        return this.get(STORAGE_KEYS.SNAKE_HIGHSCORE, 0);
    },

    saveSnakeHighScore(score) {
        this.set(STORAGE_KEYS.SNAKE_HIGHSCORE, score);
    },

    getSnakeTotalGames() {
        return this.get(STORAGE_KEYS.SNAKE_TOTAL_GAMES, 0);
    },

    incrementSnakeGames() {
        const games = this.getSnakeTotalGames() + 1;
        this.set(STORAGE_KEYS.SNAKE_TOTAL_GAMES, games);
        return games;
    },

    resetSnakeScores() {
        this.set(STORAGE_KEYS.SNAKE_HIGHSCORE, 0);
        this.set(STORAGE_KEYS.SNAKE_TOTAL_GAMES, 0);
    },

    // Rock Paper Scissors Scores
    getRPSScores(mode = 'pvc') {
        const key = mode === 'pvp' ? STORAGE_KEYS.RPS_PVP : STORAGE_KEYS.RPS_PVC;
        if (mode === 'pvp') {
            return this.get(key, { p1Wins: 0, p2Wins: 0, draws: 0 });
        }
        return this.get(key, { wins: 0, losses: 0, draws: 0 });
    },

    saveRPSScores(mode, scores) {
        const key = mode === 'pvp' ? STORAGE_KEYS.RPS_PVP : STORAGE_KEYS.RPS_PVC;
        this.set(key, scores);
    },

    resetRPSScores(mode) {
        if (mode === 'pvp') {
            const initial = { p1Wins: 0, p2Wins: 0, draws: 0 };
            this.set(STORAGE_KEYS.RPS_PVP, initial);
            return initial;
        } else {
            const initial = { wins: 0, losses: 0, draws: 0 };
            this.set(STORAGE_KEYS.RPS_PVC, initial);
            return initial;
        }
    },

    // Sound Setting
    getSoundEnabled() {
        return this.get(STORAGE_KEYS.SOUND_ENABLED, true);
    },

    setSoundEnabled(enabled) {
        this.set(STORAGE_KEYS.SOUND_ENABLED, !!enabled);
    },

    // ------------------------------------------------------------------------
    // Game 4: 2048
    // ------------------------------------------------------------------------
    get2048HighScore() {
        return this.get(STORAGE_KEYS.GAME_2048_HIGHSCORE, 0);
    },

    save2048HighScore(score) {
        const current = this.get2048HighScore();
        if (score > current) {
            this.set(STORAGE_KEYS.GAME_2048_HIGHSCORE, score);
            return true;
        }
        return false;
    },

    get2048TotalGames() {
        return this.get(STORAGE_KEYS.GAME_2048_TOTAL_GAMES, 0);
    },

    increment2048Games() {
        const games = this.get2048TotalGames() + 1;
        this.set(STORAGE_KEYS.GAME_2048_TOTAL_GAMES, games);
        return games;
    },

    reset2048Scores() {
        this.set(STORAGE_KEYS.GAME_2048_HIGHSCORE, 0);
        this.set(STORAGE_KEYS.GAME_2048_TOTAL_GAMES, 0);
    },

    // ------------------------------------------------------------------------
    // Game 5: Quiz Game
    // ------------------------------------------------------------------------
    getQuizStats() {
        return {
            highScore: this.get(STORAGE_KEYS.QUIZ_HIGHSCORE, 0),
            totalGames: this.get(STORAGE_KEYS.QUIZ_TOTAL_GAMES, 0),
            totalCorrect: this.get(STORAGE_KEYS.QUIZ_TOTAL_CORRECT, 0)
        };
    },

    saveQuizResult(score, correctCount) {
        const currentHigh = this.get(STORAGE_KEYS.QUIZ_HIGHSCORE, 0);
        if (score > currentHigh) {
            this.set(STORAGE_KEYS.QUIZ_HIGHSCORE, score);
        }
        const totalGames = this.get(STORAGE_KEYS.QUIZ_TOTAL_GAMES, 0) + 1;
        this.set(STORAGE_KEYS.QUIZ_TOTAL_GAMES, totalGames);

        const totalCorrect = this.get(STORAGE_KEYS.QUIZ_TOTAL_CORRECT, 0) + (correctCount || 0);
        this.set(STORAGE_KEYS.QUIZ_TOTAL_CORRECT, totalCorrect);
    },

    resetQuizStats() {
        this.set(STORAGE_KEYS.QUIZ_HIGHSCORE, 0);
        this.set(STORAGE_KEYS.QUIZ_TOTAL_GAMES, 0);
        this.set(STORAGE_KEYS.QUIZ_TOTAL_CORRECT, 0);
    },

    // ------------------------------------------------------------------------
    // Game 6: Typing Speed Test
    // ------------------------------------------------------------------------
    getTypingStats() {
        return {
            bestWpm: this.get(STORAGE_KEYS.TYPING_BEST_WPM, 0),
            bestAccuracy: this.get(STORAGE_KEYS.TYPING_BEST_ACCURACY, 0),
            totalTests: this.get(STORAGE_KEYS.TYPING_TOTAL_TESTS, 0)
        };
    },

    saveTypingResult(wpm, accuracy) {
        const currentWpm = this.get(STORAGE_KEYS.TYPING_BEST_WPM, 0);
        if (wpm > currentWpm) {
            this.set(STORAGE_KEYS.TYPING_BEST_WPM, wpm);
        }
        const currentAcc = this.get(STORAGE_KEYS.TYPING_BEST_ACCURACY, 0);
        if (accuracy > currentAcc) {
            this.set(STORAGE_KEYS.TYPING_BEST_ACCURACY, accuracy);
        }
        const totalTests = this.get(STORAGE_KEYS.TYPING_TOTAL_TESTS, 0) + 1;
        this.set(STORAGE_KEYS.TYPING_TOTAL_TESTS, totalTests);
    },

    resetTypingStats() {
        this.set(STORAGE_KEYS.TYPING_BEST_WPM, 0);
        this.set(STORAGE_KEYS.TYPING_BEST_ACCURACY, 0);
        this.set(STORAGE_KEYS.TYPING_TOTAL_TESTS, 0);
    },

    // ------------------------------------------------------------------------
    // Game 7: Sudoku
    // ------------------------------------------------------------------------
    getSudokuStats() {
        return {
            gamesWon: this.get(STORAGE_KEYS.SUDOKU_GAMES_WON, 0),
            bestTimes: this.get(STORAGE_KEYS.SUDOKU_BEST_TIMES, { easy: null, medium: null, hard: null })
        };
    },

    saveSudokuWin(difficulty, timeSeconds) {
        const stats = this.getSudokuStats();
        stats.gamesWon++;
        if (!stats.bestTimes[difficulty] || timeSeconds < stats.bestTimes[difficulty]) {
            stats.bestTimes[difficulty] = timeSeconds;
        }
        this.set(STORAGE_KEYS.SUDOKU_GAMES_WON, stats.gamesWon);
        this.set(STORAGE_KEYS.SUDOKU_BEST_TIMES, stats.bestTimes);
    },

    resetSudokuStats() {
        this.set(STORAGE_KEYS.SUDOKU_GAMES_WON, 0);
        this.set(STORAGE_KEYS.SUDOKU_BEST_TIMES, { easy: null, medium: null, hard: null });
    },

    // ------------------------------------------------------------------------
    // Game 8: Memory Match
    // ------------------------------------------------------------------------
    getMemoryStats() {
        return {
            gamesWon: this.get(STORAGE_KEYS.MEMORY_GAMES_WON, 0),
            bestMoves: this.get(STORAGE_KEYS.MEMORY_BEST_MOVES, { easy: null, medium: null, hard: null })
        };
    },

    saveMemoryWin(difficulty, moves) {
        const stats = this.getMemoryStats();
        stats.gamesWon++;
        if (!stats.bestMoves[difficulty] || moves < stats.bestMoves[difficulty]) {
            stats.bestMoves[difficulty] = moves;
        }
        this.set(STORAGE_KEYS.MEMORY_GAMES_WON, stats.gamesWon);
        this.set(STORAGE_KEYS.MEMORY_BEST_MOVES, stats.bestMoves);
    },

    resetMemoryStats() {
        this.set(STORAGE_KEYS.MEMORY_GAMES_WON, 0);
        this.set(STORAGE_KEYS.MEMORY_BEST_MOVES, { easy: null, medium: null, hard: null });
    },

    // ------------------------------------------------------------------------
    // Game 9: Car Racing
    // ------------------------------------------------------------------------
    getRacingStats() {
        return {
            endlessHighScore: this.get(STORAGE_KEYS.RACING_ENDLESS_HIGHSCORE, 0),
            challengeBestDistance: this.get(STORAGE_KEYS.RACING_CHALLENGE_BEST_DIST, 0),
            totalRaces: this.get(STORAGE_KEYS.RACING_TOTAL_RACES, 0)
        };
    },

    saveRacingEndlessScore(score) {
        const currentHigh = this.get(STORAGE_KEYS.RACING_ENDLESS_HIGHSCORE, 0);
        if (score > currentHigh) {
            this.set(STORAGE_KEYS.RACING_ENDLESS_HIGHSCORE, score);
        }
        const total = this.get(STORAGE_KEYS.RACING_TOTAL_RACES, 0) + 1;
        this.set(STORAGE_KEYS.RACING_TOTAL_RACES, total);
    },

    saveRacingChallengeDistance(distance) {
        const currentBest = this.get(STORAGE_KEYS.RACING_CHALLENGE_BEST_DIST, 0);
        if (distance > currentBest) {
            this.set(STORAGE_KEYS.RACING_CHALLENGE_BEST_DIST, distance);
        }
        const total = this.get(STORAGE_KEYS.RACING_TOTAL_RACES, 0) + 1;
        this.set(STORAGE_KEYS.RACING_TOTAL_RACES, total);
    },

    resetRacingStats() {
        this.set(STORAGE_KEYS.RACING_ENDLESS_HIGHSCORE, 0);
        this.set(STORAGE_KEYS.RACING_CHALLENGE_BEST_DIST, 0);
        this.set(STORAGE_KEYS.RACING_TOTAL_RACES, 0);
    },

    // Clear all stats across all 9 games
    resetAllStats() {
        this.resetTTTScores('pvc');
        this.resetTTTScores('pvp');
        this.resetSnakeScores();
        this.resetRPSScores('pvc');
        this.resetRPSScores('pvp');
        this.reset2048Scores();
        this.resetQuizStats();
        this.resetTypingStats();
        this.resetSudokuStats();
        this.resetMemoryStats();
        this.resetRacingStats();
    }
};
