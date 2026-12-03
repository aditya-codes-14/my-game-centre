/**
 * MY GAME CENTRE - Game 9: Car Racing
 * 2D HTML5 Canvas Neon Highway Arcade Racer
 *
 * Features:
 * - 4-lane neon highway with smooth scrolling road & roadside markers
 * - Endless Survival and Time Challenge (110s / 01:50) modes
 * - Progressive traffic speed, level scaling, and guaranteed passable waves
 * - Forgiving padded AABB collision hitboxes & overtake bonus detection
 * - Delta-time clamped requestAnimationFrame loop & High-DPI rendering
 * - Keyboard (Arrows / WASD / Space) + holdable mobile steering & pedal controls
 * - Full GameManager lifecycle, Home leave confirmation, Storage & SoundManager integration
 */

(function () {
    'use strict';

    const RacingGame = {
        id: 'racing',
        name: 'Car Racing',
        initialized: false,

        // Canvas & Logical Coordinates (Strict 2:3 ratio)
        WIDTH: 400,
        HEIGHT: 600,
        ROAD_LEFT: 40,
        ROAD_RIGHT: 360,
        ROAD_WIDTH: 320,
        LANE_COUNT: 4,
        LANE_WIDTH: 80,
        CHALLENGE_DURATION: 110, // 01:50 in seconds

        canvas: null,
        ctx: null,
        dpr: 1,

        // Modes & Core State
        mode: 'endless', // 'endless' | 'challenge'
        state: 'idle',   // 'idle' | 'playing' | 'paused' | 'gameover'
        manualPaused: false,

        // Player Vehicle Physics
        player: {
            x: 178,
            y: 492,
            width: 44,
            height: 78,
            vx: 0,
            steerSpeed: 315,
            hitboxPadX: 6,
            hitboxPadY: 8
        },

        // Held Input States
        inputs: {
            left: false,
            right: false,
            boost: false,
            brake: false
        },
        touchDragActive: false,
        touchTargetX: null,

        // Speed, Telemetry & Progression
        speed: 250,
        baseCruiseSpeed: 250,
        distanceExact: 0,
        distance: 0,
        overtakeBonus: 0,
        score: 0,
        level: 1,
        timeRemaining: 110,
        lastTickSecond: -1,
        roadScrollOffset: 0,
        crashFlashAlpha: 0,

        // Traffic, Obstacles & Particles
        traffic: [],
        particles: [],
        spawnDistCounter: 0,
        nextSpawnDist: 230,

        // Stats Snapshot
        bestEndlessScore: 0,
        bestChallengeDistance: 0,

        // Timing & Loop Control
        rafId: null,
        lastTimestamp: null,
        lastEngineSoundTime: 0,
        lastPassSoundTime: 0,

        // Cached DOM Elements
        elements: {},

        // ====================================================================
        // LIFECYCLE METHODS (GameManager Contract)
        // ====================================================================

        init() {
            if (this.initialized) return;
            this.initialized = true;

            this.cacheElements();
            this.setupCanvas();
            this.bindEvents();
            this.loadStats();
            this.resetToIdle(false);
        },

        start(options = {}) {
            if (options && (options.mode === 'endless' || options.mode === 'challenge')) {
                this.mode = options.mode;
            }
            this.startRace();
        },

        pause(isManual = false) {
            if (this.state !== 'playing') return;
            this.state = 'paused';
            if (isManual) {
                this.manualPaused = true;
            }
            this.stopLoop();
            this.clearInputs();
            this.updateUI();
            this.draw();
        },

        resume() {
            if (this.state !== 'paused') return;
            this.state = 'playing';
            this.manualPaused = false;
            this.lastTimestamp = null;
            this.updateUI();
            this.startLoop();
        },

        reset(playSound = true) {
            this.resetToIdle(playSound);
        },

        cleanup() {
            this.stopLoop();
            this.clearInputs();
            if (this.state === 'playing') {
                this.state = 'paused';
            }
            this.updateUI();
        },

        isActive() {
            return Boolean(this.state === 'playing' || this.state === 'paused');
        },

        isPaused() {
            return Boolean(this.state === 'paused');
        },

        // ====================================================================
        // DOM CACHING & CANVAS SETUP
        // ====================================================================

        cacheElements() {
            this.elements = {
                view: document.getElementById('view-racing'),
                canvas: document.getElementById('racing-canvas'),
                modeEndlessBtn: document.getElementById('racing-mode-endless'),
                modeChallengeBtn: document.getElementById('racing-mode-challenge'),
                scoreVal: document.getElementById('racing-score'),
                distanceVal: document.getElementById('racing-distance'),
                speedVal: document.getElementById('racing-speed'),
                levelVal: document.getElementById('racing-level'),
                bestLabel: document.getElementById('racing-best-label'),
                bestScoreVal: document.getElementById('racing-best-score'),
                timerCard: document.getElementById('racing-timer-card'),
                timerVal: document.getElementById('racing-timer'),

                // Overlays
                startOverlay: document.getElementById('racing-start-overlay'),
                overlayStartBtn: document.getElementById('racing-overlay-start-btn'),
                pauseOverlay: document.getElementById('racing-pause-overlay'),
                overlayResumeBtn: document.getElementById('racing-overlay-resume-btn'),
                gameOverOverlay: document.getElementById('racing-gameover-overlay'),
                gameOverTitle: document.getElementById('racing-gameover-title'),
                newRecordBadge: document.getElementById('racing-new-record-badge'),
                finalScoreVal: document.getElementById('racing-final-score'),
                finalDistanceVal: document.getElementById('racing-final-distance'),
                finalBestLabel: document.getElementById('racing-final-best-label'),
                finalBestVal: document.getElementById('racing-final-best'),
                playAgainBtn: document.getElementById('racing-play-again-btn'),

                // Mobile Controls
                btnLeft: document.getElementById('racing-btn-left'),
                btnRight: document.getElementById('racing-btn-right'),
                btnBrake: document.getElementById('racing-btn-brake'),
                btnBoost: document.getElementById('racing-btn-boost'),

                // Bottom Toolbar
                startBtn: document.getElementById('racing-start-btn'),
                pauseBtn: document.getElementById('racing-pause-btn'),
                resumeBtn: document.getElementById('racing-resume-btn'),
                restartBtn: document.getElementById('racing-restart-btn')
            };

            this.canvas = this.elements.canvas;
            this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
        },

        setupCanvas() {
            if (!this.canvas || !this.ctx) return;

            this.dpr = Math.min(window.devicePixelRatio || 1, 2);
            this.canvas.width = this.WIDTH * this.dpr;
            this.canvas.height = this.HEIGHT * this.dpr;
            this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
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

        // ====================================================================
        // EVENT BINDING
        // ====================================================================

        bindEvents() {
            // Mode Switch Buttons
            const modeBtns = [
                { btn: this.elements.modeEndlessBtn, mode: 'endless' },
                { btn: this.elements.modeChallengeBtn, mode: 'challenge' }
            ];

            modeBtns.forEach(({ btn, mode }) => {
                if (!btn) return;
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (this.mode === mode) return;

                    if (this.isActive() && window.App && typeof App.showConfirmModal === 'function') {
                        const modeTitle = mode === 'challenge' ? 'Time Challenge (01:50)' : 'Endless Survival';
                        App.showConfirmModal(
                            'Switch Race Mode?',
                            `Switching to ${modeTitle} will reset your current race progress. Continue?`,
                            () => {
                                this.mode = mode;
                                this.resetToIdle(true);
                            }
                        );
                    } else {
                        this.mode = mode;
                        this.resetToIdle(true);
                    }
                });
            });

            // Start / Pause / Resume / Restart / Play Again Buttons
            if (this.elements.overlayStartBtn) {
                this.elements.overlayStartBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.startRace();
                });
            }

            if (this.elements.startBtn) {
                this.elements.startBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.startRace();
                });
            }

            if (this.elements.pauseBtn) {
                this.elements.pauseBtn.addEventListener('click', (e) => {
                    e.preventDefault();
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

            if (this.elements.restartBtn) {
                this.elements.restartBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.startRace();
                });
            }

            if (this.elements.playAgainBtn) {
                this.elements.playAgainBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.startRace();
                });
            }

            // Holdable Touch & Pointer Controls
            this.bindHoldControl(this.elements.btnLeft, 'left');
            this.bindHoldControl(this.elements.btnRight, 'right');
            this.bindHoldControl(this.elements.btnBrake, 'brake');
            this.bindHoldControl(this.elements.btnBoost, 'boost');

            // Direct Canvas Touch Drag Steering
            if (this.canvas) {
                const mapTouchToLogicalX = (clientX) => {
                    const rect = this.canvas.getBoundingClientRect();
                    if (!rect.width) return null;
                    return ((clientX - rect.left) / rect.width) * this.WIDTH;
                };

                this.canvas.addEventListener('touchstart', (e) => {
                    if (this.state !== 'playing') return;
                    if (e.touches && e.touches.length > 0) {
                        e.preventDefault();
                        this.touchDragActive = true;
                        this.touchTargetX = mapTouchToLogicalX(e.touches[0].clientX);
                    }
                }, { passive: false });

                this.canvas.addEventListener('touchmove', (e) => {
                    if (!this.touchDragActive || this.state !== 'playing') return;
                    if (e.touches && e.touches.length > 0) {
                        e.preventDefault();
                        this.touchTargetX = mapTouchToLogicalX(e.touches[0].clientX);
                    }
                }, { passive: false });

                const endTouchDrag = () => {
                    this.touchDragActive = false;
                    this.touchTargetX = null;
                };
                this.canvas.addEventListener('touchend', endTouchDrag);
                this.canvas.addEventListener('touchcancel', endTouchDrag);
            }

            // Keyboard Controls
            window.addEventListener('keydown', (e) => this.handleKeyDown(e));
            window.addEventListener('keyup', (e) => this.handleKeyUp(e));
            window.addEventListener('blur', () => {
                this.clearInputs();
                if (this.state === 'playing') {
                    this.pause(false);
                }
            });

            // Resize Listener
            window.addEventListener('resize', () => {
                this.setupCanvas();
                this.draw();
            });

            // EventBus Integration
            if (window.EventBus) {
                EventBus.on('view:change', (data) => {
                    if (data && data.to === 'racing') {
                        this.setupCanvas();
                        this.loadStats();
                        this.updateUI();
                        this.draw();
                    } else if (data && data.from === 'racing') {
                        this.cleanup();
                    }
                });

                EventBus.on('modal:close', () => {
                    if (this.elements.view && !this.elements.view.classList.contains('hidden')) {
                        if (this.state === 'paused' && !this.manualPaused && !this.isAnyModalOpen()) {
                            this.resume();
                        }
                    }
                });
            }
        },

        bindHoldControl(btn, inputKey) {
            if (!btn) return;

            const press = (e) => {
                e.preventDefault();
                if (this.state !== 'playing') return;
                this.inputs[inputKey] = true;
                btn.classList.add('is-pressed');
            };

            const release = (e) => {
                if (e && e.cancelable) {
                    e.preventDefault();
                }
                this.inputs[inputKey] = false;
                btn.classList.remove('is-pressed');
            };

            btn.addEventListener('pointerdown', press);
            btn.addEventListener('pointerup', release);
            btn.addEventListener('pointercancel', release);
            btn.addEventListener('pointerleave', release);
            btn.addEventListener('contextmenu', (e) => e.preventDefault());
        },

        handleKeyDown(e) {
            if (window.App && App.currentView !== 'racing') return;
            if (this.isAnyModalOpen()) return;

            const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
            if (e.altKey || e.metaKey || e.ctrlKey) return;

            // Spacebar: Start / Pause / Resume / Restart
            if (e.code === 'Space') {
                e.preventDefault();
                if (this.state === 'playing') {
                    this.pause(true);
                } else if (this.state === 'paused') {
                    this.resume();
                } else if (this.state === 'idle' || this.state === 'gameover') {
                    this.startRace();
                }
                return;
            }

            if (this.state !== 'playing') return;

            switch (e.code) {
                case 'ArrowLeft':
                case 'KeyA':
                    e.preventDefault();
                    this.inputs.left = true;
                    break;
                case 'ArrowRight':
                case 'KeyD':
                    e.preventDefault();
                    this.inputs.right = true;
                    break;
                case 'ArrowUp':
                case 'KeyW':
                    e.preventDefault();
                    this.inputs.boost = true;
                    break;
                case 'ArrowDown':
                case 'KeyS':
                    e.preventDefault();
                    this.inputs.brake = true;
                    break;
            }
        },

        handleKeyUp(e) {
            switch (e.code) {
                case 'ArrowLeft':
                case 'KeyA':
                    this.inputs.left = false;
                    break;
                case 'ArrowRight':
                case 'KeyD':
                    this.inputs.right = false;
                    break;
                case 'ArrowUp':
                case 'KeyW':
                    this.inputs.boost = false;
                    break;
                case 'ArrowDown':
                case 'KeyS':
                    this.inputs.brake = false;
                    break;
            }
        },

        clearInputs() {
            this.inputs.left = false;
            this.inputs.right = false;
            this.inputs.boost = false;
            this.inputs.brake = false;
            this.touchDragActive = false;
            this.touchTargetX = null;

            [this.elements.btnLeft, this.elements.btnRight, this.elements.btnBrake, this.elements.btnBoost].forEach((btn) => {
                if (btn) btn.classList.remove('is-pressed');
            });
        },

        // ====================================================================
        // HOME NAVIGATION & ABANDON CONFIRMATION
        // ====================================================================

        confirmLeave() {
            if (!this.isActive()) {
                if (window.App && typeof App.navigateTo === 'function') {
                    App.navigateTo('home');
                }
                return;
            }

            const wasManualPaused = this.manualPaused;
            this.pause(false);

            if (window.App && typeof App.showConfirmModal === 'function') {
                App.showConfirmModal(
                    'Leave Car Racing?',
                    'Your current race progress will be lost if you leave.',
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
                const leave = window.confirm('Leave Car Racing?\n\nYour current race progress will be lost if you leave.');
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

        abandonGame() {
            this.stopLoop();
            this.clearInputs();
            this.resetToIdle(false);
        },

        // ====================================================================
        // STATS & STORAGE
        // ====================================================================

        loadStats() {
            if (window.Storage && typeof Storage.getRacingStats === 'function') {
                const stats = Storage.getRacingStats();
                this.bestEndlessScore = stats.endlessHighScore || 0;
                this.bestChallengeDistance = stats.challengeBestDistance || 0;
            } else {
                this.bestEndlessScore = 0;
                this.bestChallengeDistance = 0;
            }
            this.updateBestHUD();
        },

        updateBestHUD() {
            if (!this.elements.bestScoreVal) return;
            if (this.mode === 'challenge') {
                if (this.elements.bestLabel) this.elements.bestLabel.textContent = '🏆 BEST DIST';
                this.elements.bestScoreVal.textContent = `${this.bestChallengeDistance.toLocaleString()} m`;
            } else {
                if (this.elements.bestLabel) this.elements.bestLabel.textContent = '🏆 BEST SCORE';
                this.elements.bestScoreVal.textContent = this.bestEndlessScore.toLocaleString();
            }
        },

        // ====================================================================
        // RACE SETUP & GAME LOOP
        // ====================================================================

        resetRaceVariables() {
            this.player.x = (this.WIDTH - this.player.width) / 2;
            this.player.y = this.HEIGHT - 108;
            this.player.vx = 0;

            this.baseCruiseSpeed = 250;
            this.speed = this.baseCruiseSpeed;
            this.distanceExact = 0;
            this.distance = 0;
            this.overtakeBonus = 0;
            this.score = 0;
            this.level = 1;
            this.timeRemaining = this.CHALLENGE_DURATION;
            this.lastTickSecond = -1;
            this.roadScrollOffset = 0;
            this.crashFlashAlpha = 0;

            this.traffic = [];
            this.particles = [];
            this.spawnDistCounter = 0;
            this.nextSpawnDist = 210;
            this.manualPaused = false;
            this.clearInputs();
        },

        resetToIdle(playSound = true) {
            this.stopLoop();
            this.state = 'idle';
            this.resetRaceVariables();
            this.loadStats();
            this.updateUI();
            this.draw();

            if (playSound && window.SoundManager && typeof SoundManager.playClick === 'function') {
                SoundManager.playClick();
            }
        },

        startRace() {
            this.stopLoop();
            this.resetRaceVariables();
            this.state = 'playing';
            this.lastTimestamp = null;
            this.loadStats();
            this.updateUI();

            if (window.SoundManager && typeof SoundManager.playEngine === 'function') {
                SoundManager.playEngine();
            }

            if (this.canvas && typeof this.canvas.focus === 'function') {
                try {
                    this.canvas.focus({ preventScroll: true });
                } catch (err) {
                    this.canvas.focus();
                }
            }

            this.startLoop();
        },

        startLoop() {
            this.stopLoop();
            const step = (timestamp) => {
                if (this.state !== 'playing') return;

                if (this.lastTimestamp === null) {
                    this.lastTimestamp = timestamp;
                }
                const rawDt = (timestamp - this.lastTimestamp) / 1000;
                this.lastTimestamp = timestamp;

                // Clamp delta-time to prevent tunneling / time jumps across frame drops
                const dt = Math.max(0, Math.min(rawDt, 0.05));

                this.update(dt, timestamp);
                this.draw();

                if (this.state === 'playing') {
                    this.rafId = window.requestAnimationFrame(step);
                }
            };

            this.rafId = window.requestAnimationFrame(step);
        },

        stopLoop() {
            if (this.rafId !== null) {
                window.cancelAnimationFrame(this.rafId);
                this.rafId = null;
            }
            this.lastTimestamp = null;
        },

        // ====================================================================
        // SIMULATION STEP (PHYSICS, SPAWNING, COLLISIONS, SCORING)
        // ====================================================================

        update(dt, nowMs = performance.now()) {
            if (this.state !== 'playing') return;

            // 1. Difficulty Level & Speed Target
            this.level = 1 + Math.floor(this.distanceExact / 250);
            const scaledCruise = Math.min(540, 250 + (this.level - 1) * 26);
            this.baseCruiseSpeed = scaledCruise;

            let targetSpeed = this.baseCruiseSpeed;
            if (this.inputs.boost && !this.inputs.brake) {
                targetSpeed = this.baseCruiseSpeed * 1.42;
                if (nowMs - this.lastEngineSoundTime > 220) {
                    this.lastEngineSoundTime = nowMs;
                    if (window.SoundManager && typeof SoundManager.playEngine === 'function') {
                        SoundManager.playEngine();
                    }
                }
            } else if (this.inputs.brake && !this.inputs.boost) {
                targetSpeed = Math.max(145, this.baseCruiseSpeed * 0.62);
            }

            // Smooth throttle/brake interpolation
            const lerpRate = Math.min(1, dt * 7);
            this.speed += (targetSpeed - this.speed) * lerpRate;

            // 2. Player Horizontal Steering
            let moveDir = 0;
            if (this.inputs.left) moveDir -= 1;
            if (this.inputs.right) moveDir += 1;

            if (this.touchDragActive && this.touchTargetX !== null) {
                const carCenter = this.player.x + this.player.width / 2;
                const diff = this.touchTargetX - carCenter;
                if (Math.abs(diff) > 4) {
                    const maxStep = this.player.steerSpeed * 1.25 * dt;
                    this.player.x += Math.sign(diff) * Math.min(Math.abs(diff), maxStep);
                }
            } else {
                this.player.x += moveDir * this.player.steerSpeed * dt;
            }

            // Clamp within highway curbs
            const minX = this.ROAD_LEFT + 6;
            const maxX = this.ROAD_RIGHT - this.player.width - 6;
            this.player.x = Math.max(minX, Math.min(maxX, this.player.x));

            // 3. Road Scroll, Distance & Score Accumulation
            this.roadScrollOffset = (this.roadScrollOffset + this.speed * dt) % 48;

            const metersDelta = (this.speed * 0.065) * dt;
            this.distanceExact += metersDelta;
            this.distance = Math.floor(this.distanceExact);
            this.score = this.distance + this.overtakeBonus;

            // Boost exhaust sparks
            if (this.inputs.boost && Math.random() < 0.75) {
                this.spawnExhaustParticle();
            }

            // 4. Time Challenge Countdown (110s -> 00:00)
            if (this.mode === 'challenge') {
                this.timeRemaining = Math.max(0, this.timeRemaining - dt);
                const wholeRemaining = Math.ceil(this.timeRemaining);
                if (wholeRemaining <= 5 && wholeRemaining >= 1 && wholeRemaining !== this.lastTickSecond) {
                    this.lastTickSecond = wholeRemaining;
                    if (window.SoundManager && typeof SoundManager.playTick === 'function') {
                        SoundManager.playTick();
                    }
                }
                if (this.timeRemaining <= 0) {
                    this.timeRemaining = 0;
                    this.finishChallengeComplete();
                    return;
                }
            }

            // 5. Traffic Wave Spawner
            this.spawnDistCounter += this.speed * dt;
            if (this.spawnDistCounter >= this.nextSpawnDist) {
                this.spawnDistCounter = 0;
                this.spawnTrafficWave();
                const minGap = Math.max(170, 265 - (this.level - 1) * 9);
                const maxGap = minGap + 85;
                this.nextSpawnDist = minGap + Math.random() * (maxGap - minGap);
            }

            // 6. Update Traffic, Overtake Bonus & Fair AABB Collision
            const pBox = {
                left: this.player.x + this.player.hitboxPadX,
                right: this.player.x + this.player.width - this.player.hitboxPadX,
                top: this.player.y + this.player.hitboxPadY,
                bottom: this.player.y + this.player.height - this.player.hitboxPadY
            };

            for (let i = this.traffic.length - 1; i >= 0; i--) {
                const car = this.traffic[i];
                const relSpeed = Math.max(70, this.speed - car.forwardSpeed);
                car.y += relSpeed * dt;

                // Overtake bonus when traffic passes below player
                if (!car.passed && car.y > this.player.y + this.player.height) {
                    car.passed = true;
                    this.overtakeBonus += this.inputs.boost ? 35 : 25;
                    this.score = this.distance + this.overtakeBonus;
                    if (nowMs - this.lastPassSoundTime > 140) {
                        this.lastPassSoundTime = nowMs;
                        if (window.SoundManager && typeof SoundManager.playCarPass === 'function') {
                            SoundManager.playCarPass();
                        }
                    }
                }

                // Collision Check (Forgiving Padded AABB)
                const cBox = {
                    left: car.x + car.hitboxPadX,
                    right: car.x + car.width - car.hitboxPadX,
                    top: car.y + car.hitboxPadY,
                    bottom: car.y + car.height - car.hitboxPadY
                };

                const hit = (
                    pBox.left < cBox.right &&
                    pBox.right > cBox.left &&
                    pBox.top < cBox.bottom &&
                    pBox.bottom > cBox.top
                );

                if (hit) {
                    this.handleCrash();
                    return;
                }

                // Remove off-screen vehicles
                if (car.y > this.HEIGHT + 120) {
                    this.traffic.splice(i, 1);
                }
            }

            // 7. Update Particles
            for (let i = this.particles.length - 1; i >= 0; i--) {
                const p = this.particles[i];
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                p.life -= dt;
                if (p.life <= 0) {
                    this.particles.splice(i, 1);
                }
            }

            this.updateHUD();
        },

        spawnTrafficWave() {
            // Determine max vehicles in wave (strictly <= 3 so at least 1 of 4 lanes is always clear!)
            let maxCount = 1;
            if (this.level >= 2 && Math.random() < 0.55) maxCount = 2;
            if (this.level >= 5 && Math.random() < 0.32) maxCount = 3;

            const laneIndices = [0, 1, 2, 3];
            // Fisher-Yates shuffle
            for (let i = laneIndices.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const tmp = laneIndices[i];
                laneIndices[i] = laneIndices[j];
                laneIndices[j] = tmp;
            }

            let spawned = 0;
            for (let k = 0; k < laneIndices.length && spawned < maxCount; k++) {
                const lane = laneIndices[k];

                // Ensure no active traffic already occupies top spawn zone in this lane
                const laneBlockedAtTop = this.traffic.some((c) => c.lane === lane && c.y < 150);
                if (laneBlockedAtTop) continue;

                const entity = this.createTrafficEntity(lane);
                this.traffic.push(entity);
                spawned++;
            }
        },

        createTrafficEntity(lane) {
            const roll = Math.random();
            let type = 'sedan';
            if (this.level >= 3 && roll < 0.16) {
                type = 'barrier';
            } else if (roll < 0.38) {
                type = 'truck';
            } else if (roll < 0.6) {
                type = 'interceptor';
            }

            const laneCenter = this.ROAD_LEFT + lane * this.LANE_WIDTH + this.LANE_WIDTH / 2;

            if (type === 'barrier') {
                const width = 62;
                const height = 24;
                return {
                    type,
                    lane,
                    x: laneCenter - width / 2,
                    y: -height - 20,
                    width,
                    height,
                    hitboxPadX: 5,
                    hitboxPadY: 4,
                    forwardSpeed: 0, // static hazard
                    color: '#ff3366',
                    passed: false
                };
            }

            if (type === 'truck') {
                const width = 48;
                const height = 96;
                return {
                    type,
                    lane,
                    x: laneCenter - width / 2,
                    y: -height - 20,
                    width,
                    height,
                    hitboxPadX: 5,
                    hitboxPadY: 7,
                    forwardSpeed: 75 + Math.random() * 45,
                    color: '#a855f7',
                    passed: false
                };
            }

            if (type === 'interceptor') {
                const width = 42;
                const height = 74;
                return {
                    type,
                    lane,
                    x: laneCenter - width / 2,
                    y: -height - 20,
                    width,
                    height,
                    hitboxPadX: 5,
                    hitboxPadY: 7,
                    forwardSpeed: 120 + Math.random() * 55,
                    color: '#ff9500',
                    passed: false
                };
            }

            // Standard Neon Sedan
            const width = 42;
            const height = 74;
            const sedanPalette = ['#38bdf8', '#00ff9d', '#f472b6'];
            const color = sedanPalette[Math.floor(Math.random() * sedanPalette.length)];
            return {
                type: 'sedan',
                lane,
                x: laneCenter - width / 2,
                y: -height - 20,
                width,
                height,
                hitboxPadX: 5,
                hitboxPadY: 7,
                forwardSpeed: 95 + Math.random() * 50,
                color,
                passed: false
            };
        },

        spawnExhaustParticle() {
            const offsets = [this.player.x + 12, this.player.x + this.player.width - 12];
            offsets.forEach((ox) => {
                this.particles.push({
                    x: ox + (Math.random() - 0.5) * 4,
                    y: this.player.y + this.player.height - 2,
                    vx: (Math.random() - 0.5) * 30,
                    vy: 120 + Math.random() * 80,
                    size: 2.5 + Math.random() * 2.5,
                    color: Math.random() < 0.5 ? '#00f0ff' : '#a855f7',
                    life: 0.25 + Math.random() * 0.15,
                    maxLife: 0.4
                });
            });
        },

        spawnCrashParticles() {
            const cx = this.player.x + this.player.width / 2;
            const cy = this.player.y + this.player.height / 3;
            for (let i = 0; i < 26; i++) {
                const angle = (Math.PI * 2 * i) / 26 + Math.random() * 0.2;
                const spd = 60 + Math.random() * 190;
                this.particles.push({
                    x: cx,
                    y: cy,
                    vx: Math.cos(angle) * spd,
                    vy: Math.sin(angle) * spd,
                    size: 3 + Math.random() * 4,
                    color: i % 2 === 0 ? '#ff3366' : '#ffd700',
                    life: 0.45 + Math.random() * 0.35,
                    maxLife: 0.8
                });
            }
        },

        handleCrash() {
            this.state = 'gameover';
            this.manualPaused = false;
            this.crashFlashAlpha = 0.7;
            this.spawnCrashParticles();
            this.stopLoop();
            this.clearInputs();

            if (window.SoundManager && typeof SoundManager.playCarCrash === 'function') {
                SoundManager.playCarCrash();
            }

            let isNewRecord = false;
            if (this.mode === 'endless') {
                isNewRecord = this.score > this.bestEndlessScore;
                if (window.Storage && typeof Storage.saveRacingEndlessScore === 'function') {
                    Storage.saveRacingEndlessScore(this.score);
                }
            } else {
                // Collision ends Time Challenge early; still saves achieved challenge distance
                isNewRecord = this.distance > this.bestChallengeDistance;
                if (window.Storage && typeof Storage.saveRacingChallengeDistance === 'function') {
                    Storage.saveRacingChallengeDistance(this.distance);
                }
            }

            this.loadStats();
            this.draw();
            this.showGameOverOverlay('CRASHED!', isNewRecord);
            this.updateUI();
        },

        finishChallengeComplete() {
            this.state = 'gameover';
            this.manualPaused = false;
            this.stopLoop();
            this.clearInputs();

            const isNewRecord = this.distance > this.bestChallengeDistance;
            if (window.Storage && typeof Storage.saveRacingChallengeDistance === 'function') {
                Storage.saveRacingChallengeDistance(this.distance);
            }

            if (isNewRecord && window.SoundManager && typeof SoundManager.playHighScore === 'function') {
                SoundManager.playHighScore();
            } else if (window.SoundManager && typeof SoundManager.playWin === 'function') {
                SoundManager.playWin();
            }

            this.loadStats();
            this.draw();
            this.showGameOverOverlay("TIME'S UP! SPRINT COMPLETE", isNewRecord);
            this.updateUI();
        },

        // ====================================================================
        // CANVAS RENDERING
        // ====================================================================

        draw() {
            if (!this.ctx) return;
            const ctx = this.ctx;

            // 1. Background Grass / Dark Cyber Verge
            ctx.fillStyle = '#060913';
            ctx.fillRect(0, 0, this.WIDTH, this.HEIGHT);

            // Subtle shoulder grid lines
            ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
            ctx.lineWidth = 1;
            for (let y = (this.roadScrollOffset % 48) - 48; y < this.HEIGHT; y += 48) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(this.ROAD_LEFT, y);
                ctx.moveTo(this.ROAD_RIGHT, y);
                ctx.lineTo(this.WIDTH, y);
                ctx.stroke();
            }

            // 2. Highway Asphalt
            ctx.fillStyle = '#0d1426';
            ctx.fillRect(this.ROAD_LEFT, 0, this.ROAD_WIDTH, this.HEIGHT);

            // Outer Rumble Curbs (Neon Crimson + White alternating blocks)
            const segH = 24;
            const offset = this.roadScrollOffset % (segH * 2);
            for (let y = -segH * 2 + offset; y < this.HEIGHT; y += segH) {
                const idx = Math.floor((y - offset) / segH);
                ctx.fillStyle = (Math.abs(idx) % 2 === 0) ? '#ff3366' : 'rgba(226, 232, 240, 0.75)';
                ctx.fillRect(this.ROAD_LEFT - 6, y, 6, segH);
                ctx.fillRect(this.ROAD_RIGHT, y, 6, segH);
            }

            // Road Edge Neon Glow Lines
            ctx.strokeStyle = '#00f0ff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(this.ROAD_LEFT, 0);
            ctx.lineTo(this.ROAD_LEFT, this.HEIGHT);
            ctx.moveTo(this.ROAD_RIGHT, 0);
            ctx.lineTo(this.ROAD_RIGHT, this.HEIGHT);
            ctx.stroke();

            // 3. Scrolling Dashed Lane Dividers (3 dividers for 4 lanes)
            ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
            ctx.lineWidth = 2;
            ctx.setLineDash([24, 24]);
            ctx.lineDashOffset = -this.roadScrollOffset;
            for (let lane = 1; lane < this.LANE_COUNT; lane++) {
                const lx = this.ROAD_LEFT + lane * this.LANE_WIDTH;
                ctx.beginPath();
                ctx.moveTo(lx, 0);
                ctx.lineTo(lx, this.HEIGHT);
                ctx.stroke();
            }
            ctx.setLineDash([]);
            ctx.lineDashOffset = 0;

            // Boost Speed Lines
            if (this.inputs.boost && this.state === 'playing') {
                ctx.strokeStyle = 'rgba(0, 240, 255, 0.25)';
                ctx.lineWidth = 2;
                for (let s = 0; s < 5; s++) {
                    const sx = this.ROAD_LEFT + 18 + s * 70;
                    const sy = ((this.roadScrollOffset * 4 + s * 117) % this.HEIGHT);
                    ctx.beginPath();
                    ctx.moveTo(sx, sy);
                    ctx.lineTo(sx, sy + 32);
                    ctx.stroke();
                }
            }

            // 4. Particles (Exhaust / Sparks)
            this.particles.forEach((p) => {
                const alpha = Math.max(0, p.life / p.maxLife);
                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            });

            // 5. Traffic & Obstacles
            this.traffic.forEach((car) => this.drawTrafficEntity(ctx, car));

            // 6. Player Cyber Racer
            this.drawPlayerCar(ctx);

            // 7. Crash Flash Overlay
            if (this.crashFlashAlpha > 0) {
                ctx.fillStyle = `rgba(255, 51, 102, ${this.crashFlashAlpha})`;
                ctx.fillRect(0, 0, this.WIDTH, this.HEIGHT);
                this.crashFlashAlpha = Math.max(0, this.crashFlashAlpha - 0.05);
            }
        },

        drawPlayerCar(ctx) {
            const { x, y, width, height } = this.player;

            ctx.save();

            // Headlight Beams
            const beamGrad = ctx.createLinearGradient(x + width / 2, y, x + width / 2, y - 85);
            beamGrad.addColorStop(0, 'rgba(0, 240, 255, 0.28)');
            beamGrad.addColorStop(1, 'rgba(0, 240, 255, 0)');
            ctx.fillStyle = beamGrad;
            ctx.beginPath();
            ctx.moveTo(x + 6, y + 4);
            ctx.lineTo(x - 14, y - 85);
            ctx.lineTo(x + width + 14, y - 85);
            ctx.lineTo(x + width - 6, y + 4);
            ctx.closePath();
            ctx.fill();

            // Car Shadow & Neon Underglow
            ctx.shadowColor = this.inputs.boost ? '#a855f7' : '#00f0ff';
            ctx.shadowBlur = this.inputs.boost ? 20 : 12;

            // Body Base
            ctx.fillStyle = '#0f172a';
            this.roundRect(ctx, x, y, width, height, 10);
            ctx.fill();

            ctx.lineWidth = 2;
            ctx.strokeStyle = this.inputs.boost ? '#ff3366' : '#00f0ff';
            ctx.stroke();

            ctx.shadowBlur = 0;

            // Racing Stripe
            ctx.fillStyle = '#ff3366';
            ctx.fillRect(x + width / 2 - 4, y + 4, 8, height - 8);

            // Windshield & Rear Glass
            ctx.fillStyle = '#38bdf8';
            this.roundRect(ctx, x + 7, y + 18, width - 14, 18, 4);
            ctx.fill();

            ctx.fillStyle = '#1e293b';
            this.roundRect(ctx, x + 9, y + height - 22, width - 18, 12, 3);
            ctx.fill();

            // Headlights
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(x + 6, y + 2, 8, 4);
            ctx.fillRect(x + width - 14, y + 2, 8, 4);

            // Brake / Tail Lights
            ctx.fillStyle = this.inputs.brake ? '#ff1a4b' : '#b91c1c';
            ctx.fillRect(x + 6, y + height - 4, 9, 4);
            ctx.fillRect(x + width - 15, y + height - 4, 9, 4);

            ctx.restore();
        },

        drawTrafficEntity(ctx, car) {
            const { x, y, width, height, color, type } = car;
            ctx.save();

            if (type === 'barrier') {
                // Cyber Hazard Barrier
                ctx.fillStyle = '#1e1b2e';
                this.roundRect(ctx, x, y, width, height, 5);
                ctx.fill();
                ctx.lineWidth = 2;
                ctx.strokeStyle = '#ff3366';
                ctx.stroke();

                // Warning Diagonal Stripes
                ctx.fillStyle = '#ffd700';
                for (let sx = x + 6; sx < x + width - 8; sx += 14) {
                    ctx.fillRect(sx, y + 5, 7, height - 10);
                }
                ctx.restore();
                return;
            }

            // Traffic Vehicle Glow
            ctx.shadowColor = color;
            ctx.shadowBlur = 8;

            ctx.fillStyle = '#131c31';
            this.roundRect(ctx, x, y, width, height, 8);
            ctx.fill();

            ctx.lineWidth = 2;
            ctx.strokeStyle = color;
            ctx.stroke();

            ctx.shadowBlur = 0;

            if (type === 'truck') {
                // Cyber Freight Cab + Cargo Bay
                ctx.fillStyle = 'rgba(168, 85, 247, 0.22)';
                ctx.fillRect(x + 5, y + 6, width - 10, height - 32);
                ctx.fillStyle = '#cbd5e1';
                this.roundRect(ctx, x + 7, y + height - 22, width - 14, 14, 3);
                ctx.fill();
            } else {
                // Windshield
                ctx.fillStyle = color;
                ctx.globalAlpha = 0.7;
                this.roundRect(ctx, x + 7, y + height - 32, width - 14, 14, 3);
                ctx.fill();
                ctx.globalAlpha = 1;
            }

            // Rear Tail Lights
            ctx.fillStyle = '#ff3366';
            ctx.fillRect(x + 6, y + height - 4, 8, 4);
            ctx.fillRect(x + width - 14, y + height - 4, 8, 4);

            ctx.restore();
        },

        roundRect(ctx, x, y, w, h, r) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
        },

        // ====================================================================
        // HUD & OVERLAY UPDATES
        // ====================================================================

        formatTime(totalSeconds) {
            const clamped = Math.max(0, Math.ceil(totalSeconds));
            const mins = Math.floor(clamped / 60);
            const secs = clamped % 60;
            return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        },

        updateHUD() {
            if (this.elements.scoreVal) {
                this.elements.scoreVal.textContent = this.score.toLocaleString();
            }
            if (this.elements.distanceVal) {
                this.elements.distanceVal.textContent = `${this.distance.toLocaleString()} m`;
            }
            if (this.elements.speedVal) {
                const kmh = this.state === 'playing' ? Math.round(this.speed * 0.42) : 0;
                this.elements.speedVal.textContent = `${kmh} km/h`;
            }
            if (this.elements.levelVal) {
                this.elements.levelVal.textContent = String(this.level);
            }
            if (this.elements.timerVal) {
                this.elements.timerVal.textContent = this.formatTime(this.timeRemaining);
                this.elements.timerVal.classList.toggle('is-urgent', this.mode === 'challenge' && this.timeRemaining <= 10 && this.state === 'playing');
            }
        },

        updateUI() {
            this.updateHUD();
            this.updateBestHUD();

            // Mode Button States
            const isEndless = this.mode === 'endless';
            if (this.elements.modeEndlessBtn) {
                this.elements.modeEndlessBtn.classList.toggle('active', isEndless);
                this.elements.modeEndlessBtn.setAttribute('aria-pressed', isEndless ? 'true' : 'false');
            }
            if (this.elements.modeChallengeBtn) {
                this.elements.modeChallengeBtn.classList.toggle('active', !isEndless);
                this.elements.modeChallengeBtn.setAttribute('aria-pressed', !isEndless ? 'true' : 'false');
            }

            // Challenge Timer Card Visibility
            if (this.elements.timerCard) {
                this.elements.timerCard.classList.toggle('hidden', isEndless);
            }

            // Overlays
            if (this.elements.startOverlay) {
                this.elements.startOverlay.classList.toggle('hidden', this.state !== 'idle');
            }
            if (this.elements.pauseOverlay) {
                this.elements.pauseOverlay.classList.toggle('hidden', this.state !== 'paused');
            }
            if (this.elements.gameOverOverlay) {
                this.elements.gameOverOverlay.classList.toggle('hidden', this.state !== 'gameover');
            }

            // Action Toolbar Buttons
            if (this.elements.startBtn) {
                this.elements.startBtn.classList.toggle('hidden', this.state !== 'idle');
            }
            if (this.elements.pauseBtn) {
                this.elements.pauseBtn.classList.toggle('hidden', this.state !== 'playing');
            }
            if (this.elements.resumeBtn) {
                this.elements.resumeBtn.classList.toggle('hidden', this.state !== 'paused');
            }

            // Disable touch pedals when not actively driving
            const pedalsDisabled = this.state !== 'playing';
            [this.elements.btnLeft, this.elements.btnRight, this.elements.btnBrake, this.elements.btnBoost].forEach((btn) => {
                if (btn) btn.disabled = pedalsDisabled;
            });
        },

        showGameOverOverlay(title, isNewRecord) {
            if (this.elements.gameOverTitle) {
                this.elements.gameOverTitle.textContent = title;
                const isChallengeClear = title.indexOf('COMPLETE') !== -1;
                this.elements.gameOverTitle.classList.toggle('result-win', isChallengeClear);
                this.elements.gameOverTitle.classList.toggle('result-lose', !isChallengeClear);
            }
            if (this.elements.newRecordBadge) {
                this.elements.newRecordBadge.classList.toggle('hidden', !isNewRecord);
            }
            if (this.elements.finalScoreVal) {
                this.elements.finalScoreVal.textContent = this.score.toLocaleString();
            }
            if (this.elements.finalDistanceVal) {
                this.elements.finalDistanceVal.textContent = `${this.distance.toLocaleString()} m`;
            }
            if (this.mode === 'challenge') {
                if (this.elements.finalBestLabel) this.elements.finalBestLabel.textContent = 'Best Distance';
                if (this.elements.finalBestVal) this.elements.finalBestVal.textContent = `${this.bestChallengeDistance.toLocaleString()} m`;
            } else {
                if (this.elements.finalBestLabel) this.elements.finalBestLabel.textContent = 'Best Score';
                if (this.elements.finalBestVal) this.elements.finalBestVal.textContent = this.bestEndlessScore.toLocaleString();
            }
            if (this.elements.gameOverOverlay) {
                this.elements.gameOverOverlay.classList.remove('hidden');
            }
        }
    };

    // Global & CommonJS Export
    if (typeof window !== 'undefined') {
        window.RacingGame = RacingGame;
    }
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = RacingGame;
    }
})();
