/**
 * MY GAME CENTRE - Game 7: Sudoku (Data & Generation Engine)
 * 
 * Features:
 * - 12 mathematically verified seed puzzles (Easy, Medium, Hard)
 * - Automorphic transformation pipeline:
 *   - Digit permutation (1-9 bijection)
 *   - Row permutation within 3x3 bands
 *   - Column permutation within 3x3 stacks
 *   - Band and stack swapping
 *   - Reflections (horizontal / vertical) & transposition
 *   Guarantees 100% validity and single unique solution preservation
 * - Fast backtracking solver & validator with bitmask optimization
 * - Independent module (works in browser window and headless Node/tests)
 */

(function () {
    'use strict';

    const SudokuData = {
        // ====================================================================
        // VERIFIED SEED PUZZLES (Each verified to have exactly ONE unique solution)
        // ====================================================================
        seeds: {
            easy: [
                {
                    id: 'easy-1',
                    clues: 36,
                    puzzle:   '000260701680070090190004500820100040004602900050003028009300074040050036703018000',
                    solution: '435269781682571493197834562826195347374682915951743628519326874248957136763418259'
                },
                {
                    id: 'easy-2',
                    clues: 36,
                    puzzle:   '100489006730000040000001295007120600500703008006095700914600000020000037800512004',
                    solution: '152489376739256841468371295387124659591763428246895713914637582625948137873512964'
                },
                {
                    id: 'easy-3',
                    clues: 36,
                    puzzle:   '020000080568179234090000010030040050040205090070080040050000060289634175010000020',
                    solution: '123456789568179234497823516632947851841265397975381642354712968289634175716598423'
                },
                {
                    id: 'easy-4',
                    clues: 33,
                    puzzle:   '659010280100050030200800010000135070800900002003078640302009004000001800008760000',
                    solution: '659314287187652439234897516426135978871946352593278641312589764765421893948763125'
                }
            ],
            medium: [
                {
                    id: 'medium-1',
                    clues: 26,
                    puzzle:   '000000085000210009960080100500800016000000000890006007009070052300054000480000000',
                    solution: '132649785758213649964785123543897216276531894891426537619378452327154968485962371'
                },
                {
                    id: 'medium-2',
                    clues: 28,
                    puzzle:   '000000000079050180800000007007306800450708096003502700700000005016030420000000000',
                    solution: '345871269279653184861429537197346852452718396683592741738264915516937428924185673'
                },
                {
                    id: 'medium-3',
                    clues: 28,
                    puzzle:   '000000907000420180000705026100904000050000040000507009920108000034059000507000000',
                    solution: '462831957795426183381795426173984265659312748248567319926178534834259671517643892'
                },
                {
                    id: 'medium-4',
                    clues: 24,
                    puzzle:   '020608000580009700000040000370000500600000004008000013000020000009800036000306090',
                    solution: '123678945584239761967145328372461589691583274458792613836924157219857436745316892'
                }
            ],
            hard: [
                {
                    id: 'hard-1',
                    clues: 21,
                    puzzle:   '000000012000000003002300400001800005060070800000009000008500000900040500470006000',
                    solution: '839465712146782953752391486391824675564173829287659341628537194913248567475916238'
                },
                {
                    id: 'hard-2',
                    clues: 23,
                    puzzle:   '100007090030020008009600500005300900010080002600004000300000010040000007007000300',
                    solution: '162857493534129678789643521475312986913586742628794135356478219241935867897261354'
                },
                {
                    id: 'hard-3',
                    clues: 32,
                    puzzle:   '003020600900305001001806400008102900700000008006708200002609500800203009005010300',
                    solution: '483921657967345821251876493548132976729564138136798245372689514814253769695417382'
                },
                {
                    id: 'hard-4',
                    clues: 21,
                    puzzle:   '800000000003600000070090200050007000000045700000100030001000068008500010090000400',
                    solution: '812753649943682175675491283154237896369845721287169534521974368438526917796318452'
                }
            ]
        },

        // ====================================================================
        // MATHEMATICAL AUTOMORPHIC TRANSFORMATIONS
        // ====================================================================

        /**
         * Converts 81-character string to 9x9 2D array.
         * @param {string} str
         * @returns {number[][]}
         */
        stringToGrid(str) {
            const grid = [];
            for (let r = 0; r < 9; r++) {
                grid[r] = [];
                for (let c = 0; c < 9; c++) {
                    grid[r][c] = parseInt(str.charAt(r * 9 + c), 10) || 0;
                }
            }
            return grid;
        },

        /**
         * Converts 9x9 2D array to 81-character string.
         * @param {number[][]} grid
         * @returns {string}
         */
        gridToString(grid) {
            let str = '';
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    str += (grid[r][c] || 0).toString();
                }
            }
            return str;
        },

        /**
         * Deep clones a 9x9 grid.
         * @param {number[][]} grid
         * @returns {number[][]}
         */
        cloneGrid(grid) {
            return grid.map(row => row.slice());
        },

        /**
         * Shuffles an array in place using Fisher-Yates algorithm.
         * @param {Array} arr
         * @returns {Array}
         */
        shuffle(arr) {
            for (let i = arr.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
            return arr;
        },

        /**
         * Applies isomorphic mathematical automorphisms to both puzzle and solution grids.
         * Produces over 3 trillion valid variations per seed with guaranteed single unique solution.
         * 
         * @param {string} puzzleStr - 81-char string
         * @param {string} solutionStr - 81-char string
         * @returns {{ puzzle: string, solution: string }}
         */
        transform(puzzleStr, solutionStr) {
            let pGrid = this.stringToGrid(puzzleStr);
            let sGrid = this.stringToGrid(solutionStr);

            // 1. Random Digit Permutation (1-9 Relabeling bijection)
            const digits = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
            const digitMap = { 0: 0 };
            for (let i = 1; i <= 9; i++) {
                digitMap[i] = digits[i - 1];
            }
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    pGrid[r][c] = digitMap[pGrid[r][c]];
                    sGrid[r][c] = digitMap[sGrid[r][c]];
                }
            }

            // 2. Row Permutations within each 3-row band
            for (let band = 0; band < 3; band++) {
                const bandRows = this.shuffle([0, 1, 2]);
                const origP = [pGrid[band * 3 + 0].slice(), pGrid[band * 3 + 1].slice(), pGrid[band * 3 + 2].slice()];
                const origS = [sGrid[band * 3 + 0].slice(), sGrid[band * 3 + 1].slice(), sGrid[band * 3 + 2].slice()];
                for (let i = 0; i < 3; i++) {
                    pGrid[band * 3 + i] = origP[bandRows[i]];
                    sGrid[band * 3 + i] = origS[bandRows[i]];
                }
            }

            // 3. Column Permutations within each 3-column stack
            for (let stack = 0; stack < 3; stack++) {
                const stackCols = this.shuffle([0, 1, 2]);
                const origPCols = [[], [], []];
                const origSCols = [[], [], []];
                for (let r = 0; r < 9; r++) {
                    for (let i = 0; i < 3; i++) {
                        origPCols[i][r] = pGrid[r][stack * 3 + i];
                        origSCols[i][r] = sGrid[r][stack * 3 + i];
                    }
                }
                for (let r = 0; r < 9; r++) {
                    for (let i = 0; i < 3; i++) {
                        pGrid[r][stack * 3 + i] = origPCols[stackCols[i]][r];
                        sGrid[r][stack * 3 + i] = origSCols[stackCols[i]][r];
                    }
                }
            }

            // 4. Band Swapping (Permute the three 3-row blocks)
            const bandOrder = this.shuffle([0, 1, 2]);
            const newPGridBands = [];
            const newSGridBands = [];
            for (let b = 0; b < 3; b++) {
                const targetBand = bandOrder[b];
                for (let r = 0; r < 3; r++) {
                    newPGridBands.push(pGrid[targetBand * 3 + r].slice());
                    newSGridBands.push(sGrid[targetBand * 3 + r].slice());
                }
            }
            pGrid = newPGridBands;
            sGrid = newSGridBands;

            // 5. Stack Swapping (Permute the three 3-column blocks)
            const stackOrder = this.shuffle([0, 1, 2]);
            const newPGridStacks = Array.from({ length: 9 }, () => Array(9).fill(0));
            const newSGridStacks = Array.from({ length: 9 }, () => Array(9).fill(0));
            for (let s = 0; s < 3; s++) {
                const targetStack = stackOrder[s];
                for (let c = 0; c < 3; c++) {
                    for (let r = 0; r < 9; r++) {
                        newPGridStacks[r][s * 3 + c] = pGrid[r][targetStack * 3 + c];
                        newSGridStacks[r][s * 3 + c] = sGrid[r][targetStack * 3 + c];
                    }
                }
            }
            pGrid = newPGridStacks;
            sGrid = newSGridStacks;

            // 6. Random Reflection / Transposition
            // Horizontal Flip (50% chance)
            if (Math.random() < 0.5) {
                pGrid.reverse();
                sGrid.reverse();
            }
            // Vertical Flip (50% chance)
            if (Math.random() < 0.5) {
                for (let r = 0; r < 9; r++) {
                    pGrid[r].reverse();
                    sGrid[r].reverse();
                }
            }
            // Transposition (Reflection across main diagonal, 50% chance)
            if (Math.random() < 0.5) {
                const transP = Array.from({ length: 9 }, () => Array(9).fill(0));
                const transS = Array.from({ length: 9 }, () => Array(9).fill(0));
                for (let r = 0; r < 9; r++) {
                    for (let c = 0; c < 9; c++) {
                        transP[r][c] = pGrid[c][r];
                        transS[r][c] = sGrid[c][r];
                    }
                }
                pGrid = transP;
                sGrid = transS;
            }

            return {
                puzzle: this.gridToString(pGrid),
                solution: this.gridToString(sGrid)
            };
        },

        // ====================================================================
        // SUDOKU VALIDATION UTILITIES
        // ====================================================================

        /**
         * Checks if placing digit at (row, col) is valid according to Sudoku rules.
         * 
         * @param {number[][]} grid - 9x9 2D array
         * @param {number} row - 0 to 8
         * @param {number} col - 0 to 8
         * @param {number} digit - 1 to 9
         * @returns {boolean}
         */
        isValidMove(grid, row, col, digit) {
            const boxRow = Math.floor(row / 3) * 3;
            const boxCol = Math.floor(col / 3) * 3;

            for (let i = 0; i < 9; i++) {
                // Check Row (excluding current cell)
                if (i !== col && grid[row][i] === digit) return false;
                // Check Column (excluding current cell)
                if (i !== row && grid[i][col] === digit) return false;
                // Check 3x3 Box (excluding current cell)
                const bi = boxRow + Math.floor(i / 3);
                const bj = boxCol + (i % 3);
                if ((bi !== row || bj !== col) && grid[bi][bj] === digit) return false;
            }

            return true;
        },

        /**
         * Scans the 9x9 grid and returns a Set of "row,col" keys for all cells in conflict.
         * 
         * @param {number[][]} grid - 9x9 2D array
         * @returns {Set<string>} Set of cell keys in collision, e.g. "0,3"
         */
        findConflicts(grid) {
            const conflicts = new Set();

            // Check Rows
            for (let r = 0; r < 9; r++) {
                const map = {};
                for (let c = 0; c < 9; c++) {
                    const val = grid[r][c];
                    if (val > 0) {
                        if (!map[val]) map[val] = [];
                        map[val].push(c);
                    }
                }
                Object.keys(map).forEach(val => {
                    if (map[val].length > 1) {
                        map[val].forEach(col => conflicts.add(`${r},${col}`));
                    }
                });
            }

            // Check Columns
            for (let c = 0; c < 9; c++) {
                const map = {};
                for (let r = 0; r < 9; r++) {
                    const val = grid[r][c];
                    if (val > 0) {
                        if (!map[val]) map[val] = [];
                        map[val].push(r);
                    }
                }
                Object.keys(map).forEach(val => {
                    if (map[val].length > 1) {
                        map[val].forEach(row => conflicts.add(`${row},${c}`));
                    }
                });
            }

            // Check 3x3 Boxes
            for (let br = 0; br < 3; br++) {
                for (let bc = 0; bc < 3; bc++) {
                    const map = {};
                    for (let r = 0; r < 3; r++) {
                        for (let c = 0; c < 3; c++) {
                            const curR = br * 3 + r;
                            const curC = bc * 3 + c;
                            const val = grid[curR][curC];
                            if (val > 0) {
                                if (!map[val]) map[val] = [];
                                map[val].push({ r: curR, c: curC });
                            }
                        }
                    }
                    Object.keys(map).forEach(val => {
                        if (map[val].length > 1) {
                            map[val].forEach(pos => conflicts.add(`${pos.r},${pos.c}`));
                        }
                    });
                }
            }

            return conflicts;
        },

        /**
         * Checks whether the board is completely and correctly solved.
         * 
         * @param {number[][]} grid - 9x9 2D array
         * @param {number[][]} [solution] - Optional 9x9 solution array to verify against
         * @returns {boolean}
         */
        isComplete(grid, solution) {
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    const val = grid[r][c];
                    if (!val || val < 1 || val > 9) return false;
                    if (solution && val !== solution[r][c]) return false;
                }
            }
            return this.findConflicts(grid).size === 0;
        },

        // ====================================================================
        // BACKTRACKING SOLVER & SOLUTION COUNTER
        // ====================================================================

        /**
         * Fast backtracking Sudoku solver using bitmasks and MRV heuristic.
         * 
         * @param {number[][]|string} inputGrid - 9x9 grid or 81-char string
         * @returns {string|null} 81-character solution string, or null if unsolvable
         */
        solve(inputGrid) {
            const grid = Array.isArray(inputGrid) 
                ? inputGrid.flat() 
                : inputGrid.split('').map(ch => parseInt(ch, 10) || 0);

            const solutions = [];
            this._backtrack(grid, solutions, 1);
            return solutions.length > 0 ? solutions[0] : null;
        },

        /**
         * Counts solutions for a given grid up to limit (used to verify uniqueness).
         * 
         * @param {number[][]|string} inputGrid
         * @param {number} [limit=2]
         * @returns {number} Number of solutions found (e.g. 1 = unique)
         */
        countSolutions(inputGrid, limit = 2) {
            const grid = Array.isArray(inputGrid) 
                ? inputGrid.flat() 
                : inputGrid.split('').map(ch => parseInt(ch, 10) || 0);

            const solutions = [];
            this._backtrack(grid, solutions, limit);
            return solutions.length;
        },

        /**
         * Internal bitmask-optimized backtracking routine.
         */
        _backtrack(grid, solutions, limit) {
            if (solutions.length >= limit) return;

            let bestIdx = -1;
            let minCandidates = 10;
            let bestMask = 0;

            for (let i = 0; i < 81; i++) {
                if (grid[i] === 0) {
                    const mask = this._getUsedMask(grid, i);
                    let count = 0;
                    for (let d = 1; d <= 9; d++) {
                        if ((mask & (1 << d)) === 0) count++;
                    }
                    if (count === 0) return; // Dead end
                    if (count < minCandidates) {
                        minCandidates = count;
                        bestIdx = i;
                        bestMask = mask;
                        if (count === 1) break;
                    }
                }
            }

            // If no empty cells remain, record solution
            if (bestIdx === -1) {
                solutions.push(grid.join(''));
                return;
            }

            for (let d = 1; d <= 9; d++) {
                if ((bestMask & (1 << d)) === 0) {
                    grid[bestIdx] = d;
                    this._backtrack(grid, solutions, limit);
                    grid[bestIdx] = 0;
                    if (solutions.length >= limit) return;
                }
            }
        },

        _getUsedMask(grid, idx) {
            const r = Math.floor(idx / 9);
            const c = idx % 9;
            const boxR = Math.floor(r / 3) * 3;
            const boxC = Math.floor(c / 3) * 3;
            let mask = 0;

            for (let i = 0; i < 9; i++) {
                mask |= (1 << grid[r * 9 + i]);
                mask |= (1 << grid[i * 9 + c]);
                const bi = boxR + Math.floor(i / 3);
                const bj = boxC + (i % 3);
                mask |= (1 << grid[bi * 9 + bj]);
            }
            return mask;
        },

        // ====================================================================
        // PUZZLE GENERATION API
        // ====================================================================

        /**
         * Generates a unique, guaranteed-solvable 9x9 Sudoku puzzle.
         * 
         * @param {'easy'|'medium'|'hard'} [difficulty='medium']
         * @returns {{
         *   difficulty: string,
         *   seedId: string,
         *   clues: number,
         *   puzzle: string,
         *   solution: string,
         *   puzzleGrid: number[][],
         *   solutionGrid: number[][]
         * }}
         */
        generate(difficulty = 'medium') {
            const pool = this.seeds[difficulty] || this.seeds.medium;
            const seed = pool[Math.floor(Math.random() * pool.length)];

            // Apply random automorphisms
            const transformed = this.transform(seed.puzzle, seed.solution);

            return {
                difficulty: difficulty,
                seedId: seed.id,
                clues: seed.clues,
                puzzle: transformed.puzzle,
                solution: transformed.solution,
                puzzleGrid: this.stringToGrid(transformed.puzzle),
                solutionGrid: this.stringToGrid(transformed.solution)
            };
        }
    };

    // Global & CommonJS Export
    if (typeof window !== 'undefined') {
        window.SudokuData = SudokuData;
    }
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = SudokuData;
    }
})();
