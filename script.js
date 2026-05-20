// Элементы интерфейса
const overlay = document.getElementById('fullscreenOverlay');
const fullscreenImg = document.getElementById('fullscreenImg');
const closeBtn = document.getElementById('closeBtn');
const photoCards = document.querySelectorAll('.photo-card');

// Открытие изображения
photoCards.forEach(card => {
    card.addEventListener('click', () => {

        const fullSizeUrl = card.getAttribute('data-full');

        fullscreenImg.src = fullSizeUrl;

        overlay.classList.add('active');

        document.body.classList.add('no-scroll');
    });
});

// Закрытие галереи
function closeGallery() {

    overlay.classList.remove('active');

    document.body.classList.remove('no-scroll');

    setTimeout(() => {

        if (!overlay.classList.contains('active')) {
            fullscreenImg.src = '';
        }

    }, 400);
}

// Клик по крестику
closeBtn.addEventListener('click', closeGallery);

// Клик по фону
overlay.addEventListener('click', (event) => {

    if (event.target === overlay) {
        closeGallery();
    }
});

// Escape
document.addEventListener('keydown', (event) => {

    if (event.key === 'Escape') {
        closeGallery();
    }
});