// Game State
let flowersFound = 0;
const totalFlowers = 5;
let discoveredFlowers = new Set();

// Messages for each flower
const messages = {
    1: {
        title: "Bông hoa đầu tiên 🌸",
        text: "Chúc mừng 20/10! Em biết không? Hôm nay anh muốn tặng em cả thế giới, nhưng mà... túi anh chỉ đủ mua 5 bông hoa ảo thôi 😂 Nhưng tình cảm thì vô giá nha! 💝"
    },
    2: {
        title: "Bông hoa thứ hai 🌺",
        text: "Ngày Phụ nữ Việt Nam, anh muốn nói: Em là người phụ nữ tuyệt vời nhất! Mỗi ngày bên em là một ngày may mắn của anh! (Nhất là những ngày em không giận dỗi 😅)"
    },
    3: {
        title: "Bông hoa thứ ba 🌻",
        text: "20/10 này, anh chúc em luôn xinh đẹp, tươi tắn như hoa! À mà thôi, em đã xinh rồi, chúc em ăn mãi ngon, cùng a và kem ăn ngập tràng hạnh phúc 😆🍰"
    },
    4: {
        title: "Bông hoa thứ tư 🌷",
        text: "Hôm nay là ngày của em, nên em được quyền làm công chúa! Còn anh/kem... sẽ là hoàng tử phục vụ em cả ngày 👑"
    },
    5: {
        title: "Bông hoa cuối cùng 🌹",
        text: "Happy 20/10 my princess! 🌹 Anh biết năm nay anh nghèo, không tặng được gì to tát, nhưng anh tặng em món quà đặc biệt nhất: Trái tim anh và tình yêu vô hạn! (Và cả chiếc ôm thật chặt nữa 🤗) Yêu em nhiều lắm! 💖✨"
    }
};

// Start Game
document.getElementById('startBtn').addEventListener('click', () => {
    document.getElementById('introScreen').classList.add('hidden');
    setTimeout(() => {
        document.getElementById('gardenContainer').classList.add('active');
    }, 800);
});

// Flower Click Handler
document.querySelectorAll('.flower').forEach(flower => {
    flower.addEventListener('click', function() {
        const flowerNum = parseInt(this.dataset.flower);
        
        if (!discoveredFlowers.has(flowerNum)) {
            discoveredFlowers.add(flowerNum);
            flowersFound++;
            
            // Mark as found
            this.classList.add('found');
            
            // Create ting effect
            createTingEffect(this);
            
            // Show message
            showMessage(flowerNum);
            
            // Update progress
            updateProgress();
            
            // Check if all found
            if (flowersFound === totalFlowers) {
                setTimeout(showGiftBox, 1000);
            }
        }
    });

    // Magnifying glass cursor on hover
    flower.addEventListener('mouseenter', function() {
        document.body.classList.add('magnify-cursor');
    });

    flower.addEventListener('mouseleave', function() {
        document.body.classList.remove('magnify-cursor');
    });
});

// Show Message
function showMessage(flowerNum) {
    const popup = document.getElementById('messagePopup');
    const message = messages[flowerNum];
    
    document.getElementById('messageTitle').textContent = message.title;
    document.getElementById('messageText').textContent = message.text;
    
    popup.classList.add('show');
}

// Close Message
document.getElementById('closeMessage').addEventListener('click', () => {
    const popup = document.getElementById('messagePopup');
    popup.classList.remove('show');
});

// Update Progress
function updateProgress() {
    const remaining = totalFlowers - flowersFound;
    const percentage = (flowersFound / totalFlowers) * 100;
    
    document.getElementById('progressText').textContent = 
        remaining > 0 ? `Còn ${remaining} bông hoa nữa... 🔍` : `Hoàn thành! 🎉`;
    document.getElementById('progressFill').style.width = percentage + '%';
}

// Show Gift Box
function showGiftBox() {
    createConfetti(50);
    document.getElementById('giftBox').classList.add('show');
}

// Open Final Gift
function openFinalGift() {
    document.getElementById('giftBox').style.display = 'none';
    document.getElementById('finalMessage').classList.add('show');
    createConfetti(100);
}

// Create Ting Effect
function createTingEffect(element) {
    const rect = element.getBoundingClientRect();
    const stars = ['✨', '💫', '⭐', '🌟'];
    
    for (let i = 0; i < 8; i++) {
        const star = document.createElement('div');
        star.textContent = stars[Math.floor(Math.random() * stars.length)];
        star.className = 'sparkle';
        star.style.left = rect.left + rect.width / 2 + 'px';
        star.style.top = rect.top + rect.height / 2 + 'px';
        
        const angle = (i / 8) * Math.PI * 2;
        const distance = 50;
        star.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
        star.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
        
        document.body.appendChild(star);
        
        setTimeout(() => star.remove(), 1000);
    }
}

// Random Click Sparkles
document.addEventListener('click', (e) => {
    if (!e.target.closest('.flower') && !e.target.closest('button')) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.textContent = '✨';
    sparkle.className = 'sparkle';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1000);
}

// Create Confetti
function createConfetti(count) {
    const colors = ['#ff6b9d', '#c06c84', '#f67280', '#355c7d', '#6c5ce7'];
    
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = -10 + 'px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `confettiFall ${2 + Math.random() * 3}s linear forwards`;
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
}

// Clear progress on page load (reset game on F5)
window.addEventListener('load', () => {
    // Clear any saved progress
    localStorage.removeItem('secretGardenProgress');
    
    // Reset game state
    flowersFound = 0;
    discoveredFlowers = new Set();
    
    // Make sure all flowers are visible
    document.querySelectorAll('.flower').forEach(flower => {
        flower.style.display = 'block';
        flower.classList.remove('found');
    });
});
