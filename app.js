// ==========================================
// GHOST COACH APPLICATION LOGIC (app.js)
// ==========================================

// Global state variables
let appState = {
    currentTab: 'video',
    activeTool: 'circle',
    drawColor: '#39FF14',
    drawings: [],
    tags: [],
    xp: 0,
    level: 1,
    heatmapActive: false,
    formation: '433',
    userPosition: 'forward',
    formationNodes: {},
    playerProfile: {
        name: 'Alex Morgan',
        position: 'CAM',
        classYear: 'Class of 2027',
        age: 17,
        flight: 'ECNL',
        bio: 'Dynamic playmaker specializing in rapid half-space transitions, high pass-completion percentages under pressing environments, and precision standard set-pieces.',
        pac: 9,
        sho: 8,
        pas: 8,
        dri: 9,
        def: 8,
        phy: 8,
        speed: '33.5 km/h',
        accuracy: '86.0%',
        avatar: 'alex_morgan.png'
    },
    matches: [
        { id: 1, date: '2026-05-18', opponent: 'SoCal Blues ECNL G08', result: 'W 3-1', mins: 90, goals: 1, assists: 1, rating: 8.9 },
        { id: 2, date: '2026-05-11', opponent: 'Apex Athletic Academy G08', result: 'D 2-2', mins: 74, goals: 0, assists: 1, rating: 7.2 }
    ],
    completedDrills: [],
    matchupSetup: {
        ourName: 'Apex Athletic G08',
        ourState: 'CA',
        oppName: 'SoCal Blues ECNL G08',
        oppAge: 'U18',
        oppState: 'CA'
    },
    roster: [
        { id: 101, name: 'Marcus Carter', position: 'WING', strength: 'Speed / Pace', weakness: 'Defensive Workrate' },
        { id: 102, name: 'Jordan Lee', position: 'MID', strength: 'Passing / Vision', weakness: 'Physical Strength' },
        { id: 103, name: 'Carlos Ramos', position: 'CB', strength: 'Tackling / Defense', weakness: 'Pass Accuracy' },
        { id: 104, name: 'Luke Harrison', position: 'GK', strength: 'Stamina / Press', weakness: 'Air Ball Control' }
    ],
    selectedLineupIds: [101, 102, 103, 104],
    opponentStrengths: 'Fast Wings / Crosses',
    opponentWeaknesses: 'Slow Fullbacks / Flanks',
    assignedLineupPositions: { GK: 104, LB: '', CB: 103, RB: '', MID: 102, WING: 101, ST: '' },
    rankingsSort: 'rating',
    wcMatches: [
        { id: 1, home: "United States", homeGoals: 2, away: "Germany", awayGoals: 0 },
        { id: 2, home: "England", homeGoals: 2, away: "Canada", awayGoals: 2 },
        { id: 3, home: "France", homeGoals: 2, away: "Brazil", awayGoals: 1 },
        { id: 4, home: "Argentina", homeGoals: 0, away: "Mexico", awayGoals: 0 },
        { id: 5, home: "United States", homeGoals: 1, away: "Brazil", awayGoals: 1 },
        { id: 6, home: "England", homeGoals: 2, away: "France", awayGoals: 1 },
        { id: 7, home: "Germany", homeGoals: 1, away: "Mexico", awayGoals: 1 },
        { id: 8, home: "Argentina", homeGoals: 2, away: "Canada", awayGoals: 0 }
    ]
};

// Tactical Formations Data
const formationsData = {
    "433": {
        name: "4-3-3 Attacking",
        vuln: "Exposes space down the outer flanks behind charging overlapping fullbacks. Susceptible to swift central direct counterattacks if individual midfielders lose transition possession maps.",
        blue: "Exploit the half-spaces between the opponent's wingers and full-backs. Drop your midfielders deep to pull their aggressive press outward, creating long diagonal passing channels.",
        drills: [
            { id: "433-d1", name: "Weak-side wing structural switches (15 reps)", xp: 50 },
            { id: "433-d2", name: "Rapid half-space vertical turning triggers (10 reps)", xp: 100 },
            { id: "433-d3", name: "Defensive transition block tracking (10 mins)", xp: 150 }
        ],
        heatmapPoints: [
            { x: 20, y: 40, r: 40, intensity: 'rgba(255, 0, 85, 0.4)' }, // left flank behind fullback
            { x: 80, y: 40, r: 40, intensity: 'rgba(255, 0, 85, 0.4)' }, // right flank behind fullback
            { x: 50, y: 45, r: 35, intensity: 'rgba(255, 0, 85, 0.3)' }  // central mid transition pocket
        ],
        nodes: [
            { lbl: 'GK', t: 90, l: 50 },
            { lbl: 'LB', t: 68, l: 15 },
            { lbl: 'LCB', t: 75, l: 38 },
            { lbl: 'RCB', t: 75, l: 62 },
            { lbl: 'RB', t: 68, l: 85 },
            { lbl: 'DM', t: 52, l: 50 },
            { lbl: 'LCM', t: 42, l: 32 },
            { lbl: 'RCM', t: 42, l: 68 },
            { lbl: 'LW', t: 18, l: 20 },
            { lbl: 'ST', t: 14, l: 50 },
            { lbl: 'RW', t: 18, l: 80 }
        ]
    },
    "442": {
        name: "4-4-2 Flat Block",
        vuln: "Rigid flat lines leave massive open pockets of space right between the defensive backline and the midfield line. Easily bypassed by creative overloads.",
        blue: "Have your target forward drop short as a false-9 to drag out their center-back, while your midfielders run into that broken space from deep positions.",
        drills: [
            { id: "442-d1", name: "Between-the-line progressive line splits (20 passes)", xp: 80 },
            { id: "442-d2", name: "Give-and-go third man overlap patterns (10 reps)", xp: 100 },
            { id: "442-d3", name: "Blind-side box runs and tap-ins (15 runs)", xp: 120 }
        ],
        heatmapPoints: [
            { x: 35, y: 55, r: 45, intensity: 'rgba(255, 0, 85, 0.45)' }, // space between mid/def lines left
            { x: 65, y: 55, r: 45, intensity: 'rgba(255, 0, 85, 0.45)' }  // space between mid/def lines right
        ],
        nodes: [
            { lbl: 'GK', t: 90, l: 50 },
            { lbl: 'LB', t: 72, l: 15 },
            { lbl: 'LCB', t: 75, l: 38 },
            { lbl: 'RCB', t: 75, l: 62 },
            { lbl: 'RB', t: 72, l: 85 },
            { lbl: 'LM', t: 45, l: 15 },
            { lbl: 'LCM', t: 48, l: 38 },
            { lbl: 'RCM', t: 48, l: 62 },
            { lbl: 'RM', t: 45, l: 85 },
            { lbl: 'LS', t: 20, l: 35 },
            { lbl: 'RS', t: 20, l: 65 }
        ]
    },
    "352": {
        name: "3-5-2 Wingback Overload",
        vuln: "Massive vacuums of unprotected space left in corner spaces behind the advanced wingbacks. Isolates the 3 center-backs wide open to wide overloads.",
        blue: "Instantly spray early long balls directly into deep corner pockets behind their high wingbacks. Force their wide center-backs out of position to match 1v1 pacing.",
        drills: [
            { id: "352-d1", name: "Deep flank channel entry long-passing (10 reps)", xp: 100 },
            { id: "352-d2", name: "1v1 isolated perimeter driving speed drills (15 reps)", xp: 100 },
            { id: "352-d3", name: "Crossing target locks on backpost run (10 reps)", xp: 150 }
        ],
        heatmapPoints: [
            { x: 12, y: 58, r: 35, intensity: 'rgba(255, 0, 85, 0.4)' }, // behind left wingback
            { x: 88, y: 58, r: 35, intensity: 'rgba(255, 0, 85, 0.4)' }, // behind right wingback
            { x: 50, y: 35, r: 30, intensity: 'rgba(255, 0, 85, 0.25)' }  // crowd control pivot area
        ],
        nodes: [
            { lbl: 'GK', t: 90, l: 50 },
            { lbl: 'LCB', t: 75, l: 30 },
            { lbl: 'CB', t: 78, l: 50 },
            { lbl: 'RCB', t: 75, l: 70 },
            { lbl: 'LWB', t: 50, l: 12 },
            { lbl: 'DM', t: 58, l: 50 },
            { lbl: 'LCM', t: 45, l: 34 },
            { lbl: 'RCM', t: 45, l: 66 },
            { lbl: 'RWB', t: 50, l: 88 },
            { lbl: 'LS', t: 22, l: 38 },
            { lbl: 'RS', t: 22, l: 62 }
        ]
    },
    "541": {
        name: "5-4-1 Low Block Defense",
        vuln: "Extreme defensive depth sacrifices any direct counter pressure. Allows opposing midfielders to claim high zones and take uncontested long-range shots.",
        blue: "Spread their midfield line wide, then feed short vertical passes into the central attacking midfielder or forwards. Take shots from right outside the box.",
        drills: [
            { id: "541-d1", name: "Midrange shot placement drills (15 shots)", xp: 80 },
            { id: "541-d2", name: "Overload-to-isolate lateral switches (10 reps)", xp: 100 },
            { id: "541-d3", name: "Tight-space turning & shielding (15 reps)", xp: 120 }
        ],
        heatmapPoints: [
            { x: 50, y: 38, r: 40, intensity: 'rgba(255, 0, 85, 0.35)' }, // central space outside box
            { x: 30, y: 38, r: 35, intensity: 'rgba(255, 0, 85, 0.3)' },  // left pocket outside box
            { x: 70, y: 38, r: 35, intensity: 'rgba(255, 0, 85, 0.3)' }   // right pocket outside box
        ],
        nodes: [
            { lbl: 'GK', t: 91, l: 50 },
            { lbl: 'LWB', t: 76, l: 12 },
            { lbl: 'LCB', t: 78, l: 30 },
            { lbl: 'CB', t: 80, l: 50 },
            { lbl: 'RCB', t: 78, l: 70 },
            { lbl: 'RWB', t: 76, l: 88 },
            { lbl: 'LM', t: 52, l: 20 },
            { lbl: 'LCM', t: 54, l: 40 },
            { lbl: 'RCM', t: 54, l: 60 },
            { lbl: 'RM', t: 52, l: 80 },
            { lbl: 'ST', t: 25, l: 50 }
        ]
    },
    "4231": {
        name: "4-2-3-1 Modern Pivot",
        vuln: "Leaves space in front of the center-backs if the double pivots (DMs) press too high, or on the flanks behind wingers who neglect defensive tracking.",
        blue: "Exploit spaces on the wings by overloading their fullback. Use quick 1-2 passing sequences with your central attacking midfielder to overload their DM pivots.",
        drills: [
            { id: "4231-d1", name: "Fullback/Winger overlap coordination (15 reps)", xp: 80 },
            { id: "4231-d2", name: "Pivot drawing split passes (20 passes)", xp: 100 },
            { id: "4231-d3", name: "Double pivot tracking simulation (15 mins)", xp: 140 }
        ],
        heatmapPoints: [
            { x: 50, y: 56, r: 35, intensity: 'rgba(255, 0, 85, 0.4)' }, // space between pivot midfielders
            { x: 22, y: 48, r: 40, intensity: 'rgba(255, 0, 85, 0.3)' }, // flanks behind attacking mid wingers
            { x: 78, y: 48, r: 40, intensity: 'rgba(255, 0, 85, 0.3)' }
        ],
        nodes: [
            { lbl: 'GK', t: 90, l: 50 },
            { lbl: 'LB', t: 70, l: 15 },
            { lbl: 'LCB', t: 74, l: 38 },
            { lbl: 'RCB', t: 74, l: 62 },
            { lbl: 'RB', t: 70, l: 85 },
            { lbl: 'LDM', t: 55, l: 35 },
            { lbl: 'RDM', t: 55, l: 65 },
            { lbl: 'LAM', t: 36, l: 20 },
            { lbl: 'CAM', t: 34, l: 50 },
            { lbl: 'RAM', t: 36, l: 80 },
            { lbl: 'ST', t: 15, l: 50 }
        ]
    }
};

// ==========================================
// INITIALIZATION
// ==========================================
function loadScrapedRankings() {
    return fetch('rankings.json')
        .then(response => {
            if (!response.ok) {
                throw new Error("Rankings file not found");
            }
            return response.json();
        })
        .then(data => {
            if (Array.isArray(data) && data.length > 0) {
                appState.scrapedRankings = data;
                
                // Show scraped status next to leaderboard title
                const badge = document.getElementById('rankings-scraped-badge');
                if (badge) {
                    badge.innerText = `SCRAPED INDEX (${data.length} TEAMS)`;
                    badge.classList.replace('bg-neon-cyan/10', 'bg-green-500/10');
                    badge.classList.replace('text-neon-cyan', 'text-neon-green');
                    badge.classList.replace('border-neon-cyan/35', 'border-green-500/35');
                    badge.classList.remove('animate-pulse');
                }
            }
        })
        .catch(err => {
            console.warn("Could not load rankings.json. Using pre-seeded baseline rankings.", err);
        });
}

window.onload = () => {
    // Load local storage if it exists
    loadSavedState();

    // Check if URL has ?portfolio=true (Recruiter View)
    checkRecruiterView();

    // Bind event listeners
    initEventListeners();

    // Setup Video and Canvas resizing
    initCanvasEngine();

    // Set saved formation and position select elements
    if (appState.formation) {
        const formSelect = document.getElementById('formation-select');
        if (formSelect) formSelect.value = appState.formation;
    }
    if (appState.userPosition) {
        const userPosSelect = document.getElementById('user-position-select');
        if (userPosSelect) userPosSelect.value = appState.userPosition;
    }

    // Load initial stats, tables, drills
    updateScoutingAdvice();
    renderMatchHistory();
    renderTimelineTags();
    renderDrillsChecklist();
    syncProfileUI();
    syncMatchupSetupUI();
    renderRosterList();
    renderLineupCheckboxes();

    // Sync our team customizer field on Tab 4
    const rosterTeamInput = document.getElementById('roster-our-team-input');
    if (rosterTeamInput) {
        rosterTeamInput.value = appState.matchupSetup.ourName || '';
    }
    const rosterTeamLbl = document.getElementById('sim-our-team-name-lbl');
    if (rosterTeamLbl) {
        rosterTeamLbl.innerText = appState.matchupSetup.ourName || 'Apex Athletic';
    }
    
    // Sync opponent scout inputs on Tab 4
    const oppTeamInput = document.getElementById('roster-opp-team');
    if (oppTeamInput) {
        oppTeamInput.value = appState.matchupSetup.oppName || '';
    }
    const oppStrengthSelect = document.getElementById('roster-opp-strength');
    if (oppStrengthSelect) {
        oppStrengthSelect.value = appState.opponentStrengths || 'Fast Wings / Crosses';
    }
    const oppWeaknessSelect = document.getElementById('roster-opp-weakness');
    if (oppWeaknessSelect) {
        oppWeaknessSelect.value = appState.opponentWeaknesses || 'Slow Fullbacks / Flanks';
    }

    loadScrapedRankings().finally(() => {
        runRosterMatchSimulation();

        updateXPBar();

        // Restore active drawing tool and color
        if (appState.activeTool) {
            setTool(appState.activeTool);
        }
        if (appState.drawColor) {
            setDrawColor(appState.drawColor);
        }

        // Restore last custom video label if applicable
        if (appState.videoSourceType === 'custom' && appState.lastVideoName) {
            const lbl = document.getElementById('last-video-name-lbl');
            if (lbl) {
                lbl.innerText = `Last uploaded: ${appState.lastVideoName} (re-upload to view)`;
            }
        }

        // Sync active heatmap state on load
        setTimeout(syncHeatmapUI, 100);

        // Initialize/sync active tab and dropdown UI
        switchTab(appState.currentTab || 'video');
        renderTacticalGuide();
    });
};

function initEventListeners() {
    const video = document.getElementById('match-video');
    const canvas = document.getElementById('drawing-canvas');

    if (!canvas || !video) return;

    // Sync current play time HUD and save time to state
    video.addEventListener('timeupdate', () => {
        appState.videoTime = video.currentTime;
        const minutes = Math.floor(video.currentTime / 60).toString().padStart(2, '0');
        const seconds = Math.floor(video.currentTime % 60).toString().padStart(2, '0');
        document.getElementById('current-play-time').innerText = `${minutes}:${seconds}`;
    });

    // Handle canvas drawing states on play/pause
    video.addEventListener('pause', () => {
        appState.videoTime = video.currentTime;
        saveCurrentState();
        canvas.style.pointerEvents = 'auto';
        document.getElementById('canvas-drawing-overlay-hint').style.opacity = '1';
        document.getElementById('playback-status-badge').innerHTML = 
            `<span class="w-1.5 h-1.5 rounded-full bg-green-500"></span> FILM PAUSED (TEL-ESTRATIONS ALLOWED)`;
        document.getElementById('playback-status-badge').classList.replace('text-gray-400', 'text-neon-green');
    });

    video.addEventListener('play', () => {
        canvas.style.pointerEvents = 'none';
        document.getElementById('canvas-drawing-overlay-hint').style.opacity = '0';
        document.getElementById('playback-status-badge').innerHTML = 
            `<span class="w-1.5 h-1.5 rounded-full bg-yellow-500"></span> PLAYING (CANVAS DRAWS IDLE)`;
        document.getElementById('playback-status-badge').classList.replace('text-neon-green', 'text-gray-400');
    });

    // Page unload / hide to guarantee saving current playback timestamp
    window.addEventListener('beforeunload', () => {
        appState.videoTime = video.currentTime;
        saveCurrentState();
    });
    window.addEventListener('pagehide', () => {
        appState.videoTime = video.currentTime;
        saveCurrentState();
    });

    // Touch support for dragging players on pitch
    const pitch = document.getElementById('pitch');
    if (pitch) {
        pitch.addEventListener('touchmove', (e) => {
            // Prevent bouncing scroll when dragging player nodes
            if (e.target.classList.contains('draggable-player')) {
                e.preventDefault();
            }
        }, { passive: false });
    }
}

// ==========================================
// STATE LOAD & SAVE
// ==========================================
function saveCurrentState() {
    localStorage.setItem('ghost_coach_state', JSON.stringify(appState));
}

function loadSavedState() {
    const saved = localStorage.getItem('ghost_coach_state');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            appState = {
                ...appState,
                ...parsed,
                playerProfile: { ...appState.playerProfile, ...parsed.playerProfile },
                matchupSetup: { ...appState.matchupSetup, ...parsed.matchupSetup },
                roster: parsed.roster || appState.roster,
                selectedLineupIds: parsed.selectedLineupIds || appState.selectedLineupIds,
                opponentStrengths: parsed.opponentStrengths || 'Fast Wings / Crosses',
                opponentWeaknesses: parsed.opponentWeaknesses || 'Slow Fullbacks / Flanks',
                assignedLineupPositions: parsed.assignedLineupPositions || { GK: 104, LB: '', CB: 103, RB: '', MID: 102, WING: 101, ST: '' },
                prevSimulationResults: parsed.prevSimulationResults || {},
                formation: parsed.formation || '433',
                userPosition: parsed.userPosition || 'forward',
                formationNodes: parsed.formationNodes || {},
                rankingsSort: parsed.rankingsSort || 'rating',
                wcMatches: parsed.wcMatches || appState.wcMatches,
                drawings: parsed.drawings || [],
                activeTool: parsed.activeTool || 'circle',
                drawColor: parsed.drawColor || '#39FF14',
                heatmapActive: parsed.heatmapActive || false,
                videoTime: parsed.videoTime || 0,
                lastVideoName: parsed.lastVideoName || '',
                videoSourceType: parsed.videoSourceType || ''
            };

            // Clamp and normalize profile ratings to 1-10 range in case they exist as 10-99 in localStorage
            appState.playerProfile.pac = clampStat(appState.playerProfile.pac);
            appState.playerProfile.sho = clampStat(appState.playerProfile.sho);
            appState.playerProfile.pas = clampStat(appState.playerProfile.pas);
            appState.playerProfile.dri = clampStat(appState.playerProfile.dri);
            appState.playerProfile.def = clampStat(appState.playerProfile.def);
            appState.playerProfile.phy = clampStat(appState.playerProfile.phy);
        } catch (e) {
            console.error("Failed to parse local state", e);
        }
    }
}

// ==========================================
// TAB ROUTING
// ==========================================
function switchTab(tabId) {
    appState.currentTab = tabId;
    saveCurrentState();

    const tabs = ['video', 'scout', 'portfolio', 'roster', 'ranking'];
    tabs.forEach(t => {
        const tabEl = document.getElementById(`tab-${t}`);
        if (tabEl) tabEl.classList.add('hidden');
        const btn = document.getElementById(`btn-${t}`);
        if (btn) {
            btn.className = 
                "flex items-center gap-2 px-4 py-2.5 rounded-lg text-gray-400 hover:text-white transition-all w-full text-left cursor-pointer";
        }
    });

    // Show current tab
    const activeTab = document.getElementById(`tab-${tabId}`);
    if (activeTab) activeTab.classList.remove('hidden');
    const activeBtn = document.getElementById(`btn-${tabId}`);
    if (activeBtn) {
        activeBtn.className = 
            "flex items-center gap-2 px-4 py-2.5 rounded-lg text-black font-extrabold bg-neon-green transition-all shadow-lg shadow-green-500/20 w-full text-left cursor-pointer";
    }

    // Update active label in dropdown trigger
    const tabDetails = {
        video: { icon: 'fa-film', text: '1. FILM ANALYZER' },
        scout: { icon: 'fa-compass', text: '2. OPPOSITION BLUEPRINT' },
        portfolio: { icon: 'fa-id-card', text: '3. PRO RECRUIT PORTFOLIO' },
        roster: { icon: 'fa-users', text: '4. ROSTER & CO-REPORT' },
        ranking: { icon: 'fa-trophy', text: '5. WC 2026 US MATCH DAY' }
    };
    const activeLabel = document.getElementById('nav-active-item');
    if (activeLabel && tabDetails[tabId]) {
        activeLabel.innerHTML = `<i class="fa-solid ${tabDetails[tabId].icon}"></i> <span>${tabDetails[tabId].text}</span>`;
    }

    // Close the dropdown menu
    closeNavDropdown();

    // Handle context-specific updates
    if (tabId === 'video') {
        setTimeout(syncCanvasSize, 50);
    } else if (tabId === 'scout') {
        updateFormation();
        setTimeout(syncHeatmapUI, 50);
    } else if (tabId === 'portfolio') {
        syncProfileUI();
        renderMatchHistory();
    } else if (tabId === 'ranking') {
        populateWcDropdowns();
        calculateWcStandings();
    } else if (tabId === 'roster') {
        renderRosterList();
        renderLineupCheckboxes();
        // Sync our team customizer field
        const rosterTeamInput = document.getElementById('roster-our-team-input');
        if (rosterTeamInput) {
            rosterTeamInput.value = appState.matchupSetup.ourName || '';
        }
        const rosterTeamLbl = document.getElementById('sim-our-team-name-lbl');
        if (rosterTeamLbl) {
            rosterTeamLbl.innerText = appState.matchupSetup.ourName || 'Apex Athletic';
        }
        
        // Sync opponent scout inputs on Tab 4
        const oppTeamInput = document.getElementById('roster-opp-team');
        if (oppTeamInput) {
            oppTeamInput.value = appState.matchupSetup.oppName || '';
        }
        const oppStrengthSelect = document.getElementById('roster-opp-strength');
        if (oppStrengthSelect) {
            oppStrengthSelect.value = appState.opponentStrengths || 'Fast Wings / Crosses';
        }
        const oppWeaknessSelect = document.getElementById('roster-opp-weakness');
        if (oppWeaknessSelect) {
            oppWeaknessSelect.value = appState.opponentWeaknesses || 'Slow Fullbacks / Flanks';
        }
        
        runRosterMatchSimulation(); // Recalculate and render live simulator cards!
    }
}

// ==========================================
// MODULE 1: TELESTRATOR CANVAS ENGINE
// ==========================================
let canvasWidth = 0;
let canvasHeight = 0;
let isDrawing = false;
let startX = 0;
let startY = 0;
let tempPoints = [];

function initCanvasEngine() {
    const canvas = document.getElementById('drawing-canvas');
    const video = document.getElementById('match-video');

    if (!canvas || !video) return;

    // Attach resize listener
    window.addEventListener('resize', () => {
        syncCanvasSize();
    });

    // Video load metadata listener to sync size and restore play position
    video.addEventListener('loadedmetadata', () => {
        syncCanvasSize();
        if (appState.videoTime && appState.videoTime > 0) {
            video.currentTime = appState.videoTime;
        }
    });

    // Mouse events on canvas overlay
    canvas.addEventListener('mousedown', (e) => {
        if (!video.paused) return;
        isDrawing = true;
        const rect = canvas.getBoundingClientRect();
        startX = e.clientX - rect.left;
        startY = e.clientY - rect.top;
        tempPoints = [{ x: startX, y: startY }];
    });

    canvas.addEventListener('mousemove', (e) => {
        if (!isDrawing) return;
        const rect = canvas.getBoundingClientRect();
        const curX = e.clientX - rect.left;
        const curY = e.clientY - rect.top;

        if (appState.activeTool === 'freehand') {
            tempPoints.push({ x: curX, y: curY });
            drawCurrentLine(tempPoints);
        } else {
            // Live preview circle or arrow
            drawPreviewShape(curX, curY);
        }
    });

    canvas.addEventListener('mouseup', (e) => {
        if (!isDrawing) return;
        isDrawing = false;
        const rect = canvas.getBoundingClientRect();
        const endX = e.clientX - rect.left;
        const endY = e.clientY - rect.top;

        // Push new drawing record
        const drawing = {
            tool: appState.activeTool,
            color: appState.drawColor,
            startX: startX,
            startY: startY,
            endX: endX,
            endY: endY,
            points: [...tempPoints]
        };

        if (appState.activeTool === 'text') {
            const text = prompt("Enter Tactical Note Overlay:");
            if (text && text.trim() !== "") {
                drawing.text = text.trim();
                appState.drawings.push(drawing);
            }
        } else {
            // Check if it's a valid drawing size to prevent accidental dots
            const dist = Math.hypot(endX - startX, endY - startY);
            if (appState.activeTool === 'freehand' || dist > 5) {
                appState.drawings.push(drawing);
            }
        }

        redrawAllDrawings();
        saveCurrentState();
    });

    // Touch events for tablet/mobile drawing
    canvas.addEventListener('touchstart', (e) => {
        if (!video.paused || e.touches.length !== 1) return;
        isDrawing = true;
        const rect = canvas.getBoundingClientRect();
        startX = e.touches[0].clientX - rect.left;
        startY = e.touches[0].clientY - rect.top;
        tempPoints = [{ x: startX, y: startY }];
    });

    canvas.addEventListener('touchmove', (e) => {
        if (!isDrawing || e.touches.length !== 1) return;
        const rect = canvas.getBoundingClientRect();
        const curX = e.touches[0].clientX - rect.left;
        const curY = e.touches[0].clientY - rect.top;

        if (appState.activeTool === 'freehand') {
            tempPoints.push({ x: curX, y: curY });
            drawCurrentLine(tempPoints);
        } else {
            drawPreviewShape(curX, curY);
        }
    });

    canvas.addEventListener('touchend', (e) => {
        if (!isDrawing) return;
        isDrawing = false;
        
        // Touch end position is usually last tracked point
        const endX = tempPoints[tempPoints.length - 1].x;
        const endY = tempPoints[tempPoints.length - 1].y;

        const drawing = {
            tool: appState.activeTool,
            color: appState.drawColor,
            startX: startX,
            startY: startY,
            endX: endX,
            endY: endY,
            points: [...tempPoints]
        };

        if (appState.activeTool === 'text') {
            const text = prompt("Enter Tactical Note Overlay:");
            if (text && text.trim() !== "") {
                drawing.text = text.trim();
                appState.drawings.push(drawing);
            }
        } else {
            const dist = Math.hypot(endX - startX, endY - startY);
            if (appState.activeTool === 'freehand' || dist > 5) {
                appState.drawings.push(drawing);
            }
        }
        redrawAllDrawings();
        saveCurrentState();
    });
}

function syncCanvasSize() {
    const video = document.getElementById('match-video');
    const canvas = document.getElementById('drawing-canvas');
    if (!video || !canvas) return;

    canvasWidth = video.clientWidth;
    canvasHeight = video.clientHeight;

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    redrawAllDrawings();
}

function setTool(toolName) {
    appState.activeTool = toolName;
    const tools = ['circle', 'arrow', 'freehand', 'text'];
    tools.forEach(t => {
        const btn = document.getElementById(`tool-${t}`);
        if (btn) btn.className = "px-3 py-2 text-xs rounded-lg border border-gray-800 bg-gray-900 text-gray-300 font-hud flex items-center gap-1.5 transition-all";
    });
    const activeBtn = document.getElementById(`tool-${toolName}`);
    if (activeBtn) activeBtn.className = "telestrator-btn-active px-3 py-2 text-xs rounded-lg border border-gray-800 bg-gray-900 text-neon-green font-hud flex items-center gap-1.5 transition-all";
    saveCurrentState();
}

function setDrawColor(hexColor) {
    appState.drawColor = hexColor;
    
    // De-activate borders
    ['green', 'red', 'cyan', 'yellow'].forEach(c => {
        const btn = document.getElementById(`btn-color-${c}`);
        if (btn) {
            btn.classList.replace('border-white', 'border-gray-700');
            btn.classList.remove('scale-110');
        }
    });

    let mappedColor = 'green';
    if (hexColor === '#ff0055') mappedColor = 'red';
    else if (hexColor === '#00f0ff') mappedColor = 'cyan';
    else if (hexColor === '#ffdf00') mappedColor = 'yellow';

    const activeColorBtn = document.getElementById(`btn-color-${mappedColor}`);
    if (activeColorBtn) {
        activeColorBtn.classList.replace('border-gray-700', 'border-white');
        activeColorBtn.classList.add('scale-110');
    }
    saveCurrentState();
}

function drawCurrentLine(points) {
    const canvas = document.getElementById('drawing-canvas');
    const ctx = canvas.getContext('2d');
    
    redrawAllDrawings();

    ctx.strokeStyle = appState.drawColor;
    ctx.lineWidth = 3;
    ctx.shadowBlur = 8;
    ctx.shadowColor = appState.drawColor;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.stroke();
}

function drawPreviewShape(curX, curY) {
    const canvas = document.getElementById('drawing-canvas');
    const ctx = canvas.getContext('2d');

    redrawAllDrawings();

    ctx.strokeStyle = appState.drawColor;
    ctx.lineWidth = 3;
    ctx.shadowBlur = 8;
    ctx.shadowColor = appState.drawColor;
    ctx.fillStyle = appState.drawColor;

    if (appState.activeTool === 'circle') {
        const radius = Math.hypot(curX - startX, curY - startY);
        ctx.beginPath();
        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();
    } else if (appState.activeTool === 'arrow') {
        drawArrowLine(ctx, startX, startY, curX, curY);
    } else if (appState.activeTool === 'text') {
        // Draw dashed anchor indicator
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(startX, startY, 4, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.font = '12px Orbitron, sans-serif';
        ctx.fillText("Click to type note...", startX + 10, startY + 4);
    }
}

function drawArrowLine(ctx, x1, y1, x2, y2) {
    const headlen = 12; // length of head in pixels
    const dx = x2 - x1;
    const dy = y2 - y1;
    const angle = Math.atan2(dy, dx);

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Draw arrow head
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headlen * Math.cos(angle - Math.PI / 6), y2 - headlen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - headlen * Math.cos(angle + Math.PI / 6), y2 - headlen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
}

function redrawAllDrawings() {
    const canvas = document.getElementById('drawing-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    appState.drawings.forEach(d => {
        ctx.strokeStyle = d.color;
        ctx.fillStyle = d.color;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 8;
        ctx.shadowColor = d.color;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (d.tool === 'circle') {
            const radius = Math.hypot(d.endX - d.startX, d.endY - d.startY);
            ctx.beginPath();
            ctx.arc(d.startX, d.startY, radius, 0, 2 * Math.PI);
            ctx.stroke();
        } else if (d.tool === 'arrow') {
            drawArrowLine(ctx, d.startX, d.startY, d.endX, d.endY);
        } else if (d.tool === 'freehand') {
            ctx.beginPath();
            ctx.moveTo(d.points[0].x, d.points[0].y);
            for (let i = 1; i < d.points.length; i++) {
                ctx.lineTo(d.points[i].x, d.points[i].y);
            }
            ctx.stroke();
        } else if (d.tool === 'text') {
            ctx.shadowBlur = 4;
            ctx.font = 'bold 13px Orbitron, sans-serif';
            // Semi-transparent box background for readability
            ctx.fillStyle = 'rgba(0,0,0,0.6)';
            const textWidth = ctx.measureText(d.text).width;
            ctx.fillRect(d.startX - 5, d.startY - 15, textWidth + 10, 22);

            ctx.fillStyle = d.color;
            ctx.fillText(d.text, d.startX, d.startY);
        }
    });
}

function undoLastDrawing() {
    appState.drawings.pop();
    redrawAllDrawings();
    saveCurrentState();
}

function clearCanvas() {
    appState.drawings = [];
    redrawAllDrawings();
    saveCurrentState();
}

function loadCustomVideo(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const url = URL.createObjectURL(file);
        const video = document.getElementById('match-video');
        video.src = url;
        clearCanvas();

        appState.lastVideoName = file.name;
        appState.videoSourceType = 'custom';
        appState.videoTime = 0;
        saveCurrentState();

        const lbl = document.getElementById('last-video-name-lbl');
        if (lbl) {
            lbl.innerText = `Last uploaded: ${file.name} (re-upload to view)`;
        }

        showToast("Match film uploaded successfully!", "success");
    }
}

// ==========================================
// MODULE 1: HIGHLIGHT TIMELINE TIMESTAMPS
// ==========================================
function addTimestampTag() {
    const video = document.getElementById('match-video');
    const tagVal = document.getElementById('tag-type').value;
    const descVal = document.getElementById('tag-desc').value.trim();

    const time = Math.floor(video.currentTime);
    const id = Date.now();

    const newTag = {
        id: id,
        time: time,
        category: tagVal,
        description: descVal || "Tactical highlight note."
    };

    appState.tags.push(newTag);
    // Sort tags chronologically
    appState.tags.sort((a, b) => a.time - b.time);
    
    saveCurrentState();
    renderTimelineTags();
    document.getElementById('tag-desc').value = ""; // clear description field

    // Earn some minor XP for analyzing tape
    addXP(10, "Highlight Logged");
}

function renderTimelineTags() {
    const container = document.getElementById('tag-list');
    if (!container) return;

    if (appState.tags.length === 0) {
        container.innerHTML = `
            <div class="text-center text-gray-600 text-xs py-16 font-hud flex flex-col items-center gap-2">
                <i class="fa-solid fa-list-check text-2xl text-gray-800"></i>
                <span>No highlights logged yet.<br>Play the film and log tactical highlights.</span>
            </div>`;
        document.getElementById('ledger-count').innerText = "0 TAGS";
        return;
    }

    document.getElementById('ledger-count').innerText = `${appState.tags.length} TAGS`;
    container.innerHTML = '';

    appState.tags.forEach(tag => {
        const minutes = Math.floor(tag.time / 60).toString().padStart(2, '0');
        const seconds = Math.floor(tag.time % 60).toString().padStart(2, '0');

        const row = document.createElement('div');
        row.className = "flex justify-between items-center bg-gray-900 border border-gray-800/80 p-3 rounded-xl hover:border-green-500/50 cursor-pointer transition-all hover:scale-[1.01] group";
        
        // click row to seek
        row.onclick = (e) => {
            // Prevent seek trigger if clicking delete button
            if (e.target.closest('.delete-tag-btn')) return;
            const video = document.getElementById('match-video');
            video.currentTime = tag.time;
            video.pause(); // triggers drawing canvas to overlay
        };

        row.innerHTML = `
            <div class="flex flex-col gap-0.5">
                <span class="text-xs font-bold text-gray-200 font-hud">${tag.category}</span>
                <span class="text-[11px] text-gray-400 font-inter">${tag.description}</span>
            </div>
            <div class="flex items-center gap-2">
                <span class="text-[10px] bg-gray-950 px-2 py-0.5 rounded font-hud text-neon-green border border-gray-800 group-hover:border-green-500/30">${minutes}:${seconds}</span>
                <button onclick="deleteTimestampTag(${tag.id})" class="delete-tag-btn text-gray-500 hover:text-red-400 p-1 text-xs transition-colors" title="Delete tag">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </div>
        `;
        container.appendChild(row);
    });
}

function deleteTimestampTag(id) {
    appState.tags = appState.tags.filter(t => t.id !== id);
    saveCurrentState();
    renderTimelineTags();
}

// ==========================================
// MODULE 2: TACTICAL OPPOSITION BOARD
// ==========================================
function updateFormation() {
    const select = document.getElementById('formation-select');
    const layer = document.getElementById('player-nodes-layer');
    if (!select || !layer) return;

    const val = select.value;
    appState.formation = val;
    saveCurrentState();

    const data = formationsData[val];
    
    // Load custom positions if they exist in state
    let nodes = data.nodes;
    if (appState.formationNodes && appState.formationNodes[val]) {
        nodes = appState.formationNodes[val];
    }

    // Clear and redraw player nodes
    layer.innerHTML = '';
    nodes.forEach((n, idx) => {
        const node = document.createElement('div');
        node.id = `opp-node-${idx}`;
        node.className = "draggable-player absolute w-8 h-8 md:w-9 md:h-9 bg-red-700 border-2 border-white/80 text-white font-hud text-[10px] md:text-xs font-bold rounded-full flex items-center justify-center shadow-lg transform -translate-x-1/2 -translate-y-1/2 cursor-grab select-none";
        node.style.top = `${n.t}%`;
        node.style.left = `${n.l}%`;
        node.innerText = n.lbl;

        // Setup drag events
        setupDragNode(node);
        
        layer.appendChild(node);
    });

    // Draw Heatmap if active
    drawHeatmap();
}

function setupDragNode(node) {
    let isDragging = false;
    const pitch = document.getElementById('pitch');

    const onStart = () => {
        isDragging = true;
        node.classList.add('active:cursor-grabbing');
    };

    const onMove = (clientX, clientY) => {
        if (!isDragging) return;
        const rect = pitch.getBoundingClientRect();
        
        let pctX = ((clientX - rect.left) / rect.width) * 100;
        let pctY = ((clientY - rect.top) / rect.height) * 100;

        // Clamp inside pitch boundaries
        pctX = Math.max(2, Math.min(98, pctX));
        pctY = Math.max(2, Math.min(98, pctY));

        node.style.left = `${pctX}%`;
        node.style.top = `${pctY}%`;
    };

    const onEnd = () => {
        isDragging = false;
        node.classList.remove('active:cursor-grabbing');

        // Save node positions in state
        if (!appState.formationNodes) {
            appState.formationNodes = {};
        }
        const select = document.getElementById('formation-select');
        if (select) {
            const val = select.value;
            if (!appState.formationNodes[val]) {
                appState.formationNodes[val] = JSON.parse(JSON.stringify(formationsData[val].nodes));
            }
            const idx = parseInt(node.id.replace('opp-node-', ''));
            appState.formationNodes[val][idx].t = parseFloat(node.style.top);
            appState.formationNodes[val][idx].l = parseFloat(node.style.left);
            saveCurrentState();
        }
    };

    // Mouse handlers
    node.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', onEnd);

    // Touch handlers
    node.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchmove', (e) => {
        if (e.touches.length === 1) {
            onMove(e.touches[0].clientX, e.touches[0].clientY);
        }
    });
    window.addEventListener('touchend', onEnd);
}

function toggleHeatmap() {
    appState.heatmapActive = !appState.heatmapActive;
    saveCurrentState();
    syncHeatmapUI();
}

function syncHeatmapUI() {
    const btn = document.getElementById('btn-heatmap');
    const canvas = document.getElementById('pitch-heatmap');
    if (!btn || !canvas) return;

    if (appState.heatmapActive) {
        btn.classList.add('border-orange-500/50', 'bg-orange-950/20', 'text-white');
        canvas.classList.remove('hidden');
        drawHeatmap();
    } else {
        btn.classList.remove('border-orange-500/50', 'bg-orange-950/20', 'text-white');
        canvas.classList.add('hidden');
    }
}

function drawHeatmap() {
    const canvas = document.getElementById('pitch-heatmap');
    if (!canvas || canvas.classList.contains('hidden')) return;

    const pitch = document.getElementById('pitch');
    canvas.width = pitch.clientWidth;
    canvas.height = pitch.clientHeight;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const select = document.getElementById('formation-select');
    const data = formationsData[select.value];

    data.heatmapPoints.forEach(pt => {
        const x = (pt.x / 100) * canvas.width;
        const y = (pt.y / 100) * canvas.height;
        const r = (pt.r / 100) * canvas.width;

        const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
        grad.addColorStop(0, pt.intensity);
        grad.addColorStop(1, 'transparent');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 2 * Math.PI);
        ctx.fill();
    });
}

function updateScoutingAdvice() {
    const selection = document.getElementById('formation-select').value;
    const position = document.getElementById('user-position-select').value;
    
    // Save selection and position to appState
    appState.formation = selection;
    appState.userPosition = position;
    saveCurrentState();

    const data = formationsData[selection];

    document.getElementById('scout-vulnerability').innerText = data.vuln;

    // Tailor strategic directive based on user selected position
    let blueprintAdvice = "";
    if (position === 'forward') {
        if (selection === '433') blueprintAdvice = "Pin their two CBs back centrally. As their fullbacks load forward to attack, exploit the spaces left empty down the wings, forcing wide switches.";
        else if (selection === '442') blueprintAdvice = "Position yourself right between their CBs. One forward drops short to drag a defender, letting the second forward run behind the defense.";
        else if (selection === '352') blueprintAdvice = "Pounce on the spaces behind their wingbacks in corners. Pull their three center-backs wide to stretch their structure.";
        else if (selection === '541') blueprintAdvice = "Drill deep runs to pull center-backs out of position, making space for trailing midfielders to shoot from distance.";
        else blueprintAdvice = "Position between their CB and fullback. Overload their fullback on wide plays to create 2v1 advantages.";
    } else if (position === 'midfield') {
        if (selection === '433') blueprintAdvice = "Control tempo in transition. Drop a DM deep to create a 3-man build options, stretching their midfielders wide.";
        else if (selection === '442') blueprintAdvice = "Find pocket spaces behind their two central midfielders. Pivot quickly and play direct vertical splits.";
        else if (selection === '352') blueprintAdvice = "Utilize rapid lateral switches. Switch play early to catch their wingbacks high, feeding the empty deep pockets.";
        else if (selection === '541') blueprintAdvice = "Advance into high central zones. Take long shots or play short combinations right outside their 18-yard box.";
        else blueprintAdvice = "Coordinate quick 1-2 passing sequences around their DM pivots. Overload their zone and slip passes into the half-spaces.";
    } else if (position === 'defender') {
        if (selection === '433') blueprintAdvice = "Cover wide spaces directly. As their fullbacks push up, step wide to cover transitions. Keep eyes on high wing runs.";
        else if (selection === '442') blueprintAdvice = "Keep a tight, compact shape. Be alert for central drag-outs, do not follow false-9 runners too deep.";
        else if (selection === '352') blueprintAdvice = "Maintain deep organization. Alert wingbacks for corner runs. Watch out for early direct over-the-top passes.";
        else if (selection === '541') blueprintAdvice = "Step up to support possession build. Push lines high and claim second balls from their lone isolated striker.";
        else blueprintAdvice = "Anticipate wing overloads. Communicate with defensive midfielder pivots to close spacing in half-spaces.";
    } else { // goalkeeper
        if (selection === '433') blueprintAdvice = "Anticipate wide crosses. Position high to claim aerial deliveries inside the box. Initiate quick counter throws.";
        else if (selection === '442') blueprintAdvice = "Organize defenders. Watch for striker split runs. Direct CBs to maintain vertical alignment.";
        else if (selection === '352') blueprintAdvice = "Sweep high corner entries. Shield target balls and direct full-back clearances to the corners.";
        else if (selection === '541') blueprintAdvice = "Communicate high lines. Position aggressively to clear direct clearance kicks and support build.";
        else blueprintAdvice = "Be vocal in organizing defensive pivots. Limit spatial gaps in front of the box. Watch out for low driven long shots.";
    }

    document.getElementById('scout-blueprint').innerText = blueprintAdvice;
    renderDrillsChecklist();
}

// ==========================================
// MODULE 2: DRILLS CHECKLIST & XP ENGINE
// ==========================================
function renderDrillsChecklist() {
    const selection = document.getElementById('formation-select').value;
    const drills = formationsData[selection].drills;
    const container = document.getElementById('drills-checklist-container');
    if (!container) return;

    container.innerHTML = '';
    drills.forEach(drill => {
        const isChecked = appState.completedDrills.includes(drill.id);
        const div = document.createElement('div');
        div.className = "flex items-center justify-between bg-gray-900/60 p-3 rounded-xl border border-gray-800/80 hover:border-green-500/20 transition-all";
        
        div.innerHTML = `
            <div class="flex items-center gap-3">
                <input type="checkbox" id="drill-chk-${drill.id}" ${isChecked ? 'checked' : ''} onchange="toggleDrill('${drill.id}', ${drill.xp})" class="w-4.5 h-4.5 rounded border-gray-700 bg-gray-950 text-neon-green focus:ring-0 cursor-pointer">
                <label for="drill-chk-${drill.id}" class="text-xs text-gray-200 cursor-pointer font-inter select-none ${isChecked ? 'line-through text-gray-500' : ''}">
                    ${drill.name}
                </label>
            </div>
            <span class="text-[10px] font-hud bg-yellow-950/20 text-neon-yellow border border-yellow-500/10 px-2 py-0.5 rounded">
                +${drill.xp} XP
            </span>
        `;
        container.appendChild(div);
    });
}

function toggleDrill(id, xpVal) {
    const index = appState.completedDrills.indexOf(id);
    if (index > -1) {
        // Unchecked
        appState.completedDrills.splice(index, 1);
        addXP(-xpVal, "Drill Reset");
    } else {
        // Checked
        appState.completedDrills.push(id);
        addXP(xpVal, "Drill Completed");
        showToast(`Drill completed! Earned +${xpVal} XP.`, "success");
    }
    saveCurrentState();
    renderDrillsChecklist();
}

function addXP(amount, reason) {
    appState.xp += amount;
    if (appState.xp < 0) appState.xp = 0;

    // Check leveling thresholds
    // Level 1: 0 - 300 XP
    // Level 2: 301 - 750 XP (+450)
    // Level 3: 751 - 1350 XP (+600)
    // Level 4: 1351+ XP (Elite Ghost Coach Status)
    
    let previousLevel = appState.level;
    let xpTarget = 300;
    
    if (appState.xp < 300) {
        appState.level = 1;
        xpTarget = 300;
    } else if (appState.xp < 750) {
        appState.level = 2;
        xpTarget = 750;
    } else if (appState.xp < 1350) {
        appState.level = 3;
        xpTarget = 1350;
    } else {
        appState.level = 4;
        xpTarget = 2000; // soft cap UI
    }

    if (appState.level > previousLevel) {
        triggerLevelUpAnimation();
    }

    saveCurrentState();
    updateXPBar();
}

function updateXPBar() {
    let xpTarget = 300;
    let baseXP = 0;

    if (appState.level === 1) {
        xpTarget = 300;
        baseXP = 0;
    } else if (appState.level === 2) {
        xpTarget = 750;
        baseXP = 300;
    } else if (appState.level === 3) {
        xpTarget = 1350;
        baseXP = 750;
    } else {
        xpTarget = 2000;
        baseXP = 1350;
    }

    const currentRangeXP = appState.xp - baseXP;
    const rangeTarget = xpTarget - baseXP;
    let pct = Math.floor((currentRangeXP / rangeTarget) * 100);
    if (pct < 0) pct = 0;
    if (pct > 100) pct = 100;

    // Update HUD Select element
    const hudSelect = document.getElementById('hud-level-select');
    if (hudSelect) {
        hudSelect.value = appState.level;
        if (appState.level === 4) {
            hudSelect.classList.add('levelup-animate');
        } else {
            hudSelect.classList.remove('levelup-animate');
        }
    }

    const hudText = document.getElementById('hud-xp-text');
    if (hudText) {
        hudText.innerText = appState.level === 4 ? `${appState.xp} XP` : `${appState.xp} / ${xpTarget} XP`;
    }

    const hudPercent = document.getElementById('hud-xp-percent');
    if (hudPercent) {
        hudPercent.innerText = appState.level === 4 ? "MAX GRADE" : `${pct}%`;
    }

    const hudBar = document.getElementById('hud-xp-bar');
    if (hudBar) {
        hudBar.style.width = appState.level === 4 ? '100%' : `${pct}%`;
    }

    // Dynamic cards customization based on level
    updateCardLevelAesthetic();
}

function triggerLevelUpAnimation() {
    showToast(`🏆 RANK INCREASED: LVL ${appState.level}!`, "success");
    const hudSelect = document.getElementById('hud-level-select');
    if (hudSelect) {
        hudSelect.classList.add('levelup-animate');
        setTimeout(() => {
            if (appState.level < 4) {
                hudSelect.classList.remove('levelup-animate');
            }
        }, 4000);
    }
}

function updateCardLevelAesthetic() {
    const card = document.getElementById('portfolio-card');
    if (!card) return;

    card.className = "fut-card mx-auto flex flex-col items-center justify-between py-6 px-5 transition-all duration-500";
    
    const banner = card.querySelector('.fut-card-glow-layer').nextElementSibling.querySelector('span');
    
    if (appState.level === 1) {
        card.classList.add('border-amber-700');
        if (banner) {
            banner.innerText = "AMATEUR";
            banner.className = "text-[8px] bg-amber-500/10 border border-amber-500/20 text-amber-500 px-1 rounded";
        }
    } else if (appState.level === 2) {
        card.classList.add('tier-gold');
        if (banner) {
            banner.innerText = "RECRUIT";
            banner.className = "text-[8px] bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 px-1 rounded";
        }
    } else if (appState.level === 3) {
        card.classList.add('tier-diamond');
        if (banner) {
            banner.innerText = "PROSPECT";
            banner.className = "text-[8px] bg-cyan-500/10 border border-cyan-500/20 text-neon-cyan px-1 rounded";
        }
    } else {
        card.classList.add('tier-ghost');
        if (banner) {
            banner.innerText = "ELITE GHOST";
            banner.className = "text-[8px] bg-green-500/10 border border-green-500/20 text-neon-green px-1 rounded";
        }
    }
}

// ==========================================
// MODULE 3: RECRUITMENT PORTFOLIO
// ==========================================
const positionStatsMap = {
    'GK': [
        { key: 'pac', short: 'DIV', name: 'DIV (DIVING)' },
        { key: 'sho', short: 'HAN', name: 'HAN (HANDLING)' },
        { key: 'pas', short: 'PUN', name: 'PUN (PUNTING)' },
        { key: 'dri', short: 'REF', name: 'REF (REFLEXES)' },
        { key: 'def', short: 'PKS', name: 'PKS (PK SAVING)' },
        { key: 'phy', short: 'TAL', name: 'TAL (TALKING/COMM)' }
    ],
    'CB': [
        { key: 'pac', short: 'DEF', name: 'DEF (DEFENDING)' },
        { key: 'sho', short: 'TAC', name: 'TAC (TACKLING)' },
        { key: 'pas', short: 'CLE', name: 'CLE (CLEARANCES)' },
        { key: 'dri', short: 'AER', name: 'AER (AERIAL)' },
        { key: 'def', short: 'POS', name: 'POS (POSITIONING)' },
        { key: 'phy', short: 'PHY', name: 'PHY (PHYSICALITY)' }
    ],
    'LB': [
        { key: 'pac', short: 'PAC', name: 'PAC (PACE)' },
        { key: 'sho', short: 'TAC', name: 'TAC (TACKLING)' },
        { key: 'pas', short: 'CLE', name: 'CLE (CLEARANCE)' },
        { key: 'dri', short: 'STA', name: 'STA (STAMINA)' },
        { key: 'def', short: 'DEF', name: 'DEF (DEFENDING)' },
        { key: 'phy', short: 'CRO', name: 'CRO (CROSSING)' }
    ],
    'RB': [
        { key: 'pac', short: 'PAC', name: 'PAC (PACE)' },
        { key: 'sho', short: 'TAC', name: 'TAC (TACKLING)' },
        { key: 'pas', short: 'CLE', name: 'CLE (CLEARANCE)' },
        { key: 'dri', short: 'STA', name: 'STA (STAMINA)' },
        { key: 'def', short: 'DEF', name: 'DEF (DEFENDING)' },
        { key: 'phy', short: 'CRO', name: 'CRO (CROSSING)' }
    ],
    'LWB': [
        { key: 'pac', short: 'PAC', name: 'PAC (PACE)' },
        { key: 'sho', short: 'TAC', name: 'TAC (TACKLING)' },
        { key: 'pas', short: 'CLE', name: 'CLE (CLEARANCE)' },
        { key: 'dri', short: 'DRI', name: 'DRI (DRIBBLING)' },
        { key: 'def', short: 'DEF', name: 'DEF (DEFENDING)' },
        { key: 'phy', short: 'CRO', name: 'CRO (CROSSING)' }
    ],
    'RWB': [
        { key: 'pac', short: 'PAC', name: 'PAC (PACE)' },
        { key: 'sho', short: 'TAC', name: 'TAC (TACKLING)' },
        { key: 'pas', short: 'CLE', name: 'CLE (CLEARANCE)' },
        { key: 'dri', short: 'DRI', name: 'DRI (DRIBBLING)' },
        { key: 'def', short: 'DEF', name: 'DEF (DEFENDING)' },
        { key: 'phy', short: 'CRO', name: 'CRO (CROSSING)' }
    ],
    'CDM': [
        { key: 'pac', short: 'INT', name: 'INT (INTERCEPTIONS)' },
        { key: 'sho', short: 'DEF', name: 'DEF (DEFENDING)' },
        { key: 'pas', short: 'PAS', name: 'PAS (PASSING)' },
        { key: 'dri', short: 'TAC', name: 'TAC (TACKLING)' },
        { key: 'def', short: 'POS', name: 'POS (POSITIONING)' },
        { key: 'phy', short: 'PHY', name: 'PHY (PHYSICALITY)' }
    ],
    'CM': [
        { key: 'pac', short: 'PAS', name: 'PAS (PASS ACCURACY)' },
        { key: 'sho', short: 'VIS', name: 'VIS (VISION)' },
        { key: 'pas', short: 'DRI', name: 'DRI (DRIBBLING)' },
        { key: 'dri', short: 'STA', name: 'STA (WORKRATE/STAMINA)' },
        { key: 'def', short: 'DEF', name: 'DEF (DEFENSIVE COVER)' },
        { key: 'phy', short: 'SHO', name: 'SHO (LONG SHOTS)' }
    ],
    'CAM': [
        { key: 'pac', short: 'PAS', name: 'PAS (KEY PASSES)' },
        { key: 'sho', short: 'VIS', name: 'VIS (VISION)' },
        { key: 'pas', short: 'DRI', name: 'DRI (DRIBBLING)' },
        { key: 'dri', short: 'SHO', name: 'SHO (CLINICAL SHOOTING)' },
        { key: 'def', short: 'PAC', name: 'PAC (PACE/BURSTS)' },
        { key: 'phy', short: 'CRE', name: 'CRE (CREATIVITY)' }
    ],
    'LM': [
        { key: 'pac', short: 'PAC', name: 'PAC (PACE)' },
        { key: 'sho', short: 'PAS', name: 'PAS (PASSING)' },
        { key: 'pas', short: 'CRO', name: 'CRO (CROSSING)' },
        { key: 'dri', short: 'DRI', name: 'DRI (DRIBBLING)' },
        { key: 'def', short: 'WRK', name: 'WRK (WORKRATE)' },
        { key: 'phy', short: 'STA', name: 'STA (STAMINA)' }
    ],
    'RM': [
        { key: 'pac', short: 'PAC', name: 'PAC (PACE)' },
        { key: 'sho', short: 'PAS', name: 'PAS (PASSING)' },
        { key: 'pas', short: 'CRO', name: 'CRO (CROSSING)' },
        { key: 'dri', short: 'DRI', name: 'DRI (DRIBBLING)' },
        { key: 'def', short: 'WRK', name: 'WRK (WORKRATE)' },
        { key: 'phy', short: 'STA', name: 'STA (STAMINA)' }
    ],
    'LW': [
        { key: 'pac', short: 'PAC', name: 'PAC (SPRINT SPEED)' },
        { key: 'sho', short: 'DRI', name: 'DRI (1V1 DRIBBLING)' },
        { key: 'pas', short: 'CRO', name: 'CRO (CROSSING)' },
        { key: 'dri', short: 'SHO', name: 'SHO (CUT-IN SHOOTING)' },
        { key: 'def', short: 'AGY', name: 'AGY (AGILITY/ACCEL)' },
        { key: 'phy', short: 'STA', name: 'STA (TRACKBACK)' }
    ],
    'RW': [
        { key: 'pac', short: 'PAC', name: 'PAC (SPRINT SPEED)' },
        { key: 'sho', short: 'DRI', name: 'DRI (1V1 DRIBBLING)' },
        { key: 'pas', short: 'CRO', name: 'CRO (CROSSING)' },
        { key: 'dri', short: 'SHO', name: 'SHO (CUT-IN SHOOTING)' },
        { key: 'def', short: 'AGY', name: 'AGY (AGILITY/ACCEL)' },
        { key: 'phy', short: 'STA', name: 'STA (TRACKBACK)' }
    ],
    'ST': [
        { key: 'pac', short: 'FIN', name: 'FIN (FINISHING)' },
        { key: 'sho', short: 'SHO', name: 'SHO (SHOT POWER)' },
        { key: 'pas', short: 'PAC', name: 'PAC (ACCELERATION)' },
        { key: 'dri', short: 'PHY', name: 'PHY (STRENGTH/SHIELD)' },
        { key: 'def', short: 'AER', name: 'AER (AERIAL)' },
        { key: 'phy', short: 'POS', name: 'POS (ATTACKING RUNS)' }
    ],
    'CF': [
        { key: 'pac', short: 'FIN', name: 'FIN (FINISHING)' },
        { key: 'sho', short: 'SHO', name: 'SHO (CLINICAL SHOOTING)' },
        { key: 'pas', short: 'DRI', name: 'DRI (BALL CONTROL)' },
        { key: 'dri', short: 'PAS', name: 'PAS (LINK PASSES)' },
        { key: 'def', short: 'PAC', name: 'PAC (PACE)' },
        { key: 'phy', short: 'POS', name: 'POS (ATTACKING RUNS)' }
    ]
};

function calculatePositionMetrics(profile) {
    const pos = profile.position;
    let m1Label = "Top Sprint Speed";
    let m1ValText = `${(20 + (profile.pac * 1.5)).toFixed(1)} km/h`;
    let m1BarPct = profile.pac * 10;

    let m2Label = "Pass Accuracy";
    let m2ValText = `${(50 + (profile.pas * 4.5)).toFixed(1)}%`;
    let m2BarPct = profile.pas * 10;

    if (pos === 'GK') {
        m1Label = "Aerial Claim Rate";
        m1BarPct = Math.round(45 + profile.dri * 5);
        m1ValText = `${m1BarPct}%`;

        m2Label = "PK Save Rate";
        m2BarPct = Math.round(20 + profile.def * 7);
        m2ValText = `${m2BarPct}%`;
    } else if (pos === 'CB') {
        m1Label = "Tackle Win Rate";
        m1BarPct = Math.round(60 + profile.pac * 3.5);
        m1ValText = `${m1BarPct}%`;

        m2Label = "Aerial Success %";
        m2BarPct = Math.round(50 + profile.dri * 4.5);
        m2ValText = `${m2BarPct}%`;
    } else if (pos === 'LB' || pos === 'RB' || pos === 'LWB' || pos === 'RWB') {
        m1Label = "Top Sprint Speed";
        m1BarPct = profile.pac * 10;
        m1ValText = `${(20 + (profile.pac * 1.5)).toFixed(1)} km/h`;

        m2Label = "Crossing Accuracy";
        m2BarPct = Math.round(45 + profile.sho * 5);
        m2ValText = `${m2BarPct}%`;
    } else if (pos === 'CDM') {
        m1Label = "Interceptions / 90";
        m1BarPct = profile.pac * 10;
        m1ValText = (2 + profile.pac * 0.6).toFixed(1);

        m2Label = "Pass Completion";
        m2BarPct = Math.round(65 + profile.def * 3);
        m2ValText = `${m2BarPct}%`;
    } else if (pos === 'CM' || pos === 'LM' || pos === 'RM') {
        m1Label = "Chances Created / 90";
        m1BarPct = profile.sho * 10;
        m1ValText = (1.5 + profile.sho * 0.55).toFixed(1);

        m2Label = "Pass Completion";
        m2BarPct = Math.round(60 + profile.pac * 3.5);
        m2ValText = `${m2BarPct}%`;
    } else if (pos === 'CAM') {
        m1Label = "Expected Assists / 90";
        m1BarPct = profile.sho * 10;
        m1ValText = (0.1 + profile.sho * 0.09).toFixed(2);

        m2Label = "Dribble Success %";
        m2BarPct = Math.round(50 + profile.pas * 4.5);
        m2ValText = `${m2BarPct}%`;
    } else if (pos === 'LW' || pos === 'RW') {
        m1Label = "Top Sprint Speed";
        m1BarPct = profile.pac * 10;
        m1ValText = `${(20 + (profile.pac * 1.5)).toFixed(1)} km/h`;

        m2Label = "Crossing Accuracy";
        m2BarPct = Math.round(40 + profile.pas * 5.5);
        m2ValText = `${m2BarPct}%`;
    } else if (pos === 'ST' || pos === 'CF') {
        m1Label = "Shot Conversion %";
        m1BarPct = Math.round(10 + profile.pac * 2.8);
        m1ValText = `${m1BarPct}%`;

        m2Label = "Goals per Game";
        m2BarPct = profile.sho * 10;
        m2ValText = (0.2 + profile.sho * 0.08).toFixed(2);
    }

    return {
        m1Label, m1ValText, m1BarPct,
        m2Label, m2ValText, m2BarPct
    };
}

function generateScoutingReport(profile, ovr) {
    const pos = profile.position;
    let statusText = "STATUS: ELITE CANDIDATE";
    let statusClass = "bg-green-500/10 border border-green-500/30 text-neon-green";
    let grade = "A";
    let gradeDesc = "Top tier recruiting index";
    let report = "";

    if (ovr >= 9) {
        grade = "A+";
        statusText = "STATUS: PREMIER ELITE PROSPECT";
        statusClass = "bg-green-500/10 border border-green-500/30 text-neon-green";
        gradeDesc = "Top 1% recruiting index";
    } else if (ovr >= 7) {
        grade = "A-";
        statusText = "STATUS: COMPETITIVE RECRUIT";
        statusClass = "bg-cyan-500/10 border border-cyan-500/30 text-neon-cyan";
        gradeDesc = "Division I prospect pool";
    } else if (ovr >= 5) {
        grade = "B";
        statusText = "STATUS: DEV PROSPECT";
        statusClass = "bg-yellow-500/10 border border-yellow-500/30 text-neon-yellow";
        gradeDesc = "Division II/III recruit";
    } else {
        grade = "C";
        statusText = "STATUS: ACADEMY ATHLETE";
        statusClass = "bg-amber-500/10 border border-amber-500/30 text-amber-500";
        gradeDesc = "Developmental squad level";
    }

    if (pos === 'GK') {
        if (profile.pac >= 8 && profile.sho >= 8) {
            report = `Exceptional diving range (diving: ${profile.pac}) and handling security (handling: ${profile.sho}). Dominates the penalty box with high-level reflexes (reflexes: ${profile.dri}) and superb vocal communication (talking: ${profile.phy}). Highly reliable in PK saving scenarios (PK saving: ${profile.def}).`;
        } else {
            report = `Solid shot-stopping base, but needs to work on punting accuracy (punting: ${profile.pas}) and communication (talking: ${profile.phy}) in the box. Recommend communication drills and penalty save practices.`;
        }
    } else if (pos === 'CB') {
        if (profile.pac >= 8 && profile.sho >= 8) {
            report = `Dominant defensive blocks (${profile.pac}) and robust tackling indices (${profile.sho}). Demonstrates high success rates in central clearances (clearances: ${profile.pas}) and aerial control. Excellent central defensive anchor candidate.`;
        } else {
            report = `Strong physical attributes but needs tactical positioning refinement when matching speedy forwards. Focus on clearances (clearances: ${profile.pas}) and transition trackback coverage.`;
        }
    } else if (pos === 'LB' || pos === 'RB' || pos === 'LWB' || pos === 'RWB') {
        if (profile.pac >= 8 && profile.pas >= 8) {
            report = `Explosive sprint speed (${profile.pac}) coupled with pinpoint clearances (${profile.pas}) and crossing utility (${profile.phy}). This fullback provides significant wide clearance and transition overlap pacing.`;
        } else {
            report = `Consistent defensive recovery tracking but can improve crossing utility and wide clearances (${profile.pas}). Focus on clearance drills and transition pacing.`;
        }
    } else if (pos === 'CDM') {
        if (profile.pac >= 8 && profile.pas >= 8) {
            report = `High interception rate (${profile.pac}) and robust tackling presence (${profile.dri}). Distributes key passes (${profile.pas}) with poise, keeping midfield lines organized and shielding the defense.`;
        } else {
            report = `Capable holding midfielder, but distribution accuracy (${profile.pas}) under heavy press needs refinement. Recommend practicing quick-pivot relief passes under pressure.`;
        }
    } else if (pos === 'CM' || pos === 'LM' || pos === 'RM') {
        if (profile.pac >= 8 && profile.sho >= 8) {
            report = `Excellent passing accuracy (${profile.pac}) and supreme tactical vision (${profile.sho}). Dictates game tempo effectively with precision ball recoveries and link-up distribution.`;
        } else {
            report = `Good positioning, but needs to increase midfield pass accuracy (${profile.pac}). Recommend working on split passes and blindside vertical combinations.`;
        }
    } else if (pos === 'CAM') {
        if (profile.pac >= 8 && profile.sho >= 8) {
            report = `Highly creative playmaker specializing in defense-splitting key passes (${profile.pac}) and close-quarters dribbling (${profile.pas}). Constantly dangerous in the final third.`;
        } else {
            report = `Displays solid vision, but needs to work on transition passing (${profile.pac}) speed. Focus on rapid half-space vertical turning triggers.`;
        }
    } else if (pos === 'LW' || pos === 'RW') {
        if (profile.pac >= 8 && profile.sho >= 8) {
            report = `Elite pacing down the perimeter (${profile.pac}) combined with great 1v1 dribble ratios (${profile.sho}). Stretches defensive structures wide and delivers precise crosses (crossing: ${profile.pas}).`;
        } else {
            report = `Good speed down the line, but crossing consistency (${profile.pas}) and final-ball decision making can be improved. Practice high-speed dribble-and-cross reps.`;
        }
    } else if (pos === 'ST' || pos === 'CF') {
        if (profile.pac >= 8 && profile.sho >= 8) {
            report = `Clinical finisher with high shot power (${profile.sho}) and excellent finishing indices (${profile.pac}). Always occupies prime scoring spots and runs effectively behind the backline.`;
        } else {
            report = `Good shielding build-up, but requires work on finishing consistency and shooting (${profile.sho}) under tight defensive pressing.`;
        }
    }

    return { statusText, statusClass, grade, gradeDesc, report };
}

function syncProfileUI() {
    const profile = appState.playerProfile;

    // FUT Card sync
    document.getElementById('card-name-val').innerText = profile.name;
    document.getElementById('card-pos-val').innerText = profile.position;
    document.getElementById('card-class-val').innerText = `${profile.classYear.toUpperCase()}`;
    document.getElementById('card-avatar-img').src = profile.avatar;
    if (document.getElementById('card-age-val')) {
        document.getElementById('card-age-val').innerText = `AGE ${profile.age || 17}`;
    }
    if (document.getElementById('card-flight-val')) {
        let dispFlight = profile.flight || 'ECNL';
        if (dispFlight.toUpperCase().includes('ECNL')) dispFlight = 'ECNL';
        else if (dispFlight.toUpperCase().includes('ECRL')) dispFlight = 'ECRL';
        else if (dispFlight.toUpperCase().includes('MLS')) dispFlight = 'MLS NEXT';
        else if (dispFlight.toUpperCase().includes('GA')) dispFlight = 'GA';
        else if (dispFlight.toUpperCase().includes('NPL')) dispFlight = 'NPL';
        else if (dispFlight.length > 10) dispFlight = dispFlight.substring(0, 8) + '..';
        document.getElementById('card-flight-val').innerText = dispFlight.toUpperCase();
    }

    const stats = positionStatsMap[profile.position] || positionStatsMap['ST'];

    const statKeys = ['pac', 'sho', 'pas', 'dri', 'def', 'phy'];
    statKeys.forEach((key, idx) => {
        const statConfig = stats[idx];
        
        // Card Label
        const cardLbl = document.getElementById(`card-${key}-lbl`);
        if (cardLbl) cardLbl.innerText = statConfig.short;

        // Card Value
        const cardVal = document.getElementById(`card-${key}-val`);
        if (cardVal) cardVal.innerText = profile[key];

        // Card Bar
        const cardBar = document.getElementById(`card-${key}-bar`);
        if (cardBar) cardBar.style.width = `${profile[key] * 10}%`;

        // Form Label
        const formLbl = document.getElementById(`edit-${key}-lbl`);
        if (formLbl) formLbl.innerText = statConfig.name;

        // Form Slider Value Disp
        const formDisp = document.getElementById(`edit-${key}-val-disp`);
        if (formDisp) formDisp.innerText = profile[key];

        // Form Slider Input
        const formInput = document.getElementById(`edit-${key}`);
        if (formInput) formInput.value = profile[key];
    });

    // Edit Inputs Form sync
    document.getElementById('edit-name').value = profile.name;
    document.getElementById('edit-pos').value = profile.position;
    document.getElementById('edit-class').value = profile.classYear;
    if (document.getElementById('edit-age')) {
        document.getElementById('edit-age').value = profile.age || 17;
    }
    if (document.getElementById('edit-flight')) {
        document.getElementById('edit-flight').value = profile.flight || 'ECNL';
    }
    if (document.getElementById('edit-rank')) {
        document.getElementById('edit-rank').value = appState.level || 1;
    }
    document.getElementById('edit-bio').value = profile.bio;

    // Calculate OVR (Overall rating) as average of stats
    const ovr = Math.round((parseInt(profile.pac) + parseInt(profile.sho) + parseInt(profile.pas) + parseInt(profile.dri) + parseInt(profile.def) + parseInt(profile.phy)) / 6);
    document.getElementById('card-ovr-val').innerText = ovr;

    // Dynamic dashboard metrics based on position
    const dashMetrics = calculatePositionMetrics(profile);
    
    const metric1Lbl = document.getElementById('stat-metric1-lbl');
    if (metric1Lbl) metric1Lbl.innerText = dashMetrics.m1Label;
    const sprintVal = document.getElementById('stat-sprint-val');
    if (sprintVal) sprintVal.innerText = dashMetrics.m1ValText;
    const metric1Bar = document.getElementById('stat-metric1-bar');
    if (metric1Bar) metric1Bar.style.width = `${dashMetrics.m1BarPct}%`;

    const metric2Lbl = document.getElementById('stat-metric2-lbl');
    if (metric2Lbl) metric2Lbl.innerText = dashMetrics.m2Label;
    const passVal = document.getElementById('stat-pass-val');
    if (passVal) passVal.innerText = dashMetrics.m2ValText;
    const metric2Bar = document.getElementById('stat-metric2-bar');
    if (metric2Bar) metric2Bar.style.width = `${dashMetrics.m2BarPct}%`;

    // Populate dynamic AI Scouting Assessment Report card
    const reportData = generateScoutingReport(profile, ovr);
    
    const statusBadge = document.getElementById('scouting-status-badge');
    if (statusBadge) {
        statusBadge.innerText = reportData.statusText;
        statusBadge.className = `text-[10px] font-hud font-bold px-2.5 py-1 rounded ${reportData.statusClass}`;
    }
    
    const positionTag = document.getElementById('scouting-position-tag');
    if (positionTag) {
        positionTag.innerText = `POSITION: ${profile.position}`;
    }
    
    const reportText = document.getElementById('scouting-report-txt');
    if (reportText) {
        reportText.innerText = reportData.report;
    }
    
    const gradeVal = document.getElementById('scouting-grade-val');
    if (gradeVal) {
        gradeVal.innerText = reportData.grade;
        
        // Dynamically style grade colors
        if (reportData.grade.startsWith('A')) {
            gradeVal.className = "text-3xl font-black font-hud text-neon-green";
        } else if (reportData.grade.startsWith('B')) {
            gradeVal.className = "text-3xl font-black font-hud text-neon-yellow";
        } else {
            gradeVal.className = "text-3xl font-black font-hud text-neon-red";
        }
    }
    
    const gradeDesc = document.getElementById('scouting-grade-desc');
    if (gradeDesc) {
        gradeDesc.innerText = reportData.gradeDesc;
    }
}

function changePlayerPosition(newPos) {
    const profile = appState.playerProfile;
    profile.position = newPos;

    const presets = {
        'GK': { pac: 9, sho: 8, pas: 6, dri: 9, def: 5, phy: 8 },
        'CB': { pac: 6, sho: 5, pas: 8, dri: 7, def: 9, phy: 9 },
        'LB': { pac: 8, sho: 6, pas: 8, dri: 7, def: 8, phy: 8 },
        'RB': { pac: 8, sho: 6, pas: 8, dri: 7, def: 8, phy: 8 },
        'LWB': { pac: 9, sho: 7, pas: 8, dri: 8, def: 7, phy: 8 },
        'RWB': { pac: 9, sho: 7, pas: 8, dri: 8, def: 7, phy: 8 },
        'CDM': { pac: 7, sho: 6, pas: 9, dri: 7, def: 8, phy: 9 },
        'CM': { pac: 8, sho: 7, pas: 9, dri: 8, def: 7, phy: 8 },
        'CAM': { pac: 8, sho: 8, pas: 9, dri: 9, def: 5, phy: 7 },
        'LM': { pac: 9, sho: 8, pas: 8, dri: 8, def: 6, phy: 7 },
        'RM': { pac: 9, sho: 8, pas: 8, dri: 8, def: 6, phy: 7 },
        'LW': { pac: 9, sho: 8, pas: 8, dri: 9, def: 5, phy: 7 },
        'RW': { pac: 9, sho: 8, pas: 8, dri: 9, def: 5, phy: 7 },
        'ST': { pac: 9, sho: 9, pas: 7, dri: 8, def: 5, phy: 9 },
        'CF': { pac: 8, sho: 9, pas: 8, dri: 9, def: 4, phy: 8 }
    };

    const preset = presets[newPos] || presets['ST'];
    profile.pac = preset.pac;
    profile.sho = preset.sho;
    profile.pas = preset.pas;
    profile.dri = preset.dri;
    profile.def = preset.def;
    profile.phy = preset.phy;

    // Speed calculation helper maps PAC (1-10) to speed (21.5 - 35.0 km/h)
    profile.speed = `${(20 + (profile.pac * 1.5)).toFixed(1)} km/h`;
    // Pass Accuracy helper maps PAS (1-10) to accuracy (54.5% - 95.0%)
    profile.accuracy = `${(50 + (profile.pas * 4.5)).toFixed(1)}%`;

    saveCurrentState();
    syncProfileUI();
}

function updateProfileFromInputs() {
    const profile = appState.playerProfile;

    profile.name = document.getElementById('edit-name').value;
    profile.position = document.getElementById('edit-pos').value;
    profile.classYear = document.getElementById('edit-class').value;
    if (document.getElementById('edit-age')) {
        profile.age = parseInt(document.getElementById('edit-age').value) || 17;
    }
    if (document.getElementById('edit-flight')) {
        profile.flight = document.getElementById('edit-flight').value;
    }
    profile.bio = document.getElementById('edit-bio').value;

    profile.pac = clampStat(document.getElementById('edit-pac').value);
    profile.sho = clampStat(document.getElementById('edit-sho').value);
    profile.pas = clampStat(document.getElementById('edit-pas').value);
    profile.dri = clampStat(document.getElementById('edit-dri').value);
    profile.def = clampStat(document.getElementById('edit-def').value);
    profile.phy = clampStat(document.getElementById('edit-phy').value);

    // Speed calculation helper maps PAC (1-10) to speed (21.5 - 35.0 km/h)
    profile.speed = `${(20 + (profile.pac * 1.5)).toFixed(1)} km/h`;
    // Pass Accuracy helper maps PAS (1-10) to accuracy (54.5% - 95.0%)
    profile.accuracy = `${(50 + (profile.pas * 4.5)).toFixed(1)}%`;

    saveCurrentState();
    syncProfileUI();
}

function clampStat(val) {
    let parsed = parseInt(val);
    if (isNaN(parsed)) return 5;
    if (parsed < 1) return 1;
    if (parsed > 10) return 10;
    return parsed;
}

function uploadProfilePhoto(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const reader = new FileReader();
        reader.onload = (e) => {
            appState.playerProfile.avatar = e.target.result;
            saveCurrentState();
            syncProfileUI();
            showToast("Player avatar uploaded successfully!", "success");
        };
        reader.readAsDataURL(file);
    }
}

// ==========================================
// TACTICAL POSITION & ROLE GUIDE DATA & LOGIC
// ==========================================
const tacticalGuideData = {
    '11v11': [
        {
            pos: 'GK',
            title: 'Goalkeeper (#1)',
            desc: 'The last line of defense and the first point of attack. Responsible for shot-stopping, controlling the penalty box, and distributing the ball to start transitions.',
            uniqueStat: 'DIVING (DIV)',
            otherStats: 'Handling, Punting, Reflexes, PK Saving, Talking/Communication',
            color: 'text-neon-cyan'
        },
        {
            pos: 'CB',
            title: 'Center Back (#4 / #5)',
            desc: 'The central anchor of the defense. Focuses on marking opposing strikers, winning aerial duels, intercepting key passes, and executing defensive clearances.',
            uniqueStat: 'CLEARANCES (CLE)',
            otherStats: 'Defending, Tackling, Aerial, Positioning, Physicality',
            color: 'text-neon-red'
        },
        {
            pos: 'LB',
            title: 'Left Back (#3)',
            desc: 'Defends the left flank, prevents wide attacks and crosses. Supports the attack by overlaps, making runs down the wing, and clearing threats.',
            uniqueStat: 'CLEARANCE (CLE)',
            otherStats: 'Pace, Tackling, Stamina, Defending, Crossing',
            color: 'text-neon-red'
        },
        {
            pos: 'RB',
            title: 'Right Back (#2)',
            desc: 'Defends the right flank, prevents wide attacks and crosses. Supports the attack by overlaps, making runs down the wing, and clearing threats.',
            uniqueStat: 'CLEARANCE (CLE)',
            otherStats: 'Pace, Tackling, Stamina, Defending, Crossing',
            color: 'text-neon-red'
        },
        {
            pos: 'LWB',
            title: 'Left Wing Back (#3)',
            desc: 'Operates along the left flank with high physical demands. Transitions between a fullback in defense and a winger in attack, providing wide clearance and crossing support.',
            uniqueStat: 'CLEARANCE (CLE)',
            otherStats: 'Pace, Tackling, Dribbling, Defending, Crossing',
            color: 'text-neon-red'
        },
        {
            pos: 'RWB',
            title: 'Right Wing Back (#2)',
            desc: 'Operates along the right flank with high physical demands. Transitions between a fullback in defense and a winger in attack, providing wide clearance and crossing support.',
            uniqueStat: 'CLEARANCE (CLE)',
            otherStats: 'Pace, Tackling, Dribbling, Defending, Crossing',
            color: 'text-neon-red'
        },
        {
            pos: 'CDM',
            title: 'Defensive Midfielder (#6)',
            desc: 'Screens the defense by intercepting opposition play. Acts as a key distribution link to transition the ball from the defensive third into attack.',
            uniqueStat: 'PASSING (PAS)',
            otherStats: 'Interceptions, Defending, Tackling, Positioning, Physicality',
            color: 'text-neon-green'
        },
        {
            pos: 'CM',
            title: 'Central Midfielder (#8)',
            desc: 'The box-to-box engine of the team. Connects the lines, recovers possession, maintains team shape, and contributes to both defense and attack.',
            uniqueStat: 'PASSING (PAS)',
            otherStats: 'Vision, Dribbling, Stamina, Defending, Long Shots',
            color: 'text-neon-green'
        },
        {
            pos: 'CAM',
            title: 'Attacking Midfielder (#10)',
            desc: 'The creative playmaker operating in spaces behind the striker. Specializes in key passes, unlocking defenses, dribbling, and scoring.',
            uniqueStat: 'PASSING (PAS)',
            otherStats: 'Vision, Dribbling, Clinical Shooting, Pace, Creativity',
            color: 'text-neon-green'
        },
        {
            pos: 'LM',
            title: 'Left Midfielder (#11)',
            desc: 'Wide midfielder linking defense to attack on the left. Helps control possession, provides flank support, crosses, and tracks back to defend.',
            uniqueStat: 'PASSING (PAS)',
            otherStats: 'Pace, Crossing, Dribbling, Workrate, Stamina',
            color: 'text-neon-green'
        },
        {
            pos: 'RM',
            title: 'Right Midfielder (#7)',
            desc: 'Wide midfielder linking defense to attack on the right. Helps control possession, provides flank support, crosses, and tracks back to defend.',
            uniqueStat: 'PASSING (PAS)',
            otherStats: 'Pace, Crossing, Dribbling, Workrate, Stamina',
            color: 'text-neon-green'
        },
        {
            pos: 'LW',
            title: 'Left Winger (#11)',
            desc: 'High-speed attacker hugging the left touchline. Uses 1v1 dribbling to beat fullbacks, delivers crosses to the striker, and cuts in to shoot.',
            uniqueStat: 'CROSSING (CRO)',
            otherStats: 'Sprint Speed, 1v1 Dribbling, Cut-in Shooting, Agility, Trackback',
            color: 'text-neon-yellow'
        },
        {
            pos: 'RW',
            title: 'Right Winger (#7)',
            desc: 'High-speed attacker hugging the right touchline. Uses 1v1 dribbling to beat fullbacks, delivers crosses to the striker, and cuts in to shoot.',
            uniqueStat: 'CROSSING (CRO)',
            otherStats: 'Sprint Speed, 1v1 Dribbling, Cut-in Shooting, Agility, Trackback',
            color: 'text-neon-yellow'
        },
        {
            pos: 'ST',
            title: 'Striker (#9)',
            desc: 'The focal point of the attack. Plays high up to hold up possession, runs behind defenses, and finishes scoring opportunities clinically.',
            uniqueStat: 'SHOOTING (SHO)',
            otherStats: 'Finishing, Acceleration, Physicality/Shielding, Aerial, Attacking Runs',
            color: 'text-neon-yellow'
        },
        {
            pos: 'CF',
            title: 'Center Forward (#9)',
            desc: 'A versatile attacker dropping deep between lines to link midfield build-up. Combines playmaking passes with clinical shooting from distance.',
            uniqueStat: 'SHOOTING (SHO)',
            otherStats: 'Finishing, Dribbling, Link Passes, Pace, Attacking Runs',
            color: 'text-neon-yellow'
        }
    ],
    '9v9': [
        {
            pos: 'GK',
            title: 'Goalkeeper (#1)',
            desc: 'Guards a smaller net but requires high agility. Acts as an active sweeper-keeper, distributing quickly on transition plays.',
            uniqueStat: 'DIVING (DIV)',
            otherStats: 'Handling, Punting, Reflexes, PK Saving, Communication',
            color: 'text-neon-cyan'
        },
        {
            pos: 'CB',
            title: 'Center Back (#4)',
            desc: 'The main defensive block in 9v9. Responsible for central clearances, physical tackles, and distributing safely to midfielders.',
            uniqueStat: 'CLEARANCES (CLE)',
            otherStats: 'Defending, Tackling, Aerial, Positioning, Physicality',
            color: 'text-neon-red'
        },
        {
            pos: 'LWB',
            title: 'Left Wing Back (#3)',
            desc: 'Covers the entire left wing in 9v9. Defends and charges forward to cross, clearing threats along the perimeter.',
            uniqueStat: 'CLEARANCE (CLE)',
            otherStats: 'Pace, Tackling, Dribbling, Defending, Crossing',
            color: 'text-neon-red'
        },
        {
            pos: 'RWB',
            title: 'Right Wing Back (#2)',
            desc: 'Covers the entire right wing in 9v9. Defends and charges forward to cross, clearing threats along the perimeter.',
            uniqueStat: 'CLEARANCE (CLE)',
            otherStats: 'Pace, Tackling, Dribbling, Defending, Crossing',
            color: 'text-neon-red'
        },
        {
            pos: 'CM',
            title: 'Central Midfielder (#6 / #8)',
            desc: 'Controls the center in 9v9. Box-to-box role requires high workrate to link the defensive line with the forwards.',
            uniqueStat: 'PASSING (PAS)',
            otherStats: 'Vision, Dribbling, Stamina, Defending, Shooting',
            color: 'text-neon-green'
        },
        {
            pos: 'LM',
            title: 'Left Midfielder (#11)',
            desc: 'Wide midfielder on the left. Combines possession passing with flanking runs, crossing, and defensive workrate.',
            uniqueStat: 'PASSING (PAS)',
            otherStats: 'Pace, Crossing, Dribbling, Workrate, Stamina',
            color: 'text-neon-green'
        },
        {
            pos: 'RM',
            title: 'Right Midfielder (#7)',
            desc: 'Wide midfielder on the right. Combines possession passing with flanking runs, crossing, and defensive workrate.',
            uniqueStat: 'PASSING (PAS)',
            otherStats: 'Pace, Crossing, Dribbling, Workrate, Stamina',
            color: 'text-neon-green'
        },
        {
            pos: 'CAM',
            title: 'Attacking Midfielder (#10)',
            desc: 'Operates in central pockets. Feeds the striker with split passes and takes long-range shots.',
            uniqueStat: 'PASSING (PAS)',
            otherStats: 'Vision, Dribbling, Clinical Shooting, Pace, Creativity',
            color: 'text-neon-green'
        },
        {
            pos: 'ST',
            title: 'Striker (#9)',
            desc: 'The main goal threat. Presses the backline, shields the ball under pressure, and takes clinical shots.',
            uniqueStat: 'SHOOTING (SHO)',
            otherStats: 'Finishing, Acceleration, Physicality, Aerial, Attacking Runs',
            color: 'text-neon-yellow'
        }
    ]
};

let activeGuideFormat = '11v11';
let activeGuidePos = 'CAM';

function renderTacticalGuide() {
    const listContainer = document.getElementById('guide-positions-list');
    if (!listContainer) return;

    const positions = tacticalGuideData[activeGuideFormat];
    let html = '';
    
    positions.forEach(item => {
        const isActive = item.pos === activeGuidePos;
        const activeClass = isActive 
            ? 'bg-neon-green/20 border-neon-green text-neon-green shadow-lg shadow-green-500/10 font-bold scale-105' 
            : 'bg-gray-950/80 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700';
            
        html += `
            <button onclick="selectGuidePosition('${item.pos}')" class="px-2.5 py-1.5 rounded-lg border text-[11px] font-hud tracking-wide transition-all ${activeClass}">
                ${item.pos}
            </button>
        `;
    });
    
    listContainer.innerHTML = html;
    
    // Render the details
    renderGuideDetails();
}

function selectGuidePosition(pos) {
    activeGuidePos = pos;
    renderTacticalGuide();
}

function toggleGuideFormat(format) {
    activeGuideFormat = format;
    // Set default position for format
    const formatPositions = tacticalGuideData[format];
    // Try to keep same position, else use first position in list
    const hasSamePos = formatPositions.some(item => item.pos === activeGuidePos);
    if (!hasSamePos) {
        activeGuidePos = formatPositions[0].pos;
    }
    
    // Toggle active classes on tab buttons
    const tab11 = document.getElementById('btn-guide-11');
    const tab9 = document.getElementById('btn-guide-9');
    if (tab11 && tab9) {
        if (format === '11v11') {
            tab11.className = 'bg-neon-green text-black font-hud font-bold px-3 py-1 text-xs rounded transition-all shadow-md';
            tab9.className = 'bg-gray-900 text-gray-400 border border-gray-850 font-hud hover:text-white px-3 py-1 text-xs rounded transition-all';
        } else {
            tab9.className = 'bg-neon-green text-black font-hud font-bold px-3 py-1 text-xs rounded transition-all shadow-md';
            tab11.className = 'bg-gray-900 text-gray-400 border border-gray-850 font-hud hover:text-white px-3 py-1 text-xs rounded transition-all';
        }
    }
    
    renderTacticalGuide();
}

function renderGuideDetails() {
    const titleEl = document.getElementById('guide-detail-title');
    const descEl = document.getElementById('guide-detail-desc');
    const statEl = document.getElementById('guide-detail-stat');
    const othersEl = document.getElementById('guide-detail-others');
    const applyBtn = document.getElementById('guide-apply-btn');
    
    if (!titleEl || !descEl || !statEl || !othersEl || !applyBtn) return;
    
    const positions = tacticalGuideData[activeGuideFormat];
    const data = positions.find(item => item.pos === activeGuidePos) || positions[0];
    
    titleEl.innerText = data.title;
    titleEl.className = `text-sm font-bold font-hud uppercase tracking-wider ${data.color}`;
    descEl.innerText = data.desc;
    statEl.innerText = data.uniqueStat;
    othersEl.innerText = data.otherStats;
    
    applyBtn.setAttribute('onclick', `applyPositionFromGuide('${data.pos}')`);
}

function applyPositionFromGuide(pos) {
    // 1. Change position select in player card form
    const select = document.getElementById('edit-pos');
    if (select) {
        select.value = pos;
    }
    
    // 2. Call the app's internal change player position logic
    changePlayerPosition(pos);
    
    // 3. Show notification
    showToast(`Applied ${pos} role guidelines and preset ratings to your Recruiter Resume!`, "success");
    addXP(15, "Position Guide Applied");
}

// ==========================================
// MODULE 3: GAME LOG MATRIX & CALCULATOR
// ==========================================
function renderMatchHistory() {
    const tableBody = document.getElementById('match-history-table-body');
    if (!tableBody) return;

    if (appState.matches.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="py-8 text-center text-gray-500 font-hud text-xs">
                    No competitive match logs found. Log your first match above.
                </td>
            </tr>`;
        
        document.getElementById('stat-matches-val').innerText = "0";
        document.getElementById('stat-record-details').innerText = "No matches logged";
        document.getElementById('stat-ovr-val').innerText = "0.0";
        return;
    }

    tableBody.innerHTML = '';
    
    let totalGoals = 0;
    let totalAssists = 0;
    let totalMins = 0;
    let totalRating = 0;
    let totalWins = 0;
    let totalLosses = 0;
    let totalDraws = 0;

    appState.matches.forEach(match => {
        totalGoals += parseInt(match.goals);
        totalAssists += parseInt(match.assists);
        totalMins += parseInt(match.mins);
        totalRating += parseFloat(match.rating);

        if (match.result.startsWith('W')) totalWins++;
        else if (match.result.startsWith('L')) totalLosses++;
        else totalDraws++;

        const row = document.createElement('tr');
        row.className = "hover:bg-gray-900/40 border-b border-gray-900/60 transition-colors";
        row.innerHTML = `
            <td class="py-3.5 px-4 font-hud text-gray-400 font-bold">${match.date}</td>
            <td class="py-3.5 px-4 font-bold text-white">${match.opponent} <span class="text-[10px] ml-1 bg-gray-950 px-1.5 py-0.5 rounded border border-gray-800 text-gray-400">${match.result}</span></td>
            <td class="py-3.5 px-4 text-center text-gray-300 font-hud">${match.mins}'</td>
            <td class="py-3.5 px-4 text-center text-neon-green font-hud font-bold">${match.goals}</td>
            <td class="py-3.5 px-4 text-center text-neon-cyan font-hud font-bold">${match.assists}</td>
            <td class="py-3.5 px-4 text-center font-hud"><span class="bg-gray-950/80 text-white font-bold border border-gray-800 px-2 py-0.5 rounded">${match.rating}</span></td>
            <td class="py-3.5 px-4 text-right">
                <button onclick="deleteMatch(${match.id})" class="text-gray-500 hover:text-red-400 p-1 transition-colors" title="Remove Match">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    // Update Career summary scores
    const count = appState.matches.length;
    const avgRating = (totalRating / count).toFixed(1);

    document.getElementById('stat-matches-val').innerText = count;
    document.getElementById('stat-record-details').innerText = `${totalWins}W - ${totalLosses}L - ${totalDraws}D (${totalGoals}G / ${totalAssists}A)`;
    document.getElementById('stat-ovr-val').innerText = avgRating;
}

function logNewMatch() {
    const opp = document.getElementById('match-opp').value.trim();
    const date = document.getElementById('match-date').value;
    const min = document.getElementById('match-min').value;
    const goals = document.getElementById('match-goals').value;
    const assists = document.getElementById('match-assists').value;
    const rating = document.getElementById('match-rating').value;

    if (!opp || !date) {
        showToast("Please enter Opponent and Match Date", "error");
        return;
    }

    // Determine mock W/L/D outcome randomly or based on goals
    let outcome = 'W';
    if (goals > 2) outcome = `W ${goals}-${Math.floor(Math.random() * 2)}`;
    else if (goals == 0 && assists == 0) outcome = `L 0-${Math.floor(Math.random() * 2 + 1)}`;
    else outcome = `D ${goals}-${goals}`;

    const newMatch = {
        id: Date.now(),
        date: date,
        opponent: opp,
        result: outcome,
        mins: parseInt(min),
        goals: parseInt(goals),
        assists: parseInt(assists),
        rating: parseFloat(rating)
    };

    appState.matches.push(newMatch);
    // Sort chronologically descending
    appState.matches.sort((a, b) => new Date(b.date) - new Date(a.date));

    saveCurrentState();
    renderMatchHistory();

    // Reset logger inputs
    document.getElementById('match-opp').value = '';
    document.getElementById('match-date').value = '';
    document.getElementById('match-goals').value = 0;
    document.getElementById('match-assists').value = 0;
    document.getElementById('match-rating').value = 7.5;

    showToast("Match added to scouting logs!", "success");
    addXP(40, "Match Logged");
}

function deleteMatch(id) {
    appState.matches = appState.matches.filter(m => m.id !== id);
    saveCurrentState();
    renderMatchHistory();
}

// ==========================================
// TOAST ALERTS NOTIFICATIONS
// ==========================================
function showToast(message, type = "success") {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast-notification pointer-events-auto flex items-center gap-3 bg-gray-950 border border-gray-800 text-sm px-4 py-3 rounded-xl shadow-2xl ${
        type === 'success' ? 'border-l-4 border-l-green-500' : 'border-l-4 border-l-red-500'
    }`;

    const icon = type === 'success' 
        ? '<i class="fa-solid fa-circle-check text-neon-green"></i>' 
        : '<i class="fa-solid fa-triangle-exclamation text-neon-red"></i>';

    toast.innerHTML = `
        ${icon}
        <span class="text-gray-300 font-hud text-xs">${message}</span>
    `;

    container.appendChild(toast);

    // Self remove
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ==========================================
// RECRUITER PUBLIC SHARE INTERACTION
// ==========================================
function sharePortfolio() {
    const shareUrl = `${window.location.origin}${window.location.pathname}?portfolio=true`;
    
    // Attempt clipboard write
    navigator.clipboard.writeText(shareUrl).then(() => {
        showToast("Public recruiter portfolio URL copied to clipboard!", "success");
    }).catch(err => {
        console.error("Clipboard copy failed", err);
        showToast("Failed to copy automatically. URL: " + shareUrl, "error");
    });
}

function checkRecruiterView() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('portfolio') === 'true') {
        // Enter Recruiter Presentation View
        document.body.classList.add('recruiter-view-active');
        
        // Hide standard tabs header
        document.querySelector('nav').style.display = 'none';
        
        // Switch to portfolio tab exclusively
        switchTab('portfolio');

        // Hide profile editor panels & logger forms
        document.getElementById('edit-name').closest('.hud-panel').style.display = 'none';
        document.getElementById('match-opp').closest('.bg-gray-950\\/60').style.display = 'none';
        
        // Hide actions columns from history list
        // CSS override to hide delete action columns
        const style = document.createElement('style');
        style.innerHTML = `
            #match-history-table-body td:last-child, 
            thead th:last-child {
                display: none !important;
            }
        `;
        document.head.appendChild(style);

        // Add a back-to-dashboard bar
        const header = document.querySelector('header');
        const dashBtn = document.createElement('a');
        dashBtn.href = window.location.pathname; // strip query params
        dashBtn.className = "px-4 py-2 border border-neon-cyan/40 bg-cyan-950/20 text-neon-cyan text-xs rounded-xl font-hud font-bold hover:bg-cyan-950/40 transition-all";
        dashBtn.innerHTML = '<i class="fa-solid fa-arrow-left mr-1"></i> Owner Dashboard';
        header.appendChild(dashBtn);
    }
}

// ==========================================
// UPCOMING OPPONENT & MATCH PREDICTOR ENGINE
// ==========================================
function saveMatchupSetup() {
    if (!appState.matchupSetup) {
        appState.matchupSetup = {};
    }
    appState.matchupSetup.ourName = document.getElementById('setup-our-name').value;
    appState.matchupSetup.ourState = document.getElementById('setup-our-state').value;
    appState.matchupSetup.oppName = document.getElementById('setup-opp-name').value;
    appState.matchupSetup.oppAge = document.getElementById('setup-opp-age').value;
    appState.matchupSetup.oppState = document.getElementById('setup-opp-state').value;
    saveCurrentState();

    // Sync tab 4 customizer inputs
    const rosterTeamInput = document.getElementById('roster-our-team-input');
    if (rosterTeamInput) {
        rosterTeamInput.value = appState.matchupSetup.ourName || '';
    }
    const rosterTeamLbl = document.getElementById('sim-our-team-name-lbl');
    if (rosterTeamLbl) {
        rosterTeamLbl.innerText = appState.matchupSetup.ourName || 'Apex Athletic';
    }
    const oppTeamInput = document.getElementById('roster-opp-team');
    if (oppTeamInput) {
        oppTeamInput.value = appState.matchupSetup.oppName || '';
    }
    
    runRosterMatchSimulation();
}

function syncMatchupSetupUI() {
    if (!appState.matchupSetup) {
        appState.matchupSetup = {
            ourName: 'Apex Athletic',
            ourState: 'CA',
            oppName: 'Metro United',
            oppAge: 'U18',
            oppState: 'NY'
        };
    }
    const setup = appState.matchupSetup;
    document.getElementById('setup-our-name').value = setup.ourName || '';
    document.getElementById('setup-our-state').value = setup.ourState || '';
    document.getElementById('setup-opp-name').value = setup.oppName || '';
    document.getElementById('setup-opp-age').value = setup.oppAge || '';
    document.getElementById('setup-opp-state').value = setup.oppState || '';
    
    // Sync Tab 4 Roster simulator labels
    const rosterTeamInput = document.getElementById('roster-our-team-input');
    if (rosterTeamInput) {
        rosterTeamInput.value = setup.ourName || '';
    }
    const rosterTeamLbl = document.getElementById('sim-our-team-name-lbl');
    if (rosterTeamLbl) {
        rosterTeamLbl.innerText = setup.ourName || 'Apex Athletic';
    }
}

function runMatchPrediction() {
    saveMatchupSetup(); // save current values first
    
    const setup = appState.matchupSetup;
    const profile = appState.playerProfile;
    const formation = document.getElementById('formation-select').value;
    const position = document.getElementById('user-position-select').value;

    // Win percentage math base is 45%
    let winPct = 45;
    
    // Add positive modifier for player's level and average stats rating
    winPct += (appState.level * 4);
    
    // Average technical ratings calculation
    const ovr = Math.round((parseInt(profile.pac) + parseInt(profile.sho) + parseInt(profile.pas) + parseInt(profile.dri) + parseInt(profile.def) + parseInt(profile.phy)) / 6);
    winPct += Math.max(0, Math.min(20, (ovr - 65) / 1.5));

    // Matchup modifiers
    // State battles
    if (setup.ourState.trim().toUpperCase() === setup.oppState.trim().toUpperCase()) {
        // Local derby
        winPct += 2;
    } else {
        // Travel fatigue
        winPct -= 3;
    }

    // Formation adjustments
    if (formation === '433') {
        winPct += 5; // Attacking momentum
    } else if (formation === '541') {
        winPct -= 2; // defensive low block
    }

    // Clamping
    winPct = Math.round(winPct);
    if (winPct < 15) winPct = 15;
    if (winPct > 90) winPct = 90;

    let lossPct = Math.round((100 - winPct) * 0.7);
    let drawPct = 100 - winPct - lossPct;

    // Score forecasting
    let ourGoals = 1;
    let oppGoals = 1;

    if (winPct > 60) {
        ourGoals = Math.floor(Math.random() * 2) + 2; // 2 or 3
        oppGoals = Math.floor(Math.random() * 2); // 0 or 1
    } else if (winPct < 40) {
        ourGoals = Math.floor(Math.random() * 2); // 0 or 1
        oppGoals = Math.floor(Math.random() * 2) + 2; // 2 or 3
    } else {
        ourGoals = Math.floor(Math.random() * 2) + 1; // 1 or 2
        oppGoals = Math.floor(Math.random() * 2) + 1; // 1 or 2
        if (Math.random() > 0.6) {
            // Draw match
            oppGoals = ourGoals;
        }
    }

    // Format output
    document.getElementById('predict-our-lbl').innerText = (setup.ourName || 'APEX').toUpperCase();
    document.getElementById('predict-opp-lbl').innerText = (setup.oppName || 'METRO').toUpperCase();
    document.getElementById('predict-score-val').innerText = `${ourGoals} - ${oppGoals}`;

    document.getElementById('predict-win-pct').innerText = `${winPct}%`;
    document.getElementById('predict-draw-pct').innerText = `${drawPct}%`;
    document.getElementById('predict-loss-pct').innerText = `${lossPct}%`;

    document.getElementById('predict-win-bar').style.width = `${winPct}%`;
    document.getElementById('predict-draw-bar').style.width = `${drawPct}%`;
    document.getElementById('predict-loss-bar').style.width = `${lossPct}%`;

    // AI summary analysis report paragraph
    let tacticalAILog = "";
    if (winPct > 55) {
        tacticalAILog = `AI forecast expects a victory for ${setup.ourName || 'our team'} in the state of ${setup.ourState || 'CA'}. The opponent's ${setup.oppAge || 'U18'} low-block structure is weak to ${profile.name}'s vertical passing accuracy (${profile.accuracy}) from the ${position.toUpperCase()} position. Keys to victory include overloading the half-spaces and feeding rapid runs inside the box.`;
    } else if (winPct < 45) {
        tacticalAILog = `AI model flags a high challenge against ${setup.oppName || 'Opponent'} (${setup.oppAge || 'U18'}) from ${setup.oppState || 'NY'}. Travel fatigue impacts build-up play. To secure a result, ${profile.name} must drop deep to overload the midfield, slow transition speeds, and limit diagonal split balls behind our central defenders.`;
    } else {
        tacticalAILog = `AI predicts an extremely tight contested derby in the state of ${setup.ourState || 'CA'}. Both squads have equivalent athletic pacing indices. Direct long-ball switches into corner pockets behind their wingbacks remains our highest-probability route to break down the block. Defensive transitions must stay compact.`;
    }
    
    document.getElementById('predict-analysis-txt').innerText = tacticalAILog;

    // Show panel
    document.getElementById('predictor-output-hud').classList.remove('hidden');

    addXP(30, "Tactical Prediction Simulated");
    showToast("AI Tactical Prediction simulated!", "success");
}

// ==========================================
// VEO & EXTERNAL RESOURCES IMPORTER
// ==========================================
function loadSampleVeoData() {
    const sampleLogs = [
        { "time": 12, "tag": "🎯 Shot on Target", "desc": "Alex Morgan cuts inside from half-space and fires a curved shot to top post." },
        { "time": 28, "tag": "⚽ Goal Scored", "desc": "Intercepts pass in midfield, takes two dribbles and blasts a driven ball into the bottom left corner." },
        { "time": 45, "tag": "🛡️ Defensive Tackle", "desc": "Tracks back deep, slides to deny clean winger cross inside our 18-yard box." },
        { "time": 74, "tag": "👟 Key Pass / Assist", "desc": "Sprays an over-the-top diagonal long ball directly into the forward path." }
    ];
    document.getElementById('external-tags-input').value = JSON.stringify(sampleLogs, null, 2);
    showToast("Sample Veo highlight log loaded!", "success");
}

function importExternalTags() {
    const inputVal = document.getElementById('external-tags-input').value.trim();
    if (!inputVal) {
        showToast("Importer text area is empty. Please enter log data.", "error");
        return;
    }

    let parsedLogs = [];
    
    // First, try parsing as JSON
    try {
        parsedLogs = JSON.parse(inputVal);
        if (!Array.isArray(parsedLogs)) {
            parsedLogs = [parsedLogs];
        }
    } catch (jsonErr) {
        // Fallback: line-by-line manual string parsing (e.g. "02:14 Goal Scored - Nice play" or "45s Tackle")
        const lines = inputVal.split('\n');
        lines.forEach(line => {
            if (!line.trim()) return;
            
            // Regex to match timestamp patterns: e.g. 02:14, 2:14, 145s, 45m, etc.
            const timeRegex = /(?:(\d+):)?(\d+)(?::(\d+))?|(\d+)(?:\s*(?:sec|s|min|m))/i;
            const match = line.match(timeRegex);
            
            if (match) {
                let seconds = 0;
                if (match[4]) {
                    // matched single number with unit (e.g. 45s, 10m)
                    const val = parseInt(match[4]);
                    const unit = line.includes('m') || line.includes('min') ? 60 : 1;
                    seconds = val * unit;
                } else {
                    // matched standard hh:mm:ss or mm:ss
                    const part1 = parseInt(match[1]);
                    const part2 = parseInt(match[2]);
                    const part3 = match[3] ? parseInt(match[3]) : null;
                    
                    if (part3 !== null) {
                        // hh:mm:ss
                        seconds = (part1 * 3600) + (part2 * 60) + part3;
                    } else if (!isNaN(part1)) {
                        // mm:ss
                        seconds = (part1 * 60) + part2;
                    } else {
                        // ss
                        seconds = part2;
                    }
                }

                // Strip timestamp from the description
                const cleanDesc = line.replace(match[0], '').replace(/^[\s-:,;]+|[\s-:,;]+$/g, '').trim();
                
                // Determine tag category based on keyword heuristic
                let category = "⭐ Standout Play";
                const lowerLine = line.toLowerCase();
                if (lowerLine.includes('goal') || lowerLine.includes('score')) category = "⚽ Goal Scored";
                else if (lowerLine.includes('shot') || lowerLine.includes('shoot')) category = "🎯 Shot on Target";
                else if (lowerLine.includes('tackle') || lowerLine.includes('block') || lowerLine.includes('interception')) category = "🛡️ Defensive Tackle";
                else if (lowerLine.includes('pass') || lowerLine.includes('assist') || lowerLine.includes('cross')) category = "👟 Key Pass / Assist";
                else if (lowerLine.includes('turnover') || lowerLine.includes('mistake') || lowerLine.includes('lost') || lowerLine.includes('error')) category = "⚠️ Turnover / Error";

                parsedLogs.push({
                    time: seconds,
                    tag: category,
                    desc: cleanDesc || "Imported match event."
                });
            }
        });
    }

    if (parsedLogs.length === 0) {
        showToast("Failed to parse tags. Check format.", "error");
        return;
    }

    // Append to appState tags
    let count = 0;
    parsedLogs.forEach(item => {
        const time = parseInt(item.time || item.seconds || 0);
        const category = item.tag || item.category || "⭐ Standout Play";
        const desc = item.desc || item.description || "Veo imported tag.";
        
        appState.tags.push({
            id: Date.now() + Math.random(),
            time: time,
            category: category,
            description: desc
        });
        count++;
    });

    // Sort tags chronologically
    appState.tags.sort((a, b) => a.time - b.time);
    
    saveCurrentState();
    renderTimelineTags();
    
    document.getElementById('external-tags-input').value = ""; // clear inputs
    showToast(`Successfully imported ${count} tags from external resource!`, "success");
    addXP(50, "Veo Logs Imported");
}

function overrideRankLevel() {
    const selector = document.getElementById('edit-rank');
    if (!selector) return;
    const lvl = parseInt(selector.value);
    
    appState.level = lvl;
    
    // Auto sync XP to level floor
    if (lvl === 1) appState.xp = 0;
    else if (lvl === 2) appState.xp = 300;
    else if (lvl === 3) appState.xp = 750;
    else appState.xp = 1350;

    saveCurrentState();
    updateXPBar();
    showToast(`Rank manually overridden to LVL ${lvl}!`, "success");
}

function overrideRankLevelHeader(selectElem) {
    const lvl = parseInt(selectElem.value);
    appState.level = lvl;
    
    // Auto sync XP to level floor
    if (lvl === 1) appState.xp = 0;
    else if (lvl === 2) appState.xp = 300;
    else if (lvl === 3) appState.xp = 750;
    else appState.xp = 1350;

    saveCurrentState();
    updateXPBar();
    syncProfileUI(); // Sync the portfolio selectors
    showToast(`Rank set to LVL ${lvl}!`, "success");
}

// ==========================================
// TEAM ROSTER & TACTICAL COACH BRIEFING
// ==========================================
function renderRosterList() {
    const container = document.getElementById('roster-list-container');
    if (!container) return;

    document.getElementById('roster-count').innerText = `${appState.roster.length} PLAYERS`;

    if (appState.roster.length === 0) {
        container.innerHTML = `
            <div class="text-center text-gray-500 text-[11px] py-8 font-inter">
                Roster is empty. Add squad players.
            </div>`;
        return;
    }

    container.innerHTML = '';
    appState.roster.forEach(player => {
        const div = document.createElement('div');
        div.className = "flex justify-between items-center bg-gray-950 border border-gray-900 px-3.5 py-2.5 rounded-xl hover:border-gray-800 transition-colors";
        div.innerHTML = `
            <div class="flex flex-col gap-0.5">
                <span class="text-xs font-bold text-white font-hud">${player.name} <span class="text-[10px] bg-gray-900 border border-gray-850 px-1.5 py-0.5 rounded text-neon-green ml-1 font-hud">${player.position}</span></span>
                <span class="text-[10px] text-gray-550 font-inter">💪 ${player.strength} | ⚠️ ${player.weakness}</span>
            </div>
            <button onclick="deleteRosterPlayer(${player.id})" class="text-gray-500 hover:text-red-400 p-1 transition-colors text-xs" title="Remove Player">
                <i class="fa-regular fa-trash-can"></i>
            </button>
        `;
        container.appendChild(div);
    });
}

function addRosterPlayer() {
    const name = document.getElementById('roster-name').value.trim();
    const pos = document.getElementById('roster-pos').value;
    const str = document.getElementById('roster-strength').value;
    const weak = document.getElementById('roster-weakness').value;

    if (!name) {
        showToast("Please enter the player's name.", "error");
        return;
    }

    const newPlayer = {
        id: Date.now(),
        name: name,
        position: pos,
        strength: str,
        weakness: weak
    };

    appState.roster.push(newPlayer);
    appState.selectedLineupIds.push(newPlayer.id); // auto select in starting lineup
    
    saveCurrentState();
    renderRosterList();
    renderLineupCheckboxes();
    runRosterMatchSimulation(); // Recalculate live sim instantly
    
    document.getElementById('roster-name').value = '';
    showToast(`${name} added to squad roster!`, "success");
    addXP(25, "Roster Player Added");
}

function deleteRosterPlayer(id) {
    appState.roster = appState.roster.filter(p => p.id !== id);
    appState.selectedLineupIds = appState.selectedLineupIds.filter(lid => lid !== id);
    
    // Clear from tactical assignments
    const positions = ['GK', 'LB', 'CB', 'RB', 'MID', 'WING', 'ST'];
    positions.forEach(pos => {
        if (appState.assignedLineupPositions[pos] == id) {
            appState.assignedLineupPositions[pos] = '';
        }
    });
    
    saveCurrentState();
    renderRosterList();
    renderLineupCheckboxes();
    runRosterMatchSimulation(); // Recalculate live sim instantly
}

function renderLineupCheckboxes() {
    // Fills visual position select dropdowns on Tab 4 tactical pitch
    const positions = ['GK', 'LB', 'CB', 'RB', 'MID', 'WING', 'ST'];
    positions.forEach(pos => {
        const select = document.getElementById(`pitch-select-${pos}`);
        if (!select) return;
        
        const currentVal = appState.assignedLineupPositions[pos] || '';
        
        let html = `<option value="">-- Vacant --</option>`;
        appState.roster.forEach(player => {
            // Check if player is already assigned to a different position
            const isAssignedElsewhere = Object.entries(appState.assignedLineupPositions).some(([p, id]) => p !== pos && id == player.id);
            const optLabel = `${player.name} (${player.position})`;
            html += `<option value="${player.id}" ${currentVal == player.id ? 'selected' : ''} ${isAssignedElsewhere ? 'disabled' : ''}>${optLabel}</option>`;
        });
        
        select.innerHTML = html;
    });
    
    updatePitchStatusAlerts();
}

function updatePitchStatusAlerts() {
    const positions = ['GK', 'LB', 'CB', 'RB', 'MID', 'WING', 'ST'];
    const oppStrength = appState.opponentStrengths || 'Fast Wings / Crosses';
    const oppWeakness = appState.opponentWeaknesses || 'Slow Fullbacks / Flanks';
    
    const adviceContainer = document.getElementById('pitch-advice-container');
    let adviceHTML = '';
    
    positions.forEach(pos => {
        const select = document.getElementById(`pitch-select-${pos}`);
        const statusSpan = document.getElementById(`pitch-status-${pos}`);
        if (!select || !statusSpan) return;
        
        const playerId = select.value;
        statusSpan.className = "text-[8px] font-hud mt-0.5";
        
        const optimal = getOptimalPlayerForPosition(pos, oppStrength, oppWeakness);
        
        if (optimal) {
            adviceHTML += `
                <div class="bg-gray-900/60 border border-gray-850 p-2.5 rounded-xl flex flex-col gap-1">
                    <div class="flex justify-between items-center">
                        <span class="font-hud text-[9px] text-neon-cyan uppercase">★ REC FOR ${pos}</span>
                        <span class="text-[9px] text-gray-500 font-hud">TARGET: ${optimal.targetFactor}</span>
                    </div>
                    <p class="text-white font-hud font-bold text-[11px]">${optimal.player.name}</p>
                    <p class="text-gray-400 text-[10px] leading-snug font-inter">${optimal.reason}</p>
                </div>
            `;
        }
        
        if (!playerId) {
            statusSpan.innerHTML = `<span class="text-gray-500">VACANT</span>`;
            select.className = "bg-gray-950 text-gray-400 border border-gray-850 rounded px-1.5 py-1 text-[10px] w-28 text-center focus:outline-none focus:border-neon-green font-hud";
            return;
        }
        
        const player = appState.roster.find(p => p.id == playerId);
        if (!player) return;
        
        const isOutOfPos = player.position !== pos && !(pos === 'WING' && player.position === 'ST') && !(pos === 'ST' && player.position === 'WING');
        const isCounter = optimal && optimal.player.id == player.id;
        
        if (isCounter) {
            statusSpan.innerHTML = `<span class="text-neon-green font-bold"><i class="fa-solid fa-star animate-pulse"></i> COUNTER ACTIVE</span>`;
            select.className = "bg-gray-950 text-neon-green border border-neon-green/80 rounded px-1.5 py-1 text-[10px] w-28 text-center focus:outline-none focus:border-neon-green font-hud text-shadow-sm";
        } else if (isOutOfPos) {
            statusSpan.innerHTML = `<span class="text-neon-yellow font-bold"><i class="fa-solid fa-triangle-exclamation"></i> MISMATCH: ${player.position}</span>`;
            select.className = "bg-gray-950 text-neon-yellow border border-neon-yellow/80 rounded px-1.5 py-1 text-[10px] w-28 text-center focus:outline-none focus:border-neon-green font-hud";
        } else {
            statusSpan.innerHTML = `<span class="text-neon-cyan font-bold"><i class="fa-solid fa-check"></i> POS STABLE</span>`;
            select.className = "bg-gray-950 text-neon-cyan border border-neon-cyan/50 rounded px-1.5 py-1 text-[10px] w-28 text-center focus:outline-none focus:border-neon-green font-hud";
        }
    });
    
    if (adviceContainer) {
        adviceContainer.innerHTML = adviceHTML || `
            <div class="col-span-2 text-center text-gray-500 py-4 italic font-inter">
                No custom opponent threats configured. AI Advice is idle.
            </div>`;
    }
}

function getOptimalPlayerForPosition(pos, oppStrengths, oppWeaknesses) {
    if (appState.roster.length === 0) return null;
    
    let targetStrengthNeeded = '';
    let targetFactor = '';
    let reason = '';
    
    if (oppWeaknesses === 'Slow Fullbacks / Flanks' && (pos === 'WING' || pos === 'ST')) {
        targetStrengthNeeded = 'Speed / Pace';
        targetFactor = 'SLOW FULLBACKS';
        reason = `Opponent wingbacks lack recovery speed. Playing a player with <strong>Speed & Pace</strong> here exposes their backline flanks.`;
    } else if (oppWeaknesses === 'Space Behind Midfielders' && pos === 'MID') {
        targetStrengthNeeded = 'Passing / Vision';
        targetFactor = 'MIDFIELD GAP';
        reason = `Opponent pivots leave space between defensive blocks. Playing a playbook starter with <strong>Passing & Vision</strong> splits them centrally.`;
    } else if (oppWeaknesses === 'Rigid/Flat Defensive Lines' && (pos === 'ST' || pos === 'MID')) {
        targetStrengthNeeded = 'Dribbling / Tech';
        targetFactor = 'FLAT BLOCK';
        reason = `Opponent's flat lines lack dynamic depth. Playing a starter with high <strong>Dribbling & Technique</strong> breaks lines easily.`;
    } else if (oppWeaknesses === 'Low-Block Pass Turnovers' && (pos === 'MID' || pos === 'ST')) {
        targetStrengthNeeded = 'Stamina / Press';
        targetFactor = 'LOW BLOCK';
        reason = `Opponent keeps extremely deep defensive positions. Playing a high <strong>Stamina & Pressing</strong> starter traps them in their third.`;
    }
    else if (oppStrengths === 'Fast Wings / Crosses' && (pos === 'LB' || pos === 'RB' || pos === 'CB')) {
        targetStrengthNeeded = 'Tackling / Defense';
        targetFactor = 'FAST WINGS';
        reason = `Opponent relies on sweeping wing attacks. A defender with high <strong>Tackling & Defense</strong> keeps crosses out of our box.`;
    } else if (oppStrengths === 'Rigid Midfield Press' && pos === 'MID') {
        targetStrengthNeeded = 'Dribbling / Tech';
        targetFactor = 'HEAVY PRESS';
        reason = `Opponent triggers intense central presses. A starter with high <strong>Dribbling & Technique</strong> maintains build possession.`;
    } else if (oppStrengths === 'Physical Strikers' && pos === 'CB') {
        targetStrengthNeeded = 'Tackling / Defense';
        targetFactor = 'PHYSICAL DUELS';
        reason = `Opponent plays physical hold-up strikers. Placing our main defender with <strong>Tackling & Defense</strong> stops central layouts.`;
    } else if (oppStrengths === 'High Aerial Set-Pieces' && (pos === 'CB' || pos === 'GK')) {
        targetStrengthNeeded = 'Heading / Height';
        targetFactor = 'AERIAL THREAT';
        reason = `Opponent exploits aerial set-pieces. Assigning a player with strong <strong>Heading & Aerials</strong> clears box crosses.`;
    }
    
    if (targetStrengthNeeded) {
        const match = appState.roster.find(p => p.strength === targetStrengthNeeded);
        if (match) {
            return {
                player: match,
                targetFactor: targetFactor,
                reason: reason
            };
        }
    }
    
    return null;
}

function assignPositionPlayer(pos, playerId) {
    appState.assignedLineupPositions[pos] = playerId ? parseInt(playerId) : '';
    
    // Recalculate selectedLineupIds based on visual assignments
    appState.selectedLineupIds = Object.values(appState.assignedLineupPositions)
        .filter(id => id !== null && id !== '' && !isNaN(id))
        .map(id => parseInt(id));
        
    saveCurrentState();
    renderLineupCheckboxes();
    runRosterMatchSimulation();
}

function updateOpponentNameFromRoster(val) {
    if (!appState.matchupSetup) {
        appState.matchupSetup = {};
    }
    appState.matchupSetup.oppName = val || 'Metro United';
    saveCurrentState();
    
    // Sync tab 2 configs
    const oppNameInput = document.getElementById('setup-opp-name');
    if (oppNameInput) {
        oppNameInput.value = val;
    }
    
    // Sync other selector text on Tab 4
    const oppTeamText = document.getElementById('roster-opp-team');
    if (oppTeamText && oppTeamText.value !== val) {
        oppTeamText.value = val;
    }
    
    runRosterMatchSimulation();
}

function updateOurTeamNameFromRoster(val) {
    if (!appState.matchupSetup) {
        appState.matchupSetup = {};
    }
    appState.matchupSetup.ourName = val || 'Apex Athletic';
    saveCurrentState();
    
    // Sync tab 2 configs
    const ourNameInput = document.getElementById('setup-our-name');
    if (ourNameInput) {
        ourNameInput.value = val;
    }
    
    // Sync other selector text on Tab 4
    const ourTeamLbl = document.getElementById('sim-our-team-name-lbl');
    if (ourTeamLbl) {
        ourTeamLbl.innerText = val || 'Apex Athletic';
    }
    
    const ourTeamInput = document.getElementById('roster-our-team-input');
    if (ourTeamInput && ourTeamInput.value !== val) {
        ourTeamInput.value = val;
    }
    
    runRosterMatchSimulation();
}

function updateOpponentFactors() {
    const strengthSelect = document.getElementById('roster-opp-strength');
    const weaknessSelect = document.getElementById('roster-opp-weakness');
    if (strengthSelect && weaknessSelect) {
        appState.opponentStrengths = strengthSelect.value;
        appState.opponentWeaknesses = weaknessSelect.value;
    }
    saveCurrentState();
    
    renderLineupCheckboxes();
    runRosterMatchSimulation();
}

function toggleLineupSelection(id) {
    // Retain signature just in case, but assignments handle selections now
    const index = appState.selectedLineupIds.indexOf(id);
    if (index > -1) {
        appState.selectedLineupIds.splice(index, 1);
    } else {
        appState.selectedLineupIds.push(id);
    }
    saveCurrentState();
    runRosterMatchSimulation();
}

// ==========================================
// GOTSPORT DIVISION LEADERBOARD LOGIC
// ==========================================
const initialRankings = [
    { id: 'our_team', name: 'Apex Athletic G08', state: 'CA', baseRating: 1450, baseW: 6, baseD: 2, baseL: 2, baseGF: 18, baseGA: 10 },
    { id: 'opp_metro', name: "SoCal Blues ECNL G08", state: "CA", baseRating: 1490, baseW: 7, baseD: 1, baseL: 2, baseGF: 21, baseGA: 12 },
    { id: 'opp_elite', name: "San Diego Surf ECNL G08", state: "CA", baseRating: 1420, baseW: 5, baseD: 3, baseL: 2, baseGF: 16, baseGA: 11 },
    { id: 'opp_dallas', name: "Legends FC ECNL G08", state: "CA", baseRating: 1380, baseW: 4, baseD: 4, baseL: 2, baseGF: 14, baseGA: 10 },
    { id: 'opp_socal', name: "Beach FC ECNL G08", state: "CA", baseRating: 1350, baseW: 4, baseD: 2, baseL: 4, baseGF: 13, baseGA: 14 },
    { id: 'opp_cascadia', name: "Slammers FC ECNL G08", state: "CA", baseRating: 1280, baseW: 2, baseD: 4, baseL: 4, baseGF: 10, baseGA: 15 }
];

function renderRankingsTable() {
    const tbody = document.getElementById('rankings-table-body');
    if (!tbody) return;

    // Get search filter query
    const searchInput = document.getElementById('rankings-search-input');
    const searchQuery = searchInput ? searchInput.value.trim().toLowerCase() : '';
    
    // Sort mode
    const sortMode = appState.rankingsSort || 'rating';

    // Sync search and sort button styles
    const btnRating = document.getElementById('sort-btn-rating');
    const btnPoints = document.getElementById('sort-btn-points');
    if (btnRating && btnPoints) {
        if (sortMode === 'rating') {
            btnRating.className = "px-2.5 py-1 text-[10px] font-hud text-neon-cyan bg-cyan-950/40 border border-cyan-900/30 rounded font-bold transition-all cursor-pointer";
            btnPoints.className = "px-2.5 py-1 text-[10px] font-hud text-gray-400 hover:text-white rounded font-medium transition-all cursor-pointer";
        } else {
            btnPoints.className = "px-2.5 py-1 text-[10px] font-hud text-neon-cyan bg-cyan-950/40 border border-cyan-900/30 rounded font-bold transition-all cursor-pointer";
            btnRating.className = "px-2.5 py-1 text-[10px] font-hud text-gray-400 hover:text-white rounded font-medium transition-all cursor-pointer";
        }
    }

    // Helper to calculate goals realistically from record/gd
    function getGoalsFromRecord(w, d, l, gd) {
        let gf = w * 2 + d;
        let ga = l * 2 + d;
        if (gf - ga !== gd) {
            const diff = gd - (gf - ga);
            if (diff > 0) {
                gf += diff;
            } else {
                ga -= diff;
            }
        }
        return { gf, ga };
    }

    // Decide data source
    const rankingsSource = (appState.scrapedRankings && appState.scrapedRankings.length > 0)
        ? appState.scrapedRankings
        : initialRankings;

    const ourName = (appState.matchupSetup && appState.matchupSetup.ourName) || 'Apex Athletic';
    const ourState = (appState.matchupSetup && appState.matchupSetup.ourState) || 'CA';

    // Normalize entries
    const normalizedRankings = rankingsSource.map(t => {
        let w = 0, d = 0, l = 0;
        if (t.record) {
            const parts = t.record.split('-').map(Number);
            w = parts[0] || 0;
            d = parts[1] || 0;
            l = parts[2] || 0;
        } else {
            w = t.baseW !== undefined ? t.baseW : 0;
            d = t.baseD !== undefined ? t.baseD : 0;
            l = t.baseL !== undefined ? t.baseL : 0;
        }

        const rating = t.rating !== undefined ? t.rating : t.baseRating;
        const gd = t.gd !== undefined ? t.gd : (t.baseGF - t.baseGA);
        
        let gf = t.baseGF;
        let ga = t.baseGA;
        if (gf === undefined || ga === undefined) {
            const goals = getGoalsFromRecord(w, d, l, gd);
            gf = goals.gf;
            ga = goals.ga;
        }

        let isOurTeam = false;
        let isOpponentId = null;
        
        if (t.id === 'our_team' || t.name.toLowerCase() === ourName.toLowerCase()) {
            isOurTeam = true;
        } else {
            const oppMatch = simulatorOpponents.find(opp => opp.name.toLowerCase() === t.name.toLowerCase());
            if (oppMatch) {
                isOpponentId = oppMatch.id;
            }
        }

        return {
            id: isOurTeam ? 'our_team' : (isOpponentId || t.id),
            name: isOurTeam ? ourName : t.name,
            state: isOurTeam ? ourState : t.state,
            baseRating: rating,
            baseW: w,
            baseD: d,
            baseL: l,
            baseGF: gf,
            baseGA: ga,
            trend: t.trend || 0,
            originalRank: t.rank || 0
        };
    });

    // Ensure our team is in the list
    let hasOurTeam = normalizedRankings.some(t => t.id === 'our_team');
    if (!hasOurTeam) {
        const defaultOur = initialRankings.find(t => t.id === 'our_team');
        normalizedRankings.push({
            id: 'our_team',
            name: ourName,
            state: ourState,
            baseRating: defaultOur ? defaultOur.baseRating : 1450,
            baseW: defaultOur ? defaultOur.baseW : 6,
            baseD: defaultOur ? defaultOur.baseD : 2,
            baseL: defaultOur ? defaultOur.baseL : 2,
            baseGF: defaultOur ? defaultOur.baseGF : 18,
            baseGA: defaultOur ? defaultOur.baseGA : 10,
            trend: 0,
            originalRank: 101
        });
    }

    // Ensure all opponent teams for the simulation are in the list
    simulatorOpponents.forEach(opp => {
        const hasOpp = normalizedRankings.some(t => t.id === opp.id);
        if (!hasOpp) {
            const defaultOpp = initialRankings.find(t => t.id === opp.id);
            normalizedRankings.push({
                id: opp.id,
                name: opp.name,
                state: opp.state,
                baseRating: defaultOpp ? defaultOpp.baseRating : 1350,
                baseW: defaultOpp ? defaultOpp.baseW : 4,
                baseD: defaultOpp ? defaultOpp.baseD : 2,
                baseL: defaultOpp ? defaultOpp.baseL : 4,
                baseGF: defaultOpp ? defaultOpp.baseGF : 13,
                baseGA: defaultOpp ? defaultOpp.baseGA : 14,
                trend: 0,
                originalRank: 102
            });
        }
    });

    // Filter to retain only California teams
    const caOnlyRankings = normalizedRankings.filter(t => (t.state && t.state.toUpperCase() === 'CA') || t.id === 'our_team');

    // 1. Calculate baseline standings and rankings to determine trend
    const baselineStandings = caOnlyRankings.map(t => {
        const w = t.baseW;
        const d = t.baseD;
        const l = t.baseL;
        return {
            id: t.id,
            name: t.name,
            state: t.state,
            rating: t.baseRating,
            w: w,
            d: d,
            l: l,
            gp: w + d + l,
            gf: t.baseGF,
            ga: t.baseGA,
            gd: t.baseGF - t.baseGA,
            pts: w * 3 + d
        };
    });

    // Sort baseline standings
    if (sortMode === 'rating') {
        baselineStandings.sort((a, b) => b.rating - a.rating);
    } else {
        baselineStandings.sort((a, b) => {
            if (b.pts !== a.pts) return b.pts - a.pts;
            if (b.gd !== a.gd) return b.gd - a.gd;
            return b.rating - a.rating;
        });
    }

    const baselineRanks = {};
    baselineStandings.forEach((t, idx) => {
        baselineRanks[t.id] = idx + 1;
    });

    // 2. Calculate live standings (baseline + active simulated match)
    const activeStarters = appState.roster.filter(p => appState.selectedLineupIds.includes(p.id));
    
    // Create copy to build live standings
    const liveStandings = caOnlyRankings.map(t => {
        return {
            id: t.id,
            name: t.name,
            state: t.state,
            rating: t.baseRating,
            w: t.baseW,
            d: t.baseD,
            l: t.baseL,
            gf: t.baseGF,
            ga: t.baseGA
        };
    });

    const ourStanding = liveStandings.find(t => t.id === 'our_team');

    // Run simulations for each opponent to get current match results
    simulatorOpponents.forEach(opp => {
        const res = getSimulatedOutcome(opp, activeStarters);
        const oppStanding = liveStandings.find(t => t.id === opp.id);
        
        if (oppStanding && ourStanding) {
            // Update goals
            ourStanding.gf += res.ourScore;
            ourStanding.ga += res.oppScore;
            oppStanding.gf += res.oppScore;
            oppStanding.ga += res.ourScore;

            // Update records
            if (res.outcome === 'W') {
                ourStanding.w++;
                oppStanding.l++;
            } else if (res.outcome === 'L') {
                ourStanding.l++;
                oppStanding.w++;
            } else {
                ourStanding.d++;
                oppStanding.d++;
            }

            // ELO rating change
            const expectedOur = 1 / (1 + Math.pow(10, (oppStanding.rating - ourStanding.rating) / 400));
            const actualOur = res.outcome === 'W' ? 1 : (res.outcome === 'D' ? 0.5 : 0);
            const K = 32;
            const ratingChange = Math.round(K * (actualOur - expectedOur));
            
            ourStanding.rating += ratingChange;
            oppStanding.rating -= ratingChange;
        }
    });

    // Compute additional fields for live standings
    liveStandings.forEach(t => {
        t.gp = t.w + t.d + t.l;
        t.pts = t.w * 3 + t.d;
        t.gd = t.gf - t.ga;
    });

    // Sort live standings
    if (sortMode === 'rating') {
        liveStandings.sort((a, b) => b.rating - a.rating);
    } else {
        liveStandings.sort((a, b) => {
            if (b.pts !== a.pts) return b.pts - a.pts;
            if (b.gd !== a.gd) return b.gd - a.gd;
            return b.rating - a.rating;
        });
    }

    // Compute actual rank for each team in the sorted liveStandings
    const liveRanks = {};
    liveStandings.forEach((t, idx) => {
        liveRanks[t.id] = idx + 1;
    });

    // Filter search query
    let filteredStandings = liveStandings;
    if (searchQuery) {
        filteredStandings = liveStandings.filter(t => 
            t.name.toLowerCase().includes(searchQuery) || 
            t.state.toLowerCase().includes(searchQuery)
        );
    }

    // Limit to top 100 unless searching, and ensure our team is in the display list
    let displayList = filteredStandings;
    if (!searchQuery) {
        displayList = filteredStandings.slice(0, 100);
        const isOurTeamInDisplay = displayList.some(t => t.id === 'our_team');
        if (!isOurTeamInDisplay) {
            const ourTeamStanding = filteredStandings.find(t => t.id === 'our_team');
            if (ourTeamStanding) {
                displayList.push(ourTeamStanding);
            }
        }
    }

    // 3. Render table
    tbody.innerHTML = '';
    let renderedCount = 0;

    displayList.forEach(t => {
        const currentRank = liveRanks[t.id];
        const baselineRank = baselineRanks[t.id] || currentRank;
        const trend = baselineRank - currentRank;

        renderedCount++;

        // Trend icon details
        let trendHTML = '';
        if (trend > 0) {
            trendHTML = `<span class="text-neon-green font-hud text-[10px] font-bold flex items-center justify-center gap-0.5"><i class="fa-solid fa-caret-up"></i>${trend}</span>`;
        } else if (trend < 0) {
            trendHTML = `<span class="text-neon-red font-hud text-[10px] font-bold flex items-center justify-center gap-0.5"><i class="fa-solid fa-caret-down"></i>${Math.abs(trend)}</span>`;
        } else {
            trendHTML = `<span class="text-gray-550 text-[10px] font-hud">-</span>`;
        }

        // Rank Badge
        let rankBadgeClass = "text-gray-400 font-bold font-hud";
        if (currentRank === 1) {
            rankBadgeClass = "bg-neon-green/20 border border-green-500/40 text-neon-green px-2 py-0.5 rounded-full font-black font-hud text-[11px] shadow-sm shadow-green-500/10";
        } else if (currentRank === 2 || currentRank === 3) {
            rankBadgeClass = "bg-cyan-500/10 border border-cyan-500/30 text-neon-cyan px-2 py-0.5 rounded-full font-extrabold font-hud text-[11px]";
        }

        const rowClass = t.id === 'our_team' 
            ? 'bg-green-950/20 hover:bg-green-950/30 border-l-2 border-l-neon-green transition-all' 
            : 'hover:bg-gray-900/40 transition-all';

        const row = document.createElement('tr');
        row.className = rowClass;
        row.innerHTML = `
            <td class="py-3 px-3 text-center align-middle font-hud font-bold">${currentRank <= 3 ? `<span class="${rankBadgeClass}">#${currentRank}</span>` : `<span class="text-gray-450">#${currentRank}</span>`}</td>
            <td class="py-3 px-2 text-center align-middle">${trendHTML}</td>
            <td class="py-3 px-3 align-middle">
                <div class="flex items-center gap-1.5 font-bold text-white uppercase tracking-wide">
                    <span class="truncate max-w-[150px] sm:max-w-none">${t.name}</span>
                    ${t.id === 'our_team' ? '<span class="text-[8px] bg-green-500/20 text-neon-green px-1.5 py-0.5 rounded font-hud font-bold tracking-wider">YOUR SQUAD</span>' : '<span class="text-[8px] text-gray-650 font-hud"><i class="fa-solid fa-circle-check text-cyan-500/30"></i></span>'}
                </div>
            </td>
            <td class="py-3 px-2 text-center align-middle text-gray-450 font-hud font-semibold uppercase">${t.state}</td>
            <td class="py-3 px-3 text-right align-middle font-hud font-black text-neon-cyan text-sm">${t.rating}</td>
            <td class="py-3 px-3 text-center align-middle text-gray-350 font-hud">${t.gp}</td>
            <td class="py-3 px-3 text-center align-middle text-gray-400 font-mono tracking-wider font-medium text-[11px]">${t.w}-${t.l}-${t.d}</td>
            <td class="py-3 px-3 text-center align-middle text-neon-green font-hud font-bold text-sm">${t.pts}</td>
            <td class="py-3 px-3 text-right align-middle font-hud font-semibold ${t.gd > 0 ? 'text-neon-cyan' : (t.gd < 0 ? 'text-neon-red' : 'text-gray-400')}">${t.gd > 0 ? `+${t.gd}` : t.gd}</td>
        `;
        tbody.appendChild(row);
    });

    if (renderedCount === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" class="py-12 text-center text-gray-500 font-inter text-xs">
                    No clubs match your filter criteria "${searchQuery}".
                </td>
            </tr>
        `;
    }
}

function setRankingsSort(mode) {
    appState.rankingsSort = mode;
    saveCurrentState();
    renderRankingsTable();
}

function filterRankings() {
    renderRankingsTable();
}

// Predefined simulation opponents
const simulatorOpponents = [
    { id: 'opp_metro', name: "SoCal Blues ECNL G08", state: "CA", formation: "352", baseWin: 38, baseDraw: 22, baseLoss: 40, desc: "3-5-2 Wingback Overload" },
    { id: 'opp_elite', name: "San Diego Surf ECNL G08", state: "CA", formation: "433", baseWin: 45, baseDraw: 20, baseLoss: 35, desc: "4-3-3 Attacking" },
    { id: 'opp_dallas', name: "Legends FC ECNL G08", state: "CA", formation: "442", baseWin: 40, baseDraw: 30, baseLoss: 30, desc: "4-4-2 Flat Block" },
    { id: 'opp_socal', name: "Beach FC ECNL G08", state: "CA", formation: "4231", baseWin: 48, baseDraw: 24, baseLoss: 28, desc: "4-2-3-1 Modern Pivot" },
    { id: 'opp_cascadia', name: "Slammers FC ECNL G08", state: "CA", formation: "541", baseWin: 32, baseDraw: 38, baseLoss: 30, desc: "5-4-1 Low Block" }
];

function getSimulatedOutcome(opp, activeStarters) {
    let winProb = opp.baseWin;
    let lossProb = opp.baseLoss;
    
    let counters = [];
    let warnings = [];
    
    const positions = ['GK', 'LB', 'CB', 'RB', 'MID', 'WING', 'ST'];
    const oppStrength = appState.opponentStrengths || 'Fast Wings / Crosses';
    const oppWeakness = appState.opponentWeaknesses || 'Slow Fullbacks / Flanks';
    
    positions.forEach(pos => {
        const playerId = appState.assignedLineupPositions[pos];
        if (!playerId) return;
        
        const player = appState.roster.find(p => p.id == playerId);
        if (!player) return;
        
        // Out of position check
        const isOutOfPos = player.position !== pos && !(pos === 'WING' && player.position === 'ST') && !(pos === 'ST' && player.position === 'WING');
        if (isOutOfPos) {
            warnings.push(`⚠️ Out of Position: <strong>${player.name}</strong> as ${pos} (-8% win chance)`);
            winProb -= 8;
            lossProb += 6;
        }
        
        // Counter checks
        const optimal = getOptimalPlayerForPosition(pos, oppStrength, oppWeakness);
        if (optimal && optimal.player.id == player.id) {
            counters.push(`🔥 Counter Active: <strong>${player.name}</strong> at ${pos} (+15% win chance)`);
            winProb += 15;
            lossProb -= 10;
        }
    });
    
    // Clamping
    winProb = Math.max(5, Math.min(95, winProb));
    lossProb = Math.max(5, Math.min(95, lossProb));
    
    if (winProb + lossProb > 95) {
        const factor = 95 / (winProb + lossProb);
        winProb = Math.round(winProb * factor);
        lossProb = Math.round(lossProb * factor);
    }
    const drawProb = 100 - winProb - lossProb;
    
    let ourScore = 1;
    let oppScore = 1;
    
    if (winProb >= 60) {
        ourScore = winProb >= 75 ? 3 : 2;
        oppScore = lossProb >= 18 ? 1 : 0;
    } else if (winProb <= 40) {
        ourScore = winProb <= 25 ? 0 : 1;
        oppScore = lossProb <= 45 ? 2 : 3;
    } else {
        ourScore = winProb >= 48 ? 2 : 1;
        oppScore = ourScore;
    }
    
    const outcome = ourScore > oppScore ? 'W' : (ourScore < oppScore ? 'L' : 'D');
    
    return {
        ourScore,
        oppScore,
        winProb,
        drawProb,
        lossProb,
        outcome,
        counters,
        warnings
    };
}

function runRosterMatchSimulation() {
    if (appState.selectedLineupIds.length === 0) {
        const reportDiv = document.getElementById('coach-report-print-container');
        if (reportDiv) {
            reportDiv.innerHTML = `
                <div class="text-center text-gray-650 text-xs py-16 font-hud flex flex-col items-center gap-2">
                    <i class="fa-solid fa-triangle-exclamation text-2xl text-neon-red"></i>
                    <span>No lineup report generated.<br>Select players to active starting lineup.</span>
                </div>`;
        }
        const otherTeamsContainer = document.getElementById('sim-other-teams-container');
        if (otherTeamsContainer) {
            otherTeamsContainer.innerHTML = `
                <div class="col-span-2 text-center text-gray-500 text-xs py-12 font-inter">
                    No active lineup selected. Check starting players to simulate match predictions.
                </div>`;
        }
        return;
    }

    const reportDiv = document.getElementById('coach-report-print-container');
    const formationVal = document.getElementById('formation-select').value;
    const oppForm = formationsData[formationVal];
    const setup = appState.matchupSetup || { ourName: 'Apex Athletic', ourState: 'CA', oppName: 'Metro United', oppAge: 'U18', oppState: 'NY' };
    
    const activeStarters = appState.roster.filter(p => appState.selectedLineupIds.includes(p.id));
    const oppStrength = appState.opponentStrengths || 'Fast Wings / Crosses';
    const oppWeakness = appState.opponentWeaknesses || 'Slow Fullbacks / Flanks';
    
    // ----------------------------------------------------
    // PART 1: TACTICAL PRINT REPORT
    // ----------------------------------------------------
    let tacticalReportHTML = `
        <div class="flex flex-col gap-4 text-gray-300">
            <div class="border-b border-gray-800/80 pb-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                    <h3 class="text-neon-green font-hud text-base font-bold uppercase tracking-wider">AI Tactical Lineup Report</h3>
                    <p class="text-[10px] text-gray-550 font-hud mt-0.5">MATCH: ${setup.ourName.toUpperCase()} vs ${setup.oppName.toUpperCase()} (${oppStrength} vs ${oppWeakness})</p>
                </div>
                <div class="text-[10px] font-hud bg-gray-900 border border-gray-800 px-2.5 py-1 rounded text-gray-400">
                    OPPONENT FORMATION: <span class="text-neon-red">${oppForm.name}</span>
                </div>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="bg-gray-900/60 p-4 rounded-xl border border-gray-855 flex flex-col gap-2">
                    <h4 class="text-xs font-hud text-white uppercase"><i class="fa-solid fa-people-group text-neon-cyan mr-1"></i> Starters Lineup Matching</h4>
                    <p class="text-[11px] text-gray-550 font-inter">Analyzing strengths against ${oppForm.name} gaps:</p>
                    <ul class="text-xs space-y-1.5 list-disc pl-4 text-gray-300 font-inter">
    `;

    let matchupsFound = 0;
    const positions = ['GK', 'LB', 'CB', 'RB', 'MID', 'WING', 'ST'];
    
    positions.forEach(pos => {
        const playerId = appState.assignedLineupPositions[pos];
        if (!playerId) return;
        
        const p = appState.roster.find(player => player.id == playerId);
        if (!p) return;
        
        const optimal = getOptimalPlayerForPosition(pos, oppStrength, oppWeakness);
        let matchNote = "";
        
        if (optimal && optimal.player.id == p.id) {
            matchNote = `<span class="text-neon-green font-bold">[AI COUNTER FIT]</span> <strong>${p.name}</strong> as ${pos} directly matches <strong>${optimal.targetFactor}</strong>.`;
            matchupsFound++;
        } else {
            const isOutOfPos = p.position !== pos && !(pos === 'WING' && p.position === 'ST') && !(pos === 'ST' && p.position === 'WING');
            if (isOutOfPos) {
                matchNote = `<span class="text-neon-yellow font-bold">[MISMATCH]</span> <strong>${p.name}</strong> (${p.position}) played out of position as ${pos}. Gaps created.`;
            }
        }
        
        if (matchNote) {
            tacticalReportHTML += `<li>${matchNote}</li>`;
        } else {
            tacticalReportHTML += `<li><strong>${p.name}</strong> (${p.position}) as ${pos} is stable. Strength: ${p.strength}.</li>`;
        }
    });

    tacticalReportHTML += `
                    </ul>
                </div>

                <div class="bg-gray-900/60 p-4 rounded-xl border border-gray-855 flex flex-col gap-2">
                    <h4 class="text-xs font-hud text-white uppercase"><i class="fa-solid fa-arrows-left-right text-neon-yellow mr-1"></i> Substitution Impact Predictions</h4>
                    <p class="text-[11px] text-gray-550 font-inter">Tactical insights if players enter or swap roles:</p>
                    <div class="text-xs text-gray-300 space-y-2 font-inter leading-relaxed">
    `;

    const subs = appState.roster.filter(p => !appState.selectedLineupIds.includes(p.id));
    if (subs.length > 0) {
        subs.forEach(s => {
            let subAdv = "";
            if (s.strength.includes('Speed') && oppWeakness === 'Slow Fullbacks / Flanks') {
                subAdv = `💡 <strong>Substitution Alert:</strong> Bringing in <strong>${s.name}</strong> (Speed) late is recommended to abuse their slow wide defenders.`;
            } else if (s.strength.includes('Tackling') || s.strength.includes('Defense')) {
                subAdv = `🛡️ <strong>Closeout Play:</strong> Sub in <strong>${s.name}</strong> (Tackling) late to seal the clean sheet against their wings.`;
            } else {
                subAdv = `🔄 Swap <strong>${s.name}</strong> (${s.position}) in if match tempo requires tactical pivot adjustments.`;
            }
            tacticalReportHTML += `<p class="border-l-2 border-neon-cyan/40 pl-2 font-inter">${subAdv}</p>`;
        });
    } else {
        tacticalReportHTML += `<p class="italic text-gray-550 font-inter">No substitute depth. Roster has 0 bench players selected.</p>`;
    }

    let baseWinRate = 50 + (matchupsFound * 8) - (positions.filter(pos => {
        const pid = appState.assignedLineupPositions[pos];
        if (!pid) return false;
        const p = appState.roster.find(player => player.id == pid);
        return p && p.position !== pos && !(pos === 'WING' && p.position === 'ST') && !(pos === 'ST' && p.position === 'WING');
    }).length * 6);
    baseWinRate = Math.max(5, Math.min(95, baseWinRate));

    tacticalReportHTML += `
                    </div>
                </div>
            </div>
            
            <div class="bg-gray-950 p-4 rounded-xl border border-neon-green/10 flex flex-col gap-2 mt-1">
                <h4 class="text-xs font-hud text-neon-cyan uppercase"><i class="fa-solid fa-chart-simple mr-1"></i> Match Outcome Forecast summary</h4>
                <p class="text-xs font-inter leading-relaxed text-gray-300">
                    AI Simulation evaluates a <strong class="text-neon-green">${baseWinRate}% squad match rating</strong> against ${setup.oppName}. 
                    Starting matches with ${activeStarters.length} squad players yields high tactical coordination. 
                    <strong>Scouting directive for head coach:</strong> Direct the build-up through channels to bypass their strengths in ${oppStrength} and exploit ${oppWeakness}.
                </p>
            </div>
        </div>
    `;

    if (reportDiv) {
        reportDiv.innerHTML = tacticalReportHTML;
    }

    // ----------------------------------------------------
    // PART 2: NEW VISUAL MULTI-MATCH DIVISION SIMULATION
    // ----------------------------------------------------
    const otherTeamsContainer = document.getElementById('sim-other-teams-container');
    if (otherTeamsContainer) {
        otherTeamsContainer.innerHTML = '';
        
        if (!appState.prevSimulationResults) {
            appState.prevSimulationResults = {};
        }

        simulatorOpponents.forEach(opp => {
            const res = getSimulatedOutcome(opp, activeStarters);
            const prev = appState.prevSimulationResults[opp.id];
            
            let deltaWinHTML = '';
            let deltaScoreHTML = '';
            let deltaBadgeHTML = '';

            if (prev) {
                const winProbDiff = res.winProb - prev.winProb;
                const scoreChanged = (res.ourScore !== prev.ourScore) || (res.oppScore !== prev.oppScore);
                
                if (winProbDiff > 0) {
                    deltaWinHTML = `<span class="text-neon-green font-hud text-[10px] font-bold"><i class="fa-solid fa-arrow-trend-up"></i> +${winProbDiff}% boost</span>`;
                } else if (winProbDiff < 0) {
                    deltaWinHTML = `<span class="text-neon-red font-hud text-[10px] font-bold"><i class="fa-solid fa-arrow-trend-down"></i> ${winProbDiff}% drop</span>`;
                } else {
                    deltaWinHTML = `<span class="text-gray-500 font-hud text-[10px] font-medium">no change</span>`;
                }

                if (scoreChanged) {
                    deltaScoreHTML = `<span class="text-[10px] text-gray-500 line-through mr-1.5 font-hud">${prev.ourScore}-${prev.oppScore}</span> <i class="fa-solid fa-angles-right text-neon-green text-[9px] mr-1.5"></i>`;
                }

                if (res.outcome !== prev.outcome) {
                    if (res.outcome === 'W' || (res.outcome === 'D' && prev.outcome === 'L')) {
                        deltaBadgeHTML = `
                            <span class="bg-green-500/10 border border-green-500/30 text-neon-green text-[8px] font-hud px-1.5 py-0.5 rounded tracking-wide animate-pulse">
                                <i class="fa-solid fa-circle-up mr-0.5"></i> RESULT UPGRADED
                            </span>`;
                    } else {
                        deltaBadgeHTML = `
                            <span class="bg-red-500/10 border border-red-500/30 text-neon-red text-[8px] font-hud px-1.5 py-0.5 rounded tracking-wide animate-pulse">
                                <i class="fa-solid fa-circle-down mr-0.5"></i> DEFENSE DROP
                            </span>`;
                    }
                } else if (scoreChanged) {
                    deltaBadgeHTML = `
                        <span class="bg-cyan-500/10 border border-cyan-500/30 text-neon-cyan text-[8px] font-hud px-1.5 py-0.5 rounded tracking-wide">
                            LINEUP SHIFTED
                        </span>`;
                }
            } else {
                deltaWinHTML = `<span class="text-gray-500 font-hud text-[10px] font-medium">baseline established</span>`;
            }

            appState.prevSimulationResults[opp.id] = {
                ourScore: res.ourScore,
                oppScore: res.oppScore,
                winProb: res.winProb,
                outcome: res.outcome
            };

            let keyNotesHTML = "";
            if (res.counters.length > 0) {
                keyNotesHTML += `
                    <div class="flex flex-col gap-1 border-t border-gray-900 pt-2 text-[10px] text-gray-300 font-inter">
                        <span class="text-[8px] text-neon-green font-hud tracking-wider uppercase">Active Counters:</span>
                        <ul class="space-y-0.5 list-disc pl-3 text-gray-300">
                            ${res.counters.slice(0, 2).map(c => `<li>${c}</li>`).join('')}
                        </ul>
                    </div>`;
            } else if (res.warnings.length > 0) {
                keyNotesHTML += `
                    <div class="flex flex-col gap-1 border-t border-gray-900 pt-2 text-[10px] text-gray-300 font-inter">
                        <span class="text-[8px] text-neon-red font-hud tracking-wider uppercase">Vulnerability Risks:</span>
                        <ul class="space-y-0.5 list-disc pl-3 text-neon-red/80 font-inter">
                            ${res.warnings.slice(0, 2).map(w => `<li>${w}</li>`).join('')}
                        </ul>
                    </div>`;
            } else {
                keyNotesHTML += `
                    <div class="flex flex-col gap-1 border-t border-gray-900 pt-2 text-[10px] text-gray-400 font-inter italic">
                        No active formation counters or vulnerabilities found for this matchup.
                    </div>`;
            }

            const outcomeBadgeColor = res.outcome === 'W' ? 'text-neon-green' : (res.outcome === 'D' ? 'text-neon-cyan' : 'text-neon-red');
            const outcomeBgColor = res.outcome === 'W' ? 'bg-green-950/40 border-green-900/30 text-neon-green' : (res.outcome === 'D' ? 'bg-cyan-950/40 border-cyan-900/30 text-neon-cyan' : 'bg-red-950/40 border-red-900/30 text-neon-red');

            const card = document.createElement('div');
            card.className = "bg-gray-950/60 p-4 rounded-xl border border-gray-855 flex flex-col gap-3 transition-all duration-300 hover:border-green-500/20 shadow-lg";
            card.innerHTML = `
                <div class="flex justify-between items-start">
                    <div class="flex-1 min-w-0 pr-2">
                        <span class="text-[8px] text-gray-500 font-hud tracking-wider uppercase">OPPONENT CLUB (${opp.state})</span>
                        <h4 class="text-xs font-bold text-white font-hud tracking-wide truncate uppercase">${opp.name}</h4>
                        <div class="flex items-center gap-1.5 mt-0.5 flex-wrap">
                            <span class="text-[9px] ${outcomeBgColor} px-1.5 py-0.2 rounded font-hud border">${opp.desc}</span>
                            ${deltaBadgeHTML}
                        </div>
                    </div>
                    <div class="flex flex-col items-end shrink-0">
                        <span class="text-[8px] text-gray-500 font-hud tracking-wider uppercase">SIMULATED SCORE</span>
                        <div class="flex items-center gap-1.5 font-hud mt-0.5">
                            <span class="text-[9px] text-gray-400 font-bold mr-0.5">${setup.ourName.slice(0, 4).toUpperCase()}</span>
                            <div class="flex items-center font-bold text-xs bg-gray-900 px-1.5 py-0.5 rounded border border-gray-800 text-white font-hud">
                                ${deltaScoreHTML}
                                <span class="text-neon-green font-extrabold">${res.ourScore}</span>
                                <span class="mx-0.5 text-gray-500 font-normal">-</span>
                                <span class="text-white font-extrabold">${res.oppScore}</span>
                            </div>
                            <span class="text-xs font-black ${outcomeBadgeColor} ml-0.5">${res.outcome}</span>
                        </div>
                    </div>
                </div>

                <!-- Win Probability Gauge -->
                <div class="flex flex-col gap-1">
                    <div class="flex justify-between text-[9px] font-hud text-gray-400">
                        <span>WIN PROBABILITY: <span class="text-neon-green font-bold">${res.winProb}%</span></span>
                        <span>${deltaWinHTML}</span>
                    </div>
                    <div class="w-full bg-gray-900 h-1.5 rounded-full overflow-hidden flex">
                        <div class="bg-neon-green h-full" style="width: ${res.winProb}%" title="Win Probability"></div>
                        <div class="bg-gray-500 h-full" style="width: ${res.drawProb}%" title="Draw Probability"></div>
                        <div class="bg-neon-red h-full" style="width: ${res.lossProb}%" title="Loss Probability"></div>
                    </div>
                </div>

                <!-- Matchup counters or warning feed -->
                ${keyNotesHTML}
            `;
            otherTeamsContainer.appendChild(card);
        });
        
        saveCurrentState();
        
        // Render Divisional Leaderboard Standings
        renderRankingsTable();
    }
}

function copyCoachReport() {
    const container = document.getElementById('coach-report-print-container');
    if (!container || container.innerText.includes("No lineup report")) {
        showToast("Generate a tactical report first.", "error");
        return;
    }

    const textToCopy = container.innerText;
    navigator.clipboard.writeText(textToCopy).then(() => {
        showToast("Coach's Scouting Report copied to clipboard!", "success");
    }).catch(err => {
        console.error("Clipboard copy failed", err);
        showToast("Failed to copy report automatically.", "error");
    });
}

// ==========================================
// GOTSPORT.COM TEAM REGISTRY DATABASE & IMPORTER
// ==========================================
const gotSportRegistry = {
    "apex athletic": {
        name: "Apex Athletic",
        state: "CA",
        flight: "ECNL Top Flight",
        division: "U18 Boys",
        strength: "Fast Wings / Crosses",
        weakness: "Slow Fullbacks / Flanks",
        formation: "433",
        roster: [
            { name: "Marcus Carter", position: "WING", strength: "Speed / Pace", weakness: "Defensive Workrate" },
            { name: "Jordan Lee", position: "MID", strength: "Passing / Vision", weakness: "Physical Strength" },
            { name: "Carlos Ramos", position: "CB", strength: "Tackling / Defense", weakness: "Pass Accuracy" },
            { name: "Luke Harrison", position: "GK", strength: "Stamina / Press", weakness: "Air Ball Control" },
            { name: "Mason Sterling", position: "ST", strength: "Dribbling / Tech", weakness: "Defensive Workrate" },
            { name: "Toby Vance", position: "LB", strength: "Tackling / Defense", weakness: "Shooting Power" },
            { name: "Zack Snyder", position: "RB", strength: "Stamina / Press", weakness: "Pass Accuracy" }
        ]
    },
    "metro united": {
        name: "Metro United",
        state: "NY",
        flight: "ECNL Flight A",
        division: "U18 Boys",
        strength: "Fast Wings / Crosses",
        weakness: "Slow Fullbacks / Flanks",
        formation: "352",
        roster: [
            { name: "Ethan Hunt", position: "ST", strength: "Speed / Pace", weakness: "Air Ball Control" },
            { name: "Liam Neeson", position: "CB", strength: "Tackling / Defense", weakness: "Pass Accuracy" },
            { name: "Bruce Wayne", position: "GK", strength: "Stamina / Press", weakness: "Defensive Workrate" },
            { name: "Peter Parker", position: "WING", strength: "Dribbling / Tech", weakness: "Physical Strength" },
            { name: "Tony Stark", position: "MID", strength: "Passing / Vision", weakness: "Stamina / Endurance" }
        ]
    },
    "dallas strikers": {
        name: "Dallas Strikers",
        state: "TX",
        flight: "ECRL Flight 2",
        division: "U17 Girls",
        strength: "Physical Strikers",
        weakness: "Rigid/Flat Defensive Lines",
        formation: "442",
        roster: [
            { name: "Emma Watson", position: "WING", strength: "Speed / Pace", weakness: "Physical Strength" },
            { name: "Sarah Connor", position: "CB", strength: "Tackling / Defense", weakness: "Pass Accuracy" },
            { name: "Katniss Everdeen", position: "ST", strength: "Heading / Height", weakness: "Stamina / Endurance" },
            { name: "Diana Prince", position: "MID", strength: "Stamina / Press", weakness: "Shooting Power" }
        ]
    },
    "glow hawks": {
        name: "Glow Hawks",
        state: "CA",
        flight: "ECNL Top Flight",
        division: "U18 Boys",
        strength: "High Aerial Set-Pieces",
        weakness: "Space Behind Midfielders",
        formation: "4231",
        roster: [
            { name: "Alex Morgan", position: "MID", strength: "Passing / Vision", weakness: "Physical Strength" },
            { name: "Tyler Durden", position: "ST", strength: "Speed / Pace", weakness: "Defensive Workrate" },
            { name: "Walter White", position: "GK", strength: "Stamina / Press", weakness: "Air Ball Control" },
            { name: "Jesse Pinkman", position: "WING", strength: "Dribbling / Tech", weakness: "Stamina / Endurance" }
        ]
    },
    "real colorado": {
        name: "Real Colorado",
        state: "CO",
        flight: "ECNL Top Flight",
        division: "U18 Girls",
        strength: "Rigid Midfield Press",
        weakness: "Space Behind Midfielders",
        formation: "433",
        roster: [
            { name: "Olivia Vance", position: "MID", strength: "Passing / Vision", weakness: "Defensive Workrate" },
            { name: "Sophia Miller", position: "WING", strength: "Speed / Pace", weakness: "Pass Accuracy" },
            { name: "Mia Hamm", position: "ST", strength: "Dribbling / Tech", weakness: "Stamina / Endurance" },
            { name: "Abby Wambach", position: "CB", strength: "Heading / Height", weakness: "Air Ball Control" },
            { name: "Hope Solo", position: "GK", strength: "Stamina / Press", weakness: "Physical Strength" }
        ]
    },
    "solar sc": {
        name: "Solar SC",
        state: "TX",
        flight: "ECNL Championship Flight",
        division: "U18 Boys",
        strength: "High Aerial Set-Pieces",
        weakness: "Low-Block Pass Turnovers",
        formation: "541",
        roster: [
            { name: "Christian Pulisic", position: "WING", strength: "Speed / Pace", weakness: "Defensive Workrate" },
            { name: "Weston McKennie", position: "MID", strength: "Stamina / Press", weakness: "Pass Accuracy" },
            { name: "Tyler Adams", position: "MID", strength: "Tackling / Defense", weakness: "Shooting Power" },
            { name: "Walker Zimmerman", position: "CB", strength: "Heading / Height", weakness: "Stamina / Endurance" },
            { name: "Matt Turner", position: "GK", strength: "Stamina / Press", weakness: "Air Ball Control" }
        ]
    }
};

let tempGotSportTeam = null;

function searchGotSportTeam() {
    const input = document.getElementById('gotsport-search-input').value.trim().toLowerCase();
    if (!input) {
        showToast("Please enter a GotSport club name.", "error");
        return;
    }
    
    // Fuzzy search
    let matchedKey = Object.keys(gotSportRegistry).find(key => key.includes(input) || input.includes(key));
    
    if (matchedKey) {
        const team = gotSportRegistry[matchedKey];
        tempGotSportTeam = team;
        
        document.getElementById('gotsport-found-name').innerText = `${team.name} (${team.division}, ${team.flight})`;
        document.getElementById('gotsport-prompt-box').classList.remove('hidden');
        showToast(`GotSport: Found Registry for ${team.name}!`, "success");
    } else {
        document.getElementById('gotsport-prompt-box').classList.add('hidden');
        tempGotSportTeam = null;
        showToast("Club not found in GotSport registry database.", "error");
    }
}

function cancelGotSportPrompt() {
    document.getElementById('gotsport-prompt-box').classList.add('hidden');
    tempGotSportTeam = null;
}

function confirmGotSportImport(mode) {
    if (!tempGotSportTeam) return;
    
    const team = tempGotSportTeam;
    document.getElementById('gotsport-prompt-box').classList.add('hidden');
    
    if (mode === 'our') {
        // Import as Our Team
        if (!appState.matchupSetup) appState.matchupSetup = {};
        appState.matchupSetup.ourName = team.name;
        appState.matchupSetup.ourState = team.state;
        
        // Re-generate player roster from database
        appState.roster = team.roster.map((player, idx) => ({
            id: 200 + idx, // unique numeric ID
            name: player.name,
            position: player.position,
            strength: player.strength,
            weakness: player.weakness
        }));
        
        // Clear lineup assignments and auto-populate matching positional roles
        appState.assignedLineupPositions = { GK: '', LB: '', CB: '', RB: '', MID: '', WING: '', ST: '' };
        const positions = ['GK', 'LB', 'CB', 'RB', 'MID', 'WING', 'ST'];
        positions.forEach(pos => {
            const matchedPlayer = appState.roster.find(p => p.position === pos);
            if (matchedPlayer) {
                appState.assignedLineupPositions[pos] = matchedPlayer.id;
            }
        });
        
        // Re-calculate starting IDs
        appState.selectedLineupIds = Object.values(appState.assignedLineupPositions)
            .filter(id => id !== '' && !isNaN(id))
            .map(id => parseInt(id));
            
        saveCurrentState();
        renderRosterList();
        renderLineupCheckboxes();
        
        // Sync our team customizer inputs on tab 4
        const rosterTeamInput = document.getElementById('roster-our-team-input');
        if (rosterTeamInput) {
            rosterTeamInput.value = team.name;
        }
        const rosterTeamLbl = document.getElementById('sim-our-team-name-lbl');
        if (rosterTeamLbl) {
            rosterTeamLbl.innerText = team.name;
        }
        
        // Sync config profile tab inputs
        const ourNameInput = document.getElementById('setup-our-name');
        if (ourNameInput) ourNameInput.value = team.name;
        const ourStateInput = document.getElementById('setup-our-state');
        if (ourStateInput) ourStateInput.value = team.state;
        
        runRosterMatchSimulation();
        addXP(60, "GotSport Roster Synced");
        showToast(`Roster populated: Imported ${team.name} ECNL Squad!`, "success");
    } else if (mode === 'opp') {
        // Import as Opponent Team
        if (!appState.matchupSetup) appState.matchupSetup = {};
        appState.matchupSetup.oppName = team.name;
        appState.matchupSetup.oppState = team.state;
        
        appState.opponentStrengths = team.strength;
        appState.opponentWeaknesses = team.weakness;
        
        saveCurrentState();
        
        // Sync matchup config fields
        const oppTeamInput = document.getElementById('roster-opp-team');
        if (oppTeamInput) oppTeamInput.value = team.name;
        
        const oppStrengthSelect = document.getElementById('roster-opp-strength');
        if (oppStrengthSelect) oppStrengthSelect.value = team.strength;
        
        const oppWeaknessSelect = document.getElementById('roster-opp-weakness');
        if (oppWeaknessSelect) oppWeaknessSelect.value = team.weakness;
        
        // Sync tab 2 inputs
        const setupOppName = document.getElementById('setup-opp-name');
        if (setupOppName) setupOppName.value = team.name;
        const setupOppState = document.getElementById('setup-opp-state');
        if (setupOppState) setupOppState.value = team.state;
        
        // Sync formation select if defined
        const formationSelect = document.getElementById('formation-select');
        if (formationSelect && team.formation) {
            formationSelect.value = team.formation;
            updateFormation(); // updates 2D drag node overlay positions
        }
        
        renderLineupCheckboxes();
        runRosterMatchSimulation();
        addXP(30, "GotSport Opponent Configured");
        showToast(`Opponent synced: Configured ${team.name} Scouting Profile!`, "success");
    }
    
    tempGotSportTeam = null;
    document.getElementById('gotsport-search-input').value = '';
}

function importGotSportPaste() {
    const pasteInput = document.getElementById('gotsport-paste-input').value.trim();
    if (!pasteInput) {
        showToast("Please paste roster text data first.", "error");
        return;
    }
    
    const lines = pasteInput.split('\n');
    let importedCount = 0;
    
    lines.forEach((line, idx) => {
        const cleaned = line.trim();
        if (!cleaned) return;
        
        // Split by comma, tab, or double space
        let parts = cleaned.split(/[\t,]+/);
        if (parts.length < 2) {
            // try split by space
            parts = cleaned.split(/\s+/);
        }
        
        if (parts.length === 0) return;
        
        // Extract Name and Position
        let name = parts[0].trim();
        let pos = "MID"; // default fallback position
        
        if (parts.length >= 2) {
            const possiblePos = parts[parts.length - 1].trim().toUpperCase();
            // Check if matches standard positions
            const positions = ['GK', 'LB', 'CB', 'RB', 'MID', 'WING', 'ST'];
            if (positions.includes(possiblePos)) {
                pos = possiblePos;
                // remove pos from name
                name = parts.slice(0, parts.length - 1).join(' ').trim();
            } else {
                // look for any parts matching position
                parts.forEach(p => {
                    const cleanP = p.trim().toUpperCase();
                    if (positions.includes(cleanP)) {
                        pos = cleanP;
                    }
                });
            }
        }
        
        // Clean name
        name = name.replace(/[^\w\s.-]/g, '').trim();
        if (!name || name.length < 2) return;
        
        // Map strength/weakness based on position
        let str = "Passing / Vision";
        let weak = "Physical Strength";
        
        if (pos === 'WING') {
            str = "Speed / Pace";
            weak = "Defensive Workrate";
        } else if (pos === 'ST') {
            str = "Dribbling / Tech";
            weak = "Stamina / Press";
        } else if (pos === 'CB' || pos === 'LB' || pos === 'RB') {
            str = "Tackling / Defense";
            weak = "Pass Accuracy";
        } else if (pos === 'GK') {
            str = "Stamina / Press";
            weak = "Air Ball Control";
        }
        
        const newPlayer = {
            id: Date.now() + idx,
            name: name,
            position: pos,
            strength: str,
            weakness: weak
        };
        
        appState.roster.push(newPlayer);
        importedCount++;
    });
    
    if (importedCount > 0) {
        saveCurrentState();
        renderRosterList();
        renderLineupCheckboxes();
        runRosterMatchSimulation();
        
        document.getElementById('gotsport-paste-input').value = '';
        addXP(40, "GotSport Roster Parsed");
        showToast(`Successfully parsed and imported ${importedCount} players!`, "success");
    } else {
        showToast("Could not parse roster details. Check formatting.", "error");
    }
}

// ==========================================
// DROPDOWN MENU NAVIGATION HANDLERS
// ==========================================
function toggleNavDropdown(event) {
    if (event) event.stopPropagation();
    const menu = document.getElementById('nav-dropdown-menu');
    const arrow = document.getElementById('nav-dropdown-arrow');
    if (menu) {
        const isHidden = menu.classList.contains('hidden');
        if (isHidden) {
            menu.classList.remove('hidden');
            // Force reflow for transitions
            void menu.offsetWidth;
            menu.classList.remove('opacity-0', 'scale-95');
            menu.classList.add('opacity-100', 'scale-100');
            if (arrow) arrow.classList.add('rotate-180');
        } else {
            closeNavDropdown();
        }
    }
}

function closeNavDropdown() {
    const menu = document.getElementById('nav-dropdown-menu');
    const arrow = document.getElementById('nav-dropdown-arrow');
    if (menu && !menu.classList.contains('hidden')) {
        menu.classList.remove('opacity-100', 'scale-100');
        menu.classList.add('opacity-0', 'scale-95');
        if (arrow) arrow.classList.remove('rotate-180');
        // Wait for transitions to finish before hiding
        setTimeout(() => {
            if (menu.classList.contains('opacity-0')) {
                menu.classList.add('hidden');
            }
        }, 150);
    }
}

// Click outside dropdown to close it
document.addEventListener('click', (e) => {
    const container = document.getElementById('nav-dropdown-container');
    if (container && !container.contains(e.target)) {
        closeNavDropdown();
    }
});

// ==========================================
// MODULE 5: WORLD CUP 2026 STANDINGS ENGINE
// ==========================================
const WC_TEAMS_DEFAULT = ["United States", "England", "France", "Brazil", "Argentina", "Germany", "Mexico", "Canada"];

const WC_DEFAULT_MATCHES = [
    { id: 1, home: "United States", homeGoals: 2, away: "Germany", awayGoals: 0 },
    { id: 2, home: "England", homeGoals: 2, away: "Canada", awayGoals: 2 },
    { id: 3, home: "France", homeGoals: 2, away: "Brazil", awayGoals: 1 },
    { id: 4, home: "Argentina", homeGoals: 0, away: "Mexico", awayGoals: 0 },
    { id: 5, home: "United States", homeGoals: 1, away: "Brazil", awayGoals: 1 },
    { id: 6, home: "England", homeGoals: 2, away: "France", awayGoals: 1 },
    { id: 7, home: "Germany", homeGoals: 1, away: "Mexico", awayGoals: 1 },
    { id: 8, home: "Argentina", homeGoals: 2, away: "Canada", awayGoals: 0 }
];

function populateWcDropdowns() {
    const homeSelect = document.getElementById("wc-home-team");
    const awaySelect = document.getElementById("wc-away-team");
    if (!homeSelect || !awaySelect) return;

    homeSelect.innerHTML = "";
    awaySelect.innerHTML = "";

    WC_TEAMS_DEFAULT.forEach(team => {
        const optHome = document.createElement("option");
        optHome.value = team;
        optHome.textContent = team;
        homeSelect.appendChild(optHome);

        const optAway = document.createElement("option");
        optAway.value = team;
        optAway.textContent = team;
        awaySelect.appendChild(optAway);
    });

    // Default select differentiation
    if (awaySelect.options.length > 1) awaySelect.selectedIndex = 1;
}

function calculateWcStandings() {
    // Initialize teams statistics
    const statsMap = {};
    WC_TEAMS_DEFAULT.forEach(team => {
        statsMap[team] = {
            name: team,
            played: 0,
            won: 0,
            drawn: 0,
            lost: 0,
            goalsFor: 0,
            goalsAgainst: 0,
            gd: 0,
            points: 0
        };
    });

    // Process all recorded matches
    const matches = appState.wcMatches || [];
    matches.forEach(m => {
        const h = statsMap[m.home];
        const a = statsMap[m.away];
        
        if (h && a) {
            h.played += 1;
            a.played += 1;
            h.goalsFor += m.homeGoals;
            h.goalsAgainst += m.awayGoals;
            a.goalsFor += m.awayGoals;
            a.goalsAgainst += m.homeGoals;

            if (m.homeGoals > m.awayGoals) {
                h.won += 1;
                h.points += 3;
                a.lost += 1;
            } else if (m.awayGoals > m.homeGoals) {
                a.won += 1;
                a.points += 3;
                h.lost += 1;
            } else {
                h.drawn += 1;
                h.points += 1;
                a.drawn += 1;
                a.points += 1;
            }
        }
    });

    // Calculate Goal Differences and build array
    const sortedTeams = Object.values(statsMap).map(t => {
        t.gd = t.goalsFor - t.goalsAgainst;
        return t;
    });

    // Sort: 1. Points, 2. GD, 3. GF, 4. Name
    sortedTeams.sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        if (b.gd !== a.gd) return b.gd - a.gd;
        if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
        return a.name.localeCompare(b.name);
    });

    renderWcTable(sortedTeams);
    renderWcMatchHistory();
}

function renderWcTable(teams) {
    const tbody = document.getElementById("wc-rankings-table-body");
    if (!tbody) return;

    tbody.innerHTML = "";

    teams.forEach((team, index) => {
        const tr = document.createElement("tr");
        tr.className = "hover:bg-gray-950/40 border-b border-gray-900/50 transition-all font-inter text-xs text-gray-300";

        // Highlight United States vs others, or top/bottom positions
        let rankClass = "text-gray-400 font-hud text-center";
        let teamNameClass = "py-3 px-3 font-semibold text-white";
        if (team.name === "United States") {
            tr.className += " bg-green-500/5 border-l-2 border-l-neon-green";
            teamNameClass += " text-neon-green text-shadow-glow";
            rankClass = "text-neon-green font-hud text-center font-black";
        } else if (index === 0) {
            rankClass = "text-neon-yellow font-hud text-center font-bold";
        } else if (index >= teams.length - 2) {
            rankClass = "text-neon-red font-hud text-center";
        }

        const gdText = team.gd > 0 ? `+${team.gd}` : team.gd;
        const gdClass = team.gd > 0 ? "text-neon-cyan" : (team.gd < 0 ? "text-neon-red" : "text-gray-500");

        tr.innerHTML = `
            <td class="py-3 px-3 ${rankClass}">${index + 1}</td>
            <td class="${teamNameClass}">${team.name}</td>
            <td class="py-3 px-3 text-center text-gray-400">${team.played}</td>
            <td class="py-3 px-3 text-center text-neon-green">${team.won}</td>
            <td class="py-3 px-3 text-center text-gray-500">${team.drawn}</td>
            <td class="py-3 px-3 text-center text-neon-red">${team.lost}</td>
            <td class="py-3 px-3 text-center text-gray-400">${team.goalsFor}</td>
            <td class="py-3 px-3 text-center text-gray-400">${team.goalsAgainst}</td>
            <td class="py-3 px-3 text-center font-bold ${gdClass}">${gdText}</td>
            <td class="py-3 px-3 text-center font-bold font-hud text-neon-yellow bg-yellow-500/5">${team.points}</td>
        `;

        tbody.appendChild(tr);
    });
}

function renderWcMatchHistory() {
    const container = document.getElementById("wc-match-history-container");
    const countBadge = document.getElementById("wc-history-count");
    if (!container) return;

    const matches = appState.wcMatches || [];
    
    if (countBadge) {
        countBadge.innerText = `${matches.length} MATCHES`;
    }

    if (matches.length === 0) {
        container.innerHTML = `
            <div class="text-center text-gray-600 text-xs py-10 font-hud flex flex-col items-center gap-2">
                <i class="fa-solid fa-folder-open text-2xl text-gray-800"></i>
                <span>No matches recorded.<br>Enter results in the console to update.</span>
            </div>`;
        return;
    }

    container.innerHTML = "";

    // Render in reverse chronological order (newest first)
    [...matches].reverse().forEach(m => {
        const div = document.createElement("div");
        div.className = "flex items-center justify-between bg-gray-950/80 p-3 rounded-xl border border-gray-900 hover:border-gray-800 transition-all text-xs text-gray-300 font-inter";

        const isHomeWinner = m.homeGoals > m.awayGoals;
        const isAwayWinner = m.awayGoals > m.homeGoals;
        
        const homeClass = isHomeWinner ? "font-bold text-white" : (isAwayWinner ? "text-gray-500" : "text-gray-300");
        const awayClass = isAwayWinner ? "font-bold text-white" : (isHomeWinner ? "text-gray-500" : "text-gray-300");

        div.innerHTML = `
            <div class="flex items-center gap-4 flex-1">
                <div class="flex items-center justify-end w-24 text-right ${homeClass} truncate">
                    ${m.home}
                </div>
                <div class="bg-gray-900 border border-gray-850 px-3 py-1 rounded font-hud font-bold text-center text-[11px] min-w-[50px]">
                    <span class="${isHomeWinner ? 'text-neon-green' : ''}">${m.homeGoals}</span>
                    <span class="text-gray-600 mx-0.5">:</span>
                    <span class="${isAwayWinner ? 'text-neon-green' : ''}">${m.awayGoals}</span>
                </div>
                <div class="flex items-center justify-start w-24 text-left ${awayClass} truncate">
                    ${m.away}
                </div>
            </div>
            <button onclick="deleteWcMatch(${m.id})" class="text-red-500/60 hover:text-neon-red bg-transparent border-none p-1.5 cursor-pointer hover:bg-red-950/20 rounded transition-all" title="Delete Match Record">
                <i class="fa-solid fa-trash-can text-xs"></i>
            </button>
        `;

        container.appendChild(div);
    });
}

function addWcMatch(e) {
    if (e) e.preventDefault();

    const homeSelect = document.getElementById("wc-home-team");
    const awaySelect = document.getElementById("wc-away-team");
    const homeGoalsInput = document.getElementById("wc-home-goals");
    const awayGoalsInput = document.getElementById("wc-away-goals");

    if (!homeSelect || !awaySelect || !homeGoalsInput || !awayGoalsInput) return;

    const home = homeSelect.value;
    const away = awaySelect.value;
    const homeGoals = parseInt(homeGoalsInput.value);
    const awayGoals = parseInt(awayGoalsInput.value);

    if (home === away) {
        showToast("Error: A team cannot play against itself.", "error");
        return;
    }

    if (isNaN(homeGoals) || isNaN(awayGoals) || homeGoals < 0 || awayGoals < 0) {
        showToast("Error: Goals must be a non-negative number.", "error");
        return;
    }

    const newMatch = {
        id: Date.now(),
        home: home,
        homeGoals: homeGoals,
        away: away,
        awayGoals: awayGoals
    };

    if (!appState.wcMatches) appState.wcMatches = [];
    appState.wcMatches.push(newMatch);

    saveCurrentState();
    calculateWcStandings();

    // Reset fields
    homeGoalsInput.value = 0;
    awayGoalsInput.value = 0;

    addXP(15, "Match Result Logged");
    showToast(`Match recorded: ${home} ${homeGoals} - ${awayGoals} ${away}`, "success");
}

function deleteWcMatch(matchId) {
    if (!appState.wcMatches) return;

    appState.wcMatches = appState.wcMatches.filter(m => m.id !== matchId);
    
    saveCurrentState();
    calculateWcStandings();

    showToast("Match record deleted.", "info");
}

function resetWcData() {
    if (confirm("Reset tournament match data to default pre-seeded logs?")) {
        appState.wcMatches = [...WC_DEFAULT_MATCHES];
        saveCurrentState();
        calculateWcStandings();
        showToast("Tournament standings reset to default.", "success");
    }
}

function clearAllWcMatches() {
    if (confirm("Clear all recorded matches? This will reset all team points to 0.")) {
        appState.wcMatches = [];
        saveCurrentState();
        calculateWcStandings();
        showToast("All match logs cleared.", "info");
    }
}
