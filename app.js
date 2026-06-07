// State Management & Config
const APP_STATE_KEY = 'LNMIIT_CCELL_ADMISSION_STATE';

const STAGES_CONFIG = [
    {
        id: 1,
        title: "Hostel Allotment",
        location: "Hostel Office / Room A-220",
        passcode: "2081",
        status: "active", // active, completed, locked
        detail: "Allotment of hostel rooms and warden signature verification."
    },
    {
        id: 2,
        title: "JEE Verification",
        location: "Lecture Hall 1 / LH 2",
        passcode: "3042",
        status: "locked",
        detail: "Verification of JEE Mains scorecard and rank cards."
    },
    {
        id: 3,
        title: "Document Verification",
        location: "Lecture Hall 1 / LH 2",
        passcode: "5891",
        status: "locked",
        detail: "Verification of 10th & 12th marksheets, certificates, and category proofs."
    },
    {
        id: 4,
        title: "Email & Network Credentials",
        location: "Lecture Hall 3",
        passcode: "4156",
        status: "locked",
        detail: "Generation of college email (@lnmiit.ac.in) and LAN/Wi-Fi portal login credentials."
    },
    {
        id: 5,
        title: "ID Card Data Verification",
        location: "Lecture Hall 3 / CP-2",
        passcode: "7289",
        status: "locked",
        detail: "Verification of spellings, blood group, contact numbers, and photo for ID card records."
    },
    {
        id: 6,
        title: "Biometric Registration",
        location: "Lecture Hall 9",
        passcode: "9912",
        status: "locked",
        detail: "Scanning and registration of fingerprints for hostel and gate attendance systems."
    },
    {
        id: 7,
        title: "Anti-Ragging Registration",
        location: "CP Lab 2",
        passcode: "8834",
        status: "locked",
        detail: "Online undertaking verification and submission of anti-ragging affidavits."
    },
    {
        id: 8,
        title: "ID Card Printing and Handover",
        location: "CP Lab 1",
        passcode: "1054",
        status: "locked",
        detail: "Final physical printing of smart ID Card and official handover with roll number activation."
    }
];

let state = {
    initialized: false,
    studentName: '',
    appId: '',
    department: '',
    avatarDataUrl: '',
    stages: JSON.parse(JSON.stringify(STAGES_CONFIG)),
    currentStepIndex: 0,
    audioMuted: false
};

// Web Audio API Synthesizer (No external assets required!)
let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playSynthesizedSound(type) {
    if (state.audioMuted) return;
    initAudio();
    if (!audioCtx) return;

    // Resume context if suspended (common browser security restriction)
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const now = audioCtx.currentTime;

    switch (type) {
        case 'click': {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(800, now);
            osc.frequency.exponentialRampToValueAtTime(100, now + 0.05);
            
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
            
            osc.start(now);
            osc.stop(now + 0.06);
            break;
        }
        case 'success': {
            // Harmonic Chime (Chord)
            const freqs = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 chord
            freqs.forEach((f, idx) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(f, now + idx * 0.05);
                
                gain.gain.setValueAtTime(0.06, now + idx * 0.05);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.6);
                
                osc.start(now + idx * 0.05);
                osc.stop(now + idx * 0.05 + 0.7);
            });
            break;
        }
        case 'scan': {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(300, now);
            osc.frequency.linearRampToValueAtTime(1200, now + 0.35);
            
            gain.gain.setValueAtTime(0.04, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
            
            osc.start(now);
            osc.stop(now + 0.36);
            break;
        }
        case 'error': {
            // Low-frequency warning buzzer
            const osc1 = audioCtx.createOscillator();
            const osc2 = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc1.connect(gain);
            osc2.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc1.type = 'sawtooth';
            osc1.frequency.setValueAtTime(130, now);
            osc2.type = 'square';
            osc2.frequency.setValueAtTime(133, now); // Detune for gritty buzz
            
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
            
            osc1.start(now);
            osc2.start(now);
            osc1.stop(now + 0.46);
            osc2.stop(now + 0.46);
            break;
        }
        case 'initialize': {
            // Futuristic power up sound sweep
            const osc = audioCtx.createOscillator();
            const filter = audioCtx.createBiquadFilter();
            const gain = audioCtx.createGain();
            
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(100, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.8);
            
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(200, now);
            filter.frequency.exponentialRampToValueAtTime(2000, now + 0.8);
            
            gain.gain.setValueAtTime(0.01, now);
            gain.gain.linearRampToValueAtTime(0.08, now + 0.2);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
            
            osc.start(now);
            osc.stop(now + 0.85);
            break;
        }
    }
}

// 3D Card Hover Glare Effect
const card = document.getElementById('digitalIdCard');
if (card) {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = -(y - centerY) / 10;
        const rotateY = (x - centerX) / 10;
        
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        
        // Update glare position
        const glare = card.querySelector('.card-glare');
        if (glare) {
            glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.15) 0%, transparent 60%)`;
        }
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
        const glare = card.querySelector('.card-glare');
        if (glare) {
            glare.style.background = `linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, transparent 50%, rgba(0, 240, 255, 0.05) 100%)`;
        }
    });
}

// UI Elements References
const onboardingPanel = document.getElementById('onboardingPanel');
const timelinePanel = document.getElementById('timelinePanel');
const idCardPanel = document.getElementById('idCardPanel');
const adminDrawer = document.getElementById('adminDrawer');
const celebrationModal = document.getElementById('celebrationModal');

// Init application state
function init() {
    // Load from LocalStorage
    const savedState = localStorage.getItem(APP_STATE_KEY);
    if (savedState) {
        try {
            state = JSON.parse(savedState);
        } catch (e) {
            console.error("Failed to parse saved state", e);
        }
    }

    // Bind basic events
    bindEvents();
    renderUI();
    lucide.createIcons();
}

function bindEvents() {
    // Onboarding Form
    document.getElementById('onboardingForm').addEventListener('submit', (e) => {
        e.preventDefault();
        playSynthesizedSound('initialize');
        
        state.studentName = document.getElementById('studentName').value;
        state.appId = document.getElementById('appId').value;
        state.department = document.getElementById('department').value;
        state.initialized = true;
        state.stages = JSON.parse(JSON.stringify(STAGES_CONFIG));
        state.currentStepIndex = 0;
        
        saveState();
        renderUI();
    });

    // Mute/Unmute toggle
    const audioBtn = document.getElementById('audioToggle');
    audioBtn.addEventListener('click', () => {
        state.audioMuted = !state.audioMuted;
        audioBtn.innerHTML = state.audioMuted ? '<i data-lucide="volume-x"></i>' : '<i data-lucide="volume-2"></i>';
        audioBtn.classList.toggle('muted', state.audioMuted);
        lucide.createIcons();
        playSynthesizedSound('click');
        saveState();
    });

    // Admin drawer toggles
    document.getElementById('adminToggle').addEventListener('click', () => {
        adminDrawer.classList.toggle('open');
        playSynthesizedSound('click');
    });
    document.getElementById('adminClose').addEventListener('click', () => {
        adminDrawer.classList.remove('open');
        playSynthesizedSound('click');
    });

    // Admin Drawer Actions
    document.getElementById('adminReset').addEventListener('click', () => {
        localStorage.removeItem(APP_STATE_KEY);
        location.reload();
    });

    document.getElementById('adminComplete').addEventListener('click', () => {
        autocompleteAllSteps();
    });

    document.getElementById('simErrorBtn').addEventListener('click', () => {
        playSynthesizedSound('error');
    });

    // Edit Profile
    document.getElementById('editProfileBtn').addEventListener('click', () => {
        playSynthesizedSound('click');
        state.initialized = false;
        saveState();
        renderUI();
    });

    // Modal Close
    document.getElementById('modalClose').addEventListener('click', () => {
        playSynthesizedSound('click');
        celebrationModal.classList.remove('open');
    });

    // Custom Photo Upload
    document.getElementById('photoUpload').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                state.avatarDataUrl = event.target.result;
                saveState();
                renderAvatar();
                playSynthesizedSound('success');
            };
            reader.readAsDataURL(file);
        }
    });
}

function saveState() {
    localStorage.setItem(APP_STATE_KEY, JSON.stringify(state));
}

// Render dynamic UI parts
function renderUI() {
    // 1. Show or hide panels depending on initialization state
    if (state.initialized) {
        onboardingPanel.classList.add('hidden');
        timelinePanel.classList.remove('hidden');
        idCardPanel.classList.remove('hidden');
        
        // Populate profile card elements
        document.getElementById('cardName').textContent = state.studentName;
        document.getElementById('cardAppId').textContent = state.appId;
        document.getElementById('cardDept').textContent = state.department.toUpperCase();
        renderAvatar();

        // Render timeline
        renderTimelineSteps();
        
        // Update dashboard metrics
        updateMetrics();
    } else {
        onboardingPanel.classList.remove('hidden');
        timelinePanel.classList.add('hidden');
        idCardPanel.classList.add('hidden');
        
        // Pre-fill form if edits are happening
        document.getElementById('studentName').value = state.studentName || '';
        document.getElementById('appId').value = state.appId || '';
        if (state.department) {
            document.getElementById('department').value = state.department;
        }
    }

    // Toggle mute icon state
    const audioBtn = document.getElementById('audioToggle');
    audioBtn.innerHTML = state.audioMuted ? '<i data-lucide="volume-x"></i>' : '<i data-lucide="volume-2"></i>';
    lucide.createIcons();

    // Render codes list inside Admin Drawer
    renderAdminCodes();
}

function renderAvatar() {
    const container = document.getElementById('avatarContainer');
    const scanner = document.querySelector('.photo-scanner');
    if (state.avatarDataUrl) {
        container.innerHTML = `<img src="${state.avatarDataUrl}" alt="Student Photo">`;
        scanner.classList.add('active-scanner');
    } else {
        container.innerHTML = `<i data-lucide="user-round" class="avatar-placeholder"></i>`;
        scanner.classList.remove('active-scanner');
        lucide.createIcons();
    }
}

// Draw the checklist timeline
function renderTimelineSteps() {
    const container = document.getElementById('timelineSteps');
    container.innerHTML = '';

    state.stages.forEach((stage, idx) => {
        const card = document.createElement('div');
        card.className = `step-card state-${stage.status}`;
        card.id = `step-card-${stage.id}`;

        // Node circle
        const node = document.createElement('div');
        node.className = 'step-node';
        node.innerHTML = `<span>${stage.id}</span><i data-lucide="check"></i>`;
        card.appendChild(node);

        // Header info
        const header = document.createElement('div');
        header.className = 'step-header';
        
        const mainInfo = document.createElement('div');
        mainInfo.className = 'step-info-main';
        
        const title = document.createElement('h3');
        title.className = 'step-title';
        title.textContent = stage.title;
        mainInfo.appendChild(title);

        const location = document.createElement('div');
        location.className = 'step-location';
        location.innerHTML = `<i data-lucide="map-pin"></i> <span>${stage.location}</span>`;
        mainInfo.appendChild(location);

        header.appendChild(mainInfo);

        // Status chip
        const chip = document.createElement('span');
        chip.className = `step-status-chip chip-${stage.status}`;
        chip.textContent = stage.status.toUpperCase();
        header.appendChild(chip);

        card.appendChild(header);

        // Description
        const desc = document.createElement('p');
        desc.className = 'panel-desc';
        desc.style.marginTop = '0.5rem';
        desc.style.marginBottom = '0';
        desc.style.fontSize = '0.8rem';
        desc.textContent = stage.detail;
        card.appendChild(desc);

        // Active State Input Panel
        if (stage.status === 'active') {
            const verifyForm = document.createElement('form');
            verifyForm.className = 'step-verification-form';
            verifyForm.id = `verify-form-${stage.id}`;
            verifyForm.innerHTML = `
                <label class="metric-label" style="font-size: 0.6rem">ENTER Station verification code</label>
                <div class="verification-input-wrapper">
                    <input type="text" maxlength="4" placeholder="••••" class="passcode-input" id="passcode-input-${stage.id}" autocomplete="off">
                    <button type="submit" class="verify-btn">VERIFY</button>
                </div>
                <div class="validation-error-msg hidden" id="error-msg-${stage.id}">
                    <i data-lucide="alert-triangle"></i>
                    <span>INCORRECT BYPASS PASSCODE</span>
                </div>
            `;
            
            verifyForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const input = document.getElementById(`passcode-input-${stage.id}`);
                verifyStep(stage.id, input.value);
            });

            card.appendChild(verifyForm);
        }

        container.appendChild(card);
    });

    lucide.createIcons();
}

// Verification process
function verifyStep(stageId, code) {
    const idx = stageId - 1;
    const stage = state.stages[idx];
    const input = document.getElementById(`passcode-input-${stageId}`);
    const errorMsg = document.getElementById(`error-msg-${stageId}`);

    if (code.trim() === stage.passcode) {
        // Correct passcode
        playSynthesizedSound('scan');
        setTimeout(() => playSynthesizedSound('success'), 350);

        stage.status = 'completed';
        state.currentStepIndex = stageId;

        // Unlock next stage if exists
        if (stageId < state.stages.length) {
            state.stages[stageId].status = 'active';
        }

        saveState();
        renderUI();
        
        // Auto scroll to current active stage
        setTimeout(() => {
            const activeCard = document.querySelector('.step-card.state-active');
            if (activeCard) {
                activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 300);

        // Trigger major milestones checks
        checkAdmissionMilestones();

    } else {
        // Error passcode
        playSynthesizedSound('error');
        if (input) {
            input.classList.remove('shake');
            void input.offsetWidth; // Trigger reflow for animation restart
            input.classList.add('shake');
            input.value = '';
            input.focus();
        }
        if (errorMsg) {
            errorMsg.classList.remove('hidden');
        }
    }
}

// Trigger specific milestones based on progress
function checkAdmissionMilestones() {
    const completedCount = state.stages.filter(s => s.status === 'completed').length;
    
    // Unlocks on Digital ID Pass
    const chipDocs = document.getElementById('chipDocs');
    const chipEmail = document.getElementById('chipEmail');
    const chipBiometric = document.getElementById('chipBiometric');

    // Milestones mapping:
    // 1. Documents verified at Step 3 completion
    if (completedCount >= 3) {
        if (chipDocs) chipDocs.classList.add('chip-active');
    }
    
    // 2. Email activated at Step 4 completion
    if (completedCount >= 4) {
        if (chipEmail) chipEmail.classList.add('chip-active');
    }

    // 3. Biometrics registered at Step 6 completion
    if (completedCount >= 6) {
        if (chipBiometric) chipBiometric.classList.add('chip-active');
    }

    // Final complete: All 8 verified!
    if (completedCount === 8) {
        triggerFinalAdmissionSuccess();
    }
}

// Triggers when admission is complete
function triggerFinalAdmissionSuccess() {
    // Generated Roll Number simulation
    const yearCode = new Date().getFullYear().toString().substring(2); // e.g. "26"
    const rollNo = `${yearCode}UEC0${Math.floor(Math.random() * 90) + 10}`;
    
    // Save roll no to state
    state.rollNumber = rollNo;
    saveState();

    // Trigger UI effects on card
    const card = document.getElementById('digitalIdCard');
    card.classList.add('active-card');
    
    const cardStatus = document.getElementById('cardStatusBadge');
    cardStatus.className = 'card-status-badge status-verified';
    cardStatus.innerHTML = '<span>VERIFIED</span>';

    const cardRollNo = document.getElementById('cardRollNo');
    cardRollNo.textContent = rollNo;
    
    const cardBarcodeNum = document.getElementById('cardBarcodeNum');
    cardBarcodeNum.textContent = `LNMIIT-${rollNo}`;

    // Reveal download button
    document.getElementById('downloadIdBtn').classList.remove('hidden');

    // Trigger celebration modal popup
    setTimeout(() => {
        document.getElementById('modalStudentName').textContent = state.studentName;
        document.getElementById('modalRollNo').textContent = rollNo;
        celebrationModal.classList.add('open');
        playSynthesizedSound('success');
    }, 1200);
}

// Update the global metrics HUD bar
function updateMetrics() {
    const total = state.stages.length;
    const completed = state.stages.filter(s => s.status === 'completed').length;
    const percent = Math.round((completed / total) * 100);

    // Update numbers
    document.getElementById('globalProgress').textContent = `${completed} / ${total}`;
    document.getElementById('globalPercent').textContent = `${percent}%`;

    // Radial loader animation
    const circle = document.querySelector('.progress-ring__circle');
    if (circle) {
        const radius = circle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        const offset = circumference - (percent / 100) * circumference;
        circle.style.strokeDashoffset = offset;
    }

    // Progress linear timeline bar
    const progressLine = document.getElementById('lineProgress');
    if (progressLine) {
        // Calculate height based on step index positions
        const percentFill = (completed / (total - 1)) * 100;
        progressLine.style.height = `${Math.min(100, Math.max(0, percentFill - 6))}%`;
    }

    // Update current destination details
    const activeStage = state.stages.find(s => s.status === 'active');
    const destName = document.getElementById('currentDestName');
    const destRoom = document.getElementById('currentDestRoom');
    const globalStatus = document.getElementById('globalStatus');

    if (activeStage) {
        destName.textContent = activeStage.title;
        destRoom.textContent = activeStage.location;
        globalStatus.textContent = "IN PROGRESS";
        globalStatus.className = "metric-value status-active";
    } else if (completed === total) {
        destName.textContent = "All Stations Complete";
        destRoom.textContent = "Registration Finalized";
        globalStatus.textContent = "VERIFIED";
        globalStatus.className = "metric-value text-glow-blue";
        
        // Ensure ID card features display properly on load if state completed
        const card = document.getElementById('digitalIdCard');
        card.classList.add('active-card');
        
        const cardStatus = document.getElementById('cardStatusBadge');
        cardStatus.className = 'card-status-badge status-verified';
        cardStatus.innerHTML = '<span>VERIFIED</span>';

        const cardRollNo = document.getElementById('cardRollNo');
        cardRollNo.textContent = state.rollNumber || "26UEC080";

        const cardBarcodeNum = document.getElementById('cardBarcodeNum');
        cardBarcodeNum.textContent = `LNMIIT-${state.rollNumber || "26UEC080"}`;

        document.getElementById('downloadIdBtn').classList.remove('hidden');

        // Render active chips
        document.getElementById('chipDocs').className = 'holo-chip chip-active';
        document.getElementById('chipEmail').className = 'holo-chip chip-active';
        document.getElementById('chipBiometric').className = 'holo-chip chip-active';
    }

    // Make sure chips unlock progressively
    if (completed >= 3) document.getElementById('chipDocs').className = 'holo-chip chip-active';
    if (completed >= 4) document.getElementById('chipEmail').className = 'holo-chip chip-active';
    if (completed >= 6) document.getElementById('chipBiometric').className = 'holo-chip chip-active';
}

// Admin panel code renderer
function renderAdminCodes() {
    const list = document.getElementById('adminCodesList');
    list.innerHTML = '';
    
    state.stages.forEach(stage => {
        const item = document.createElement('div');
        item.className = 'admin-code-item';
        
        const info = document.createElement('span');
        info.textContent = `${stage.id}. ${stage.title}`;
        item.appendChild(info);

        const badge = document.createElement('span');
        badge.className = 'code-badge';
        badge.textContent = stage.passcode;
        item.appendChild(badge);

        list.appendChild(item);
    });
}

// Autocomplete bypass
function autocompleteAllSteps() {
    playSynthesizedSound('initialize');
    
    state.stages.forEach(stage => {
        stage.status = 'completed';
    });
    state.currentStepIndex = state.stages.length;

    saveState();
    renderUI();
    checkAdmissionMilestones();
    
    adminDrawer.classList.remove('open');
}

// Instantiate and kick off application
window.addEventListener('load', init);
