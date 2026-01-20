const targetDateInput = document.getElementById('targetDate');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const countdownDisplay = document.getElementById('countdownDisplay');
const message = document.getElementById('message');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

let countdownInterval;
let targetDate = localStorage.getItem('targetDate');

// 初始化 - 從 localStorage 恢復
function init() {
    if (targetDate) {
        targetDateInput.value = targetDate;
        startCountdown();
    }
}

// 設置目標日期並開始計時
startBtn.addEventListener('click', () => {
    const dateValue = targetDateInput.value;
    if (!dateValue) {
        message.textContent = '請選擇一個日期和時間';
        message.style.color = '#e74c3c';
        return;
    }

    targetDate = dateValue;
    localStorage.setItem('targetDate', targetDate);
    startCountdown();
});

// 重設計時器
resetBtn.addEventListener('click', () => {
    clearInterval(countdownInterval);
    localStorage.removeItem('targetDate');
    targetDate = null;
    targetDateInput.value = '';
    countdownDisplay.style.display = 'none';
    message.textContent = '';
});

// 開始倒數計時
function startCountdown() {
    countdownDisplay.style.display = 'grid';
    message.textContent = '';

    function updateCountdown() {
        const now = new Date().getTime();
        const target = new Date(targetDate).getTime();
        const distance = target - now;

        if (distance <= 0) {
            clearInterval(countdownInterval);
            daysEl.textContent = '0';
            hoursEl.textContent = '0';
            minutesEl.textContent = '0';
            secondsEl.textContent = '0';
            message.textContent = '時間到！';
            message.style.color = '#27ae60';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = days;
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    // 立即更新一次
    updateCountdown();

    // 每秒更新一次
    countdownInterval = setInterval(updateCountdown, 1000);
}

// 頁面加載時初始化
window.addEventListener('load', init);

