// Инициализация Telegram Web App
const tg = window.Telegram.WebApp;

// Инициализируем приложение
tg.expand();
tg.ready();

// Элементы DOM
const video = document.getElementById('mainVideo');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const likeBtn = document.getElementById('likeBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const shareBtn = document.getElementById('shareBtn');
const infoBtn = document.getElementById('infoBtn');
const themeBtn = document.getElementById('themeBtn');
const tgBackBtn = document.getElementById('tgBackBtn');
const statusDiv = document.getElementById('status');
const infoSection = document.getElementById('infoSection');

// Инициализация
let likes = 0;
let isDarkTheme = false;

// Обработчики событий
playBtn.addEventListener('click', () => {
    video.play();
    updateStatus('Воспроизведение видео...');
});

pauseBtn.addEventListener('click', () => {
    video.pause();
    updateStatus('Пауза');
});

likeBtn.addEventListener('click', () => {
    likes++;
    likeBtn.innerHTML = `<i class="fas fa-thumbs-up"></i> Нравится (${likes})`;
    updateStatus(`Спасибо! Лайков: ${likes}`);
    
    // Анимация кнопки
    likeBtn.style.transform = 'scale(1.1)';
    setTimeout(() => {
        likeBtn.style.transform = 'scale(1)';
    }, 200);
});

fullscreenBtn.addEventListener('click', () => {
    if (video.requestFullscreen) {
        video.requestFullscreen();
    } else if (video.webkitRequestFullscreen) {
        video.webkitRequestFullscreen();
    } else if (video.msRequestFullscreen) {
        video.msRequestFullscreen();
    }
    updateStatus('Полноэкранный режим');
});

shareBtn.addEventListener('click', () => {
    updateStatus('Поделиться через Telegram...');
    
    // Открываем диалог шаринга в Telegram
    if (tg.isVersionAtLeast('6.1')) {
        tg.shareURL(
            'Посмотрите это видео!',
            'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
        );
    } else {
        tg.showAlert('Функция шаринга доступна в новой версии Telegram');
    }
});

infoBtn.addEventListener('click', () => {
    infoSection.style.display = infoSection.style.display === 'none' ? 'block' : 'none';
    updateStatus('Информация ' + (infoSection.style.display === 'none' ? 'скрыта' : 'показана'));
});

themeBtn.addEventListener('click', () => {
    isDarkTheme = !isDarkTheme;
    if (isDarkTheme) {
        document.body.style.backgroundColor = '#1a1a1a';
        document.body.style.color = '#ffffff';
        themeBtn.innerHTML = `<i class="fas fa-sun"></i><span>Светлая тема</span>`;
    } else {
        document.body.style.backgroundColor = '';
        document.body.style.color = '';
        themeBtn.innerHTML = `<i class="fas fa-moon"></i><span>Темная тема</span>`;
    }
    updateStatus(`Тема изменена на ${isDarkTheme ? 'темную' : 'светлую'}`);
});

tgBackBtn.addEventListener('click', () => {
    updateStatus('Возврат в Telegram...');
    tg.close();
});

// События видео
video.addEventListener('play', () => {
    updateStatus('Видео воспроизводится');
});

video.addEventListener('pause', () => {
    updateStatus('Видео на паузе');
});

video.addEventListener('ended', () => {
    updateStatus('Видео завершено');
});

// Обновление статуса
function updateStatus(message) {
    statusDiv.innerHTML = `<p>${message}</p>`;
    
    // Автоочистка через 3 секунды
    setTimeout(() => {
        if (statusDiv.innerHTML.includes(message)) {
            statusDiv.innerHTML = '<p>Готово к работе!</p>';
        }
    }, 3000);
}

// Показываем данные Telegram Web App
console.log('Telegram Web App данные:', {
    platform: tg.platform,
    version: tg.version,
    colorScheme: tg.colorScheme,
    themeParams: tg.themeParams,
    initData: tg.initData,
    initDataUnsafe: tg.initDataUnsafe
});

// Приветствие
setTimeout(() => {
    updateStatus('Добро пожаловать в Mini App!');
}, 1000);