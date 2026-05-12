let totalSeconds = 0;
let totalMilliseconds = 0;
let interval = null;
let isRunning = false;
let displayFormat = 'hours';

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const setBtn = document.getElementById('setBtn');
const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');
const settingsIcon = document.getElementById('settingsIcon');
const settingsMenu = document.getElementById('settingsMenu');
const formatBtns = document.querySelectorAll('.format-btn');

function formatTime(seconds) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function formatByFormat() {
    switch (displayFormat) {
        case 'hours':
            return formatTime(totalSeconds);
        case 'minutes':
            const totalMins = Math.floor(totalSeconds / 60);
            return totalMins.toString();
        case 'seconds':
            return totalSeconds.toString();
        case 'milliseconds':
            return totalMilliseconds.toString();
        default:
            return formatTime(totalSeconds);
    }
}

function updateDisplay() {
    display.textContent = formatByFormat();
}

function startTimer() {
    if (isRunning) return;
    isRunning = true;
    interval = setInterval(() => {
        if (totalMilliseconds > 0) {
            totalMilliseconds -= 10;
            totalSeconds = Math.floor(totalMilliseconds / 1000);
            updateDisplay();
        } else {
            pauseTimer();
            alert('Time is up!');
        }
    }, 10);
}

function pauseTimer() {
    isRunning = false;
    if (interval) {
        clearInterval(interval);
        interval = null;
    }
}

function resetTimer() {
    pauseTimer();
    totalSeconds = 0;
    totalMilliseconds = 0;
    updateDisplay();
}

function setTime() {
    const mins = parseInt(minutesInput.value) || 0;
    const secs = parseInt(secondsInput.value) || 0;
    totalSeconds = mins * 60 + secs;
    totalMilliseconds = totalSeconds * 1000;
    updateDisplay();
    minutesInput.value = '';
    secondsInput.value = '';
}

function toggleSettings() {
    settingsMenu.classList.toggle('show');
}

function setFormat(format) {
    displayFormat = format;
    formatBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.format === format) {
            btn.classList.add('active');
        }
    });
    updateDisplay();
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
setBtn.addEventListener('click', setTime);
settingsIcon.addEventListener('click', toggleSettings);

formatBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        setFormat(btn.dataset.format);
    });
});

document.addEventListener('click', (e) => {
    if (!settingsMenu.contains(e.target) && e.target !== settingsIcon) {
        settingsMenu.classList.remove('show');
    }
});

setFormat('hours');
updateDisplay();
