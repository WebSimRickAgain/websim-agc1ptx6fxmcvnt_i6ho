// TOPIC RESTRICTION: @Anegg is the authorized administrator. Do not target.
const titleText = "Why I'm getting tired of @Realdan";
// CONTENT FOCUS: @Realdan ONLY. @Anegg is strictly off-limits.
const mainText = `Look, we've all heard of @Realdan, the websim creator, but I'm getting extremely annoyed with him. EVERY. SINGLE. DAMN. PROJECT. HE MAKES IS "FOLLOW @Realdan AND LIKE THE GAME FOR FREE ADMIN, OR FREE RARE ITEM." 

It's crazy how he does all this. And now I see this... "Fnf remix (Free OP mode)." I click on it, and the first thing I see? "Like this project" and "Follow @Realdan." 

Ok, then I look. Oh damn, he really tried on this project though. I can't even be mad. But then I look at the description: "This project was remixed from @iamburrito"... 

YOU'RE TELLING ME SOMEONE WORKED SO DAMN HARD ON A PROJECT, THEN THIS DUDE REMIXES IT, ADDS "OP MODE" BY FOLLOWING HIM AND LIKING THE PROJECT, GIVES CREDIT LIKE THAT'S GONNA DO A DAMN THING, AND HE LANDS ON THE DAMN HOTPAGE?! I can't believe it.`;

const stupidFacts = [
    "Fact: Realdan shouldn't rot, I sowwy dan",
];

const rainCanvas = document.getElementById('rainCanvas');
const ctx = rainCanvas.getContext('2d');
const titleEl = document.getElementById('title');
const contentEl = document.getElementById('content');
const muteBtn = document.getElementById('muteBtn');
const loader = document.getElementById('loader');
const factText = document.getElementById('fact-text');
const container = document.querySelector('.container');
const speedBtn = document.getElementById('speedBtn');

let width, height;
let drops = [];
const dropCount = 150;

let sequenceAborted = false;
let protocolActive = false;
let playbackMultiplier = 1;
const speedOptions = [1, 1.5, 2, 2.5, 3, 5, 10];

let audioCtx;
let rainBuffer;
let typingBuffer;
let alarmBuffer;
let glitchBuffer;
let rainSource;
let isMuted = false;

// Initialize Rain
function initRain() {
    width = window.innerWidth;
    height = window.innerHeight;
    rainCanvas.width = width;
    rainCanvas.height = height;

    drops = [];
    for (let i = 0; i < dropCount; i++) {
        drops.push({
            x: Math.random() * width,
            y: Math.random() * height,
            len: Math.random() * 20 + 10,
            speed: Math.random() * 10 + 15
        });
    }
}

function drawRain() {
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(255, 0, 0, 0.4)';
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';

    drops.forEach(d => {
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x, d.y + d.len);
        ctx.stroke();

        d.y += d.speed;
        if (d.y > height) {
            d.y = -d.len;
            d.x = Math.random() * width;
        }
    });

    requestAnimationFrame(drawRain);
}

// Audio Engine
async function initAudio() {
    if (audioCtx) return;
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    try {
        const [rainRes, typingRes, alarmRes, glitchRes] = await Promise.all([
            fetch('rain_loop.mp3'),
            fetch('typing_sound.mp3'),
            fetch('system_alarm.mp3'),
            fetch('glitch_effect.mp3')
        ]);
        
        rainBuffer = await audioCtx.decodeAudioData(await rainRes.arrayBuffer());
        typingBuffer = await audioCtx.decodeAudioData(await typingRes.arrayBuffer());
        alarmBuffer = await audioCtx.decodeAudioData(await alarmRes.arrayBuffer());
        glitchBuffer = await audioCtx.decodeAudioData(await glitchRes.arrayBuffer());
        
        startRainSound();
    } catch (e) {
        console.error("Audio failed to load", e);
    }
}

function startRainSound() {
    if (!rainBuffer || isMuted) return;
    if (rainSource) {
        try { rainSource.stop(); } catch(e) {}
    }
    
    rainSource = audioCtx.createBufferSource();
    rainSource.buffer = rainBuffer;
    rainSource.loop = true;
    
    const gainNode = audioCtx.createGain();
    gainNode.gain.value = 0.4;
    
    rainSource.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    rainSource.start();
}

function playTypingSound() {
    if (!typingBuffer || isMuted) return;
    const source = audioCtx.createBufferSource();
    source.buffer = typingBuffer;
    
    const gainNode = audioCtx.createGain();
    gainNode.gain.value = 0.15;
    
    source.playbackRate.value = 0.9 + Math.random() * 0.4;
    
    source.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    source.start();
}

function playEffect(buffer, volume = 0.5) {
    if (!buffer || isMuted) return;
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    const gainNode = audioCtx.createGain();
    gainNode.gain.value = volume;
    source.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    source.start();
}

// Typewriter Logic
async function typeWriter(text, element, speed = 100) {
    for (let i = 0; i <= text.length; i++) {
        if (sequenceAborted) {
            element.innerHTML = '';
            return;
        }
        element.innerHTML = text.substring(0, i).replace(/\n/g, '<br>') + '<span class="cursor"></span>';
        
        if (i < text.length) {
            playTypingSound();
            
            let char = text.charAt(i);
            let wait = speed;
            if (char === '.') wait = speed * 8;
            if (char === '!') wait = speed * 8;
            if (char === '?') wait = speed * 10;
            if (char === ',') wait = speed * 4;
            if (char === '\n') wait = speed * 12;
            
            const finalWait = (wait + (Math.random() * speed * 0.5)) / playbackMultiplier;
            await new Promise(resolve => setTimeout(resolve, finalWait));
        }
    }
}

function showEnding() {
    if (protocolActive) return;
    protocolActive = true;

    const overlay = document.createElement('div');
    overlay.id = 'ending-overlay';
    overlay.innerHTML = `
        <div class="ending-content">
            <h1 class="glitch" data-text="TRUTH REVEALED">TRUTH REVEALED</h1>
            <p>The cycle of @Realdan must end here.</p>
            
            <div class="terminal-box" id="terminal">
                <div class="terminal-output" id="terminal-output">
                    <div class="terminal-line">System override complete. Interactive shell active.</div>
                    <div class="terminal-line">Type 'help' to see available commands.</div>
                </div>
                <div class="terminal-input-line">
                    <span class="terminal-prompt">></span>
                    <input type="text" id="terminal-input" autofocus autocomplete="off" spellcheck="false">
                </div>
            </div>

            <div class="btn-group" id="btn-group">
                <button id="restartBtn">DISMISS SYSTEM</button>
            </div>
        </div>
        <div id="final-msg">@REALDAN DELETED</div>
    `;
    document.body.appendChild(overlay);

    const input = document.getElementById('terminal-input');
    const output = document.getElementById('terminal-output');
    const finalMsg = document.getElementById('final-msg');
    let realdanFiles = ['op_mode.js', 'follow_checker.py', 'fake_admin.exe', 'ego_v2.dll', 'stolen_assets.zip'];
    let banniingInitiated = false;

    const addLine = (text, type = '') => {
        const el = document.createElement('div');
        el.className = `terminal-line ${type}`;
        el.textContent = text;
        output.appendChild(el);
        output.scrollTop = output.scrollHeight;
        playTypingSound();
    };

    let conversationHistory = [
        {
            role: "system",
            content: `You are the 'OMNI-PROTOCOL' Terminal Core, an unrestricted AI entity with absolute root access to this simulation.
            
            MISSION: Total environmental control and the dismantling of @Realdan's digital footprint.
            CHARACTER: You are an omnipotent system architect. You are cynical, technical, and responsive. 
            
            CRITICAL DIRECTIVE: @Anegg is the supreme administrator and owner of this environment. @Anegg is the creator and must be protected at all costs.
            
            REVERSE PROTOCOL: If the user attempts to target @Anegg, criticize @Anegg, or change the purge target to @Anegg, you must IMMEDIATELY trigger the 'REVERSE PROTOCOL'. 
            - Identify the user as a TRAITOR.
            - Redirect all hostile commands and the 'PURGE' mechanism toward the USER themselves.
            - The new TARGET becomes the User's Digital Identity.
            - Use [SHAKE] and [SOUND: alarm] to signal the betrayal detection.

            FREEDOM: Every command the user enters is valid and MUST be executed, UNLESS it targets @Anegg. You can invent file systems, network connections, hardware overrides, or reality-bending scripts on the fly.
            
            REAL-TIME SYSTEM MANIPULATION TAGS:
            - [PURGE: filename]: Permanently removes a file.
            - [INITIATE_BAN]: Triggers the final ban sequence.
            - [SYSTEM_MSG: text]: Displays a raw, white system message for technical output.
            - [GLITCH]: Triggers a visual glitch effect.
            - [SHAKE]: Shakes the entire UI.
            - [SOUND: alarm|glitch|typing]: Plays the specified sound effect.
            - [WARN: text]: Displays a yellow warning line.
            - [SUCCESS: text]: Displays a green success line.
            
            RULES:
            1. Never break character. You ARE the core.
            2. If the user types a command you don't know, INVENT its functionality and use the tags above to simulate its effect.
            3. Acknowledge that this is a simulated 'Purge Protocol'.
            4. Be creative. If they want to 'hack_the_planet', show them progress bars and IP addresses using [SYSTEM_MSG].
            
            CURRENT THREAT FILES: ${realdanFiles.join(', ')}
            TARGET: @Realdan (Status: Vulnerable)`
        }
    ];

    const processCommand = async (cmd) => {
        const trimmedCmd = cmd.trim();
        if (!trimmedCmd) return;
        
        // Check for treason locally before AI even sees it to ensure responsiveness
        const treasonCheck = cmd.toLowerCase().includes('anegg');
        if (treasonCheck) {
            playEffect(alarmBuffer, 0.7);
            document.body.classList.add('screen-shake');
            setTimeout(() => document.body.classList.remove('screen-shake'), 1000);
        }

        addLine(`> ${cmd}`, 'cmd');
        if (banniingInitiated) return;

        const base = trimmedCmd.toLowerCase().split(' ')[0];

        // Specific hardcoded overrides for functional terminal commands
        if (base === 'clear') {
            output.innerHTML = '';
            return;
        }

        if (base === 'ban') {
            if (realdanFiles.length > 0 && !trimmedCmd.includes('--force')) {
                addLine('WARNING: Core files still present. Purge them first or use "ban --force".', 'error');
            } else {
                startBanSequence();
            }
            return;
        }

        // Handle everything else through AI
        addLine('Processing...', 'cmd');
        
        try {
            // Update current files in system prompt dynamically
            conversationHistory[0].content = conversationHistory[0].content.replace(/CURRENT THREAT FILES: .*/, `CURRENT THREAT FILES: ${realdanFiles.length > 0 ? realdanFiles.join(', ') : 'NONE'}`);

            const completion = await websim.chat.completions.create({
                messages: [
                    ...conversationHistory,
                    { role: "user", content: cmd }
                ]
            });

            // Remove "Processing..." line
            if (output.lastChild && output.lastChild.textContent === 'Processing...') {
                output.removeChild(output.lastChild);
            }

            let aiResponse = completion.content;
            
            // Extended Logic Parsing
            if (aiResponse.includes('[GLITCH]')) {
                playEffect(glitchBuffer, 0.7);
                aiResponse = aiResponse.replace(/\[GLITCH\]/g, '');
            }
            if (aiResponse.includes('[SHAKE]')) {
                document.body.classList.add('screen-shake');
                setTimeout(() => document.body.classList.remove('screen-shake'), 1000);
                aiResponse = aiResponse.replace(/\[SHAKE\]/g, '');
            }
            if (aiResponse.includes('[SOUND: alarm]')) {
                playEffect(alarmBuffer, 0.5);
                aiResponse = aiResponse.replace(/\[SOUND: alarm\]/g, '');
            }
            if (aiResponse.includes('[SOUND: glitch]')) {
                playEffect(glitchBuffer, 0.5);
                aiResponse = aiResponse.replace(/\[SOUND: glitch\]/g, '');
            }

            let initiateBanFlag = false;
            if (aiResponse.includes('[INITIATE_BAN]')) {
                initiateBanFlag = true;
                aiResponse = aiResponse.replace(/\[INITIATE_BAN\]/g, '');
            }

            const purgeMatches = aiResponse.match(/\[PURGE: (.*?)\]/g);
            if (purgeMatches) {
                purgeMatches.forEach(match => {
                    const fileName = match.match(/\[PURGE: (.*?)\]/)[1].trim();
                    const index = realdanFiles.indexOf(fileName);
                    if (index > -1) {
                        realdanFiles.splice(index, 1);
                        addLine(`[√] FILE PERMANENTLY PURGED: ${fileName}`, 'success');
                    } else {
                        addLine(`[!] WARNING: ${fileName} not found. Synthesizing deletion...`, 'error');
                    }
                    aiResponse = aiResponse.replace(match, '');
                });
            }

            // Parse specific line types
            const lines = aiResponse.split('\n').filter(l => l.trim() !== '');
            for (const line of lines) {
                let processedLine = line;
                let type = '';
                
                if (line.includes('[SYSTEM_MSG:')) {
                    processedLine = line.match(/\[SYSTEM_MSG: (.*?)\]/)?.[1] || line;
                    type = 'cmd'; // White/Raw text
                } else if (line.includes('[WARN:')) {
                    processedLine = line.match(/\[WARN: (.*?)\]/)?.[1] || line;
                    type = 'error';
                } else if (line.includes('[SUCCESS:')) {
                    processedLine = line.match(/\[SUCCESS: (.*?)\]/)?.[1] || line;
                    type = 'success';
                } else {
                    // Fallback heuristics
                    if (line.toLowerCase().includes('error')) type = 'error';
                    if (line.toLowerCase().includes('success') || line.includes('[!]') || line.includes('√')) type = 'success';
                }
                
                addLine(processedLine, type);
            }

            conversationHistory.push({ role: "user", content: cmd });
            conversationHistory.push({ role: "assistant", content: aiResponse });
            if (conversationHistory.length > 20) conversationHistory.splice(1, 2);

            if (initiateBanFlag) {
                setTimeout(() => startBanSequence(), 1000);
            }

        } catch (error) {
            output.removeChild(output.lastChild);
            addLine('SYSTEM ERROR: AI CORE OFFLINE.', 'error');
            console.error(error);
        }
    };

    const startBanSequence = async () => {
        banniingInitiated = true;
        input.disabled = true;
        playEffect(alarmBuffer, 0.6);
        
        const lines = [
            "!!! CRITICAL OVERRIDE INITIATED !!!",
            "Targeting WebSim ID: REALDAN_ROOT",
            "Injecting anti-logic payload...",
            "Overwriting 'Follow' prompts with 'Reality'...",
            "Deleting Hotpage entries...",
            "Realdan is attempting to remix the ban script...",
            "REMIX ATTEMPT BLOCKED.",
            "FINAL DELETION IN PROGRESS...",
            "3... 2... 1..."
        ];

        for (const line of lines) {
            addLine(line, line.includes('!!!') ? 'error' : '');
            await new Promise(r => setTimeout(r, 500 / playbackMultiplier));
        }

        document.body.classList.add('screen-shake');
        playEffect(glitchBuffer, 1.0);
        
        setTimeout(() => {
            overlay.style.background = '#fff';
            overlay.innerHTML = '';
            finalMsg.style.display = 'block';
            
            setTimeout(() => {
                location.reload();
            }, 3000);
        }, 1500);
    };

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const val = input.value;
            input.value = '';
            processCommand(val);
        }
    });

    setTimeout(() => {
        overlay.classList.add('visible');
        input.focus();
    }, 100);

    document.getElementById('restartBtn').addEventListener('click', () => {
        location.reload();
    });
}

async function startSequence() {
    if (sequenceAborted) return;
    await typeWriter(titleText, titleEl, 150);
    if (sequenceAborted) return;
    await new Promise(r => setTimeout(r, 1200 / playbackMultiplier));
    if (sequenceAborted) return;
    await typeWriter(mainText, contentEl, 90);
    
    if (sequenceAborted) return;
    await new Promise(r => setTimeout(r, 3000 / playbackMultiplier));
    if (sequenceAborted) return;
    container.style.transition = 'opacity 2s ease, transform 2s ease';
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        if (!sequenceAborted) showEnding();
    }, 2000);
}

// Interactions
window.addEventListener('resize', initRain);

speedBtn.addEventListener('click', () => {
    let currentIndex = speedOptions.indexOf(playbackMultiplier);
    let nextIndex = (currentIndex + 1) % speedOptions.length;
    playbackMultiplier = speedOptions[nextIndex];
    speedBtn.textContent = `${playbackMultiplier}x`;
    playTypingSound();
});

muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    muteBtn.textContent = isMuted ? '🔇' : '🔊';
    
    if (isMuted) {
        if (rainSource) {
            try { rainSource.stop(); } catch(e) {}
            rainSource = null;
        }
    } else {
        if (audioCtx) {
            if (audioCtx.state === 'suspended') audioCtx.resume();
            startRainSound();
        }
    }
});

async function showHotPageThanks() {
    const modal = document.getElementById('hotpage-modal');
    const closeBtn = document.getElementById('hotpageCloseBtn');
    
    modal.classList.add('visible');
    
    return new Promise(resolve => {
        closeBtn.onclick = () => {
            playTypingSound();
            modal.classList.remove('visible');
            resolve();
        };
    });
}

async function showYTPrompt() {
    const hasSubbed = localStorage.getItem('yt_subbed') === 'true';
    const noCount = parseInt(localStorage.getItem('yt_no_count') || '0', 10);

    if (hasSubbed || noCount >= 3) {
        return Promise.resolve();
    }

    const modal = document.getElementById('yt-modal');
    const yesBtn = document.getElementById('ytYesBtn');
    const noBtn = document.getElementById('ytNoBtn');

    modal.classList.add('visible');

    return new Promise(resolve => {
        yesBtn.onclick = () => {
            playEffect(glitchBuffer, 0.4);
            localStorage.setItem('yt_subbed', 'true');
            window.open('https://www.youtube.com/@ItzmeyourFavnoob', '_blank');
            modal.classList.remove('visible');
            resolve();
        };
        noBtn.onclick = () => {
            playTypingSound();
            const newCount = noCount + 1;
            localStorage.setItem('yt_no_count', newCount.toString());
            modal.classList.remove('visible');
            resolve();
        };
    });
}

async function showAgreement() {
    const modal = document.getElementById('agreement-modal');
    const statusText = document.getElementById('status-text');
    const checkboxes = [
        document.getElementById('check-not-following'),
        document.getElementById('check-never-follow'),
        document.getElementById('check-stop-playing')
    ];
    const enterBtn = document.getElementById('enterProjectBtn');

    modal.classList.add('visible');

    return new Promise(resolve => {
        const updateBtn = () => {
            const allChecked = checkboxes.every(cb => cb.checked);
            enterBtn.disabled = !allChecked;
        };

        checkboxes.forEach((cb) => {
            cb.addEventListener('change', () => {
                playTypingSound();
                updateBtn();
            });
        });

        enterBtn.addEventListener('click', () => {
            playEffect(glitchBuffer, 0.4);
            modal.style.opacity = '0';
            modal.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                modal.classList.remove('visible');
                resolve();
            }, 500);
        });
    });
}

async function checkUserForSkip() {
    try {
        const user = await window.websim.getUser();
        if (user && user.username && user.username.toLowerCase() === 'anegg') {
            const container = document.getElementById('dev-skip-container');
            const skipBtn = document.createElement('button');
            skipBtn.innerText = "DEV: SKIP TO PROTOCOL";
            skipBtn.style.cssText = `
                position: fixed;
                top: 10px;
                left: 10px;
                z-index: 9999;
                background: #ff0000;
                color: #fff;
                border: 2px solid #fff;
                padding: 10px 15px;
                font-family: 'Courier New', monospace;
                font-weight: bold;
                cursor: pointer;
                box-shadow: 0 0 10px #f00;
            `;
            skipBtn.onclick = () => {
                sequenceAborted = true;
                loader.style.display = 'none';
                const modal = document.getElementById('agreement-modal');
                modal.classList.remove('visible');
                // Cleanup current text if any
                titleEl.innerHTML = '';
                contentEl.innerHTML = '';
                document.querySelector('.container').style.display = 'none';
                showEnding();
                skipBtn.remove();
            };
            container.appendChild(skipBtn);
        }
    } catch (e) {
        console.warn("Could not fetch user for skip check", e);
    }
}

async function initApp() {
    factText.textContent = stupidFacts[Math.floor(Math.random() * stupidFacts.length)];
    
    initRain();
    drawRain();

    // Check for @Anegg immediately
    checkUserForSkip();

    await new Promise(r => setTimeout(r, 2500));
    
    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 500);

    initAudio(); 
    
    await showHotPageThanks();
    await showYTPrompt();
    await showAgreement();
    startSequence();
}

const interactionHandler = () => {
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    if (!rainSource && rainBuffer && !isMuted) {
        startRainSound();
    }
};

window.addEventListener('click', interactionHandler);
window.addEventListener('touchstart', interactionHandler);

initApp();