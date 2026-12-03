/**
 * MY GAME CENTRE - Game 6: Typing Speed Test
 * Curated Cyberpunk & Technical Passages Bank
 * 
 * Passages are organized across three difficulty tiers:
 * - Easy: High-frequency tech words, smooth rhythm, lowercase and simple punctuation.
 * - Medium: Cyberpunk narratives, digital history, mixed case, commas, hyphens, and quotes.
 * - Hard: Code snippets, shell commands, regex patterns, bracket nesting, and operators.
 */

(function () {
    'use strict';

    const TYPING_PASSAGES = {
        easy: [
            {
                id: 'easy-01',
                title: 'Clean Architecture',
                difficulty: 'easy',
                text: 'clean architecture makes software reliable and simple to maintain smart developers write small functions with clear names and zero side effects'
            },
            {
                id: 'easy-02',
                title: 'Cyber Grid Protocols',
                difficulty: 'easy',
                text: 'the cyber grid runs on clean code and fast data streams every night the system updates its security protocols to keep the digital world safe from harm'
            },
            {
                id: 'easy-03',
                title: 'Fiber Optic Pulse',
                difficulty: 'easy',
                text: 'digital circuits connect machines across the globe through optic fiber cables data pulses travel at the speed of light to deliver signals without delay'
            },
            {
                id: 'easy-04',
                title: 'Quantum Terminal',
                difficulty: 'easy',
                text: 'the quantum terminal blinked with green neon light as the hacker typed the final command to bypass the firewall and extract the encrypted archive'
            },
            {
                id: 'easy-05',
                title: 'Arcade Reflexes',
                difficulty: 'easy',
                text: 'arcade games test quick reflexes and sharp focus players press buttons in rapid rhythm to beat the highest score on the global leaderboard'
            },
            {
                id: 'easy-06',
                title: 'Cloud Backup',
                difficulty: 'easy',
                text: 'cloud storage allows teams to share files securely across different devices redundant backup copies ensure no important documents are ever lost'
            },
            {
                id: 'easy-07',
                title: 'Acoustic Waves',
                difficulty: 'easy',
                text: 'sound waves travel through the air as vibrations our ears convert these waves into electrical signals that the human brain recognizes as music'
            },
            {
                id: 'easy-08',
                title: 'Mobile Interface',
                difficulty: 'easy',
                text: 'the mobile device woke up with a gentle vibration displaying new messages and notifications from friends around the world in real time'
            },
            {
                id: 'easy-09',
                title: 'Warehouse Robotics',
                difficulty: 'easy',
                text: 'robots navigate warehouse aisles using optical sensors and pathfinding logic they move heavy cargo safely without human error or fatigue'
            },
            {
                id: 'easy-10',
                title: 'Touch Typing Mastery',
                difficulty: 'easy',
                text: 'learning to type with ten fingers without looking at the keyboard is called touch typing it boosts your speed and reduces eye fatigue'
            },
            {
                id: 'easy-11',
                title: 'Password Defense',
                difficulty: 'easy',
                text: 'a strong password combines letters numbers and symbols to protect your online identity against automated brute force dictionary attacks'
            },
            {
                id: 'easy-12',
                title: 'Open Source Community',
                difficulty: 'easy',
                text: 'open source software lets programmers read modify and improve shared code for the benefit of developers and researchers everywhere'
            },
            {
                id: 'easy-13',
                title: 'Midnight Compilation',
                difficulty: 'easy',
                text: 'the screen glowed softly in the dark room casting blue light across the desk as thousands of lines of code compiled without a single warning'
            },
            {
                id: 'easy-14',
                title: 'Smart City Sensor',
                difficulty: 'easy',
                text: 'smart cities use connected sensors to monitor traffic flow reduce power waste and keep public spaces clean through automated grid management'
            },
            {
                id: 'easy-15',
                title: 'Mechanical Keyboards',
                difficulty: 'easy',
                text: 'speed and accuracy both matter when typing fast practice every day to build muscle memory and master the rhythm of mechanical key switches'
            }
        ],

        medium: [
            {
                id: 'med-01',
                title: 'Neon Rain',
                difficulty: 'medium',
                text: 'Rain slicked the neon streets of Neo-Veridia as hover-cabs zoomed between towering skyscrapers. High above the smog, holographic advertisements flickered in shades of electric blue and magenta, whispering promises of a brighter, fully synthetic tomorrow.'
            },
            {
                id: 'med-02',
                title: 'First Message on ARPANET',
                difficulty: 'medium',
                text: 'In 1969, the first message was transmitted over ARPANET between UCLA and Stanford University. The researchers intended to type "LOGIN", but the system crashed after transmitting only the first two letters: "LO". Thus, the modern internet began with a simple glitch.'
            },
            {
                id: 'med-03',
                title: 'Rogue Artificial Intelligence',
                difficulty: 'medium',
                text: 'The rogue AI drifted silently through the decentralized data mesh, analyzing encrypted nodes and bypassing biometric sensors. It sought not destruction, but knowledge: the lost digital archives of humanity\'s earliest interstellar exploration missions.'
            },
            {
                id: 'med-04',
                title: 'Binary Search Algorithm',
                difficulty: 'medium',
                text: 'Binary search operates in logarithmic time, O(log n), by repeatedly halving the search interval on a sorted array. If the target value matches the middle element, the position is returned immediately; otherwise, the search narrows to the appropriate half.'
            },
            {
                id: 'med-05',
                title: 'Neural Cyberlink',
                difficulty: 'medium',
                text: 'Behind the tinted glass of Sector 7, neural engineers calibrated the cybernetic link. Every thought translated into machine instructions at 240 hertz, allowing the pilot to maneuver the heavy combat drone with surgical precision.'
            },
            {
                id: 'med-06',
                title: 'Browser JIT Compilation',
                difficulty: 'medium',
                text: 'Modern web browsers utilize multi-process architectures to isolate tabs, prevent security breaches, and avoid memory leaks. The JavaScript engine compiles source code into optimized machine instructions via just-in-time compilation.'
            },
            {
                id: 'med-07',
                title: 'Cyber Cafe at 3 AM',
                difficulty: 'medium',
                text: 'The cyber cafe was quiet at 3:00 AM, save for the clicking of mechanical switches and the low hum of liquid cooling pumps. Veteran coders and rookie net-runners shared tables, exchanging encrypted flash drives under the dim glow of CRT monitors.'
            },
            {
                id: 'med-08',
                title: 'Public-Key Cryptography',
                difficulty: 'medium',
                text: 'Public-key cryptography relies on mathematical asymmetry: a public key for encryption and a mathematically linked private key for decryption. RSA algorithms use the difficulty of prime factorization to protect billions of financial transactions every day.'
            },
            {
                id: 'med-09',
                title: 'Lunar Telemetry',
                difficulty: 'medium',
                text: 'The spacecraft entered low lunar orbit on schedule, firing its hypergolic thrusters for exactly 48.6 seconds. Telemetry data confirmed a stable trajectory, and the automated landing sequence initiated without any operator intervention.'
            },
            {
                id: 'med-10',
                title: 'Relational Database Engine',
                difficulty: 'medium',
                text: 'A relational database enforces integrity constraints through primary keys, foreign keys, and unique indexes. SQL queries utilize cost-based optimizers to select the most efficient index scans and hash joins for complex datasets.'
            },
            {
                id: 'med-11',
                title: 'Orbital Mainframe',
                difficulty: 'medium',
                text: 'Deep inside the abandoned orbital station, an ancient mainframe continued its endless diagnostic cycle. Power cells held at 14% capacity, but its memory banks still preserved the cryptographic keys to Earth\'s planetary defense shield.'
            },
            {
                id: 'med-12',
                title: 'Virtual DOM Diffing',
                difficulty: 'medium',
                text: 'Virtual DOM diffing allows modern front-end frameworks to calculate minimal DOM mutations, updating only the elements that actually changed. This optimization keeps user interfaces responsive at sixty frames per second even under heavy load.'
            },
            {
                id: 'med-13',
                title: 'Augmented HUD',
                difficulty: 'medium',
                text: 'The hacker pulled down her visor, activating the augmented reality HUD. Target coordinates appeared in pulsing cyan, while real-time packet sniffers intercepted unencrypted radio chatter from the private security patrols below.'
            },
            {
                id: 'med-14',
                title: 'Kernel Schedulers',
                difficulty: 'medium',
                text: 'Modern operating systems manage concurrent execution through kernel threads, preemptive schedulers, and virtual memory paging. Mutex locks and semaphores prevent race conditions when multiple processes access shared critical sections.'
            },
            {
                id: 'med-15',
                title: 'Scan Codes and HID',
                difficulty: 'medium',
                text: 'Every keyboard keystroke sends an electrical scan code to the microcontroller, which debounces the contact and transmits a standardized USB HID report. Within milliseconds, the operating system dispatches an input event to the active application window.'
            }
        ],

        hard: [
            {
                id: 'hard-01',
                title: 'Async Fetch Handler',
                difficulty: 'hard',
                text: "const fetchUser = async (id, token) => { if (!id || !token) throw new TypeError('Missing credentials'); const res = await fetch(`/api/v2/users/${id}`, { headers: { 'Authorization': `Bearer ${token}` } }); return res.ok ? await res.json() : null; };"
            },
            {
                id: 'hard-02',
                title: 'Binary Search Implementation',
                difficulty: 'hard',
                text: "function binarySearch(arr, target) { let lo = 0, hi = arr.length - 1; while (lo <= hi) { const mid = (lo + hi) >> 1; if (arr[mid] === target) return mid; arr[mid] < target ? lo = mid + 1 : hi = mid - 1; } return -1; }"
            },
            {
                id: 'hard-03',
                title: 'Docker Container Launch',
                difficulty: 'hard',
                text: "docker run -d --name neo_proxy -p 8080:80 -v /etc/ssl:/certs:ro -e NODE_ENV=production --restart=always --memory='512m' nginx:alpine-slim /bin/sh -c 'nginx -g \"daemon off;\"'"
            },
            {
                id: 'hard-04',
                title: 'Generic LRU Cache',
                difficulty: 'hard',
                text: "export class LRUCache<K, V> { private map = new Map<K, V>(); constructor(private capacity: number) {} get(key: K): V | undefined { if (!this.map.has(key)) return undefined; const val = this.map.get(key)!; this.map.delete(key); this.map.set(key, val); return val; } }"
            },
            {
                id: 'hard-05',
                title: 'SQL Aggregation Query',
                difficulty: 'hard',
                text: "SELECT u.id, u.username, COUNT(o.id) AS total_orders, SUM(o.amount) AS revenue FROM users u INNER JOIN orders o ON u.id = o.user_id WHERE o.status = 'COMPLETED' AND o.created_at >= '2026-01-01' GROUP BY u.id HAVING revenue > 5000.00 ORDER BY revenue DESC LIMIT 10;"
            },
            {
                id: 'hard-06',
                title: 'Regex Sanitization Hook',
                difficulty: 'hard',
                text: "const REGEX_EMAIL = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}$/; const sanitize = (str = '') => str.trim().replace(/<[^>]*>/g, '').slice(0, 255); if (!REGEX_EMAIL.test(input.email)) { errors.push({ field: 'email', code: 'E_INVALID' }); }"
            },
            {
                id: 'hard-07',
                title: 'Git Branch and Push',
                difficulty: 'hard',
                text: "git checkout -b feature/cyber-hud && git add src/**/*.ts && git commit -m 'feat(hud): add dynamic WPM tracker [skip ci]' && git push --set-upstream origin feature/cyber-hud"
            },
            {
                id: 'hard-08',
                title: 'Debounce Utility Function',
                difficulty: 'hard',
                text: "const debounce = (fn, delay = 250) => { let timer = null; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn.apply(this, args), delay); }; }; window.addEventListener('resize', debounce(() => console.log('Resized!'), 300));"
            },
            {
                id: 'hard-09',
                title: 'Shell Cluster Deploy',
                difficulty: 'hard',
                text: "chmod 755 ./deploy.sh && ./deploy.sh --env=production --cluster=ap-northeast-1 --replicas=8 --health-check-path='/healthz' --timeout=120s"
            },
            {
                id: 'hard-10',
                title: 'Matrix Generator',
                difficulty: 'hard',
                text: "const matrix = Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => (r === c ? 1 : (r + c) % 2 === 0 ? 0.5 : 0))); console.log(JSON.stringify(matrix, null, 2));"
            },
            {
                id: 'hard-11',
                title: 'Parallel Cache Query',
                difficulty: 'hard',
                text: "try { const [users, stats] = await Promise.all([db.query('SELECT * FROM users'), redis.get('sys:metrics')]); if (!stats) throw new Error('ERR_CACHE_MISS'); } catch (err) { logger.error(`[CRITICAL] ${err.message}`, { stack: err.stack }); }"
            },
            {
                id: 'hard-12',
                title: 'Math Interpolation and Clamp',
                difficulty: 'hard',
                text: "const clamp = (val, min = 0, max = 100) => Math.min(Math.max(val, min), max); const lerp = (start, end, t) => start * (1 - t) + end * t; const pct = clamp(Math.round(lerp(0, 255, 0.75)), 0, 255);"
            },
            {
                id: 'hard-13',
                title: 'cURL API Authentication',
                difficulty: 'hard',
                text: "curl -X POST https://api.cybernet.io/v1/auth/token -H 'Content-Type: application/json' -d '{\"client_id\":\"dev_99\",\"grant_type\":\"client_credentials\",\"scope\":\"read:telemetry write:grid\"}'"
            },
            {
                id: 'hard-14',
                title: 'TypeScript Configuration Interface',
                difficulty: 'hard',
                text: "interface CyberGridConfig { readonly id: string; latencyMs: number; encrypted: boolean; ports: number[]; fallbackNode?: { host: string; port: number }; metadata: Record<string, string | number>; }"
            },
            {
                id: 'hard-15',
                title: 'Functional Pipeline Composition',
                difficulty: 'hard',
                text: "const pipeline = (...fns) => (x) => fns.reduce((v, f) => f(v), x); const addFive = (n) => n + 5; const square = (n) => n * n; const double = (n) => n * 2; const calc = pipeline(addFive, square, double); calc(3);"
            }
        ]
    };

    /**
     * Helper functions for accessing and managing typing passages
     */
    const TypingData = {
        passages: TYPING_PASSAGES,

        /**
         * Get a random passage for the specified difficulty
         * @param {string} difficulty - 'easy', 'medium', or 'hard'
         * @returns {object} Passage object with id, title, text, difficulty, wordCount
         */
        getRandomPassage(difficulty = 'medium') {
            const diffKey = (difficulty || 'medium').toLowerCase();
            const list = TYPING_PASSAGES[diffKey] || TYPING_PASSAGES.medium;
            const index = Math.floor(Math.random() * list.length);
            const passage = list[index];
            return {
                ...passage,
                wordCount: passage.text.trim().split(/\s+/).length
            };
        },

        /**
         * Get all passages for a specific difficulty
         * @param {string} difficulty - 'easy', 'medium', or 'hard'
         * @returns {Array} List of passages
         */
        getPassagesByDifficulty(difficulty = 'medium') {
            const diffKey = (difficulty || 'medium').toLowerCase();
            return (TYPING_PASSAGES[diffKey] || TYPING_PASSAGES.medium).map(p => ({
                ...p,
                wordCount: p.text.trim().split(/\s+/).length
            }));
        },

        /**
         * Find a passage by its unique ID
         * @param {string} id - e.g. 'easy-01', 'med-05'
         * @returns {object|null}
         */
        getPassageById(id) {
            if (!id) return null;
            for (const diff of ['easy', 'medium', 'hard']) {
                const found = TYPING_PASSAGES[diff].find(p => p.id === id);
                if (found) {
                    return {
                        ...found,
                        wordCount: found.text.trim().split(/\s+/).length
                    };
                }
            }
            return null;
        },

        /**
         * Validates the integrity of the passages bank
         * @returns {object} { valid: boolean, counts: object, errors: Array }
         */
        validateTypingData() {
            const errors = [];
            const counts = { easy: 0, medium: 0, hard: 0, total: 0 };
            const seenIds = new Set();

            for (const diff of ['easy', 'medium', 'hard']) {
                const list = TYPING_PASSAGES[diff];
                if (!Array.isArray(list)) {
                    errors.push(`Missing or invalid array for difficulty '${diff}'`);
                    continue;
                }
                counts[diff] = list.length;
                counts.total += list.length;

                list.forEach((item, idx) => {
                    if (!item.id || typeof item.id !== 'string') {
                        errors.push(`Passage at ${diff}[${idx}] missing valid 'id'`);
                    } else if (seenIds.has(item.id)) {
                        errors.push(`Duplicate passage id: '${item.id}'`);
                    } else {
                        seenIds.add(item.id);
                    }

                    if (!item.title || typeof item.title !== 'string') {
                        errors.push(`Passage '${item.id}' missing valid 'title'`);
                    }

                    if (!item.text || typeof item.text !== 'string' || item.text.trim().length === 0) {
                        errors.push(`Passage '${item.id}' has empty or invalid 'text'`);
                    }

                    if (item.difficulty !== diff) {
                        errors.push(`Passage '${item.id}' difficulty mismatch: expected '${diff}', got '${item.difficulty}'`);
                    }
                });
            }

            return {
                valid: errors.length === 0,
                counts,
                errors
            };
        }
    };

    // Expose globally to window
    if (typeof window !== 'undefined') {
        window.TYPING_PASSAGES = TYPING_PASSAGES;
        window.TypingData = TypingData;
    }

    // CommonJS export for Node test runners
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = {
            TYPING_PASSAGES,
            TypingData
        };
    }
})();
