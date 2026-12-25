(function () {
    /* 1. LIGHT / DARK THEME TOGGLE */
    const rootHtml = document.documentElement;
    const themeBtn = document.getElementById('themeToggle');
    try {
        if (localStorage.getItem('ik_swiss_theme') === 'dark') {
            rootHtml.classList.add('dark');
        }
    } catch (err) {}

    themeBtn.addEventListener('click', function () {
        const isDark = rootHtml.classList.toggle('dark');
        try {
            localStorage.setItem('ik_swiss_theme', isDark ? 'dark' : 'light');
        } catch (err) {}
    });

    /* 2. LIVE OTTAWA CLOCK (No hyphens or dashes in formatted output) */
    const clockEl = document.getElementById('liveClock');
    function tickClock() {
        try {
            const raw = new Intl.DateTimeFormat('en-CA', {
                timeZone: 'America/Toronto',
                hour: 'numeric',
                minute: '2-digit',
                second: '2-digit',
                hour12: true,
                timeZoneName: 'short'
            }).format(new Date());
            clockEl.textContent = raw.replace(/[-–—;]/g, ' ');
        } catch (err) {
            clockEl.textContent = 'Local Time';
        }
    }
    tickClock();
    setInterval(tickClock, 1000);

    /* 3. ONE CLICK COPY EMAIL & TOAST */
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    let toastTimeout = null;

    function triggerToast(text) {
        toastMsg.textContent = text;
        toast.classList.remove('translate-y-16', 'opacity-0', 'pointer-events-none');
        toast.classList.add('translate-y-0', 'opacity-100');
        if (toastTimeout) clearTimeout(toastTimeout);
        toastTimeout = setTimeout(function () {
            toast.classList.add('translate-y-16', 'opacity-0', 'pointer-events-none');
            toast.classList.remove('translate-y-0', 'opacity-100');
        }, 2600);
    }

    const contactEmail = 'contact@kanouche.com';

    function copyEmailAddress() {
        const area = document.createElement('textarea');
        area.value = contactEmail;
        area.setAttribute('readonly', '');
        area.style.position = 'absolute';
        area.style.left = '-9999px';
        document.body.appendChild(area);
        area.select();
        // `execCommand` reports failure by returning false, not by throwing.
        let copied = false;
        try {
            copied = document.execCommand('copy');
        } catch (err) {}
        triggerToast(copied ? 'Email copied · ' + contactEmail : contactEmail);
        document.body.removeChild(area);
    }

    document.getElementById('heroCopyEmailBtn').addEventListener('click', copyEmailAddress);
    document.getElementById('footerCopyEmailBtn').addEventListener('click', copyEmailAddress);

    /* 4. GOOGLE ENGINEERING ROLE SWITCHER (Keyboard Accessible) */
    const googleRoles = {
        chrome: {
            dates: '2024 to Present',
            title: 'Chrome on iOS & Gemini Integration',
            summary: 'Engineering Chrome on iOS with Swift, Objective C, and C++, embedding Gemini capabilities directly into mobile browsing workflows, and advancing Chrome as an AI first browser.',
            bullets: [
                'Building native iOS browser features with Swift, Objective C, and C++ for smooth responsiveness and low memory overhead.',
                'Integrating Gemini intelligence directly into everyday mobile browsing workflows for contextual assistance on the go.',
                'Partnering across mobile, UX, and AI engineering teams to define an AI first browser experience on iOS.'
            ],
            tags: ['Swift & C++', 'Gemini Integration', 'AI First Browser UX', 'iOS Architecture']
        },
        android: {
            dates: '2022 to 2024',
            title: 'Android Build Systems',
            summary: 'Scaling Android platform build infrastructure, optimizing Bazel and Soong build graphs, remote caching, and improving compilation velocity for large engineering teams.',
            bullets: [
                'Optimized Bazel and Soong build graph execution across massive Android platform source trees.',
                'Improved distributed remote caching hit rates and incremental build reliability for thousands of engineers.',
                'Reduced compilation bottlenecks through build telemetry, dependency pruning, and tooling automation.'
            ],
            tags: ['Bazel & Soong', 'Build Graph Optimization', 'Distributed Caching', 'Developer Velocity']
        },
        gcp: {
            dates: '2020 to 2022',
            title: 'Google Cloud (GCP) & Cloud Solutions',
            summary: 'Designing cloud native architectures, distributed backend infrastructure, Kubernetes workloads, and high availability enterprise solutions on Google Cloud.',
            bullets: [
                'Architected cloud native backend services and containerized Kubernetes workloads on Google Cloud.',
                'Designed high availability multi region deployments focused on security, observability, and operational resilience.',
                'Guided enterprise engineering teams through complex distributed infrastructure modernizations.'
            ],
            tags: ['GCP Architecture', 'Kubernetes', 'Distributed Systems', 'Cloud Reliability']
        }
    };

    const googleTabs = Array.from(document.querySelectorAll('.google-tab'));
    const googleDetailCard = document.getElementById('googleDetailCard');

    function selectGoogleRole(roleKey) {
        const info = googleRoles[roleKey];
        if (!info) return;

        googleTabs.forEach(function (btn) {
            const active = btn.getAttribute('data-role') === roleKey;
            btn.setAttribute('aria-selected', active ? 'true' : 'false');
            if (active) {
                btn.className = 'google-tab w-full text-left p-5 rounded-2xl editorial-card flex items-center gap-4 ring-2 ring-forest/50 dark:ring-emerald-400/50 shadow-sm focus:outline-none';
            } else {
                btn.className = 'google-tab w-full text-left p-5 rounded-2xl editorial-card flex items-center gap-4 opacity-75 hover:opacity-100 focus:outline-none';
            }
        });

        googleDetailCard.classList.remove('role-fade');
        void googleDetailCard.offsetWidth;
        googleDetailCard.classList.add('role-fade');

        const listHtml = info.bullets.map(function (b) {
            return '<li class="flex items-start gap-3"><span class="mt-2 w-1.5 h-1.5 rounded-full bg-forest dark:bg-emerald-400 shrink-0"></span><span>' + b + '</span></li>';
        }).join('');

        const tagHtml = info.tags.map(function (t) {
            return '<span class="px-3 py-1 rounded-full bg-cream dark:bg-obsidian hairline font-mono text-[11px] text-ink dark:text-offwhite">' + t + '</span>';
        }).join('');

        googleDetailCard.innerHTML =
            '<div>' +
                '<p class="font-mono text-xs uppercase tracking-widest text-forest dark:text-emerald-400">' + info.dates + '</p>' +
                '<h3 class="text-2xl sm:text-3xl font-bold text-ink dark:text-offwhite mt-2">' + info.title + '</h3>' +
                '<p class="mt-4 text-sm sm:text-base text-stone dark:text-slatemuted leading-relaxed">' + info.summary + '</p>' +
                '<ul class="mt-6 space-y-3 text-sm text-ink/90 dark:text-offwhite/90 leading-relaxed">' + listHtml + '</ul>' +
            '</div>' +
            '<div class="mt-8 pt-6 hairline-t flex flex-wrap gap-2">' + tagHtml + '</div>';
    }

    googleTabs.forEach(function (tab, idx) {
        tab.addEventListener('click', function () {
            selectGoogleRole(tab.getAttribute('data-role'));
        });
        tab.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                e.preventDefault();
                const next = googleTabs[(idx + 1) % googleTabs.length];
                next.focus();
                selectGoogleRole(next.getAttribute('data-role'));
            } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                e.preventDefault();
                const prev = googleTabs[(idx - 1 + googleTabs.length) % googleTabs.length];
                prev.focus();
                selectGoogleRole(prev.getAttribute('data-role'));
            }
        });
    });
    selectGoogleRole('chrome');

    /* 5. VENTURES ACCORDION */
    document.querySelectorAll('.venture-trigger').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const targetId = btn.getAttribute('data-target');
            const panel = document.getElementById(targetId);
            const chevron = btn.querySelector('.venture-chevron');
            const isOpen = !panel.classList.contains('hidden');

            panel.classList.toggle('hidden', isOpen);
            btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
            chevron.classList.toggle('rotate-180', !isOpen);
        });
    });

    /* 6. UNIVERSITY OF OTTAWA BILINGUAL TOGGLE (Strictly Ottawa, Canada) */
    const eduBtnEn = document.getElementById('eduBtnEn');
    const eduBtnFr = document.getElementById('eduBtnFr');
    const eduSchool = document.getElementById('eduSchool');
    const eduDegreeLine = document.getElementById('eduDegreeLine');
    const eduBody = document.getElementById('eduBody');

    eduBtnEn.addEventListener('click', function () {
        eduSchool.textContent = 'University of Ottawa';
        eduDegreeLine.textContent = 'BASc in Software Engineering · Co op Program · French Immersion Stream';
        eduBody.textContent = 'Honors engineering training combining software architecture, algorithms, and distributed systems with hands on industry Co op placements and bilingual technical coursework in Ottawa, Canada.';
        eduBtnEn.className = 'px-3 py-1 rounded-full font-mono text-xs font-semibold bg-ink text-paper dark:bg-offwhite dark:text-obsidian transition-all';
        eduBtnFr.className = 'px-3 py-1 rounded-full font-mono text-xs font-semibold text-stone dark:text-slatemuted hover:text-ink dark:hover:text-offwhite transition-all';
    });

    eduBtnFr.addEventListener('click', function () {
        eduSchool.textContent = 'Université d’Ottawa';
        eduDegreeLine.textContent = 'Baccalauréat en sciences appliquées en génie logiciel · Régime coopératif · Immersion française';
        eduBody.textContent = 'Formation approfondie en architecture logicielle, algorithmes et systèmes distribués, enrichie par des stages coopératifs en industrie et un parcours technique bilingue à Ottawa, Canada.';
        eduBtnFr.className = 'px-3 py-1 rounded-full font-mono text-xs font-semibold bg-ink text-paper dark:bg-offwhite dark:text-obsidian transition-all';
        eduBtnEn.className = 'px-3 py-1 rounded-full font-mono text-xs font-semibold text-stone dark:text-slatemuted hover:text-ink dark:hover:text-offwhite transition-all';
    });

    /* =========================================================
       7. CHALLENGING 8x8 CHESS PUZZLE (Philidor Smothered Mate in 2)
       ========================================================= */
    const chessGrid = document.getElementById('chessGrid');
    const chessWrapper = document.getElementById('chessWrapper');
    const chessFeedback = document.getElementById('chessFeedback');
    const chessProgressPill = document.getElementById('chessProgressPill');
    const chessHintBtn = document.getElementById('chessHintBtn');
    const chessResetBtn = document.getElementById('chessResetBtn');

    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const pieceGlyphs = {
        wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
        bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟'
    };

    function getInitialPosition() {
        return {
            h8: 'bK', f8: 'bR', b8: 'bR', b6: 'bQ', a7: 'bP', d6: 'bP', g7: 'bP', h7: 'bP',
            h1: 'wK', f1: 'wR', d5: 'wQ', b3: 'wB', e5: 'wN', a2: 'wP', b2: 'wP', g2: 'wP', h2: 'wP'
        };
    }

    let boardState = getInitialPosition();
    let puzzleStep = 1; // 1 = awaiting 1. Qg8+, 2 = awaiting 2. Nf7#, 3 = solved
    let selectedSquare = null;
    let legalTargets = [];
    let lastMoveSquares = [];
    let hintSquares = [];
    let isAnimating = false;

    function sqToCoords(sq) {
        return { c: files.indexOf(sq[0]), r: 8 - parseInt(sq[1], 10) };
    }
    function coordsToSq(r, c) {
        if (r < 0 || r > 7 || c < 0 || c > 7) return null;
        return files[c] + (8 - r);
    }

    // Computes pseudo-legal moves (checks and pins are not validated)
    function computeWhiteLegalMoves(sq, pos) {
        const piece = pos[sq];
        if (!piece || piece[0] !== 'w') return [];
        const { r, c } = sqToCoords(sq);
        const moves = [];
        const type = piece[1];

        function addRay(dr, dc) {
            let nr = r + dr, nc = c + dc;
            while (nr >= 0 && nr <= 7 && nc >= 0 && nc <= 7) {
                const target = coordsToSq(nr, nc);
                const occ = pos[target];
                if (!occ) {
                    moves.push(target);
                } else {
                    if (occ[0] === 'b') moves.push(target);
                    break;
                }
                nr += dr;
                nc += dc;
            }
        }

        if (type === 'Q') {
            [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function (d) { addRay(d[0], d[1]); });
        } else if (type === 'R') {
            [[1,0],[-1,0],[0,1],[0,-1]].forEach(function (d) { addRay(d[0], d[1]); });
        } else if (type === 'B') {
            [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function (d) { addRay(d[0], d[1]); });
        } else if (type === 'N') {
            [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(function (d) {
                const t = coordsToSq(r + d[0], c + d[1]);
                if (t && (!pos[t] || pos[t][0] === 'b')) moves.push(t);
            });
        } else if (type === 'K') {
            [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function (d) {
                const t = coordsToSq(r + d[0], c + d[1]);
                if (t && (!pos[t] || pos[t][0] === 'b')) moves.push(t);
            });
        } else if (type === 'P') {
            const one = coordsToSq(r - 1, c);
            if (one && !pos[one]) {
                moves.push(one);
                if (r === 6) {
                    const two = coordsToSq(r - 2, c);
                    if (two && !pos[two]) moves.push(two);
                }
            }
            [-1, 1].forEach(function (dc) {
                const cap = coordsToSq(r - 1, c + dc);
                if (cap && pos[cap] && pos[cap][0] === 'b') moves.push(cap);
            });
        }
        return moves;
    }

    function renderChessBoard() {
        chessGrid.innerHTML = '';
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const sq = coordsToSq(r, c);
                const isLight = (r + c) % 2 === 0;
                const piece = boardState[sq];
                const isSelected = selectedSquare === sq;
                const isTarget = legalTargets.indexOf(sq) !== -1;
                const isLastMove = lastMoveSquares.indexOf(sq) !== -1;
                const isHint = hintSquares.indexOf(sq) !== -1;
                const isMatedKing = puzzleStep === 3 && sq === 'h8';

                let cellBg = isLight
                    ? 'bg-[#EFECE6] dark:bg-[#2A2F3A]'
                    : 'bg-[#B8C4B2] dark:bg-[#1B222C]';

                if (isLastMove) cellBg = 'bg-amber-300/65 dark:bg-amber-500/35';
                if (isHint) cellBg = 'bg-sky-300/70 dark:bg-sky-500/40';
                if (isSelected) cellBg = 'bg-emerald-400/65 dark:bg-emerald-500/45';
                if (isMatedKing) cellBg = 'bg-rose-500/75 dark:bg-rose-600/70';

                const btn = document.createElement('button');
                btn.type = 'button';
                btn.setAttribute('aria-label', 'Square ' + sq + (piece ? ' ' + piece : ''));
                btn.className = 'relative flex items-center justify-center w-full h-full focus:outline-none transition-colors ' + cellBg;

                // Rank label on file 'a'
                if (c === 0) {
                    const rankSpan = document.createElement('span');
                    rankSpan.textContent = String(8 - r);
                    rankSpan.className = 'absolute top-0.5 left-1 font-mono text-[9px] leading-none opacity-60 pointer-events-none text-ink dark:text-offwhite';
                    btn.appendChild(rankSpan);
                }
                // File label on rank '1'
                if (r === 7) {
                    const fileSpan = document.createElement('span');
                    fileSpan.textContent = files[c];
                    fileSpan.className = 'absolute bottom-0.5 right-1 font-mono text-[9px] leading-none opacity-60 pointer-events-none text-ink dark:text-offwhite';
                    btn.appendChild(fileSpan);
                }

                // Piece rendering
                if (piece) {
                    const pSpan = document.createElement('span');
                    pSpan.textContent = pieceGlyphs[piece];
                    const isWhitePiece = piece[0] === 'w';
                    pSpan.className = 'text-2xl sm:text-[27px] leading-none select-none pointer-events-none drop-shadow-xs ' +
                        (isWhitePiece
                            ? 'text-ink dark:text-amber-50'
                            : 'text-neutral-950 dark:text-sky-200');
                    btn.appendChild(pSpan);
                }

                // Legal destination indicator
                if (isTarget) {
                    const marker = document.createElement('span');
                    if (piece) {
                        marker.className = 'absolute inset-1 rounded-full border-2 border-forest dark:border-emerald-400 pointer-events-none';
                    } else {
                        marker.className = 'w-2.5 h-2.5 rounded-full bg-forest/75 dark:bg-emerald-400/80 pointer-events-none';
                    }
                    btn.appendChild(marker);
                }

                btn.addEventListener('click', function () {
                    handleSquareClick(sq);
                });

                chessGrid.appendChild(btn);
            }
        }
    }

    function handleSquareClick(sq) {
        if (isAnimating || puzzleStep === 3) return;
        hintSquares = [];

        const clickedPiece = boardState[sq];

        // If clicking a legal target of the currently selected White piece
        if (selectedSquare && legalTargets.indexOf(sq) !== -1) {
            attemptWhiteMove(selectedSquare, sq);
            return;
        }

        // Select another White piece
        if (clickedPiece && clickedPiece[0] === 'w') {
            selectedSquare = sq;
            legalTargets = computeWhiteLegalMoves(sq, boardState);
            renderChessBoard();
            return;
        }

        // Deselect
        selectedSquare = null;
        legalTargets = [];
        renderChessBoard();
    }

    function triggerWrongMove(fromSq, toSq, message) {
        isAnimating = true;
        const savedFromPiece = boardState[fromSq];
        const savedToPiece = boardState[toSq];

        boardState[toSq] = savedFromPiece;
        delete boardState[fromSq];
        selectedSquare = null;
        legalTargets = [];
        renderChessBoard();

        chessWrapper.classList.remove('chess-shake');
        void chessWrapper.offsetWidth;
        chessWrapper.classList.add('chess-shake');
        chessFeedback.textContent = message;

        setTimeout(function () {
            boardState[fromSq] = savedFromPiece;
            if (savedToPiece) boardState[toSq] = savedToPiece;
            else delete boardState[toSq];
            isAnimating = false;
            renderChessBoard();
        }, 620);
    }

    function attemptWhiteMove(fromSq, toSq) {
        // STEP 1: Looking for 1. Qg8+!!
        if (puzzleStep === 1) {
            if (fromSq === 'd5' && toSq === 'g8') {
                isAnimating = true;
                boardState['g8'] = 'wQ';
                delete boardState['d5'];
                selectedSquare = null;
                legalTargets = [];
                lastMoveSquares = ['d5', 'g8'];
                chessProgressPill.textContent = '1. Qg8+!! · Brilliant Sacrifice';
                chessFeedback.textContent = 'Brilliant sacrifice! 1. Qg8+ forces Black to capture with the Rook because your b3 Bishop guards g8, so the King cannot take...';
                renderChessBoard();

                // Black forced reply after 550ms: 1... Rxg8
                setTimeout(function () {
                    boardState['g8'] = 'bR';
                    delete boardState['f8'];
                    lastMoveSquares = ['f8', 'g8'];
                    puzzleStep = 2;
                    isAnimating = false;
                    chessProgressPill.textContent = 'Move 2 of 2 · Deliver Checkmate';
                    chessFeedback.textContent = 'Black plays 1... Rxg8, blocking the h8 King in its own corner. Move 2 of 2: Deliver checkmate!';
                    renderChessBoard();
                }, 550);
                return;
            }

            // Specific helpful tactical refutations
            if (fromSq === 'e5' && toSq === 'f7') {
                triggerWrongMove(fromSq, toSq, 'Black refutes 1. Nf7+ with 1... Rxf7! Look for a forcing Queen sacrifice on g8 first so the f8 Rook must leave f8.');
                return;
            }
            if (fromSq === 'd5' && toSq === 'f7') {
                triggerWrongMove(fromSq, toSq, 'Black refutes 1. Qf7 with 1... Rxf7! Look one square deeper along the diagonal for a forcing check.');
                return;
            }
            if (fromSq === 'e5' && toSq === 'g6') {
                triggerWrongMove(fromSq, toSq, '1. Ng6+ allows 1... hxg6 and Black escapes. Find the stunning Queen sacrifice on the back rank!');
                return;
            }
            triggerWrongMove(fromSq, toSq, 'Black survives that move and keeps the extra material. Look for a forcing Queen sacrifice along the b3 to g8 diagonal!');
            return;
        }

        // STEP 2: Looking for 2. Nf7#
        if (puzzleStep === 2) {
            if (fromSq === 'e5' && toSq === 'f7') {
                boardState['f7'] = 'wN';
                delete boardState['e5'];
                selectedSquare = null;
                legalTargets = [];
                lastMoveSquares = ['e5', 'f7'];
                puzzleStep = 3;
                chessProgressPill.textContent = '2. Nf7# · Smothered Mate Solved!';
                chessFeedback.textContent = '2. Nf7# · Smothered Mate Solved! Black’s King on h8 is completely boxed in by its own Rook and pawns.';
                renderChessBoard();
                return;
            }
            triggerWrongMove(fromSq, toSq, 'So close! Black’s King is trapped on h8 with no flight squares. Jump in with your Knight to deliver smothered mate.');
        }
    }

    chessHintBtn.addEventListener('click', function () {
        if (puzzleStep === 1) {
            hintSquares = ['d5', 'g8'];
            chessFeedback.textContent = 'Hint: Your Bishop on b3 guards g8. Sacrifice your Queen on g8 to force Black’s Rook onto g8!';
            renderChessBoard();
        } else if (puzzleStep === 2) {
            hintSquares = ['e5', 'f7'];
            chessFeedback.textContent = 'Hint: Jump your Knight from e5 to f7 for classic smothered checkmate!';
            renderChessBoard();
        }
    });

    chessResetBtn.addEventListener('click', function () {
        boardState = getInitialPosition();
        puzzleStep = 1;
        selectedSquare = null;
        legalTargets = [];
        lastMoveSquares = [];
        hintSquares = [];
        isAnimating = false;
        chessProgressPill.textContent = 'White to Move · Mate in 2';
        chessFeedback.textContent = 'Select any White piece to inspect its legal moves. Find the forcing sacrifice that seals Black’s king in the corner.';
        renderChessBoard();
    });

    renderChessBoard();

    /* =========================================================
       8. BACKYARD GARDEN & CUCUMBER TRELLIS
       ========================================================= */
    let gardenStage = 1;
    let harvestedTotal = 0;

    const gardenStageBadge = document.getElementById('gardenStageBadge');
    const moistureBar = document.getElementById('moistureBar');
    const cucumberCountEl = document.getElementById('cucumberCount');
    const gardenStory = document.getElementById('gardenStory');
    const waterGardenBtn = document.getElementById('waterGardenBtn');
    const harvestBasketBtn = document.getElementById('harvestBasketBtn');
    const replantGardenBtn = document.getElementById('replantGardenBtn');
    const waterDropsGroup = document.getElementById('waterDropsGroup');

    const gStage2 = document.getElementById('gStage2');
    const gStage3 = document.getElementById('gStage3');
    const gStage4 = document.getElementById('gStage4');

    const gardenStagesConfig = {
        1: {
            badge: 'Stage 1 · Spring Planting',
            moisture: '28%',
            story: 'Spring in Ottawa starts with fresh basil, mint, and parsley sprigs tucked beside a young cucumber seedling at the base of the cedar trellis.'
        },
        2: {
            badge: 'Stage 2 · Climbing the Lattice',
            moisture: '54%',
            story: 'Warm summer sun sends curling cucumber tendrils climbing up the wooden lattice while the companion herb bed thickens with fragrant basil and mint.'
        },
        3: {
            badge: 'Stage 3 · Golden Blossoms',
            moisture: '78%',
            story: 'Bright yellow cucumber flowers bloom all across the vine as bees visit the garden and we clip fresh parsley and mint for dinner.'
        },
        4: {
            badge: 'Stage 4 · Cucumber Harvest',
            moisture: '100%',
            story: 'Crisp dark green cucumbers hang heavy on the trellis, echoing last season’s bumper cucumber crop that kept our kitchen stocked all summer!'
        }
    };

    function triggerWaterDroplets() {
        waterDropsGroup.classList.remove('water-drop-anim');
        void waterDropsGroup.offsetWidth;
        waterDropsGroup.classList.add('water-drop-anim');
    }

    function syncGardenUI() {
        const cfg = gardenStagesConfig[gardenStage];
        gardenStageBadge.textContent = cfg.badge;
        moistureBar.style.width = cfg.moisture;
        gardenStory.textContent = cfg.story;

        gStage2.style.opacity = gardenStage >= 2 ? '1' : '0';
        gStage2.style.transform = gardenStage >= 2 ? 'scaleY(1)' : 'scaleY(0.75)';

        gStage3.style.opacity = gardenStage >= 3 ? '1' : '0';
        gStage3.style.transform = gardenStage >= 3 ? 'scale(1)' : 'scale(0.75)';

        gStage4.style.opacity = gardenStage >= 4 ? '1' : '0';
        gStage4.style.transform = gardenStage >= 4 ? 'scale(1)' : 'scale(0.75)';

        if (gardenStage === 4) {
            waterGardenBtn.classList.add('hidden');
            harvestBasketBtn.classList.remove('hidden');
            harvestBasketBtn.classList.add('inline-flex');
            replantGardenBtn.classList.remove('hidden');
        } else {
            waterGardenBtn.classList.remove('hidden');
            harvestBasketBtn.classList.add('hidden');
            harvestBasketBtn.classList.remove('inline-flex');
            replantGardenBtn.classList.add('hidden');
        }
    }

    waterGardenBtn.addEventListener('click', function () {
        triggerWaterDroplets();
        if (gardenStage < 4) {
            gardenStage += 1;
            syncGardenUI();
        }
    });

    harvestBasketBtn.addEventListener('click', function () {
        harvestedTotal += 4;
        cucumberCountEl.textContent = String(harvestedTotal);
        gStage4.style.opacity = '0';
        harvestBasketBtn.classList.add('hidden');
        harvestBasketBtn.classList.remove('inline-flex');
        gardenStory.textContent = 'Four crisp backyard cucumbers added to the harvest basket alongside fresh basil and mint! Replant whenever you want to grow another batch.';
        triggerToast('Harvested 4 crisp garden cucumbers!');
    });

    replantGardenBtn.addEventListener('click', function () {
        gardenStage = 1;
        syncGardenUI();
    });

    /* =========================================================
       9. SLIDING PASSPORT STAMP CAROUSEL (22 Destinations + Crisp SVG Flags)
       ========================================================= */
    function renderFlagSvg(code) {
        const flags = {
            IE: '<rect width="12" height="24" fill="#169B62"/><rect x="12" width="12" height="24" fill="#FFFFFF"/><rect x="24" width="12" height="24" fill="#FF883E"/>',
            GB: '<rect width="36" height="24" fill="#012169"/><path d="M0 0L36 24M36 0L0 24" stroke="#FFFFFF" stroke-width="4"/><path d="M0 0L36 24M36 0L0 24" stroke="#C8102E" stroke-width="2"/><path d="M18 0V24M0 12H36" stroke="#FFFFFF" stroke-width="6"/><path d="M18 0V24M0 12H36" stroke="#C8102E" stroke-width="3.5"/>',
            MA: '<rect width="36" height="24" fill="#C1272D"/><polygon points="18,6.5 19.6,11.3 24.6,11.3 20.5,14.2 22.1,19 18,16.1 13.9,19 15.5,14.2 11.4,11.3 16.4,11.3" fill="none" stroke="#006233" stroke-width="1.3"/>',
            FR: '<rect width="12" height="24" fill="#002395"/><rect x="12" width="12" height="24" fill="#FFFFFF"/><rect x="24" width="12" height="24" fill="#ED2939"/>',
            ES: '<rect width="36" height="24" fill="#AA151B"/><rect y="6" width="36" height="12" fill="#F1BF00"/>',
            PT: '<rect width="14" height="24" fill="#006600"/><rect x="14" width="22" height="24" fill="#FF0000"/><circle cx="14" cy="12" r="4.2" fill="#FFCC00"/>',
            IS: '<rect width="36" height="24" fill="#02529C"/><path d="M11 0V24M0 12H36" stroke="#FFFFFF" stroke-width="5"/><path d="M11 0V24M0 12H36" stroke="#DC1E35" stroke-width="2.5"/>',
            CA: '<rect width="9" height="24" fill="#D80621"/><rect x="9" width="18" height="24" fill="#FFFFFF"/><rect x="27" width="9" height="24" fill="#D80621"/><polygon points="18,6 19.8,10 23,9.5 20.5,13 22,16 18,15 14,16 15.5,13 13,9.5 16.2,10" fill="#D80621"/>',
            IT: '<rect width="12" height="24" fill="#009246"/><rect x="12" width="12" height="24" fill="#FFFFFF"/><rect x="24" width="12" height="24" fill="#CE2B37"/>',
            GR: '<rect width="36" height="24" fill="#0D5EAF"/><path d="M0 4H36M0 9.3H36M0 14.6H36M0 20H36" stroke="#FFFFFF" stroke-width="2.6"/><rect width="14" height="13" fill="#0D5EAF"/><path d="M7 0V13M0 6.5H14" stroke="#FFFFFF" stroke-width="2.6"/>',
            US: '<rect width="36" height="24" fill="#B22234"/><path d="M0 3.7H36M0 7.4H36M0 11.1H36M0 14.8H36M0 18.5H36M0 22.2H36" stroke="#FFFFFF" stroke-width="1.8"/><rect width="15" height="13" fill="#3C3B6E"/>',
            SG: '<rect width="36" height="12" fill="#EF3340"/><rect y="12" width="36" height="12" fill="#FFFFFF"/><circle cx="8.5" cy="6" r="3.8" fill="#FFFFFF"/><circle cx="10" cy="6" r="3.4" fill="#EF3340"/>',
            TH: '<rect width="36" height="24" fill="#A51931"/><rect y="4" width="36" height="16" fill="#F4F5F8"/><rect y="8" width="36" height="8" fill="#2D2A4A"/>',
            VN: '<rect width="36" height="24" fill="#DA251D"/><polygon points="18,5.5 19.7,10.5 25,10.5 20.7,13.6 22.3,18.6 18,15.5 13.7,18.6 15.3,13.6 11,10.5 16.3,10.5" fill="#FFFF00"/>',
            MY: '<rect width="36" height="24" fill="#CC0001"/><path d="M0 3.4H36M0 6.8H36M0 10.2H36M0 13.6H36M0 17H36M0 20.4H36" stroke="#FFFFFF" stroke-width="1.7"/><rect width="18" height="13" fill="#010066"/><circle cx="8.5" cy="6.5" r="3.6" fill="#FFCC00"/><circle cx="10" cy="6.5" r="3" fill="#010066"/>',
            KH: '<rect width="36" height="24" fill="#032EA1"/><rect y="6" width="36" height="12" fill="#E00025"/><polygon points="13,15 15,10 18,8 21,10 23,15" fill="#FFFFFF"/>',
            PE: '<rect width="12" height="24" fill="#D91023"/><rect x="12" width="12" height="24" fill="#FFFFFF"/><rect x="24" width="12" height="24" fill="#D91023"/>',
            AR: '<rect width="36" height="24" fill="#74ACDF"/><rect y="8" width="36" height="8" fill="#FFFFFF"/><circle cx="18" cy="12" r="2.5" fill="#F6B40E"/>',
            CO: '<rect width="36" height="12" fill="#FCD116"/><rect y="12" width="36" height="6" fill="#003893"/><rect y="18" width="36" height="6" fill="#CE1126"/>',
            JM: '<rect width="36" height="24" fill="#009B3A"/><polygon points="0,0 14,12 0,24" fill="#000000"/><polygon points="36,0 22,12 36,24" fill="#000000"/><path d="M0 0L36 24M36 0L0 24" stroke="#FED100" stroke-width="3.6"/>',
            AW: '<rect width="36" height="24" fill="#418FDE"/><rect y="16" width="36" height="2" fill="#FAD600"/><rect y="20" width="36" height="2" fill="#FAD600"/><polygon points="7,3 8.2,5.8 11,7 8.2,8.2 7,11 5.8,8.2 3,7 5.8,5.8" fill="#EF3340" stroke="#FFFFFF" stroke-width="0.6"/>',
            CU: '<rect width="36" height="24" fill="#002A8F"/><path d="M0 7.2H36M0 16.8H36" stroke="#FFFFFF" stroke-width="4.8"/><polygon points="0,0 17,12 0,24" fill="#CF142B"/><circle cx="6" cy="12" r="2.3" fill="#FFFFFF"/>'
        };
        return '<svg class="w-8 h-5 rounded-[4px] hairline shrink-0 shadow-2xs" viewBox="0 0 36 24" aria-hidden="true">' + (flags[code] || '') + '</svg>';
    }

    const passportDestinations = [
        { city: 'Dublin', country: 'Ireland', iata: 'DUB', region: 'Europe', flag: 'IE', note: 'Georgian brick streets, cozy bookshops, and windy cliffs along the Irish coast.' },
        { city: 'London', country: 'United Kingdom', iata: 'LHR', region: 'Europe', flag: 'GB', note: 'Thames walks, vibrant food markets, and unmatched matchday football atmosphere.' },
        { city: 'Casablanca', country: 'Morocco', iata: 'CMN', region: 'Africa', flag: 'MA', note: 'Atlantic ocean breeze, intricate zellij tilework, mint tea, and warm hospitality.' },
        { city: 'Paris', country: 'France', iata: 'CDG', region: 'Europe', flag: 'FR', note: 'Morning boulangeries, timeless boulevards, and effortless French conversations.' },
        { city: 'Barcelona', country: 'Spain', iata: 'BCN', region: 'Europe', flag: 'ES', note: 'Gaudí architecture, sunny Mediterranean plazas, and late evening tapas.' },
        { city: 'Porto', country: 'Portugal', iata: 'OPO', region: 'Europe', flag: 'PT', note: 'Azulejo facades cascading down to the Douro river and golden sunset bridges.' },
        { city: 'Reykjavík', country: 'Iceland', iata: 'KEF', region: 'Europe', flag: 'IS', note: 'Geothermal mists, black sand horizons, waterfalls, and crisp subarctic air.' },
        { city: 'Montreal', country: 'Canada', iata: 'YUL', region: 'Americas', flag: 'CA', note: 'Cobblestone streets in Old Montreal, incredible cafés, and vibrant summer festivals.' },
        { city: 'Rome', country: 'Italy', iata: 'FCO', region: 'Europe', flag: 'IT', note: 'Ancient ruins around every corner, lively piazzas, and unforgettable espresso.' },
        { city: 'Mykonos', country: 'Greece', iata: 'JMK', region: 'Europe', flag: 'GR', note: 'Whitewashed Cycladic lanes, iconic windmills, and crystal clear Aegean coves.' },
        { city: 'San Francisco', country: 'United States', iata: 'SFO', region: 'Americas', flag: 'US', note: 'Coastal fog rolling past the Golden Gate, steep hills, and Bay Area engineering energy.' },
        { city: 'Singapore', country: 'Singapore', iata: 'SIN', region: 'Asia', flag: 'SG', note: 'Lush vertical gardens, futuristic skyline views, and legendary hawker food stalls.' },
        { city: 'Bangkok', country: 'Thailand', iata: 'BKK', region: 'Asia', flag: 'TH', note: 'Glittering riverside temples, tuk tuk rides, and electric night market flavors.' },
        { city: 'Hanoi', country: 'Vietnam', iata: 'HAN', region: 'Asia', flag: 'VN', note: 'Tree lined lakes, Old Quarter street corners, and rich Vietnamese coffee.' },
        { city: 'Johor Bahru', country: 'Malaysia', iata: 'JHB', region: 'Asia', flag: 'MY', note: 'Warm tropical evenings, bustling night bazaars, and bold Malaysian spices.' },
        { city: 'Siem Reap', country: 'Cambodia', iata: 'SAI', region: 'Asia', flag: 'KH', note: 'Sunrise light breaking over the ancient stone towers of Angkor Wat.' },
        { city: 'Lima', country: 'Peru', iata: 'LIM', region: 'Americas', flag: 'PE', note: 'Dramatic Pacific cliffs in Miraflores and world class Peruvian ceviche.' },
        { city: 'Buenos Aires', country: 'Argentina', iata: 'EZE', region: 'Americas', flag: 'AR', note: 'Leafy avenues, passionate football culture, and lively neighborhood cafés.' },
        { city: 'Cartagena', country: 'Colombia', iata: 'CTG', region: 'Americas', flag: 'CO', note: 'Colorful colonial balconies draped in bougainvillea along the Caribbean coast.' },
        { city: 'Montego Bay', country: 'Jamaica', iata: 'MBJ', region: 'Americas', flag: 'JM', note: 'Turquoise bays, smoky jerk seasoning, and laid back island warmth.' },
        { city: 'Aruba', country: 'Aruba', iata: 'AUA', region: 'Americas', flag: 'AW', note: 'Divi divi trees leaning into warm trade winds over white coral beaches.' },
        { city: 'Havana', country: 'Cuba', iata: 'HAV', region: 'Americas', flag: 'CU', note: 'Pastel Malecón seawalls, vintage chrome cruisers, and live acoustic rhythms.' }
    ];

    // Cycling vintage passport ink palettes (navy, crimson, emerald, burgundy)
    const stampInks = [
        { border: 'border-blue-800/45 dark:border-sky-400/45', text: 'text-blue-900 dark:text-sky-300', rot: '-rotate-3' },
        { border: 'border-rose-800/45 dark:border-rose-400/45', text: 'text-rose-900 dark:text-rose-300', rot: 'rotate-2' },
        { border: 'border-emerald-800/45 dark:border-emerald-400/45', text: 'text-emerald-900 dark:text-emerald-300', rot: '-rotate-2' },
        { border: 'border-purple-900/45 dark:border-fuchsia-400/45', text: 'text-purple-950 dark:text-fuchsia-300', rot: 'rotate-3' }
    ];

    const passportTrack = document.getElementById('passportTrack');
    const passportCounter = document.getElementById('passportCounter');
    const passportProgress = document.getElementById('passportProgress');
    const regionPills = document.querySelectorAll('.region-pill');

    function renderPassportCards(filterRegion) {
        const list = filterRegion === 'All'
            ? passportDestinations
            : passportDestinations.filter(function (d) { return d.region === filterRegion; });

        passportCounter.textContent = list.length + (list.length === 1 ? ' place' : ' places');

        passportTrack.innerHTML = list.map(function (item, i) {
            const ink = stampInks[i % stampInks.length];
            return (
                '<div class="passport-card shrink-0 w-[250px] sm:w-[270px] p-5 rounded-2xl bg-[#FBF9F4] dark:bg-[#191D26] hairline flex flex-col justify-between gap-4 shadow-xs">' +
                    '<div class="flex items-start justify-between gap-3">' +
                        '<div class="flex items-center gap-2.5 min-w-0">' +
                            renderFlagSvg(item.flag) +
                            '<div class="min-w-0">' +
                                '<h4 class="text-base font-bold text-ink dark:text-offwhite truncate">' + item.city + '</h4>' +
                                '<p class="text-xs text-stone dark:text-slatemuted truncate">' + item.country + '</p>' +
                            '</div>' +
                        '</div>' +
                        '<div class="px-2.5 py-1 rounded-lg border-2 border-dashed ' + ink.border + ' ' + ink.rot + ' text-center shrink-0">' +
                            '<span class="block font-mono text-xs font-bold ' + ink.text + '">' + item.iata + '</span>' +
                            '<span class="block font-mono text-[8px] uppercase tracking-widest ' + ink.text + ' opacity-80">ARRIVED</span>' +
                        '</div>' +
                    '</div>' +
                    '<p class="text-xs text-stone dark:text-slatemuted leading-relaxed">' + item.note + '</p>' +
                    '<div class="pt-2.5 hairline-t flex items-center justify-between font-mono text-[10px] text-stone dark:text-slatemuted">' +
                        '<span>' + item.iata + ' · ' + item.region + '</span>' +
                        '<span>STAMP #' + String(i + 1).padStart(2, '0') + '</span>' +
                    '</div>' +
                '</div>'
            );
        }).join('');

        passportTrack.scrollLeft = 0;
        updatePassportProgress();
    }

    function updatePassportProgress() {
        const maxScroll = passportTrack.scrollWidth - passportTrack.clientWidth;
        if (maxScroll <= 0) {
            passportProgress.style.width = '100%';
            return;
        }
        const pct = Math.max(12, Math.min(100, Math.round((passportTrack.scrollLeft / maxScroll) * 100)));
        passportProgress.style.width = pct + '%';
    }

    passportTrack.addEventListener('scroll', updatePassportProgress);

    document.getElementById('passportPrev').addEventListener('click', function () {
        passportTrack.scrollBy({ left: -286, behavior: 'smooth' });
    });
    document.getElementById('passportNext').addEventListener('click', function () {
        passportTrack.scrollBy({ left: 286, behavior: 'smooth' });
    });

    // Mouse click-and-drag scrolling on desktop
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;

    passportTrack.addEventListener('mousedown', function (e) {
        isDown = true;
        passportTrack.classList.add('dragging');
        startX = e.pageX - passportTrack.offsetLeft;
        scrollStart = passportTrack.scrollLeft;
    });
    window.addEventListener('mouseup', function () {
        isDown = false;
        passportTrack.classList.remove('dragging');
    });
    passportTrack.addEventListener('mousemove', function (e) {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - passportTrack.offsetLeft;
        passportTrack.scrollLeft = scrollStart - (x - startX) * 1.25;
    });

    regionPills.forEach(function (pill) {
        pill.addEventListener('click', function () {
            const reg = pill.getAttribute('data-region');
            regionPills.forEach(function (p) {
                if (p === pill) {
                    p.className = 'region-pill px-3 py-1 rounded-full font-mono text-xs font-semibold bg-ink text-paper dark:bg-offwhite dark:text-obsidian transition-colors';
                } else {
                    p.className = 'region-pill px-3 py-1 rounded-full font-mono text-xs bg-cream dark:bg-obsidian hairline text-stone dark:text-slatemuted hover:text-ink dark:hover:text-offwhite transition-colors';
                }
            });
            renderPassportCards(reg);
        });
    });

    renderPassportCards('All');

    /* =========================================================
       10. SOCCER TACTICAL PITCH (4·3·3, 4·2·3·1, 3·5·2)
       ========================================================= */
    const formations = {
        '433': [
            { x: 120, y: 268, num: '1', role: 'Sweeper Keeper · Commands box and starts buildup' },
            { x: 42,  y: 214, num: '3', role: 'Inverted Wingback · Tucks into midfield to overload' },
            { x: 94,  y: 226, num: '4', role: 'Ball Playing Defender · Breaks lines with vertical passes' },
            { x: 146, y: 226, num: '5', role: 'Stopper Center Back · Covers high defensive line' },
            { x: 198, y: 214, num: '2', role: 'Overlapping Fullback · Stretches touchline width' },
            { x: 120, y: 170, num: '6', role: 'Single Pivot 6 · Sets tempo and shields back four' },
            { x: 76,  y: 136, num: '8', role: 'Box to Box 8 · Late runs into the penalty area' },
            { x: 164, y: 136, num: '10', role: 'Creative Mezzala · Threads through balls in half spaces' },
            { x: 46,  y: 68,  num: '11', role: 'Inside Forward · Cuts onto right foot toward goal' },
            { x: 120, y: 78,  num: '9', role: 'False 9 · Drops between lines to link play' },
            { x: 194, y: 68,  num: '7', role: 'Direct Winger · Attacks defenders one on one' }
        ],
        '4231': [
            { x: 120, y: 268, num: '1', role: 'Sweeper Keeper · Calm short distribution under press' },
            { x: 42,  y: 218, num: '3', role: 'Balanced Fullback · Supports flank combinations' },
            { x: 94,  y: 228, num: '4', role: 'Left Center Back · Progressive diagonal switches' },
            { x: 146, y: 228, num: '5', role: 'Right Center Back · Aerial dominance in the box' },
            { x: 198, y: 218, num: '2', role: 'Attacking Fullback · Early crosses into the box' },
            { x: 90,  y: 172, num: '6', role: 'Holding Anchor · Breaks up opposition counters' },
            { x: 150, y: 172, num: '8', role: 'Deep Lying Playmaker · Dictates rhythm from midfield' },
            { x: 48,  y: 112, num: '11', role: 'Wide Playmaker · Drifts inside to combine with the 10' },
            { x: 120, y: 114, num: '10', role: 'Classic Number 10 · Operates freely in the pocket' },
            { x: 192, y: 112, num: '7', role: 'Inverted Winger · Threatens far post curls' },
            { x: 120, y: 56,  num: '9', role: 'Poacher 9 · Pins center backs and finishes chances' }
        ],
        '352': [
            { x: 120, y: 268, num: '1', role: 'Shot Stopper · Quick throws to launch transitions' },
            { x: 66,  y: 224, num: '4', role: 'Wide Center Back · Defends channels aggressively' },
            { x: 120, y: 230, num: '5', role: 'Central Libero · Steps into midfield with the ball' },
            { x: 174, y: 224, num: '2', role: 'Wide Center Back · Recovers pace on the right' },
            { x: 34,  y: 142, num: '3', role: 'Left Wingback · Relentless up and down touchline engine' },
            { x: 120, y: 174, num: '6', role: 'Regista 6 · Controls central pressing traps' },
            { x: 82,  y: 134, num: '8', role: 'Box to Box 8 · High press trigger in midfield' },
            { x: 158, y: 134, num: '10', role: 'Attacking 8 · Connects midfield to strike duo' },
            { x: 206, y: 142, num: '7', role: 'Right Wingback · Delivers cutbacks from the byline' },
            { x: 92,  y: 66,  num: '9', role: 'Target Striker · Holds up play and wins duels' },
            { x: 148, y: 62,  num: '11', role: 'Shadow Striker · Runs in behind off flick ons' }
        ]
    };

    const soccerNodesLayer = document.getElementById('soccerNodesLayer');
    const tacticalRoleLabel = document.getElementById('tacticalRoleLabel');
    const formPills = document.querySelectorAll('.form-pill');
    let currentNodes = [];
    // Shirt number of the player highlighted by default in every formation.
    const featuredPlayerNum = '9';
    const haloIdle = 'rgba(255,255,255,0.08)';
    const haloActive = 'rgba(74,222,128,0.34)';

    function initSoccerNodes() {
        soccerNodesLayer.innerHTML = '';
        currentNodes = [];
        const initial = formations['433'];

        initial.forEach(function (p, index) {
            const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            g.setAttribute('class', 'player-node');
            g.setAttribute('transform', 'translate(' + p.x + ',' + p.y + ')');

            const halo = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            halo.setAttribute('r', '14');
            halo.setAttribute('fill', p.num === featuredPlayerNum ? haloActive : haloIdle);

            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('r', '9.5');
            circle.setAttribute('fill', p.num === '1' ? '#F59E0B' : '#10B981');
            circle.setAttribute('stroke', '#FFFFFF');
            circle.setAttribute('stroke-width', '1.6');

            const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            label.setAttribute('text-anchor', 'middle');
            label.setAttribute('dy', '3.5');
            label.setAttribute('fill', '#0D0F12');
            label.setAttribute('font-family', 'JetBrains Mono, monospace');
            label.setAttribute('font-size', '9');
            label.setAttribute('font-weight', '700');
            label.textContent = p.num;

            g.appendChild(halo);
            g.appendChild(circle);
            g.appendChild(label);

            function inspectRole() {
                tacticalRoleLabel.textContent = currentNodes[index].role;
                currentNodes.forEach(function (item, idx) {
                    item.halo.setAttribute('fill', idx === index ? haloActive : haloIdle);
                });
            }

            g.addEventListener('click', inspectRole);
            g.addEventListener('mouseenter', inspectRole);

            soccerNodesLayer.appendChild(g);
            currentNodes.push({ el: g, halo: halo, num: p.num, role: p.role });
        });
    }

    function applyFormation(key) {
        const list = formations[key];
        if (!list) return;
        // Each formation lists its players in a different order, so nodes are
        // matched by shirt number to keep the label, position and role in sync.
        list.forEach(function (p) {
            const node = currentNodes.find(function (n) { return n.num === p.num; });
            if (!node) return;
            const featured = p.num === featuredPlayerNum;
            node.el.setAttribute('transform', 'translate(' + p.x + ',' + p.y + ')');
            node.role = p.role;
            node.halo.setAttribute('fill', featured ? haloActive : haloIdle);
            if (featured) tacticalRoleLabel.textContent = p.role;
        });
    }

    formPills.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const key = btn.getAttribute('data-formation');
            formPills.forEach(function (b) {
                if (b === btn) {
                    b.className = 'form-pill px-3 py-1 rounded-full font-mono text-xs font-semibold bg-ink text-paper dark:bg-offwhite dark:text-obsidian transition-colors';
                } else {
                    b.className = 'form-pill px-3 py-1 rounded-full font-mono text-xs bg-cream dark:bg-obsidian hairline text-stone dark:text-slatemuted hover:text-ink dark:hover:text-offwhite transition-colors';
                }
            });
            applyFormation(key);
        });
    });

    initSoccerNodes();

    /* =========================================================
       11. CONTACT FORM VALIDATION & EMAIL HANDOFF
       ========================================================= */
    const contactForm = document.getElementById('contactForm');
    const contactError = document.getElementById('contactError');
    const contactSuccess = document.getElementById('contactSuccess');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('cName').value.trim();
        const email = document.getElementById('cEmail').value.trim();
        const msg = document.getElementById('cMessage').value.trim();
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (name.length < 2 || !validEmail || msg.length < 3) {
            contactError.classList.remove('hidden');
            contactSuccess.classList.add('hidden');
            return;
        }
        contactError.classList.add('hidden');
        contactSuccess.classList.remove('hidden');
        // There is no backend, so the note is handed to the visitor's email
        // app. The form is left filled in case that app fails to open.
        window.location.href = 'mailto:' + contactEmail +
            '?subject=' + encodeURIComponent('Website note from ' + name) +
            '&body=' + encodeURIComponent(msg + '\n\n' + name + '\n' + email);
        triggerToast('Opening your email app');
    });

    /* =========================================================
       12. INTERSECTION OBSERVER SCROLL REVEAL & SCROLL SPY
       ========================================================= */
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        revealEls.forEach(function (el) { revealObserver.observe(el); });

        const spyTargets = ['google', 'ventures', 'education', 'beyond', 'contact'];
        const navPills = document.querySelectorAll('.nav-pill');
        const spyObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navPills.forEach(function (link) {
                        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                    });
                }
            });
        }, { rootMargin: '-30% 0px -55% 0px' });

        spyTargets.forEach(function (id) {
            const el = document.getElementById(id);
            if (el) spyObserver.observe(el);
        });
    } else {
        revealEls.forEach(function (el) { el.classList.add('visible'); });
    }
})();
