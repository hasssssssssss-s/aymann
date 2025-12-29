// Main JavaScript functionality for the website

// Invitation page functionality
function sayYes() {
    const celebration = document.getElementById('celebration');
    celebration.classList.remove('hidden');
    
    // Create cracker/firework effect
    createCrackerEffect();
    
    // Auto-hide celebration after 8 seconds
    setTimeout(() => {
        celebration.classList.add('hidden');
    }, 8000);
}

// Move No button randomly when hovered/touched
function moveNoButton() {
    const noBtn = document.getElementById('noBtn');
    const container = document.querySelector('.cosmic-container');
    
    // Haptic feedback on mobile
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
    }
    
    // Change background color to Barbie colors randomly
    const colors = ['#ff69b4', '#ff1493', '#ffd700', '#ff9a9e', '#fecfef', '#fad0c4'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.background = `linear-gradient(135deg, ${randomColor} 0%, #fecfef 50%, #fad0c4 100%)`;
    
    // Get container dimensions
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    // Calculate random position within container
    const maxX = containerRect.width - btnRect.width - 40;
    const maxY = containerRect.height - btnRect.height - 40;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    // Move button to random position
    noBtn.style.position = 'absolute';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.zIndex = '1000';
    
    // Add shake effect
    noBtn.style.animation = 'shake 0.5s ease-in-out';
    
    setTimeout(() => {
        noBtn.style.animation = '';
    }, 500);
}

// Create cracker/firework effect
function createCrackerEffect() {
    // Haptic feedback for celebration
    if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200, 100, 200]);
    }
    
    // Simple confetti effect
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.innerHTML = '🎉';
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-20px';
            confetti.style.fontSize = '1.5rem';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '3500';
            
            document.body.appendChild(confetti);
            
            // Simple falling animation
            confetti.animate([
                { 
                    transform: 'translateY(-20px) rotate(0deg)', 
                    opacity: 1 
                },
                { 
                    transform: 'translateY(100vh) rotate(720deg)', 
                    opacity: 0 
                }
            ], {
                duration: 2000,
                easing: 'linear'
            }).onfinish = () => confetti.remove();
        }, i * 50);
    }
}

// Add twinkling effect to stars and glitter enhancement
document.addEventListener('DOMContentLoaded', function() {
    const stars = document.querySelectorAll('.star');
    stars.forEach(star => {
        setInterval(() => {
            star.style.opacity = Math.random();
        }, Math.random() * 2000 + 1000);
    });
    
    // Add gentle floating animation to planets
    const planets = document.querySelectorAll('.planet');
    planets.forEach(planet => {
        planet.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2) rotate(0deg)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        planet.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Enhanced glitter effect
    createFloatingGlitter();
});

// Create floating glitter particles
function createFloatingGlitter() {
    setInterval(() => {
        const glitter = document.createElement('div');
        glitter.innerHTML = '✨';
        glitter.style.position = 'fixed';
        glitter.style.left = Math.random() * 100 + 'vw';
        glitter.style.top = '-20px';
        glitter.style.fontSize = (Math.random() * 1 + 0.8) + 'rem';
        glitter.style.pointerEvents = 'none';
        glitter.style.zIndex = '1';
        
        document.body.appendChild(glitter);
        
        // Animate glitter falling
        glitter.animate([
            { 
                transform: 'translateY(-20px) rotate(0deg)', 
                opacity: 0.8 
            },
            { 
                transform: 'translateY(100vh) rotate(360deg)', 
                opacity: 0 
            }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'linear'
        }).onfinish = () => glitter.remove();
    }, 300);
}

// Add touch feedback for mobile
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
            // Add haptic feedback
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
        });
        
        button.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Mobile-specific cool effects
    addMobileCoolEffects();
});

// Cool mobile-specific effects
function addMobileCoolEffects() {
    // Tilt effect on mobile
    if (window.DeviceOrientationEvent) {
        window.addEventListener('deviceorientation', function(e) {
            const tiltX = e.gamma; // left-right tilt
            const tiltY = e.beta;  // front-back tilt
            
            const container = document.querySelector('.cosmic-container');
            if (container) {
                container.style.transform = `perspective(1000px) rotateX(${tiltY * 0.1}deg) rotateY(${tiltX * 0.1}deg)`;
            }
        });
    }
    
    // Touch ripple effect
    document.addEventListener('touchstart', function(e) {
        const touch = e.touches[0];
        const ripple = document.createElement('div');
        ripple.style.position = 'fixed';
        ripple.style.left = touch.clientX + 'px';
        ripple.style.top = touch.clientY + 'px';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 105, 180, 0.6)';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '9999';
        ripple.style.transform = 'translate(-50%, -50%)';
        
        document.body.appendChild(ripple);
        
        ripple.animate([
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
            { transform: 'translate(-50%, -50%) scale(4)', opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        }).onfinish = () => ripple.remove();
    });
    
    // Swipe gestures
    let startX, startY;
    document.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(e) {
        if (!startX || !startY) return;
        
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        
        const diffX = startX - endX;
        const diffY = startY - endY;
        
        // Swipe up for extra sparkles
        if (Math.abs(diffY) > Math.abs(diffX) && diffY > 50) {
            createSwipeSparkles();
        }
        
        startX = null;
        startY = null;
    });
}

// Swipe sparkles effect
function createSwipeSparkles() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = Math.random() * 100 + 'vw';
            sparkle.style.bottom = '-20px';
            sparkle.style.fontSize = '1.5rem';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            
            document.body.appendChild(sparkle);
            
            sparkle.animate([
                { transform: 'translateY(0px) scale(0)', opacity: 1 },
                { transform: 'translateY(-100vh) scale(1.5)', opacity: 0 }
            ], {
                duration: 1500,
                easing: 'ease-out'
            }).onfinish = () => sparkle.remove();
        }, i * 50);
    }
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const activeElement = document.activeElement;
        if (activeElement.tagName === 'BUTTON') {
            activeElement.click();
        }
    }
});

// Add CSS animations for shake and screen shake effects
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    @keyframes screenShake {
        0%, 100% { transform: translateX(0); }
        10% { transform: translateX(-5px); }
        20% { transform: translateX(5px); }
        30% { transform: translateX(-5px); }
        40% { transform: translateX(5px); }
        50% { transform: translateX(-5px); }
        60% { transform: translateX(5px); }
        70% { transform: translateX(-5px); }
        80% { transform: translateX(5px); }
        90% { transform: translateX(-5px); }
    }
`;
document.head.appendChild(style);