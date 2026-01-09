Cesium.Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIzOGE3ZTlhNy1jMDA1LTQ2ZmYtODhlZC0wNjg4M2E2Nzc2YzIiLCJpZCI6Mzc0NjE2LCJpYXQiOjE3Njc0NjI1MjJ9.uHVJVFLiBXJGmvbXXtYaN6nVAWUwZ7oueV4ZII6QkKo";

const viewer = new Cesium.Viewer("cesiumContainer", {
    terrain: Cesium.Terrain.fromWorldTerrain(),
    timeline: false,
    animation: false,
    shouldAnimate: true,
    shadows: true
});

Cesium.createOsmBuildingsAsync().then(t => viewer.scene.primitives.add(t));

const style = document.createElement("style");
style.innerHTML = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@300;400;500&display=swap');

:root {
    --cyber-blue: #00ffff;
    --cyber-pink: #ff0066;
    --cyber-purple: #9d00ff;
    --dark-bg: rgba(0, 10, 20, 0.85);
    --glass-bg: rgba(20, 30, 40, 0.6);
    --warning-red: #ff3333;
    --safe-green: #33ff77;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Orbitron', monospace;
    overflow: hidden;
    background: #000;
}

.ui-panel {
    position: absolute;
    backdrop-filter: blur(20px) saturate(180%);
    background: var(--glass-bg);
    border: 1px solid rgba(0, 255, 255, 0.2);
    border-radius: 12px;
    color: #e8ffff;
    font-family: "Orbitron", monospace;
    box-shadow: 0 8px 32px rgba(0, 255, 255, 0.15),
                inset 0 1px 0 rgba(255, 255, 255, 0.1);
    transition: all 0.3s ease;
}

.ui-panel:hover {
    border-color: rgba(0, 255, 255, 0.4);
    box-shadow: 0 12px 40px rgba(0, 255, 255, 0.25);
}

/* ===== MAIN HUD ===== */
#hud {
    top: 20px;
    left: 20px;
    padding: 20px;
    min-width: 280px;
    background: linear-gradient(145deg, rgba(0,20,40,0.9), rgba(0,10,30,0.8));
    border-left: 4px solid var(--cyber-blue);
}

.hud-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
    padding: 4px 0;
    border-bottom: 1px solid rgba(0, 255, 255, 0.1);
}

.hud-label {
    font-size: 13px;
    color: #aaffff;
    opacity: 0.8;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.hud-value {
    font-weight: 700;
    font-size: 16px;
    color: var(--cyber-blue);
    text-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
}

.hud-unit {
    font-size: 11px;
    color: #88aaaa;
    margin-left: 2px;
}

.hud-warning {
    color: var(--warning-red) !important;
    animation: pulse 1s infinite;
}

@keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.6; }
}

/* ===== ARTIFICIAL HORIZON ===== */
#artificialHorizon {
    top: 20px;
    left: 320px;
    width: 180px;
    height: 180px;
    border-radius: 50%;
    overflow: hidden;
    background: linear-gradient(to bottom, #0066cc, #66ccff);
    border: 3px solid rgba(255, 255, 255, 0.2);
}

.horizon-line {
    position: absolute;
    width: 100%;
    height: 2px;
    background: rgba(255, 255, 255, 0.8);
    top: 50%;
    transform: translateY(-50%);
}

.horizon-pitch {
    position: absolute;
    width: 60%;
    height: 2px;
    background: #ff0066;
    top: 50%;
    left: 20%;
    transform-origin: center;
}

.horizon-roll {
    position: absolute;
    width: 100%;
    height: 100%;
    transform-origin: center;
}

.horizon-center {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 6px;
    height: 6px;
    background: #ff0066;
    border-radius: 50%;
    border: 2px solid white;
}

/* ===== COMPASS ===== */
#compass {
    top: 20px;
    right: 240px;
    width: 200px;
    height: 60px;
    border-radius: 30px;
    background: rgba(0, 0, 0, 0.7);
    overflow: hidden;
}

.compass-tape {
    position: absolute;
    height: 100%;
    display: flex;
    align-items: center;
    transition: transform 0.1s linear;
}

.compass-mark {
    width: 40px;
    text-align: center;
    font-size: 12px;
    color: #88aaaa;
    font-weight: 600;
}

.compass-mark.active {
    color: var(--cyber-blue);
    font-size: 14px;
    font-weight: 700;
}

.compass-center {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 3px;
    height: 70%;
    background: var(--cyber-pink);
}

/* ===== ENGINE INDICATORS ===== */
#enginePanel {
    bottom: 20px;
    right: 20px;
    width: 300px;
    padding: 15px;
    background: linear-gradient(145deg, rgba(40, 0, 0, 0.9), rgba(20, 0, 0, 0.8));
    border-left: 4px solid var(--warning-red);
}

.engine-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
}

.engine-gauge {
    width: 100%;
    height: 20px;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 10px;
    overflow: hidden;
    margin-top: 4px;
}

.gauge-fill {
    height: 100%;
    background: linear-gradient(90deg, #00ff00, #ffff00, #ff0000);
    width: 75%;
    transition: width 0.3s ease;
}

/* ===== GPS NAVIGATION ===== */
#gpsPanel {
    bottom: 250px;
    left: 20px;
    width: 300px;
    height: 150px;
    padding: 15px;
    background: rgba(0, 20, 40, 0.9);
    border-left: 4px solid var(--cyber-pink);
}

.gps-line {
    position: absolute;
    top: 50%;
    left: 0;
    width: 100%;
    height: 2px;
    background: rgba(0, 255, 255, 0.3);
    transform: translateY(-50%);
}

.gps-indicator {
    position: absolute;
    width: 10px;
    height: 10px;
    background: var(--cyber-pink);
    border-radius: 50%;
    transform: translate(-50%, -50%);
}

.gps-text {
    position: absolute;
    bottom: 10px;
    left: 10px;
    font-size: 11px;
    color: #88aaaa;
}

/* ===== CONTROLS PANEL ===== */
#controls {
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    padding: 15px 25px;
    font-size: 13px;
    background: rgba(0, 30, 60, 0.9);
    display: flex;
    gap: 20px;
}

.control-group {
    display: flex;
    align-items: center;
    gap: 8px;
}

.key {
    background: rgba(0, 0, 0, 0.7);
    padding: 4px 10px;
    border-radius: 4px;
    border: 1px solid rgba(0, 255, 255, 0.3);
    font-weight: 600;
    min-width: 30px;
    text-align: center;
}

/* ===== RETRY BUTTON ===== */
#retryBtn {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-family: "Orbitron", monospace;
    font-size: 42px;
    padding: 28px 70px;
    border-radius: 20px;
    border: 2px solid var(--cyber-blue);
    background: radial-gradient(circle at top, var(--cyber-blue), #004);
    color: #001;
    cursor: pointer;
    box-shadow: 0 0 60px rgba(0, 255, 255, 0.6);
    transition: all 0.3s ease;
}

#retryBtn:hover {
    transform: translate(-50%, -50%) scale(1.05);
    box-shadow: 0 0 80px rgba(0, 255, 255, 0.8);
}

/* ===== LOCATION OVERLAY ===== */
#locationOverlay {
    position: fixed;
    inset: 0;
    background: radial-gradient(circle at center, rgba(0,0,0,0.95), #000);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    backdrop-filter: blur(10px);
}

#locationCard {
    width: 500px;
    padding: 40px;
    text-align: center;
    background: linear-gradient(145deg, rgba(0,30,60,0.95), rgba(0,15,30,0.9));
    border: 2px solid rgba(0, 255, 255, 0.3);
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0, 255, 255, 0.2);
}

#locationCard h1 {
    margin-bottom: 15px;
    font-size: 32px;
    color: var(--cyber-blue);
    text-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
}

#locationCard p {
    opacity: 0.8;
    margin-bottom: 30px;
    font-size: 16px;
    color: #aaffff;
}

#locationInput {
    width: 100%;
    padding: 16px;
    font-size: 18px;
    border-radius: 12px;
    border: 2px solid rgba(0, 255, 255, 0.3);
    outline: none;
    text-align: center;
    font-family: "Orbitron", monospace;
    background: rgba(0, 0, 0, 0.7);
    color: var(--cyber-blue);
    margin-bottom: 10px;
    transition: all 0.3s ease;
}

#locationInput:focus {
    border-color: var(--cyber-blue);
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.3);
}

#startFlight {
    margin-top: 20px;
    padding: 16px;
    width: 100%;
    font-size: 20px;
    border-radius: 12px;
    border: 2px solid var(--cyber-blue);
    background: linear-gradient(135deg, var(--cyber-blue), #036);
    color: #002;
    cursor: pointer;
    font-weight: 700;
    letter-spacing: 1px;
    transition: all 0.3s ease;
}

#startFlight:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(0, 255, 255, 0.4);
}

/* ===== MINI-MAP ===== */
#miniMapContainer {
    position: absolute;
    top: 20px;
    right: 20px;
    width: 220px;
    height: 220px;
    border-radius: 16px;
    overflow: hidden;
    z-index: 100;
    backdrop-filter: blur(14px);
    background: linear-gradient(135deg, rgba(0,0,0,0.8), rgba(20,20,20,0.5));
    border: 2px solid rgba(255,255,255,0.15);
    box-shadow: 0 0 40px rgba(0,255,255,0.15);
}

#miniMap {
    width: 100%;
    height: 100%;
}

.mini-map-overlay {
    position: absolute;
    pointer-events: none;
    z-index: 101;
}

#miniMapCrosshair {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 20px;
    height: 20px;
    border: 3px solid var(--cyber-pink);
    border-radius: 50%;
    box-shadow: 0 0 10px rgba(255, 0, 102, 0.5);
}

#miniMapHeading {
    top: 10px;
    left: 10px;
    font-family: "Orbitron", monospace;
    font-size: 12px;
    color: var(--cyber-blue);
    background: rgba(0,0,0,0.7);
    padding: 5px 10px;
    border-radius: 6px;
    border: 1px solid rgba(0, 255, 255, 0.3);
}

.mini-map-label {
    position: absolute;
    bottom: -25px;
    left: 50%;
    transform: translateX(-50%);
    font-family: "Orbitron", monospace;
    font-size: 12px;
    color: var(--cyber-blue);
    white-space: nowrap;
    background: rgba(0,0,0,0.7);
    padding: 3px 10px;
    border-radius: 4px;
}

/* ===== CAMERA HINT ===== */
#cameraHint {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-family: "Orbitron", monospace;
    color: var(--cyber-blue);
    background: rgba(0,0,0,0.85);
    padding: 20px 30px;
    border-radius: 12px;
    border: 2px solid rgba(0,255,255,0.4);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.5s;
    z-index: 1000;
    text-align: center;
    backdrop-filter: blur(10px);
    box-shadow: 0 10px 40px rgba(0, 255, 255, 0.2);
    max-width: 400px;
}

/* ===== POINTS OF INTEREST PANEL ===== */
#poiPanel {
    position: absolute;
    top: 400px;
    left: 20px;
    width: 320px;
    max-height: 250px;
    overflow-y: auto;
    padding: 15px;
    background: rgba(0, 20, 40, 0.9);
    border-radius: 12px;
    border-left: 4px solid var(--cyber-purple);
}

.poi-title {
    font-size: 14px;
    color: var(--cyber-purple);
    margin-bottom: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.poi-item {
    padding: 8px;
    margin-bottom: 6px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s ease;
    border: 1px solid transparent;
}

.poi-item:hover {
    background: rgba(0, 100, 200, 0.3);
    border-color: rgba(0, 255, 255, 0.3);
    transform: translateX(5px);
}

.poi-name {
    font-size: 12px;
    color: #88aaaa;
    font-weight: 600;
}

.poi-distance {
    font-size: 10px;
    color: #668888;
    margin-top: 2px;
}

/* ===== WEATHER INDICATOR ===== */
#weatherIndicator {
    position: absolute;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    padding: 10px 20px;
    background: rgba(0, 30, 60, 0.9);
    border-radius: 8px;
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 12px;
}

.weather-icon {
    font-size: 18px;
}

/* ===== FLIGHT PATH TRAIL ===== */
.flight-trail {
    position: absolute;
    pointer-events: none;
    z-index: 50;
}

/* ===== DAMAGE INDICATOR ===== */
#damageIndicator {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 100%;
    pointer-events: none;
    opacity: 0;
    z-index: 999;
    background: radial-gradient(circle, rgba(255,0,0,0.1) 0%, transparent 70%);
    transition: opacity 0.3s ease;
}

/* ===== STALL WARNING ===== */
#stallWarning {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 48px;
    color: var(--warning-red);
    font-weight: 700;
    text-shadow: 0 0 30px rgba(255, 0, 0, 0.7);
    opacity: 0;
    pointer-events: none;
    z-index: 998;
}

.stall-flash {
    animation: warningFlash 0.5s infinite;
}

@keyframes warningFlash {
    0%, 100% { opacity: 0.8; }
    50% { opacity: 0.3; }
}

/* ===== GEAR & FLAPS INDICATORS ===== */
.gear-flaps-container {
    position: absolute;
    bottom: 250px;
    right: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 150px;
}

#gearIndicator {
    padding: 10px 15px;
    background: rgba(0, 0, 0, 0.7);
    border-radius: 8px;
    font-size: 12px;
    color: var(--safe-green);
    border: 2px solid var(--safe-green);
    text-align: center;
}

#flapIndicator {
    padding: 10px 15px;
    background: rgba(0, 0, 0, 0.7);
    border-radius: 8px;
    font-size: 12px;
    color: #ffff00;
    border: 2px solid #ffff00;
    text-align: center;
}

/* ===== AUTO-PILOT INDICATOR ===== */
#autopilotIndicator {
    position: absolute;
    top: 60px;
    left: 50%;
    transform: translateX(-50%);
    padding: 8px 16px;
    background: rgba(0, 100, 0, 0.8);
    border-radius: 6px;
    font-size: 12px;
    color: var(--safe-green);
    opacity: 0;
}

/* ===== NEW ADDITIONS STYLING ===== */
/* Voice Indicator */
#voiceIndicator {
    z-index: 1001;
}

/* Record Indicator */
#recordIndicator {
    z-index: 1001;
    animation: pulse 1s infinite;
}

/* ===== SCROLLBAR STYLING ===== */
::-webkit-scrollbar {
    width: 6px;
}

::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.3);
    border-radius: 3px;
}

::-webkit-scrollbar-thumb {
    background: var(--cyber-blue);
    border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
    background: #00cccc;
}
`;
document.head.appendChild(style);

// ========== UI ELEMENTS CREATION ==========

// Main HUD
const hud = document.createElement("div");
hud.id = "hud";
hud.className = "ui-panel";
hud.innerHTML = `
<div class="hud-row">
    <span class="hud-label">Speed</span>
    <span><span id="spd" class="hud-value">0</span><span class="hud-unit">m/s</span></span>
</div>
<div class="hud-row">
    <span class="hud-label">Altitude</span>
    <span><span id="alt" class="hud-value">0</span><span class="hud-unit">m</span></span>
</div>
<div class="hud-row">
    <span class="hud-label">Heading</span>
    <span><span id="headingValue" class="hud-value">000°</span></span>
</div>
<div class="hud-row">
    <span class="hud-label">Vertical Speed</span>
    <span><span id="vspeed" class="hud-value">0</span><span class="hud-unit">m/s</span></span>
</div>
<div class="hud-row">
    <span class="hud-label">G-Force</span>
    <span><span id="gforce" class="hud-value">1.0</span><span class="hud-unit">G</span></span>
</div>
<div class="hud-row">
    <span class="hud-label">Fuel</span>
    <span><span id="fuel" class="hud-value">100</span><span class="hud-unit">%</span></span>
</div>
<div class="hud-row">
    <span class="hud-label">Distance</span>
    <span><span id="distance" class="hud-value">0</span><span class="hud-unit">km</span></span>
</div>
`;
document.body.appendChild(hud);

// Artificial Horizon
const horizon = document.createElement("div");
horizon.id = "artificialHorizon";
horizon.className = "ui-panel";
horizon.innerHTML = `
<div class="horizon-line"></div>
<div class="horizon-pitch"></div>
<div class="horizon-roll"></div>
<div class="horizon-center"></div>
`;
document.body.appendChild(horizon);

// Compass
const compass = document.createElement("div");
compass.id = "compass";
compass.className = "ui-panel";
compass.innerHTML = `
<div class="compass-tape" id="compassTape"></div>
<div class="compass-center"></div>
`;
document.body.appendChild(compass);

// Engine Panel
const enginePanel = document.createElement("div");
enginePanel.id = "enginePanel";
enginePanel.className = "ui-panel";
enginePanel.innerHTML = `
<div class="hud-row">
    <span class="hud-label">Engine 1</span>
    <span id="engine1Temp" class="hud-value">100°C</span>
</div>
<div class="engine-gauge"><div class="gauge-fill" id="engine1Power"></div></div>
<div class="hud-row">
    <span class="hud-label">Engine 2</span>
    <span id="engine2Temp" class="hud-value">100°C</span>
</div>
<div class="engine-gauge"><div class="gauge-fill" id="engine2Power"></div></div>
<div class="hud-row">
    <span class="hud-label">Oil Pressure</span>
    <span id="oilPressure" class="hud-value">45</span><span class="hud-unit">psi</span>
</div>
`;
document.body.appendChild(enginePanel);

// GPS Navigation
const gpsPanel = document.createElement("div");
gpsPanel.id = "gpsPanel";
gpsPanel.className = "ui-panel";
gpsPanel.innerHTML = `
<div class="gps-line"></div>
<div class="gps-indicator" id="gpsIndicator"></div>
<div class="gps-text" id="gpsText">GPS: ACTIVE</div>
`;
document.body.appendChild(gpsPanel);

// Controls Panel
const controls = document.createElement("div");
controls.id = "controls";
controls.className = "ui-panel";
controls.innerHTML = `
<div class="control-group">
    <span class="key">W</span><span class="key">S</span>
    <span>Pitch</span>
</div>
<div class="control-group">
    <span class="key">A</span><span class="key">D</span>
    <span>Turn</span>
</div>
<div class="control-group">
    <span class="key">+</span><span class="key">-</span>
    <span>Speed</span>
</div>
<div class="control-group">
    <span class="key">G</span>
    <span>Gear</span>
</div>
<div class="control-group">
    <span class="key">F</span>
    <span>Flaps</span>
</div>
<div class="control-group">
    <span class="key">P</span>
    <span>Autopilot</span>
</div>
<div class="control-group">
    <span class="key">N</span>
    <span>Day/Night</span>
</div>
<div class="control-group">
    <span class="key">B</span>
    <span>Afterburner</span>
</div>
<div class="control-group">
    <span class="key">C</span>
    <span>Screenshot</span>
</div>
<div class="control-group">
    <span class="key">R</span>
    <span>Record</span>
</div>
<div class="control-group">
    <span class="key">V</span>
    <span>Voice</span>
</div>
`;
document.body.appendChild(controls);

// Points of Interest Panel
const poiPanel = document.createElement("div");
poiPanel.id = "poiPanel";
poiPanel.className = "ui-panel";
poiPanel.innerHTML = `
<div class="poi-title">Points of Interest</div>
<div id="poiList"></div>
`;
document.body.appendChild(poiPanel);

// Weather Indicator
const weatherIndicator = document.createElement("div");
weatherIndicator.id = "weatherIndicator";
weatherIndicator.className = "ui-panel";
weatherIndicator.innerHTML = `
<span class="weather-icon">☀️</span>
<span id="weatherText">Clear Sky • 25°C</span>
`;
document.body.appendChild(weatherIndicator);

// Gear & Flaps Container
const gearFlapsContainer = document.createElement("div");
gearFlapsContainer.className = "gear-flaps-container";

// Landing Gear Indicator
const gearIndicator = document.createElement("div");
gearIndicator.id = "gearIndicator";
gearIndicator.innerHTML = "GEAR: DOWN";
gearFlapsContainer.appendChild(gearIndicator);

// Flap Indicator
const flapIndicator = document.createElement("div");
flapIndicator.id = "flapIndicator";
flapIndicator.innerHTML = "FLAPS: 0%";
gearFlapsContainer.appendChild(flapIndicator);

document.body.appendChild(gearFlapsContainer);

// Autopilot Indicator
const autopilotIndicator = document.createElement("div");
autopilotIndicator.id = "autopilotIndicator";
autopilotIndicator.innerHTML = "AUTOPILOT: ENGAGED";
document.body.appendChild(autopilotIndicator);

// Damage Indicator
const damageIndicator = document.createElement("div");
damageIndicator.id = "damageIndicator";
document.body.appendChild(damageIndicator);

// Stall Warning
const stallWarning = document.createElement("div");
stallWarning.id = "stallWarning";
stallWarning.innerHTML = "STALL!";
document.body.appendChild(stallWarning);

// ===== EXISTING UI ELEMENTS =====

const retryButton = document.createElement("button");
retryButton.id = "retryBtn";
retryButton.innerText = "RETRY";
retryButton.style.display = "none";
document.body.appendChild(retryButton);

const overlay = document.createElement("div");
overlay.id = "locationOverlay";
overlay.innerHTML = `
<div id="locationCard" class="ui-panel">
    <h1>🌍 Flight Simulator 3D</h1>
    <p>Enter any city, airport, or landmark worldwide</p>
    <input id="locationInput" placeholder="e.g., Tokyo, Mount Everest, JFK Airport" />
    <button id="startFlight">Start Flight</button>
</div>
`;
document.body.appendChild(overlay);

const miniMapContainer = document.createElement("div");
miniMapContainer.id = "miniMapContainer";
miniMapContainer.innerHTML = `
<div id="miniMap"></div>
<div id="miniMapCrosshair" class="mini-map-overlay"></div>
<div id="miniMapHeading" class="mini-map-overlay">HDG: 000°</div>
<div class="mini-map-label">MINI-MAP</div>
`;
document.body.appendChild(miniMapContainer);

const cameraHint = document.createElement("div");
cameraHint.id = "cameraHint";
cameraHint.innerHTML = "Camera follows the plane<br>Use W A S D keys for controls<br>G - Gear, F - Flaps, P - Autopilot<br>N - Day/Night, B - Afterburner, C - Screenshot, R - Record, V - Voice";
document.body.appendChild(cameraHint);

// ========== SYSTEM VARIABLES ==========

// Flight Systems
let airplanePosition;
let heading = 0, pitch = 0, roll = 0;
let speed = 120;
let lastSpeed = 120;
let crashed = false;
let chosenPlace = "Chennai";
let verticalSpeed = 0;
let lastAltitude = 0;
let gForce = 1.0;
let fuel = 100;
let totalDistance = 0;
let lastPosition = null;
let gearDown = true;
let flapPosition = 0;
let autopilotEngaged = false;
let engine1Temp = 100;
let engine2Temp = 100;
let oilPressure = 45;
let stallWarningActive = false;
let damageLevel = 0;

// New Additions Variables
let isNightMode = false;
let currentTimeMultiplier = 1.0;
let afterburnerActive = false;
let voiceRecognitionActive = false;

// Recording System
let mediaRecorder = null;
let recordedChunks = [];
let isRecording = false;
let recordStartTime = 0;
let recordIndicator = null;

// Points of Interest
const pointsOfInterest = [
    { name: "Mount Everest", lat: 27.9881, lon: 86.9250, type: "mountain" },
    { name: "Eiffel Tower", lat: 48.8584, lon: 2.2945, type: "landmark" },
    { name: "Statue of Liberty", lat: 40.6892, lon: -74.0445, type: "landmark" },
    { name: "Great Wall", lat: 40.4319, lon: 116.5704, type: "landmark" },
    { name: "Grand Canyon", lat: 36.1069, lon: -112.1129, type: "natural" },
    { name: "Sydney Opera", lat: -33.8568, lon: 151.2153, type: "landmark" },
    { name: "Mount Fuji", lat: 35.3606, lon: 138.7274, type: "mountain" },
    { name: "Niagara Falls", lat: 43.0799, lon: -79.0747, type: "natural" },
    { name: "Burj Khalifa", lat: 25.1972, lon: 55.2744, type: "landmark" },
    { name: "Pyramids of Giza", lat: 29.9792, lon: 31.1342, type: "landmark" }
];

// POI Entities
let poiEntities = [];

// Flight Systems Constants
const maxSpeed = 600, minSpeed = 20;
const cruiseSpeed = 150;
const turnRate = Cesium.Math.toRadians(45);
const pitchRate = Cesium.Math.toRadians(25);
const rollRate = Cesium.Math.toRadians(60);
const gravity = 9.81;
const liftFactor = 0.5;
const maxBank = Cesium.Math.toRadians(35);
const maxPitchUp = Cesium.Math.toRadians(45);
const maxPitchDown = Cesium.Math.toRadians(-30);
const autoLevelRate = Cesium.Math.toRadians(8);
const stallAngle = Cesium.Math.toRadians(15);

// Weather System
let currentWeather = "clear";
let temperature = 25;
let windSpeed = 0;
let windDirection = 0;

// Visual Effects
let contrailPoints = [];
let wingVapor = false;
let engineFire = false;

// ========== CESIUM SETUP ==========

// Create mini-map viewer
const miniMapViewer = new Cesium.Viewer("miniMap", {
    timeline: false,
    animation: false,
    baseLayerPicker: false,
    geocoder: false,
    homeButton: false,
    sceneModePicker: false,
    navigationHelpButton: false,
    fullscreenButton: false,
    infoBox: false,
    selectionIndicator: false
});

// Configure mini-map
miniMapViewer.scene.backgroundColor = Cesium.Color.TRANSPARENT;
miniMapViewer.scene.globe.baseColor = Cesium.Color.BLACK.withAlpha(0.7);
miniMapViewer.scene.globe.enableLighting = false;
miniMapViewer.scene.sun.show = false;
miniMapViewer.scene.moon.show = false;
miniMapViewer.scene.skyBox.show = false;
miniMapViewer.scene.skyAtmosphere.show = false;
miniMapViewer.scene.fog.enabled = false;

// Set fixed camera for mini-map
miniMapViewer.scene.screenSpaceCameraController.enableRotate = false;
miniMapViewer.scene.screenSpaceCameraController.enableTilt = false;
miniMapViewer.scene.screenSpaceCameraController.enableZoom = false;
miniMapViewer.scene.screenSpaceCameraController.enableTranslate = false;
miniMapViewer.scene.screenSpaceCameraController.enableLook = false;

// Add airplane marker to mini-map
const miniMapAirplane = miniMapViewer.entities.add({
    position: new Cesium.ConstantPositionProperty(new Cesium.Cartesian3()),
    billboard: {
        image: 'data:image/svg+xml;base64,' + btoa(`
            <svg width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="8" fill="#ff0066" opacity="0.9"/>
                <path d="M12,4 L12,20 M4,12 L20,12" stroke="white" stroke-width="2"/>
                <polygon points="12,4 8,8 16,8" fill="#00ffff"/>
                <polygon points="12,20 8,16 16,16" fill="#00ffff"/>
            </svg>
        `),
        scale: 1.2,
        verticalOrigin: Cesium.VerticalOrigin.CENTER,
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER
    }
});

// ========== VISUAL EFFECTS ==========

// Enhanced Atmospheric Effects
viewer.scene.skyAtmosphere.show = true;
viewer.scene.skyAtmosphere.hueShift = -0.5;
viewer.scene.skyAtmosphere.saturationShift = 0.3;
viewer.scene.globe.enableLighting = true;
viewer.scene.globe.atmosphereBrightnessShift = 0.4;

// Advanced Fog
viewer.scene.fog.enabled = true;
viewer.scene.fog.density = 0.00003;
viewer.scene.fog.minimumBrightness = 0.05;

// Water Effects
viewer.scene.globe.baseColor = Cesium.Color.fromBytes(0, 100, 200, 100);

// Lens Flare Effect
viewer.scene.sunBloom = true;

// Contrail Entity (thinner and less visible)
const contrailEntity = viewer.entities.add({
    polyline: {
        positions: new Cesium.CallbackProperty(() => contrailPoints, false),
        width: new Cesium.CallbackProperty(() => {
            return Math.min(2, speed / 150);
        }, false),
        material: new Cesium.PolylineGlowMaterialProperty({
            glowPower: 0.1,
            color: Cesium.Color.WHITE.withAlpha(0.3)
        })
    }
});

// ========== NEW ADDITIONS FUNCTIONS ==========

// Night Mode & Day/Night Cycle
function toggleDayNight() {
    isNightMode = !isNightMode;
    if (isNightMode) {
        viewer.scene.globe.enableLighting = false;
        viewer.scene.sun.show = false;
        viewer.scene.moon.show = true;
        viewer.scene.skyBox.show = false;
        viewer.scene.skyAtmosphere.show = false;
        // Add stars
        viewer.scene.skyBox = new Cesium.SkyBox({
            sources: {
                positiveX: 'https://raw.githubusercontent.com/CesiumGS/cesium/main/Apps/SampleData/stars/TychoSkymapII.t3_08192x04096_80_px.jpg',
                negativeX: 'https://raw.githubusercontent.com/CesiumGS/cesium/main/Apps/SampleData/stars/TychoSkymapII.t3_08192x04096_80_mx.jpg',
                positiveY: 'https://raw.githubusercontent.com/CesiumGS/cesium/main/Apps/SampleData/stars/TychoSkymapII.t3_08192x04096_80_py.jpg',
                negativeY: 'https://raw.githubusercontent.com/CesiumGS/cesium/main/Apps/SampleData/stars/TychoSkymapII.t3_08192x04096_80_my.jpg',
                positiveZ: 'https://raw.githubusercontent.com/CesiumGS/cesium/main/Apps/SampleData/stars/TychoSkymapII.t3_08192x04096_80_pz.jpg',
                negativeZ: 'https://raw.githubusercontent.com/CesiumGS/cesium/main/Apps/SampleData/stars/TychoSkymapII.t3_08192x04096_80_mz.jpg'
            }
        });
    } else {
        viewer.scene.globe.enableLighting = true;
        viewer.scene.sun.show = true;
        viewer.scene.moon.show = false;
        viewer.scene.skyBox.show = true;
        viewer.scene.skyAtmosphere.show = true;
    }
}

// Afterburner Effect
function createAfterburnerEffect() {
    if (afterburnerActive && airplanePosition && speed > 300) {
        const hpr = new Cesium.HeadingPitchRoll(heading, pitch, roll);
        const transform = Cesium.Transforms.headingPitchRollToFixedFrame(airplanePosition, hpr);

        // Create multiple exhaust particles for afterburner
        for (let i = 0; i < 3; i++) {
            const exhaustPos = Cesium.Matrix4.multiplyByPoint(
                transform,
                new Cesium.Cartesian3(-15 - (i * 5), 0, 0),
                new Cesium.Cartesian3()
            );

            const color = i === 0 ? '#FF4500' : i === 1 ? '#FFA500' : '#FFFF00';

            viewer.entities.add({
                position: exhaustPos,
                billboard: {
                    image: 'data:image/svg+xml;base64,' + btoa(`
                        <svg width="15" height="15" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="7.5" cy="7.5" r="7.5" fill="${color}" opacity="0.6"/>
                        </svg>
                    `),
                    scale: (speed / 200) * (1 - i * 0.3)
                }
            });
        }
    }
}

// Voice Command System
function initVoiceCommands() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.continuous = true;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onresult = function(event) {
            const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase();
            console.log("Voice command:", transcript);

            // Process commands
            if (transcript.includes('increase speed') || transcript.includes('faster')) {
                speed = Math.min(maxSpeed, speed + 50);
            } else if (transcript.includes('decrease speed') || transcript.includes('slower')) {
                speed = Math.max(minSpeed, speed - 50);
            } else if (transcript.includes('turn left')) {
                roll -= Cesium.Math.toRadians(15);
            } else if (transcript.includes('turn right')) {
                roll += Cesium.Math.toRadians(15);
            } else if (transcript.includes('climb') || transcript.includes('go up')) {
                pitch += Cesium.Math.toRadians(10);
            } else if (transcript.includes('descend') || transcript.includes('go down')) {
                pitch -= Cesium.Math.toRadians(10);
            } else if (transcript.includes('gear down')) {
                gearDown = true;
                updateGear();
            } else if (transcript.includes('gear up')) {
                gearDown = false;
                updateGear();
            } else if (transcript.includes('autopilot')) {
                autopilotEngaged = !autopilotEngaged;
                autopilotIndicator.style.opacity = autopilotEngaged ? '1' : '0';
            } else if (transcript.includes('night mode') || transcript.includes('dark mode')) {
                toggleDayNight();
            } else if (transcript.includes('afterburner')) {
                afterburnerActive = !afterburnerActive;
            }

            // Show voice feedback
            cameraHint.innerHTML = `Voice command: ${transcript}`;
            cameraHint.style.opacity = '1';
            setTimeout(() => {
                cameraHint.style.opacity = '0';
            }, 2000);
        };

        recognition.start();
        voiceRecognitionActive = true;

        // Voice command status indicator
        const voiceIndicator = document.createElement("div");
        voiceIndicator.id = "voiceIndicator";
        voiceIndicator.innerHTML = "🎤 VOICE ACTIVE";
        voiceIndicator.style.position = "absolute";
        voiceIndicator.style.bottom = "80px";
        voiceIndicator.style.left = "50%";
        voiceIndicator.style.transform = "translateX(-50%)";
        voiceIndicator.style.padding = "8px 16px";
        voiceIndicator.style.background = "rgba(0, 100, 0, 0.8)";
        voiceIndicator.style.borderRadius = "6px";
        voiceIndicator.style.fontSize = "12px";
        voiceIndicator.style.color = "var(--safe-green)";
        voiceIndicator.style.opacity = "0.7";
        document.body.appendChild(voiceIndicator);
    }
}

// ========== FIXED RECORDING SYSTEM ==========

// Screen Capture (Works fine)
function captureScreenshot() {
    viewer.render();
    const canvas = viewer.scene.canvas;
    const image = canvas.toDataURL("image/png");

    // Create download link
    const link = document.createElement('a');
    link.download = `flight-sim-${Date.now()}.png`;
    link.href = image;
    link.click();

    // Show feedback
    cameraHint.innerHTML = "Screenshot saved!";
    cameraHint.style.color = "var(--cyber-blue)";
    cameraHint.style.opacity = '1';
    setTimeout(() => {
        cameraHint.style.opacity = '0';
    }, 2000);
}

// Check if browser supports recording
function checkRecordingSupport() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
        console.warn("Screen recording not supported in this browser");
        return false;
    }
    return true;
}

// Start recording with proper error handling
async function startRecording() {
    if (!checkRecordingSupport()) {
        cameraHint.innerHTML = "Recording not supported in your browser";
        cameraHint.style.color = "var(--warning-red)";
        cameraHint.style.opacity = '1';
        setTimeout(() => cameraHint.style.opacity = '0', 3000);
        return;
    }

    try {
        // Request screen recording permission
        const displayStream = await navigator.mediaDevices.getDisplayMedia({
            video: {
                displaySurface: "browser",
                frameRate: { ideal: 30, max: 60 }
            },
            audio: false
        });

        // Create a canvas stream for the Cesium viewer
        const canvas = viewer.scene.canvas;
        const canvasStream = canvas.captureStream(30);

        // Combine streams (prefer canvas stream for better quality)
        const combinedStream = new MediaStream();

        // Add video track from canvas
        const videoTracks = canvasStream.getVideoTracks();
        if (videoTracks.length > 0) {
            combinedStream.addTrack(videoTracks[0]);
        } else {
            // Fallback to display stream
            const displayVideoTracks = displayStream.getVideoTracks();
            if (displayVideoTracks.length > 0) {
                combinedStream.addTrack(displayVideoTracks[0]);
            }
        }

        // Try different mime types
        const mimeTypes = [
            'video/webm;codecs=vp9',
            'video/webm;codecs=vp8',
            'video/webm',
            'video/mp4'
        ];

        let selectedMimeType = '';
        for (const mimeType of mimeTypes) {
            if (MediaRecorder.isTypeSupported(mimeType)) {
                selectedMimeType = mimeType;
                break;
            }
        }

        if (!selectedMimeType) {
            throw new Error("No supported recording format found");
        }

        mediaRecorder = new MediaRecorder(combinedStream, {
            mimeType: selectedMimeType,
            videoBitsPerSecond: 5000000 // 5 Mbps for good quality
        });

        recordedChunks = [];
        isRecording = true;
        recordStartTime = Date.now();

        mediaRecorder.ondataavailable = (event) => {
            if (event.data && event.data.size > 0) {
                recordedChunks.push(event.data);
            }
        };

        mediaRecorder.onstop = () => {
            isRecording = false;

            if (recordedChunks.length === 0) {
                console.warn("No recording data captured");
                return;
            }

            const blob = new Blob(recordedChunks, {
                type: mediaRecorder.mimeType || 'video/webm'
            });

            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');

            // Determine file extension based on mime type
            let extension = 'webm';
            if (mediaRecorder.mimeType.includes('mp4')) {
                extension = 'mp4';
            }

            const recordingDuration = Math.round((Date.now() - recordStartTime) / 1000);
            link.download = `flight-recording-${Date.now()}-${recordingDuration}s.${extension}`;
            link.href = url;
            link.click();

            // Clean up
            URL.revokeObjectURL(url);
            recordedChunks = [];

            // Stop all tracks
            displayStream.getTracks().forEach(track => track.stop());
            canvasStream.getTracks().forEach(track => track.stop());

            // Remove indicator
            if (recordIndicator) {
                recordIndicator.remove();
                recordIndicator = null;
            }

            // Show success message
            cameraHint.innerHTML = `Recording saved! (${recordingDuration}s)`;
            cameraHint.style.color = "var(--safe-green)";
            cameraHint.style.opacity = '1';
            setTimeout(() => {
                cameraHint.style.opacity = '0';
            }, 3000);
        };

        mediaRecorder.onerror = (error) => {
            console.error("Recording error:", error);
            isRecording = false;

            if (recordIndicator) {
                recordIndicator.remove();
                recordIndicator = null;
            }

            cameraHint.innerHTML = "Recording failed";
            cameraHint.style.color = "var(--warning-red)";
            cameraHint.style.opacity = '1';
            setTimeout(() => cameraHint.style.opacity = '0', 3000);
        };

        mediaRecorder.start(1000); // Collect data every second

        // Create recording indicator
        recordIndicator = document.createElement("div");
        recordIndicator.id = "recordIndicator";
        recordIndicator.innerHTML = "● RECORDING";
        recordIndicator.style.position = "absolute";
        recordIndicator.style.top = "80px";
        recordIndicator.style.right = "20px";
        recordIndicator.style.padding = "8px 16px";
        recordIndicator.style.background = "rgba(255, 0, 0, 0.8)";
        recordIndicator.style.borderRadius = "6px";
        recordIndicator.style.fontSize = "12px";
        recordIndicator.style.color = "white";
        recordIndicator.style.zIndex = "1001";
        recordIndicator.style.animation = "pulse 1s infinite";
        document.body.appendChild(recordIndicator);

        // Show recording started message
        cameraHint.innerHTML = "Recording started! Press R again to stop";
        cameraHint.style.color = "var(--warning-red)";
        cameraHint.style.opacity = '1';
        setTimeout(() => cameraHint.style.opacity = '0', 3000);

    } catch (error) {
        console.error("Failed to start recording:", error);
        isRecording = false;

        cameraHint.innerHTML = "Recording failed: " + (error.message || "Permission denied");
        cameraHint.style.color = "var(--warning-red)";
        cameraHint.style.opacity = '1';
        setTimeout(() => cameraHint.style.opacity = '0', 3000);
    }
}

// Stop recording
function stopRecording() {
    if (mediaRecorder && isRecording && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
        isRecording = false;
    }
}

// ========== ORIGINAL FUNCTIONS ==========

// Add Points of Interest
function addPointsOfInterest() {
    // Clear any existing POI entities
    poiEntities.forEach(entity => viewer.entities.remove(entity));
    poiEntities = [];

    pointsOfInterest.forEach(poi => {
        const entity = viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(poi.lon, poi.lat, 0),
            billboard: {
                image: 'data:image/svg+xml;base64,' + btoa(`
                    <svg width="28" height="28" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="14" cy="14" r="10" fill="${poi.type === 'mountain' ? '#8B4513' : poi.type === 'landmark' ? '#FFD700' : '#228B22'}" opacity="0.8"/>
                        <circle cx="14" cy="14" r="6" fill="white" opacity="0.6"/>
                        <circle cx="14" cy="14" r="3" fill="red" opacity="0.8"/>
                    </svg>
                `),
                scale: 0.7,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM
            },
            label: {
                text: poi.name,
                font: '12px Orbitron',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.TOP,
                pixelOffset: new Cesium.Cartesian2(0, 25),
                showBackground: true,
                backgroundColor: Cesium.Color.BLACK.withAlpha(0.7),
                backgroundPadding: new Cesium.Cartesian2(8, 4),
                scale: 0.8
            }
        });
        poiEntities.push(entity);
    });
}

// Wing Vapor Effect
function createWingVapor() {
    if (wingVapor && airplanePosition) {
        const hpr = new Cesium.HeadingPitchRoll(heading, pitch, roll);
        const transform = Cesium.Transforms.headingPitchRollToFixedFrame(airplanePosition, hpr);

        // Left wing vapor
        const leftVaporPos = Cesium.Matrix4.multiplyByPoint(
            transform,
            new Cesium.Cartesian3(5, -15, 2),
            new Cesium.Cartesian3()
        );

        // Right wing vapor
        const rightVaporPos = Cesium.Matrix4.multiplyByPoint(
            transform,
            new Cesium.Cartesian3(5, 15, 2),
            new Cesium.Cartesian3()
        );

        // Add vapor particles (simplified)
        viewer.entities.add({
            position: leftVaporPos,
            billboard: {
                image: 'data:image/svg+xml;base64,' + btoa(`
                    <svg width="8" height="8" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="4" cy="4" r="4" fill="white" opacity="0.3"/>
                    </svg>
                `),
                scale: 2
            }
        });

        viewer.entities.add({
            position: rightVaporPos,
            billboard: {
                image: 'data:image/svg+xml;base64,' + btoa(`
                    <svg width="8" height="8" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="4" cy="4" r="4" fill="white" opacity="0.3"/>
                    </svg>
                `),
                scale: 2
            }
        });
    }
}

// Stall Detection System
function checkStall() {
    const angleOfAttack = Math.abs(pitch);
    const baseStallAngle = stallAngle * (1 - (flapPosition / 200));
    const speedFactor = Math.max(0.1, speed / 150);
    const stallThreshold = baseStallAngle / speedFactor;

    if (angleOfAttack > stallThreshold && speed < 180) {
        if (!stallWarningActive) {
            stallWarningActive = true;
            stallWarning.style.opacity = '0.8';
            stallWarning.classList.add('stall-flash');
        }
        return true;
    } else {
        if (stallWarningActive) {
            stallWarningActive = false;
            stallWarning.style.opacity = '0';
            stallWarning.classList.remove('stall-flash');
        }
        return false;
    }
}

// Autopilot System
function updateAutopilot(dt) {
    if (autopilotEngaged) {
        const targetAltitude = 5000;
        const altitudeError = targetAltitude - lastAltitude;
        const headingError = 0;

        pitch = Cesium.Math.clamp(pitch + altitudeError * 0.0001 * dt, -0.1, 0.1);
        roll = Cesium.Math.clamp(roll + headingError * 0.01 * dt, -0.2, 0.2);

        if (Math.abs(cruiseSpeed - speed) > 10) {
            const speedDiff = cruiseSpeed - speed;
            pitch += speedDiff * 0.0001 * dt;
        }
    }
}

// Landing Gear System
function updateGear() {
    if (gearDown) {
        gearIndicator.innerHTML = "GEAR: DOWN";
        gearIndicator.style.color = "var(--safe-green)";
        gearIndicator.style.borderColor = "var(--safe-green)";
    } else {
        gearIndicator.innerHTML = "GEAR: UP";
        gearIndicator.style.color = "var(--cyber-blue)";
        gearIndicator.style.borderColor = "var(--cyber-blue)";
    }
}

// Flap System
function updateFlaps() {
    const flapText = `FLAPS: ${flapPosition}%`;
    flapIndicator.innerHTML = flapText;

    const flapEffect = flapPosition / 100;
    return {
        liftMultiplier: 1 + flapEffect * 0.5,
        dragMultiplier: 1 + flapEffect * 0.8
    };
}

// Engine System
function updateEngines(dt) {
    const powerRatio = speed / maxSpeed;
    engine1Temp = 80 + powerRatio * 60 + Math.random() * 5;
    engine2Temp = 80 + powerRatio * 60 + Math.random() * 5;

    oilPressure = 40 + powerRatio * 15 + Math.random() * 2;

    if (fuel < 20) {
        document.getElementById("fuel").classList.add("hud-warning");
    } else {
        document.getElementById("fuel").classList.remove("hud-warning");
    }

    document.getElementById("engine1Temp").textContent = Math.round(engine1Temp) + "°C";
    document.getElementById("engine2Temp").textContent = Math.round(engine2Temp) + "°C";
    document.getElementById("oilPressure").textContent = Math.round(oilPressure);
    document.getElementById("engine1Power").style.width = (powerRatio * 100) + "%";
    document.getElementById("engine2Power").style.width = (powerRatio * 100) + "%";
}

// Damage System
function updateDamage() {
    if (damageLevel > 0) {
        damageIndicator.style.opacity = (damageLevel / 100).toString();

        if (damageLevel > 70) {
            engineFire = true;
        }
    } else {
        damageIndicator.style.opacity = "0";
        engineFire = false;
    }
}

// Weather System
function updateWeather() {
    const weatherTypes = ["clear", "partly-cloudy", "cloudy", "rain", "storm"];
    const weatherIcons = ["☀️", "⛅", "☁️", "🌧️", "⛈️"];

    if (Math.random() < 0.003) {
        const newWeatherIndex = Math.floor(Math.random() * weatherTypes.length);
        currentWeather = weatherTypes[newWeatherIndex];

        switch(currentWeather) {
            case "rain":
                viewer.scene.fog.density = 0.0001;
                break;
            case "storm":
                viewer.scene.fog.density = 0.0002;
                viewer.scene.globe.enableLighting = false;
                break;
            default:
                viewer.scene.fog.density = 0.00003;
                viewer.scene.globe.enableLighting = true;
        }

        const weatherIcon = weatherIcons[newWeatherIndex];
        const temp = 15 + Math.random() * 20;
        document.getElementById("weatherText").textContent =
            `${currentWeather.toUpperCase()} • ${Math.round(temp)}°C`;
        document.querySelector(".weather-icon").textContent = weatherIcon;
    }
}

// Update Compass
function updateCompass() {
    const compassTape = document.getElementById("compassTape");
    const headingDeg = Math.round((Cesium.Math.toDegrees(heading) + 360) % 360);

    let html = '';
    for (let i = -180; i <= 180; i += 10) {
        const angle = (headingDeg + i + 360) % 360;
        const isActive = angle % 45 === 0;
        const label = angle === 0 ? 'N' : angle === 90 ? 'E' : angle === 180 ? 'S' : angle === 270 ? 'W' : angle;

        html += `<div class="compass-mark ${isActive ? 'active' : ''}">${isActive ? label : angle}</div>`;
    }

    compassTape.innerHTML = html;
    const offset = -headingDeg * 2;
    compassTape.style.transform = `translateX(${offset}px)`;
}

// Update Artificial Horizon
function updateArtificialHorizon() {
    const horizonPitch = document.querySelector('.horizon-pitch');
    const horizonRoll = document.querySelector('.horizon-roll');

    const pitchDeg = Cesium.Math.toDegrees(pitch);
    const rollDeg = Cesium.Math.toDegrees(roll);

    const pitchOffset = Math.max(-40, Math.min(40, pitchDeg * 2));
    horizonPitch.style.transform = `translateY(${pitchOffset}px) rotate(${rollDeg}deg)`;
    horizonRoll.style.transform = `rotate(${-rollDeg}deg)`;
}

// Update GPS Navigation
function updateGPS() {
    const gpsIndicator = document.getElementById("gpsIndicator");
    const gpsText = document.getElementById("gpsText");

    if (airplanePosition) {
        const carto = Cesium.Cartographic.fromCartesian(airplanePosition);
        const lat = Cesium.Math.toDegrees(carto.latitude);
        const lon = Cesium.Math.toDegrees(carto.longitude);

        const nearestPOI = findNearestPOI(lat, lon);
        gpsText.textContent = `GPS: ${nearestPOI.name} ${Math.round(nearestPOI.distance)}km`;
        gpsIndicator.style.left = '50%';
        gpsIndicator.style.top = '50%';
    }
}

// Find nearest POI
function findNearestPOI(lat, lon) {
    let nearest = { name: "No POI", distance: Infinity };

    pointsOfInterest.forEach(poi => {
        const distance = calculateDistance(lat, lon, poi.lat, poi.lon);
        if (distance < nearest.distance) {
            nearest = { name: poi.name, distance: distance };
        }
    });

    return nearest;
}

// Calculate distance between coordinates
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = Cesium.Math.toRadians(lat2 - lat1);
    const dLon = Cesium.Math.toRadians(lon2 - lon1);

    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(Cesium.Math.toRadians(lat1)) * Math.cos(Cesium.Math.toRadians(lat2)) *
              Math.sin(dLon/2) * Math.sin(dLon/2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

// Update POI List
function updatePOIList() {
    if (airplanePosition) {
        const carto = Cesium.Cartographic.fromCartesian(airplanePosition);
        const lat = Cesium.Math.toDegrees(carto.latitude);
        const lon = Cesium.Math.toDegrees(carto.longitude);

        let html = '';
        pointsOfInterest.forEach(poi => {
            const distance = calculateDistance(lat, lon, poi.lat, poi.lon);
            html += `
                <div class="poi-item" onclick="flyToPOI(${poi.lat}, ${poi.lon})">
                    <div class="poi-name">${poi.name}</div>
                    <div class="poi-distance">${Math.round(distance)} km away</div>
                </div>
            `;
        });

        document.getElementById("poiList").innerHTML = html;
    }
}

// Fly to POI function
window.flyToPOI = function(lat, lon) {
    if (crashed) {
        const newPos = Cesium.Cartesian3.fromDegrees(lon, lat, 10000);
        airplanePosition = newPos;
        airplane.position = new Cesium.ConstantPositionProperty(airplanePosition);
        miniMapAirplane.position = new Cesium.ConstantPositionProperty(airplanePosition);

        crashed = false;
        retryButton.style.display = "none";
        damageLevel = 0;
        fuel = 50;
        speed = 120;

        cameraFollowEnabled = true;
        userControllingCamera = false;

        cameraHint.innerHTML = `Respawned at POI<br>Fuel restored to 50%`;
        cameraHint.style.color = "var(--cyber-blue)";
        cameraHint.style.opacity = '1';
        setTimeout(() => {
            cameraHint.style.opacity = '0';
        }, 3000);
    } else {
        const destination = Cesium.Cartesian3.fromDegrees(lon, lat, 10000);
        viewer.camera.flyTo({
            destination: destination,
            duration: 3,
            complete: function() {
                setTimeout(() => {
                    cameraFollowEnabled = true;
                    userControllingCamera = false;
                }, 1000);
            }
        });

        cameraFollowEnabled = false;
        userControllingCamera = true;

        cameraHint.innerHTML = `Flying to POI<br>Camera control disabled temporarily`;
        cameraHint.style.opacity = '1';
        setTimeout(() => {
            cameraHint.style.opacity = '0';
        }, 3000);
    }
};

// ========== INITIALIZATION ==========

// Keyboard Controls
const keys = {};
window.addEventListener("keydown", e => {
    keys[e.key.toLowerCase()] = true;

    // Original controls
    if (e.key.toLowerCase() === 'g') {
        gearDown = !gearDown;
        updateGear();
    }

    if (e.key.toLowerCase() === 'f') {
        flapPosition = (flapPosition + 25) % 125;
        updateFlaps();
    }

    if (e.key.toLowerCase() === 'p') {
        autopilotEngaged = !autopilotEngaged;
        autopilotIndicator.style.opacity = autopilotEngaged ? '1' : '0';
    }

    // New controls
    if (e.key.toLowerCase() === 'n') {
        toggleDayNight();
    }

    if (e.key.toLowerCase() === 'b') {
        afterburnerActive = !afterburnerActive;
        if (afterburnerActive) {
            // Boost speed when afterburner is active
            maxSpeed = 800;
            cameraHint.innerHTML = "AFTERBURNER ENGAGED!";
            cameraHint.style.color = "#FF4500";
            cameraHint.style.opacity = '1';
            setTimeout(() => {
                cameraHint.style.opacity = '0';
            }, 2000);
        } else {
            maxSpeed = 600;
            cameraHint.innerHTML = "Afterburner disengaged";
            cameraHint.style.opacity = '1';
            setTimeout(() => {
                cameraHint.style.opacity = '0';
            }, 2000);
        }
    }

    if (e.key.toLowerCase() === 'c') {
        captureScreenshot();
    }

    if (e.key.toLowerCase() === 'r') {
        if (!isRecording) {
            startRecording();
        } else {
            stopRecording();
        }
    }

    if (e.key.toLowerCase() === 'v') {
        if (!voiceRecognitionActive) {
            initVoiceCommands();
            cameraHint.innerHTML = "Voice commands activated!<br>Try saying 'increase speed' or 'turn left'";
            cameraHint.style.opacity = '1';
            setTimeout(() => {
                cameraHint.style.opacity = '0';
            }, 3000);
        }
    }
});
window.addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);

// Airplane Entity
const airplane = viewer.entities.add({
    position: new Cesium.ConstantPositionProperty(new Cesium.Cartesian3()),
    orientation: new Cesium.ConstantProperty(Cesium.Quaternion.IDENTITY),
    model: {
        uri: "https://raw.githubusercontent.com/CesiumGS/cesium/main/Apps/SampleData/models/CesiumAir/Cesium_Air.glb",
        minimumPixelSize: 50,
        maximumScale: 5,
        runAnimations: true
    }
});

// Camera System Variables
let cameraOffset = new Cesium.Cartesian3(-120, 0, 40);
let cameraLookAtOffset = new Cesium.Cartesian3(50, 0, 0);
let userAdjustedCamera = false;
let lastUserInteraction = Date.now();
let cameraFollowEnabled = true;
let userControllingCamera = false;

// Camera reset function
function resetCameraToDefault() {
    if (Date.now() - lastUserInteraction > 3000 && userAdjustedCamera) {
        cameraOffset = new Cesium.Cartesian3(-120, 0, 40);
        cameraLookAtOffset = new Cesium.Cartesian3(50, 0, 0);
        userAdjustedCamera = false;
    }
}

// Track user camera interactions
viewer.canvas.addEventListener('mousedown', function(e) {
    if (e.button === 2) {
        userAdjustedCamera = true;
        userControllingCamera = true;
        lastUserInteraction = Date.now();
    }
});

viewer.canvas.addEventListener('wheel', function() {
    userAdjustedCamera = true;
    userControllingCamera = true;
    lastUserInteraction = Date.now();
});

// Get user location with altitude fixes
async function getUserLocation() {
    try {
        const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(chosenPlace)}`);
        const d = await r.json();

        let lat, lon, alt;

        if (d.length) {
            lat = +d[0].lat;
            lon = +d[0].lon;
            alt = 1500; // Default altitude
        } else {
            lat = 13.0827;
            lon = 80.2707;
            alt = 1500;
        }

        const lowerPlace = chosenPlace.toLowerCase();

        if (lowerPlace.includes("mount") ||
            lowerPlace.includes("mountain") ||
            lowerPlace.includes("everest") ||
            lowerPlace.includes("fuji") ||
            lowerPlace.includes("kilimanjaro")) {
            alt = 10000;
        }

        if (lowerPlace.includes("everest")) {
            alt = 12000;
        }

        console.log("Spawning at:", lat, lon, alt, "for location:", chosenPlace);
        return { lat, lon, alt };

    } catch (error) {
        console.error("Geocoding error:", error);
        return { lat: 13.0827, lon: 80.2707, alt: 1500 };
    }
}

// Collision Detection
function checkCollision(pos) {
    if (!pos) return false;

    const c = Cesium.Cartographic.fromCartesian(pos);

    const minSafeAltitude = 50;

    if (c.height <= minSafeAltitude) {
        crashed = true;
        damageLevel = Math.min(100, damageLevel + 50);
        retryButton.style.display = "block";

        cameraHint.innerHTML = "CRASHED!<br>Click a POI to respawn or click RETRY";
        cameraHint.style.color = "var(--warning-red)";
        cameraHint.style.opacity = '1';

        return true;
    }

    return false;
}

// Check if user typed a POI name
function checkIfPOI(searchTerm) {
    const lowerSearch = searchTerm.toLowerCase();
    const matches = pointsOfInterest.filter(poi =>
        poi.name.toLowerCase().includes(lowerSearch) ||
        lowerSearch.includes(poi.name.toLowerCase())
    );

    if (matches.length > 0) {
        const exactMatch = matches.find(poi =>
            poi.name.toLowerCase() === lowerSearch
        );

        if (exactMatch) {
            document.getElementById("locationInput").value = exactMatch.name;
        }
    }
}

// Initialize flight
async function initFlight() {
    console.log("Initializing flight for:", chosenPlace);

    const loc = await getUserLocation();

    // Spawn at safe altitude
    airplanePosition = Cesium.Cartesian3.fromDegrees(loc.lon, loc.lat, loc.alt);
    airplane.position = new Cesium.ConstantPositionProperty(airplanePosition);

    // Update mini-map airplane position
    miniMapAirplane.position = new Cesium.ConstantPositionProperty(airplanePosition);

    // Reset all systems
    heading = pitch = roll = 0;
    speed = 120;
    lastSpeed = 120;
    verticalSpeed = 0;
    gForce = 1.0;
    fuel = 100;
    totalDistance = 0;
    crashed = false;
    gearDown = true;
    flapPosition = 0;
    autopilotEngaged = false;
    damageLevel = 0;
    stallWarningActive = false;
    lastPosition = airplanePosition;

    // Clear contrails
    contrailPoints = [];

    // Set initial camera view
    viewer.camera.setView({
        destination: Cesium.Cartesian3.fromDegrees(loc.lon, loc.lat, loc.alt + 1500),
        orientation: { heading: 0, pitch: Cesium.Math.toRadians(-30), roll: 0 }
    });

    // Set mini-map view
    miniMapViewer.camera.setView({
        destination: Cesium.Cartesian3.fromDegrees(loc.lon, loc.lat, 50000),
        orientation: {
            heading: 0,
            pitch: Cesium.Math.toRadians(-90),
            roll: 0
        }
    });

    // Reset camera
    cameraOffset = new Cesium.Cartesian3(-120, 0, 40);
    cameraLookAtOffset = new Cesium.Cartesian3(50, 0, 0);
    userAdjustedCamera = false;
    userControllingCamera = false;
    cameraFollowEnabled = true;

    // Update UI
    retryButton.style.display = "none";
    stallWarning.style.opacity = '0';
    stallWarning.classList.remove('stall-flash');
    damageIndicator.style.opacity = '0';
    autopilotIndicator.style.opacity = '0';

    updateGear();
    updateFlaps();

    // Show hint
    setTimeout(() => {
        cameraHint.innerHTML = `Spawned at ${loc.alt.toFixed(0)}m altitude<br>Use W A S D keys for controls<br>New features: N-Day/Night, B-Afterburner, C-Screenshot, R-Record, V-Voice`;
        cameraHint.style.color = "var(--cyber-blue)";
        cameraHint.style.opacity = '1';
        setTimeout(() => {
            cameraHint.style.opacity = '0';
        }, 5000);
    }, 1000);

    // Add POIs
    addPointsOfInterest();
}

// Event Listeners
document.getElementById("startFlight").onclick = () => {
    chosenPlace = document.getElementById("locationInput").value || "Chennai";

    checkIfPOI(chosenPlace);

    overlay.style.display = "none";
    initFlight();
};

retryButton.onclick = () => {
    overlay.style.display = "flex";
};

// ========== MAIN GAME LOOP ==========

let last = viewer.clock.currentTime.clone();
viewer.clock.onTick.addEventListener(clock => {
    if (crashed) return;

    const now = clock.currentTime;
    const dt = Cesium.JulianDate.secondsDifference(now, last);
    last = now;

    if (!airplanePosition || dt <= 0) return;

    // ===== FLIGHT CONTROLS =====
    if (!autopilotEngaged) {
        if (keys["a"]) roll -= rollRate * dt;
        if (keys["d"]) roll += rollRate * dt;
        if (keys["w"]) pitch += pitchRate * dt;
        if (keys["s"]) pitch -= pitchRate * dt;

        // Speed controls
        if (keys["+"]) speed += 50 * dt;
        if (keys["-"]) speed -= 50 * dt;
        if (keys["="]) speed = cruiseSpeed;
    }

    // ===== FLIGHT SYSTEMS =====
    updateAutopilot(dt);

    // Stall check
    const isFlying = speed > 50;
    if (isFlying) {
        checkStall();
    } else {
        if (stallWarningActive) {
            stallWarningActive = false;
            stallWarning.style.opacity = '0';
            stallWarning.classList.remove('stall-flash');
        }
    }

    // Apply flight limits
    roll = Cesium.Math.clamp(roll, -maxBank, maxBank);
    pitch = Cesium.Math.clamp(pitch, maxPitchDown, maxPitchUp);

    // Turn based on bank
    heading += Math.sin(roll) * turnRate * dt;

    // Auto-level if no input
    if (!keys["a"] && !keys["d"] && !autopilotEngaged) {
        roll -= Math.sign(roll) * autoLevelRate * dt;
    }
    if (!keys["w"] && !keys["s"] && !autopilotEngaged) {
        pitch -= Math.sign(pitch) * autoLevelRate * dt;
    }

    // ===== PHYSICS =====
    const flapEffects = updateFlaps();

    // Speed changes based on pitch
    speed += -pitch * 30 * dt;

    // Maintain cruise speed when level
    if (Math.abs(pitch) < Cesium.Math.toRadians(1)) {
        const diff = cruiseSpeed - speed;
        speed += diff * 0.5 * dt;
    }

    // Apply speed limits
    speed = Cesium.Math.clamp(speed, minSpeed, maxSpeed);

    // Apply flap effects
    speed *= (1 / flapEffects.dragMultiplier);

    // ===== CALCULATE NEXT POSITION =====
    const hpr = new Cesium.HeadingPitchRoll(heading, pitch, roll);
    const transform = Cesium.Transforms.headingPitchRollToFixedFrame(airplanePosition, hpr);

    let nextPos = Cesium.Matrix4.multiplyByPoint(
        transform,
        new Cesium.Cartesian3(speed * dt, 0, 0),
        new Cesium.Cartesian3()
    );

    // Apply lift and gravity
    const lift = liftFactor * speed * Math.sin(pitch) * flapEffects.liftMultiplier;
    nextPos.z += lift * dt - gravity * dt;

    // ===== COLLISION CHECK =====
    if (checkCollision(nextPos)) {
        return;
    }

    // ===== UPDATE POSITION =====
    airplanePosition = nextPos;
    airplane.position = new Cesium.ConstantPositionProperty(airplanePosition);
    airplane.orientation = Cesium.Transforms.headingPitchRollQuaternion(airplanePosition, hpr);

    // Update mini-map airplane position
    miniMapAirplane.position = new Cesium.ConstantPositionProperty(airplanePosition);

    // ===== UPDATE FLIGHT DATA =====
    const carto = Cesium.Cartographic.fromCartesian(airplanePosition);

    // Calculate vertical speed
    verticalSpeed = (carto.height - lastAltitude) / dt;
    lastAltitude = carto.height;

    // Calculate G-force
    const acceleration = Math.sqrt(Math.pow(speed - lastSpeed, 2) + Math.pow(verticalSpeed, 2)) / dt;
    gForce = 1 + acceleration / 9.81;
    lastSpeed = speed;

    // Calculate distance traveled
    if (lastPosition) {
        const distance = Cesium.Cartesian3.distance(airplanePosition, lastPosition);
        totalDistance += distance / 1000;
    }
    lastPosition = airplanePosition.clone();

    // ===== VISUAL EFFECTS =====
    if (speed > 100) {
        contrailPoints.push(Cesium.Cartesian3.clone(airplanePosition));
        if (contrailPoints.length > 50) {
            contrailPoints.shift();
        }
    }

    wingVapor = (speed > 400 && Math.abs(pitch) > 0.3);
    if (wingVapor) {
        createWingVapor();
    }

    // New visual effects
    createAfterburnerEffect();

    // ===== CAMERA SYSTEM =====
    if (cameraFollowEnabled && !userControllingCamera) {
        const camPos = Cesium.Matrix4.multiplyByPoint(transform, cameraOffset, new Cesium.Cartesian3());
        const lookAt = Cesium.Matrix4.multiplyByPoint(transform, cameraLookAtOffset, new Cesium.Cartesian3());

        const currentCameraPosition = viewer.camera.position;
        const smoothCamPos = new Cesium.Cartesian3();
        Cesium.Cartesian3.lerp(currentCameraPosition, camPos, 0.1, smoothCamPos);

        const currentCameraDirection = viewer.camera.direction;
        const targetDirection = Cesium.Cartesian3.normalize(
            Cesium.Cartesian3.subtract(lookAt, camPos, new Cesium.Cartesian3()),
            new Cesium.Cartesian3()
        );
        const smoothDirection = new Cesium.Cartesian3();
        Cesium.Cartesian3.lerp(currentCameraDirection, targetDirection, 0.1, smoothDirection);

        viewer.camera.setView({
            destination: smoothCamPos,
            orientation: {
                direction: smoothDirection,
                up: Cesium.Matrix4.getColumn(transform, 2, new Cesium.Cartesian3())
            }
        });
    }

    // Check camera reset
    resetCameraToDefault();

    // ===== UPDATE MINI-MAP =====
    const mapHeight = Math.max(30000, speed * 150);
    miniMapViewer.camera.setView({
        destination: Cesium.Cartesian3.fromDegrees(
            Cesium.Math.toDegrees(carto.longitude),
            Cesium.Math.toDegrees(carto.latitude),
            mapHeight
        ),
        orientation: {
            heading: 0,
            pitch: Cesium.Math.toRadians(-90),
            roll: 0
        }
    });

    // ===== UPDATE SYSTEMS =====
    updateEngines(dt);
    updateDamage();
    updateWeather();

    // ===== UPDATE UI =====
    document.getElementById("spd").textContent = speed.toFixed(1);
    document.getElementById("alt").textContent = carto.height.toFixed(1);
    document.getElementById("vspeed").textContent = verticalSpeed.toFixed(1);
    document.getElementById("gforce").textContent = gForce.toFixed(1);
    document.getElementById("fuel").textContent = Math.round(fuel);
    document.getElementById("distance").textContent = totalDistance.toFixed(1);

    const headingDeg = Math.round((Cesium.Math.toDegrees(heading) + 360) % 360);
    document.getElementById("headingValue").textContent = headingDeg.toString().padStart(3, '0') + '°';
    document.getElementById("miniMapHeading").textContent = `HDG: ${headingDeg.toString().padStart(3, '0')}°`;

    updateCompass();
    updateArtificialHorizon();
    updateGPS();
    updatePOIList();

    if (verticalSpeed < -20) {
        document.getElementById("vspeed").classList.add("hud-warning");
    } else {
        document.getElementById("vspeed").classList.remove("hud-warning");
    }

    if (gForce > 2.5 || gForce < 0.5) {
        document.getElementById("gforce").classList.add("hud-warning");
    } else {
        document.getElementById("gforce").classList.remove("hud-warning");
    }

    if (fuel < 10) {
        cameraHint.innerHTML = "CRITICAL FUEL! Land immediately!";
        cameraHint.style.color = "var(--warning-red)";
        cameraHint.style.opacity = '1';
    }
});

// Initialize
initFlight();