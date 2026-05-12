let startTime = 0;
let elapsedTime = 0;
let interval = null;
let isRunning = false;

const timeDisplay = document.getElementById('timeDisplay');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const hourHand = document.getElementById('hourHand');
const minuteHand = document.getElementById('minuteHand');
const secondHand = document.getElementById('secondHand');
const clockMarkers = document.getElementById('clockMarkers');

function createClockMarkers() {
    for (let i = 0; i < 60; i++) {
        const marker = document.createElement('div');
        marker.className = i % 5 === 0 ? 'marker major' : 'marker';
        marker.style.transform = `rotate(${i * 6}deg)`;
        clockMarkers.appendChild(marker);
    }
}

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000) / 10);

    if (hours > 0) {
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
}

function updateClockHands(ms) {
    const totalSeconds = ms / 1000;
    const hours = totalSeconds / 3600;
    const minutes = (totalSeconds % 3600) / 60;
    const seconds = totalSeconds % 60;

    const hourRotation = (hours % 12) * 30;
    const minuteRotation = minutes * 6;
    const secondRotation = seconds * 6;

    hourHand.style.transform = `rotate(${hourRotation}deg)`;
    minuteHand.style.transform = `rotate(${minuteRotation}deg)`;
    secondHand.style.transform = `rotate(${secondRotation}deg)`;
}

function updateDisplay() {
    const currentElapsed = isRunning ? Date.now() - startTime + elapsedTime : elapsedTime;
    timeDisplay.textContent = formatTime(currentElapsed);
    updateClockHands(currentElapsed);
}

function startStopwatch() {
    if (isRunning) return;
    isRunning = true;
    startTime = Date.now();
    interval = setInterval(updateDisplay, 10);
}

function stopStopwatch() {
    if (!isRunning) return;
    isRunning = false;
    elapsedTime += Date.now() - startTime;
    clearInterval(interval);
}

function resetStopwatch() {
    stopStopwatch();
    elapsedTime = 0;
    updateDisplay();
}

startBtn.addEventListener('click', startStopwatch);
stopBtn.addEventListener('click', stopStopwatch);
resetBtn.addEventListener('click', resetStopwatch);

createClockMarkers();
updateDisplay();
