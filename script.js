document.addEventListener("DOMContentLoaded", () => {
    // --- 1. LOGIKA LOADING SCREEN ---
    const loadingScreen = document.getElementById('loading-screen');
    const loadingBar = document.getElementById('loading-bar');
    const heartFill = document.querySelector('.heart-fill-wrapper');
    const page1 = document.getElementById('page-1');
    
    let loadProgress = 0;
    const loadInterval = setInterval(() => {
        loadProgress += Math.floor(Math.random() * 15) + 5;
        if (loadProgress >= 100) {
            loadProgress = 100;
            clearInterval(loadInterval);
            
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                setTimeout(() => {
                    page1.classList.remove('hidden');
                }, 400); // Dibikin lebih smooth masuknya
            }, 600); 
        }
        loadingBar.style.width = `${loadProgress}%`;
        heartFill.style.height = `${loadProgress}%`;
    }, 200); // Lebih cepet dikit loadingnya biar ga bosen

    // --- 2. TRANSISI PAGE 1 KE PAGE 2 ---
    const btnNextPage1 = document.getElementById('btn-next-page1');
    const page2 = document.getElementById('page-2');
    const bgm = document.getElementById('bgm');

    btnNextPage1.addEventListener('click', () => {
        page1.classList.add('hidden');
        
        bgm.volume = 0.5; 
        bgm.play().catch(e => console.log("Audio autoplay diblokir browser, santai."));

        setTimeout(() => {
            page2.classList.remove('hidden');
            createParticles('particles-gallery');
        }, 800);
    });

    // --- 3. LOGIKA GALLERY POLAROID ---
    const sliderContainer = document.getElementById('polaroid-slider');
    const btnPrev = document.getElementById('btn-prev-photo');
    const btnNext = document.getElementById('btn-next-photo');
    const btnToGame = document.getElementById('btn-to-game');
    
    const totalPhotos = 10;
    let currentIndex = 0;
    let polaroids = [];

    for (let i = 1; i <= totalPhotos; i++) {
        const div = document.createElement('div');
        div.className = 'polaroid';
        // Pastiin ada file foto1.png sampe foto10.png
        div.innerHTML = `<img src="foto${i}.png" alt="Kenangan ${i}" onerror="this.src='https://via.placeholder.com/240x320/d99a91/ffffff?text=Foto+${i}'">`; // Fallback keren kalo foto ga ada
        
        div.addEventListener('click', () => {
            if(i - 1 > currentIndex) moveSlider('next');
            else if(i - 1 < currentIndex) moveSlider('prev');
        });

        sliderContainer.appendChild(div);
        polaroids.push(div);
    }

    function updateSlider() {
        polaroids.forEach((card, index) => {
            card.className = 'polaroid'; 
            
            if (index === currentIndex) {
                card.classList.add('active');
            } else if (index === currentIndex + 1) {
                card.classList.add('next-1');
            } else if (index === currentIndex + 2) {
                card.classList.add('next-2');
            } else if (index === currentIndex - 1) {
                card.classList.add('prev-1');
            } else {
                card.classList.add('hidden-item');
            }
        });

        if (currentIndex === totalPhotos - 1) {
            btnToGame.classList.remove('hidden');
        }
    }

    function moveSlider(direction) {
        if (direction === 'next' && currentIndex < totalPhotos - 1) {
            currentIndex++;
        } else if (direction === 'prev' && currentIndex > 0) {
            currentIndex--;
        }
        updateSlider();
    }

    btnNext.addEventListener('click', () => moveSlider('next'));
    btnPrev.addEventListener('click', () => moveSlider('prev'));
    
    updateSlider();

    // --- 4. TRANSISI KE GAME & LOGIKA GAME ---
    const page3 = document.getElementById('page-3');
    const gameArea = document.getElementById('game-area');
    const scoreDisplay = document.getElementById('score');
    const secretMessage = document.getElementById('secret-message');
    const btnYoutube = document.getElementById('btn-youtube'); // Ini tombol barunya cuy
    
    let score = 0;
    let targetScore = 20;
    let gameInterval;
    let isPlaying = false;

    btnToGame.addEventListener('click', () => {
        page2.classList.add('hidden');
        setTimeout(() => {
            page3.classList.remove('hidden');
            createParticles('particles-game');
            startGame();
        }, 800);
    });

    const heartEmojis = ['💖', '🤍', '✨', '🎀', '💌'];

    function startGame() {
        score = 0;
        scoreDisplay.innerText = score;
        isPlaying = true;
        secretMessage.classList.add('hidden');
        gameArea.innerHTML = '';

        gameInterval = setInterval(createFallingHeart, 600); 
    }

    function createFallingHeart() {
        if (!isPlaying) return;

        const heart = document.createElement('div');
        heart.className = 'falling-heart';
        
        heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 80 + 10 + 'vw';
        heart.style.animationDuration = Math.random() * 2 + 3 + 's';

        heart.addEventListener('mousedown', () => catchHeart(heart));
        heart.addEventListener('touchstart', (e) => {
            e.preventDefault(); 
            catchHeart(heart);
        });

        gameArea.appendChild(heart);

        setTimeout(() => {
            if (heart.parentElement) heart.remove();
        }, 5000);
    }

    function catchHeart(heartElement) {
        if (!isPlaying) return;
        
        score++;
        scoreDisplay.innerText = score;
        
        // Efek pop yang udah dibikin lebih mulus
        heartElement.style.transform = 'scale(2.5)';
        heartElement.style.opacity = '0';
        heartElement.style.filter = 'blur(5px)';
        
        setTimeout(() => {
            if(heartElement.parentElement) heartElement.remove();
        }, 250);

        if (score >= targetScore) {
            endGame();
        }
    }

    function endGame() {
        isPlaying = false;
        clearInterval(gameInterval);
        
        const remainingHearts = document.querySelectorAll('.falling-heart');
        remainingHearts.forEach(h => h.remove());

        setTimeout(() => {
            secretMessage.classList.remove('hidden');
        }, 600);
    }

    // Aksi Klik YouTube-nya di sini yaa!
    btnYoutube.addEventListener('click', () => {
        // Ini biar nge-link ke tab baru, jadi kalo lagu atau web mau diliat lagi, masih ada
        window.open('https://youtu.be/XgcIWXVp_7I', '_blank');
    });

    // --- 5. EFEK PARTIKEL ROMANTIS ---
    function createParticles(containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = ''; 
        
        for (let i = 0; i < 35; i++) {
            let particle = document.createElement('div');
            particle.className = 'particle';
            
            let size = Math.random() * 5 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            
            particle.style.animationDuration = `${Math.random() * 3 + 2}s`;
            particle.style.animationDelay = `${Math.random() * 2}s`;
            
            container.appendChild(particle);
        }
    }
});