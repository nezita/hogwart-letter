// JavaScript for Hogwarts Letter Interactivity

document.addEventListener('DOMContentLoaded', function() {
    const nameInput = document.getElementById('recipientName');
    
    // Auto-resize input field based on content
    function adjustInputWidth() {
        const minWidth = 150;
        const maxWidth = 300;
        
        // Create a temporary span to measure text width
        const tempSpan = document.createElement('span');
        tempSpan.style.font = window.getComputedStyle(nameInput).font;
        tempSpan.style.visibility = 'hidden';
        tempSpan.style.position = 'absolute';
        tempSpan.textContent = nameInput.value || nameInput.placeholder;
        
        document.body.appendChild(tempSpan);
        const textWidth = tempSpan.offsetWidth + 20; // Add some padding
        document.body.removeChild(tempSpan);
        
        nameInput.style.width = Math.min(Math.max(textWidth, minWidth), maxWidth) + 'px';
    }
    
    // Adjust width on input
    nameInput.addEventListener('input', adjustInputWidth);
    
    // Initial adjustment
    adjustInputWidth();
    
    // Add subtle animation when typing
    nameInput.addEventListener('focus', function() {
        this.style.transition = 'all 0.3s ease';
        this.style.transform = 'scale(1.02)';
    });
    
    nameInput.addEventListener('blur', function() {
        this.style.transform = 'scale(1)';
    });
    
    // Save name to localStorage
    nameInput.addEventListener('input', function() {
        localStorage.setItem('hogwartsRecipientName', this.value);
    });
    
    // Load saved name
    const savedName = localStorage.getItem('hogwartsRecipientName');
    if (savedName) {
        nameInput.value = savedName;
        adjustInputWidth();
    }
    
    // Add magical typing effect
    nameInput.addEventListener('keydown', function(e) {
        // Add a subtle shake animation on certain keys for magical effect
        if (e.key === 'Enter') {
            this.style.animation = 'magicalGlow 0.5s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        }
    });
});

// Add magical text effects
function addMagicalEffects() {
    const letterTexts = document.querySelectorAll('.letter-text');
    const nameInput = document.getElementById('recipientName');
    
    // Add random magical sparkles when hovering over text
    letterTexts.forEach(text => {
        text.addEventListener('mouseenter', () => {
            createSparkle(text);
        });
    });
    
    // Add typing sound effect simulation
    if (nameInput) {
        nameInput.addEventListener('input', () => {
            // Visual feedback for typing
            nameInput.style.textShadow = '0 0 5px rgba(255, 215, 0, 0.6)';
            setTimeout(() => {
                nameInput.style.textShadow = 'none';
            }, 150);
        });
    }
}

function createSparkle(element) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'absolute';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.width = '4px';
    sparkle.style.height = '4px';
    sparkle.style.borderRadius = '50%';
    sparkle.style.background = 'radial-gradient(circle, rgba(255,215,0,0.8) 0%, rgba(255,215,0,0.3) 50%, transparent 100%)';
    sparkle.style.zIndex = '1000';
    
    const rect = element.getBoundingClientRect();
    sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
    sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
    
    sparkle.style.animation = 'elegantFloat 2s ease-out forwards';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        if (document.body.contains(sparkle)) {
            document.body.removeChild(sparkle);
        }
    }, 2000);
}

// Magical letter reveal effect
function revealLetterMagically() {
    const letterContainer = document.querySelector('.letter-container');
    letterContainer.style.opacity = '0';
    
    setTimeout(() => {
        letterContainer.style.transition = 'opacity 2s ease-in-out';
        letterContainer.style.opacity = '1';
    }, 100);
}

// Add CSS animation for magical effect
const style = document.createElement('style');
style.textContent = `
    @keyframes magicalGlow {
        0% { box-shadow: 0 0 5px rgba(255, 215, 0, 0.5); }
        50% { box-shadow: 0 0 15px rgba(255, 215, 0, 0.8); }
        100% { box-shadow: 0 0 5px rgba(255, 215, 0, 0.5); }
    }
    
    @keyframes elegantFloat {
        0% {
            opacity: 0;
            transform: translateY(0px) scale(0.3);
        }
        30% {
            opacity: 1;
            transform: translateY(-15px) scale(1);
        }
        70% {
            opacity: 0.8;
            transform: translateY(-35px) scale(0.8);
        }
        100% {
            opacity: 0;
            transform: translateY(-50px) scale(0.1);
        }
    }
    
    .name-input:focus {
        box-shadow: 0 0 8px rgba(255, 215, 0, 0.3);
        text-shadow: 0 0 3px rgba(255, 215, 0, 0.5);
    }
`;
document.head.appendChild(style);

// Create floating candles
function createFloatingCandles() {
    console.log('Creating candles...'); // Debug log
    const candlesContainer = document.getElementById('candlesContainer');
    
    if (!candlesContainer) {
        console.error('Candles container not found!');
        return;
    }
    
    const numberOfCandles = 6;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    // Calculate letter dimensions and dark areas
    const letterWidth = 600; // Max width of letter
    const letterHeight = window.innerHeight * 0.8; // Approximate letter height
    
    // Define the dark side areas around the letter
    const leftDarkArea = {
        x: 50,
        y: centerY - (letterHeight / 2),
        width: centerX - (letterWidth / 2) - 100,
        height: letterHeight
    };
    
    const rightDarkArea = {
        x: centerX + (letterWidth / 2) + 50,
        y: centerY - (letterHeight / 2),
        width: centerX - (letterWidth / 2) - 100,
        height: letterHeight
    };
    
    // Divide each dark area into 3 zones
    const zoneHeight = letterHeight / 3;
    
    for (let i = 0; i < numberOfCandles; i++) {
        // Create candle holder
        const candleHolder = document.createElement('div');
        candleHolder.classList.add('candle-holder');
        
        // Create main candle body
        const candle = document.createElement('div');
        candle.classList.add('candle');
        
        // Create candle elements
        const blinkingGlow = document.createElement('div');
        blinkingGlow.classList.add('candle-blinking-glow');
        
        const thread = document.createElement('div');
        thread.classList.add('candle-thread');
        
        const glow = document.createElement('div');
        glow.classList.add('candle-glow');
        
        const flame = document.createElement('div');
        flame.classList.add('candle-flame');
        
        // Assemble candle
        candle.appendChild(blinkingGlow);
        candle.appendChild(thread);
        candle.appendChild(glow);
        candle.appendChild(flame);
        candleHolder.appendChild(candle);
        
        let zone, area, zoneIndex;
        
        if (i < 3) {
            // Left side candles
            area = leftDarkArea;
            zoneIndex = i;
        } else {
            // Right side candles
            area = rightDarkArea;
            zoneIndex = i - 3;
        }
        
        // Calculate zone boundaries
        const zoneY = area.y + (zoneIndex * zoneHeight);
        const zoneX = area.x;
        const zoneW = area.width;
        const zoneH = zoneHeight;
        
        // Random starting position within the zone
        let startX = zoneX + Math.random() * zoneW;
        let startY = zoneY + Math.random() * zoneH;
        
        // Store zone boundaries for movement constraints
        candleHolder.dataset.zoneX = zoneX;
        candleHolder.dataset.zoneY = zoneY;
        candleHolder.dataset.zoneW = zoneW;
        candleHolder.dataset.zoneH = zoneH;
        candleHolder.dataset.originalX = startX;
        candleHolder.dataset.originalY = startY;
        
        candleHolder.style.left = startX + 'px';
        candleHolder.style.top = startY + 'px';
        candleHolder.style.position = 'absolute';
        candleHolder.style.zIndex = '15';
        
        candlesContainer.appendChild(candleHolder);
        console.log(`Created candle ${i} at ${startX}, ${startY}`); // Debug log
        
        // Check if anime.js is available
        if (typeof anime !== 'undefined') {
            // Movement constrained within each candle's zone
            const maxMoveX = Math.min(60, zoneW * 0.4); // Don't move more than 40% of zone width
            const maxMoveY = Math.min(40, zoneH * 0.3); // Don't move more than 30% of zone height
            
            anime({
                targets: candleHolder,
                // Random movement within zone boundaries
                translateY: function() {
                    return anime.random(-maxMoveY, maxMoveY);
                },
                translateX: function() {
                    return anime.random(-maxMoveX, maxMoveX);
                },
                // Gentle rotation
                rotate: function() {
                    return anime.random(-4, 4);
                },
                // Subtle scale variation
                scale: function() {
                    return anime.random(0.9, 1.1);
                },
                // Flickering candlelight effect
                opacity: [
                    { value: anime.random(0.7, 1), duration: anime.random(2000, 4000) },
                    { value: anime.random(0.8, 1), duration: anime.random(1500, 3000) }
                ],
                duration: function() {
                    return anime.random(5000, 10000); // Slow, contemplative movement
                },
                loop: true,
                easing: 'easeInOutQuad',
                delay: i * 800,
                direction: 'alternate',
                complete: function() {
                    // Ensure candle stays in its zone after animation
                    const rect = candle.getBoundingClientRect();
                    const zX = parseFloat(candle.dataset.zoneX);
                    const zY = parseFloat(candle.dataset.zoneY);
                    const zW = parseFloat(candle.dataset.zoneW);
                    const zH = parseFloat(candle.dataset.zoneH);
                }
            });
        } else {
            console.warn('Anime.js not loaded, using CSS animations');
            // Fallback to CSS animations
            candle.style.animation = `float ${4 + Math.random() * 2}s ease-in-out infinite alternate`;
        }
    }
}

// Initialize magical effects
addMagicalEffects();
revealLetterMagically();

// Create candles with a small delay to ensure everything is loaded
setTimeout(() => {
    createFloatingCandles();
}, 500);