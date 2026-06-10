document.addEventListener('DOMContentLoaded', () => {
    // 1. Floating Elements (Hearts, Emojis)
    const container = document.getElementById('floating-elements-container');
    const emojis = ['❤️', '🌹', '🥰', '💖', '✨', '🌸', '💘', '🍭'];
    
    function createFloatingItem() {
        const item = document.createElement('div');
        item.className = 'floating-item';
        item.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        item.style.left = Math.random() * 100 + 'vw';
        item.style.fontSize = (Math.random() * 20 + 20) + 'px';
        item.style.animationDuration = (Math.random() * 5 + 5) + 's';
        container.appendChild(item);
        
        setTimeout(() => {
            item.remove();
        }, 10000);
    }
    
    setInterval(createFloatingItem, 500);

    // 2. Music Control
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    let isPlaying = false;

    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.classList.remove('playing');
        } else {
            bgMusic.play().catch(e => console.log("Audio play failed: ", e));
            musicToggle.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });

    // 3. Typewriter Effect
    const typewriterText = "I wanted to tell you how much you mean to me... You are the most special person in my life. Every moment with you is like a beautiful dream. ❤️";
    const typewriterElement = document.getElementById('typewriter-text');
    let charIndex = 0;

    function typeWriter() {
        if (charIndex < typewriterText.length) {
            typewriterElement.innerHTML += typewriterText.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 50);
        }
    }
    typeWriter();

    // 4. Shayari Generator
    const shayaris = [
        "Mohabbat ki dastan hum ne unhe sunayi,\nTo woh bole 'Kamaal karte ho!',\nHum ne kaha 'Yeh to sirf trailer hai,\nPicture abhi baaki hai Madam Ji!'",
        "Aapki muskurahat hamari shaan hai,\nAapki khushi hamari jaan hai,\nKuch bhi ho jaye zindagi mein,\nAap hi hamara pura jahan hain.",
        "Phoolon se haseen muskan hai aapki,\nChand se pyari surat hai aapki,\nHum to bas itna kehna chahte hain,\nZindagi bhar saath chahiye aapka.",
        "Dil ki dhadkan ban kar dil mein rahenge,\nJab tak hai jaan tab tak mohabbat karenge,\nAap se hi shuru aur aap par hi khatam,\nHamari har khushi aap ke naam karenge.",
        "Aankhon mein nami thi par dil mein tha pyaar,\nAapke intezar mein guzre kitne hi tyohaar,\nAb jo aap mil gaye ho humein,\nTo mil gaya hai humein saara sansaar."
    ];

    const shayariDisplay = document.getElementById('shayari-display');
    const shayariBtn = document.getElementById('generate-shayari');

    shayariBtn.addEventListener('click', () => {
        const randomIndex = Math.floor(Math.random() * shayaris.length);
        shayariDisplay.style.opacity = 0;
        setTimeout(() => {
            shayariDisplay.innerText = shayaris[randomIndex];
            shayariDisplay.style.opacity = 1;
        }, 300);
    });

    // 5. Love Meter
    const meterBar = document.getElementById('meter-bar');
    const meterResult = document.getElementById('meter-result');
    const calculateBtn = document.getElementById('calculate-love');

    calculateBtn.addEventListener('click', () => {
        const percentage = Math.floor(Math.random() * (100 - 90 + 1)) + 90; // Always 90-100% for romance!
        meterBar.style.width = percentage + '%';
        meterResult.innerText = `Our Love is ${percentage}% Strong! ❤️`;
        
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    });

    // 6. Mini Game
    const gameHeart = document.getElementById('game-heart');
    const gameArea = document.getElementById('game-area');
    const gameScore = document.getElementById('game-score');
    let score = 0;

    function moveHeart() {
        const maxX = gameArea.clientWidth - 40;
        const maxY = gameArea.clientHeight - 40;
        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);
        
        gameHeart.style.left = randomX + 'px';
        gameHeart.style.top = randomY + 'px';
    }

    gameHeart.addEventListener('click', () => {
        score++;
        gameScore.innerText = score;
        moveHeart();
        
        // Small burst
        confetti({
            particleCount: 20,
            spread: 50,
            origin: { 
                x: (gameHeart.offsetLeft + 20) / window.innerWidth,
                y: (gameHeart.offsetTop + 20) / window.innerHeight 
            }
        });
    });

    setInterval(moveHeart, 1000);

    // 7. Proposal Section
    const yesBtn = document.getElementById('yes-btn');
    const maybeBtn = document.getElementById('maybe-btn');
    const responseDiv = document.getElementById('proposal-response');

    yesBtn.addEventListener('click', () => {
        responseDiv.innerHTML = "Yayyy! You've made me the happiest person! I love you forever! ❤️🎆🎉";
        responseDiv.classList.remove('hidden');
        
        // Epic Celebration
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    });

    maybeBtn.addEventListener('click', () => {
        const replies = [
            "I'll wait for your 'Yes' forever... 😊",
            "Take your time, I'm not going anywhere! ❤️",
            "Even your 'Maybe' makes me smile. 🥰",
            "I'll keep trying to win your heart! 🌹"
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        responseDiv.innerHTML = randomReply;
        responseDiv.classList.remove('hidden');
    });
});
