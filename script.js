document.addEventListener('DOMContentLoaded', function() {
    const musicBtn = document.getElementById('musicBtn');
    const audio = document.getElementById('bgMusic');
    const icon = musicBtn.querySelector('i');
    
    // Встановлюємо гучність на 50%, щоб не лякати відвідувачів
    audio.volume = 0.5;

    musicBtn.addEventListener('click', function() {
        if (audio.paused) {
            audio.play().then(() => {
                musicBtn.innerHTML = '<i class="fas fa-pause"></i> ⏸ Пауза';
                musicBtn.classList.add('playing');
            }).catch(error => {
                console.log("Автоплей заблоковано браузером, потрібна взаємодія користувача");
            });
        } else {
            audio.pause();
            musicBtn.innerHTML = '<i class="fas fa-music"></i> 🎵 Увімкнути атмосферу';
            musicBtn.classList.remove('playing');
        }
    });

    // Плавний скрол для якорних посилань
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});