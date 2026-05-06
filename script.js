// Particle animation for live wallpaper effect with mouse interaction
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 100;
let mouse = { x: null, y: null };
const interactionRadius = 150; // Radius around mouse for interaction

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
        this.baseSize = this.size; // Store original size
        this.opacity = Math.random() * 0.5 + 0.2;
        this.baseOpacity = this.opacity; // Store original opacity
        this.color = `rgba(255, 255, 255, ${this.opacity})`;
        this.interacting = false;
    }

    update() {
        // Calculate distance to mouse
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < interactionRadius) {
            // Particle is within interaction radius
            this.interacting = true;
            const intensity = 1 - (distance / interactionRadius); // 0 to 1 based on proximity

            // Increase size based on proximity
            this.size = this.baseSize + (intensity * 3);

            // Change color to a warm glow
            const r = Math.floor(255 * intensity + 100);
            const g = Math.floor(200 * intensity + 55);
            const b = Math.floor(150 * intensity + 105);
            this.opacity = this.baseOpacity + (intensity * 0.3);
            this.color = `rgba(${r}, ${g}, ${b}, ${this.opacity})`;

            // Slightly repel particles from mouse
            const force = intensity * 0.02;
            this.vx += (dx / distance) * force;
            this.vy += (dy / distance) * force;

            // Limit velocity
            const maxSpeed = 2;
            const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
            if (speed > maxSpeed) {
                this.vx = (this.vx / speed) * maxSpeed;
                this.vy = (this.vy / speed) * maxSpeed;
            }
        } else {
            // Particle is outside interaction radius
            this.interacting = false;
            this.size = Math.max(this.size - 0.1, this.baseSize); // Gradually return to base size
            this.opacity = Math.max(this.opacity - 0.01, this.baseOpacity); // Gradually return to base opacity
            this.color = `rgba(255, 255, 255, ${this.opacity})`;
        }

        // Update position
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        // Keep particles in bounds
        this.x = Math.max(0, Math.min(canvas.width, this.x));
        this.y = Math.max(0, Math.min(canvas.height, this.y));
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();

        // Add glow effect for interacting particles
        if (this.interacting) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }
}

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

// Mouse tracking
const cursorGlow = document.querySelector('.cursor-glow');

canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;

    // Update cursor glow position
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
    cursorGlow.classList.remove('hidden');
});

canvas.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
    cursorGlow.classList.add('hidden');
});

// Touch support for mobile
canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    mouse.x = touch.clientX - rect.left;
    mouse.y = touch.clientY - rect.top;

    // Update cursor glow position for touch
    cursorGlow.style.left = touch.clientX + 'px';
    cursorGlow.style.top = touch.clientY + 'px';
    cursorGlow.classList.remove('hidden');
});

canvas.addEventListener('touchend', () => {
    mouse.x = null;
    mouse.y = null;
    cursorGlow.classList.add('hidden');
});

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Smooth scrolling for navigation links with offset for fixed header
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            const headerOffset = document.querySelector('header').offsetHeight;
            const elementPosition = targetElement.offsetTop;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(255, 255, 255, 0.1)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.webkitBackdropFilter = 'blur(20px)';
    } else {
        header.style.background = 'transparent';
        header.style.backdropFilter = 'none';
        header.style.webkitBackdropFilter = 'none';
    }
});