
// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    console.log("Cozy Christmas Wonderland Loading...");

    // Snow Simulation
    const canvas = document.getElementById('snowCanvas');
    const ctx = canvas.getContext('2d');

    let snowflakes = [];
    let snowflakeCount = 350;
    let snowSpeed = 1.0;
    let snowSize = 1.5;
    let mouseX = 0;
    let mouseY = 0;
    let mouseDown = false;

    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Enhanced Snowflake class
    class Snowflake {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.radius = Math.random() * snowSize + 0.5;
            this.speed = Math.random() * snowSpeed + 0.5;
            this.wind = Math.random() * 0.6 - 0.3;
            this.opacity = Math.random() * 0.6 + 0.3;
            this.blur = this.radius > 2 ? 1.5 : 0;
            this.wobble = Math.random() * 0.5;
            this.wobbleSpeed = Math.random() * 0.03 + 0.01;
            this.wobbleOffset = Math.random() * Math.PI * 2;
        }

        update() {
            // Mouse wind effect
            if (mouseDown) {
                const dx = this.x - mouseX;
                const dy = this.y - mouseY;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 200) {
                    const force = (200 - distance) / 200;
                    this.x += (dx / distance) * force * 2.5;
                    this.y += (dy / distance) * force * 2;
                }
            }

            this.y += this.speed;
            this.x += this.wind;

            // Wobble effect
            this.x += Math.sin((Date.now() * this.wobbleSpeed) + this.wobbleOffset) * this.wobble;

            // Wrap around edges
            if (this.x > canvas.width + 20) this.x = -20;
            if (this.x < -20) this.x = canvas.width + 20;

            // Reset if off screen
            if (this.y > canvas.height) {
                this.x = Math.random() * canvas.width;
                this.y = -20;
                this.radius = Math.random() * snowSize + 0.5;
                this.speed = Math.random() * snowSpeed + 0.5;
            }
        }

        draw() {
            ctx.beginPath();

            // Create gradient for snowflake
            const gradient = ctx.createRadialGradient(
                this.x, this.y, 0,
                this.x, this.y, this.radius
            );
            gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity + 0.2})`);
            gradient.addColorStop(1, `rgba(255, 255, 255, ${this.opacity * 0.3})`);

            ctx.fillStyle = gradient;

            if (this.blur > 0) {
                ctx.shadowBlur = this.blur;
                ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
            }

            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();

            ctx.shadowBlur = 0;
        }
    }

    // Create initial snowflakes
    function createSnowflakes() {
        snowflakes = [];
        for (let i = 0; i < snowflakeCount; i++) {
            snowflakes.push(new Snowflake());
        }
    }

    createSnowflakes();

    // Animation loop
    function animateSnow() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw subtle night sky
        const gradient = ctx.createRadialGradient(
            canvas.width / 2, canvas.height / 2, 0,
            canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) / 2
        );
        gradient.addColorStop(0, 'rgba(11, 29, 42, 0.1)');
        gradient.addColorStop(1, 'rgba(2, 8, 13, 0.4)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw snowflakes
        snowflakes.forEach(flake => {
            flake.update();
            flake.draw();
        });

        requestAnimationFrame(animateSnow);
    }

    animateSnow();

    // Mouse interaction
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    document.addEventListener('mousedown', () => {
        mouseDown = true;
        document.body.style.cursor = 'grabbing';
    });

    document.addEventListener('mouseup', () => {
        mouseDown = false;
        document.body.style.cursor = 'default';
    });

    // Touch support
    document.addEventListener('touchstart', (e) => {
        mouseDown = true;
        mouseX = e.touches[0].clientX;
        mouseY = e.touches[0].clientY;
        document.body.style.cursor = 'grabbing';
    });

    document.addEventListener('touchmove', (e) => {
        e.preventDefault();
        mouseX = e.touches[0].clientX;
        mouseY = e.touches[0].clientY;
    });

    document.addEventListener('touchend', () => {
        mouseDown = false;
        document.body.style.cursor = 'default';
    });

    // Tree Lights System - Fixed positions
    const treeLightsContainer = document.getElementById('treeLights');
    const treeLightsToggle = document.getElementById('treeLightsToggle');
    const treeOrnamentsContainer = document.getElementById('treeOrnaments');
    let lightsActive = false;

    // Create tree lights with proper positions
    function createTreeLights() {
        treeLightsContainer.innerHTML = '';
        treeOrnamentsContainer.innerHTML = '';

        // Fixed light positions based on tree layers
        const lightPositions = [
            // Layer 5 (top)
            { x: 50, y: 15 },
            { x: 45, y: 25 },
            { x: 55, y: 25 },
            // Layer 4
            { x: 40, y: 35 },
            { x: 50, y: 35 },
            { x: 60, y: 35 },
            // Layer 3
            { x: 35, y: 45 },
            { x: 45, y: 45 },
            { x: 55, y: 45 },
            { x: 65, y: 45 },
            // Layer 2
            { x: 30, y: 55 },
            { x: 40, y: 55 },
            { x: 50, y: 55 },
            { x: 60, y: 55 },
            { x: 70, y: 55 },
            // Layer 1 (bottom)
            { x: 25, y: 65 },
            { x: 35, y: 65 },
            { x: 45, y: 65 },
            { x: 55, y: 65 },
            { x: 65, y: 65 },
            { x: 75, y: 65 }
        ];

        // Ornament positions
        const ornamentPositions = [
            { x: 48, y: 20, color: 'red' },
            { x: 52, y: 20, color: 'blue' },
            { x: 43, y: 30, color: 'gold' },
            { x: 57, y: 30, color: 'silver' },
            { x: 38, y: 40, color: 'red' },
            { x: 62, y: 40, color: 'blue' },
            { x: 33, y: 50, color: 'gold' },
            { x: 67, y: 50, color: 'silver' },
            { x: 28, y: 60, color: 'red' },
            { x: 72, y: 60, color: 'blue' }
        ];

        // Create lights
        lightPositions.forEach((pos, index) => {
            const light = document.createElement('div');
            light.className = 'tree-light';
            light.style.left = `${pos.x}%`;
            light.style.top = `${pos.y}%`;

            const colors = ['#ff3366', '#4dccff', '#ffcc00', '#33cc99'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            light.style.backgroundColor = color;
            light.style.color = color;
            light.style.animationDelay = `${index * 0.1}s`;

            if (lightsActive) {
                light.classList.add('active');
            }

            treeLightsContainer.appendChild(light);
        });

        // Create ornaments
        ornamentPositions.forEach((pos, index) => {
            const ornament = document.createElement('div');
            ornament.className = `ornament ${pos.color}`;
            ornament.style.left = `${pos.x}%`;
            ornament.style.top = `${pos.y}%`;
            ornament.style.animationDelay = `${index * 0.2}s`;

            treeOrnamentsContainer.appendChild(ornament);
        });
    }

    createTreeLights();

    // Toggle tree lights
    treeLightsToggle.addEventListener('click', function () {
        lightsActive = !lightsActive;
        const lights = document.querySelectorAll('.tree-light');

        lights.forEach(light => {
            if (lightsActive) {
                light.classList.add('active');
            } else {
                light.classList.remove('active');
            }
        });

        // Update button state
        if (lightsActive) {
            this.classList.add('active');
            this.querySelector('.btn-label').textContent = 'Lights On';
            playTwinkleSound();
        } else {
            this.classList.remove('active');
            this.querySelector('.btn-label').textContent = 'Lights';
        }
    });

    // Sound functions
    function playBellSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.5);

            gainNode.gift.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gift.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (e) {
            console.log('Audio not supported');
        }
    }

    function playTwinkleSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();

            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    const oscillator = audioContext.createOscillator();
                    const gainNode = audioContext.createGain();

                    oscillator.connect(gainNode);
                    gainNode.connect(audioContext.destination);

                    oscillator.type = 'triangle';
                    oscillator.frequency.setValueAtTime(1000 + i * 200, audioContext.currentTime);
                    oscillator.frequency.exponentialRampToValueAtTime(600 + i * 100, audioContext.currentTime + 0.3);

                    gainNode.gift.setValueAtTime(0.1, audioContext.currentTime);
                    gainNode.gift.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.3);

                    oscillator.start(audioContext.currentTime);
                    oscillator.stop(audioContext.currentTime + 0.3);
                }, i * 100);
            }
        } catch (e) {
            console.log('Audio not supported');
        }
    }

    // Music control with proper autoplay handling
    const musicToggle = document.getElementById('musicToggle');
    const christmasMusic = document.getElementById('christmasMusic');
    let musicPlaying = false;
    let musicEnabled = false;

    christmasMusic.volume = 0.3;

    // Enable music on first user interaction
    function enableMusic() {
        if (!musicEnabled) {
            musicEnabled = true;
            christmasMusic.play().then(() => {
                christmasMusic.pause();
                musicPlaying = false;
                updateMusicButton();
            }).catch(e => {
                console.log('Music initialization failed');
            });
        }
    }

    // Add click event to whole document to enable music
    document.addEventListener('click', enableMusic, { once: true });
    document.addEventListener('touchstart', enableMusic, { once: true });

    function updateMusicButton() {
        if (musicPlaying) {
            musicToggle.classList.add('active');
            musicToggle.querySelector('.btn-label').textContent = 'Music On';
        } else {
            musicToggle.classList.remove('active');
            musicToggle.querySelector('.btn-label').textContent = 'Music';
        }
    }

    musicToggle.addEventListener('click', function () {
        if (!musicEnabled) {
            // Enable music on first click
            christmasMusic.play().then(() => {
                christmasMusic.pause();
                musicEnabled = true;
                musicPlaying = false;
                updateMusicButton();
            }).catch(e => {
                console.log('Music initialization failed');
                // Try playing again
                christmasMusic.play().then(() => {
                    musicEnabled = true;
                    musicPlaying = true;
                    updateMusicButton();
                });
            });
            return;
        }
    });

    // Snow controls
    const snowControlsToggle = document.getElementById('snowControlsToggle');
    const controlsContent = document.getElementById('controlsContent');
    const closeControls = document.getElementById('closeControls');
    const snowDensity = document.getElementById('snowDensity');
    const snowSpeedInput = document.getElementById('snowSpeed');
    const snowSizeInput = document.getElementById('snowSize');
    const densityValue = document.getElementById('densityValue');
    const speedValue = document.getElementById('speedValue');
    const sizeValue = document.getElementById('sizeValue');
    const randomizeSnow = document.getElementById('randomizeSnow');
    const blizzardMode = document.getElementById('blizzardMode');

    // Toggle controls panel
    snowControlsToggle.addEventListener('click', function () {
        controlsContent.classList.toggle('active');
        this.classList.toggle('active');
    });

    closeControls.addEventListener('click', function () {
        controlsContent.classList.remove('active');
        snowControlsToggle.classList.remove('active');
    });

    // Close panel when clicking outside
    document.addEventListener('click', function (e) {
        if (!controlsContent.contains(e.target) &&
            !snowControlsToggle.contains(e.target) &&
            controlsContent.classList.contains('active')) {
            controlsContent.classList.remove('active');
            snowControlsToggle.classList.remove('active');
        }
    });

    // Update snow density
    snowDensity.addEventListener('input', function () {
        snowflakeCount = parseInt(this.value);
        densityValue.textContent = this.value;
        createSnowflakes();
    });

    // Update snow speed
    snowSpeedInput.addEventListener('input', function () {
        snowSpeed = parseFloat(this.value);
        speedValue.textContent = this.value;
        snowflakes.forEach(flake => {
            flake.speed = Math.random() * snowSpeed + 0.5;
        });
    });

    // Update snow size
    snowSizeInput.addEventListener('input', function () {
        snowSize = parseFloat(this.value);
        sizeValue.textContent = this.value;
        snowflakes.forEach(flake => {
            flake.radius = Math.random() * snowSize + 0.5;
            flake.blur = flake.radius > 2 ? 1.5 : 0;
        });
    });

    // Randomize snow
    randomizeSnow.addEventListener('click', function () {
        const randomDensity = Math.floor(Math.random() * 750) + 50;
        const randomSpeed = (Math.random() * 2.5 + 0.5).toFixed(1);
        const randomSize = (Math.random() * 4.5 + 0.5).toFixed(1);

        snowDensity.value = randomDensity;
        snowSpeedInput.value = randomSpeed;
        snowSizeInput.value = randomSize;

        // Trigger updates
        snowDensity.dispatchEvent(new Event('input'));
        snowSpeedInput.dispatchEvent(new Event('input'));
        snowSizeInput.dispatchEvent(new Event('input'));

        // Visual effect
        createSparkleEffect();
    });

    // Blizzard mode
    blizzardMode.addEventListener('click', function () {
        const originalDensity = snowflakeCount;
        const originalSpeed = snowSpeed;
        const originalSize = snowSize;

        // Set blizzard values
        snowDensity.value = 800;
        snowSpeedInput.value = 3;
        snowSizeInput.value = 2.5;
        snowDensity.dispatchEvent(new Event('input'));
        snowSpeedInput.dispatchEvent(new Event('input'));
        snowSizeInput.dispatchEvent(new Event('input'));

        // Change background
        document.body.style.background = "linear-gradient(135deg, #1a3a4a 0%, #030f17 100%)";

        // Revert after 5 seconds
        setTimeout(() => {
            snowDensity.value = originalDensity;
            snowSpeedInput.value = originalSpeed.toFixed(1);
            snowSizeInput.value = originalSize.toFixed(1);
            snowDensity.dispatchEvent(new Event('input'));
            snowSpeedInput.dispatchEvent(new Event('input'));
            snowSizeInput.dispatchEvent(new Event('input'));
            document.body.style.background = "";
        }, 5000);
    });

    // Gift interactions
    const gifts = document.querySelectorAll('.gift');
    const modals = document.querySelectorAll('.modal');
    const modalCloses = document.querySelectorAll('.modal-close');
    const magicButton = document.getElementById('magicButton');

    gifts.forEach(gift => {
        gift.addEventListener('click', function () {
            const giftNum = this.dataset.gift;
            document.getElementById(`giftModal${giftNum}`).classList.add('active');
            playBellSound();
            createGiftSparkles(this);
        });

        // Hover effect
        gift.addEventListener('mouseenter', function () {
            this.style.animationPlayState = 'paused';
            void this.offsetWidth;
            this.style.animationPlayState = 'running';
        });
    });

    // Close modals
    modalCloses.forEach(closeBtn => {
        closeBtn.addEventListener('click', function () {
            this.closest('.modal').classList.remove('active');
        });
    });

    // Close modal on outside click
    modals.forEach(modal => {
        modal.addEventListener('click', function (e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });

    // Magic button
    magicButton.addEventListener('click', function () {
        createMagicEffect();
        playTwinkleSound();
        this.innerHTML = '<i class="fas fa-check"></i> Magic Created!';
        this.style.background = 'linear-gradient(135deg, #33cc99, #00ffcc)';

        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-magic"></i> Create Magic';
            this.style.background = 'linear-gradient(135deg, #ff3366, #ffcc00)';
        }, 2000);
    });

    // Snowman interaction
    const snowman = document.querySelector('.snowman');
    snowman.addEventListener('click', function () {
        wobbleSnowman();
        playBellSound();
    });

    function wobbleSnowman() {
        snowman.style.animation = 'none';
        void snowman.offsetWidth;

        const keyframes = [
            { transform: 'translateX(0)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(-5px)' },
            { transform: 'translateX(5px)' },
            { transform: 'translateX(0)' }
        ];

        snowman.animate(keyframes, {
            duration: 600,
            easing: 'ease-in-out'
        });
    }

    function createGiftSparkles(gift) {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.style.position = 'absolute';
                sparkle.style.width = '8px';
                sparkle.style.height = '8px';
                sparkle.style.background = 'radial-gradient(circle, #fff, #ff0)';
                sparkle.style.borderRadius = '50%';
                sparkle.style.left = '50%';
                sparkle.style.top = '50%';
                sparkle.style.transform = 'translate(-50%, -50%)';
                sparkle.style.pointerEvents = 'none';
                sparkle.style.zIndex = '1000';
                sparkle.style.opacity = '0';
                sparkle.style.boxShadow = '0 0 12px #ff0';
                sparkle.style.transition = 'all 0.5s ease';

                gift.appendChild(sparkle);

                setTimeout(() => {
                    sparkle.style.opacity = '1';
                    sparkle.style.transform = `translate(-50%, -50%) scale(2) translate(${(Math.random() - 0.5) * 50
                        }px, ${(Math.random() - 0.5) * 50
                        }px)`;
                }, 10);

                setTimeout(() => {
                    sparkle.style.opacity = '0';
                    setTimeout(() => sparkle.remove(), 500);
                }, 500);
            }, i * 80);
        }
    }

    function createSparkleEffect() {
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.style.position = 'fixed';
                sparkle.style.width = `${Math.random() * 8 + 4}px`;
                sparkle.style.height = sparkle.style.width;
                sparkle.style.background = 'radial-gradient(circle, #fff, #ff0)';
                sparkle.style.borderRadius = '50%';
                sparkle.style.left = `${Math.random() * 100}vw`;
                sparkle.style.top = `${Math.random() * 100}vh`;
                sparkle.style.pointerEvents = 'none';
                sparkle.style.zIndex = '1000';
                sparkle.style.opacity = '0';
                sparkle.style.boxShadow = '0 0 15px #ff0';
                sparkle.style.transition = 'all 1s ease';

                document.body.appendChild(sparkle);

                setTimeout(() => {
                    sparkle.style.opacity = '1';
                    sparkle.style.transform = `translate(${(Math.random() - 0.5) * 80
                        }px, ${(Math.random() - 0.5) * 80
                        }px) scale(1.5)`;
                }, 10);

                setTimeout(() => {
                    sparkle.style.opacity = '0';
                    setTimeout(() => sparkle.remove(), 1000);
                }, 1000);
            }, i * 100);
        }
    }

    function createMagicEffect() {
        const colors = ['#ff3366', '#4dccff', '#ffcc00', '#33cc99'];

        for (let i = 0; i < 12; i++) {
            setTimeout(() => {
                const magic = document.createElement('div');
                magic.style.position = 'fixed';
                magic.style.width = `${Math.random() * 30 + 15}px`;
                magic.style.height = magic.style.width;
                magic.style.background = `radial-gradient(circle, ${colors[Math.floor(Math.random() * colors.length)]}, transparent)`;
                magic.style.borderRadius = '50%';
                magic.style.left = `${Math.random() * 100}vw`;
                magic.style.top = `${Math.random() * 100}vh`;
                magic.style.pointerEvents = 'none';
                magic.style.zIndex = '1000';
                magic.style.opacity = '0';
                magic.style.filter = 'blur(4px)';
                magic.style.transition = 'all 1.5s ease';

                document.body.appendChild(magic);

                setTimeout(() => {
                    magic.style.opacity = '0.6';
                    magic.style.transform = `scale(${Math.random() * 1.5 + 0.5}) translate(${(Math.random() - 0.5) * 150
                        }px, ${(Math.random() - 0.5) * 150
                        }px)`;
                }, 10);

                setTimeout(() => {
                    magic.style.opacity = '0';
                    setTimeout(() => magic.remove(), 1500);
                }, 1500);
            }, i * 120);
        }
    }

    // Recreate lights on window resize
    window.addEventListener('resize', createTreeLights);

    console.log("Cozy Christmas Wonderland Loaded Successfully!");
});