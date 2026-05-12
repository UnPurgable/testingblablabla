const modal = document.getElementById('modal');
const enterBtn = document.getElementById('enterBtn');
const closeBtn = document.getElementById('closeBtn');
const optionBtns = document.querySelectorAll('.option-btn');

enterBtn.addEventListener('click', () => {
    modal.classList.add('show');
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
    }
});

optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const page = btn.dataset.page;
        window.location.href = page;
    });
});
