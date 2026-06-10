<script setup>
import { computed, onMounted } from 'vue'

// Function to get the current time period (morning, day, evening)
const getBackgroundImage = () => {
  const hour = new Date().getHours()
  
  if (hour >= 5 && hour < 9) {
    return 'bg_morning.png'
  } else if (hour >= 9 && hour < 18) {
    return 'bg_day.png'
  } else {
    return 'bg_evening.png'
  }
}

// Computed property for the background image URL
const backgroundImage = computed(() => {
  const imageName = getBackgroundImage()
  return `url(/${imageName})`
})

// Style binding for the root element
const rootStyle = computed(() => ({
  backgroundImage: backgroundImage.value,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundAttachment: 'fixed'
}))

onMounted(() => {
  const skyElement = document.querySelector('.clouds');
    let activeBirds = 0;
    const maxActiveBirds = 10;

    // Create a minimalist heron/crane bird SVG element composed of simple ink-style strokes
    function createBirdSVG() {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '60');
        svg.setAttribute('height', '45');
        svg.setAttribute('viewBox', '0 0 40 30');
        svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        svg.classList.add('bird');
        svg.style.overflow = 'visible';

        // Body / torso (subtle filled ink brush)
        const body = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
        body.setAttribute('cx', '18');
        body.setAttribute('cy', '17');
        body.setAttribute('rx', '7');
        body.setAttribute('ry', '5');
        body.setAttribute('fill', '#000');
        body.setAttribute('opacity', '0.95');

        // Head
        const head = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        head.setAttribute('cx', '26');
        head.setAttribute('cy', '12');
        head.setAttribute('r', '2');
        head.setAttribute('fill', '#000');

        // Left wing (graceful curve, uses Q so existing selectors still match)
        const leftWing = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        leftWing.setAttribute('d', 'M 16 13 Q 10 8 6 12 Q 10 10 14 12');
        leftWing.setAttribute('stroke', '#000');
        leftWing.setAttribute('stroke-width', '2.2');
        leftWing.setAttribute('fill', 'none');
        leftWing.setAttribute('stroke-linecap', 'round');
        leftWing.setAttribute('stroke-linejoin', 'round');
        leftWing.style.transformOrigin = '16px 13px';
        leftWing.style.transformBox = 'fill-box';

        // Right wing (mirror curve)
        const rightWing = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        rightWing.setAttribute('d', 'M 22 13 Q 28 8 34 12 Q 30 10 26 12');
        rightWing.setAttribute('stroke', '#000');
        rightWing.setAttribute('stroke-width', '2.2');
        rightWing.setAttribute('fill', 'none');
        rightWing.setAttribute('stroke-linecap', 'round');
        rightWing.setAttribute('stroke-linejoin', 'round');
        rightWing.style.transformOrigin = '22px 13px';
        rightWing.style.transformBox = 'fill-box';

        // Tail (subtle ink flick)
        const tail = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        tail.setAttribute('d', 'M 12 16 L 8 19 L 11 16');
        tail.setAttribute('fill', '#000');
        tail.setAttribute('opacity', '0.95');

        svg.appendChild(body);
        svg.appendChild(head);
        svg.appendChild(leftWing);
        svg.appendChild(rightWing);
        svg.appendChild(tail);

        return svg;
    }

    // Spawn a single bird with random properties
    function spawnBird() {
        if (activeBirds >= maxActiveBirds) return;
        
        const bird = createBirdSVG();
        const direction = Math.random() > 0.5 ? 'ltr' : 'rtl';
        const duration = 10 + Math.random() * 8; // 10-18 seconds
        const verticalPosition = Math.random() * 60; // 0-60% of sky height
        
        // Create wrapper element for flight animation
        const wrapper = document.createElement('div');
        wrapper.style.position = 'absolute';
        wrapper.style.top = verticalPosition + '%';
        wrapper.style.left = '0';
        wrapper.style.width = '60px';
        wrapper.style.height = '45px';
        wrapper.style.animation = `bird-fly-${direction} ${duration}s linear forwards`;
        
        // Add bird to wrapper
        bird.style.position = 'relative';
        wrapper.appendChild(bird);
        
        skyElement.appendChild(wrapper);
        activeBirds++;
        
        // Remove wrapper and decrement counter when animation completes
        wrapper.addEventListener('animationend', (e) => {
            if (e.animationName === `bird-fly-${direction}`) {
                wrapper.remove();
                activeBirds--;
            }
        }, { once: true });
    }

    // Burst spawn 3-5 birds on page load
    function spawnBirdBurst() {
        const burstCount = 2 + Math.floor(Math.random() * 2); // 3-5 birds
        for (let i = 0; i < burstCount; i++) {
            setTimeout(() => {
                spawnBird();
            }, i * 800); // Stagger spawn by 300ms for visual effect
        }
    }

    // Spawn occasional birds every 7-10 seconds
    function startOccasionalSpawning() {
        setInterval(() => {
            if (Math.random() > 0.3) { // 70% chance to spawn
                spawnBird();
            }
        }, 7000 + Math.random() * 3000); // 7-10 seconds
    }

    // Initialize on page load
    function initializeBirds() {
        if (!skyElement) {
            console.error('Sky element not found');
            return;
        }
        spawnBirdBurst();
        startOccasionalSpawning();
    }

    // Try immediate initialization first (in case DOMContentLoaded already fired)
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeBirds);
    } else {
        initializeBirds();
    }
})
</script>

<template>
  <div :style="rootStyle" class="w-full h-full flex flex-col">
    <div class="clouds w-full flex flex-row flex-3 justify-around items-center flex-wrap p-8 gap-6">
        <!-- CLOUD 1 -->
        <svg class="animate-[animate-cloud_5s_ease-in-out_infinite_alternate]" width="360" height="220" viewBox="0 0 700 420" xmlns="http://www.w3.org/2000/svg">

            <defs>
                <clipPath id="cloud1Clip">
                    <path
                        d="
                        M170 300
                        C90 300, 60 250, 60 210
                        C60 160, 100 120, 150 125
                        C165 70, 220 40, 290 55
                        C340 10, 430 20, 470 80
                        C560 70, 630 120, 630 200
                        C670 220, 670 310, 590 320
                        C560 370, 480 380, 430 350
                        C390 390, 300 390, 250 350
                        C210 370, 150 350, 170 300
                        Z
                        "
                    />
                </clipPath>
            </defs>

            <!-- SHADOW -->
            <path
                fill="#908933"
                transform="translate(5 6)"
                d="
                    M170 300
                    C90 300, 60 250, 60 210
                    C60 160, 100 120, 150 125
                    C165 70, 220 40, 290 55
                    C340 10, 430 20, 470 80
                    C560 70, 630 120, 630 200
                    C670 220, 670 310, 590 320
                    C560 370, 480 380, 430 350
                    C390 390, 300 390, 250 350
                    C210 370, 150 350, 170 300
                    Z
                "
            />

            <!-- IMAGE -->
            <image
                href="https://picsum.photos/360/220"
                width="700"
                height="420"
                preserveAspectRatio="xMidYMid slice"
                clip-path="url(#cloud1Clip)"
            />

            <!-- OUTLINE -->
            <path
                fill="none"
                stroke="#000"
                stroke-width="0"
                stroke-linejoin="round"
                stroke-linecap="round"
                d="
                    M170 300
                    C90 300, 60 250, 60 210
                    C60 160, 100 120, 150 125
                    C165 70, 220 40, 290 55
                    C340 10, 430 20, 470 80
                    C560 70, 630 120, 630 200
                    C670 220, 670 310, 590 320
                    C560 370, 480 380, 430 350
                    C390 390, 300 390, 250 350
                    C210 370, 150 350, 170 300
                    Z
                "
            />
        </svg>

        <!-- CLOUD 2 -->
        <svg class="animate-[animate-cloud2_7s_ease-in-out_infinite_alternate]" width="360" height="220" viewBox="0 0 700 420" xmlns="http://www.w3.org/2000/svg">

            <defs>
                <clipPath id="cloud2Clip">
                    <path
                        d="
                        M100 280
                        C40 280, 20 240, 25 200
                        C30 140, 80 100, 140 105
                        C150 50, 200 20, 270 30
                        C310 10, 380 15, 420 50
                        C480 35, 560 60, 590 120
                        C650 110, 680 160, 680 220
                        C680 280, 640 330, 570 340
                        C550 380, 480 390, 420 360
                        C380 390, 310 395, 260 370
                        C220 390, 140 380, 100 280
                        Z
                        "
                    />
                </clipPath>
            </defs>

            <!-- SHADOW -->
            <path
                fill="#908933"
                transform="translate(5 6)"
                d="
                    M100 280
                    C40 280, 20 240, 25 200
                    C30 140, 80 100, 140 105
                    C150 50, 200 20, 270 30
                    C310 10, 380 15, 420 50
                    C480 35, 560 60, 590 120
                    C650 110, 680 160, 680 220
                    C680 280, 640 330, 570 340
                    C550 380, 480 390, 420 360
                    C380 390, 310 395, 260 370
                    C220 390, 140 380, 100 280
                    Z
                "
            />

            <!-- IMAGE -->
            <image
                href="https://picsum.photos/360/220?random=2"
                width="700"
                height="420"
                preserveAspectRatio="xMidYMid slice"
                clip-path="url(#cloud2Clip)"
            />

            <!-- OUTLINE -->
            <path
                fill="none"
                stroke="#eafaf7"
                stroke-width="0"
                stroke-linejoin="round"
                stroke-linecap="round"
                d="
                    M100 280
                    C40 280, 20 240, 25 200
                    C30 140, 80 100, 140 105
                    C150 50, 200 20, 270 30
                    C310 10, 380 15, 420 50
                    C480 35, 560 60, 590 120
                    C650 110, 680 160, 680 220
                    C680 280, 640 330, 570 340
                    C550 380, 480 390, 420 360
                    C380 390, 310 395, 260 370
                    C220 390, 140 380, 100 280
                    Z
                "
            />
        </svg>

        <!-- CLOUD 3 -->
        <svg class="animate-[animate-cloud_6s_ease-in-out_infinite_alternate]" width="360" height="220" viewBox="0 0 700 420" xmlns="http://www.w3.org/2000/svg">

            <defs>
                <clipPath id="cloud3Clip">
                    <path
                        d="
                        M200 320
                        C120 320, 70 280, 60 230
                        C40 200, 50 150, 100 140
                        C110 80, 160 50, 230 60
                        C250 20, 320 10, 380 40
                        C420 15, 480 20, 510 60
                        C570 40, 640 80, 650 150
                        C680 140, 700 180, 700 230
                        C700 310, 650 360, 580 370
                        C560 390, 510 395, 470 375
                        C440 400, 370 405, 320 385
                        C280 405, 220 405, 200 320
                        Z
                        "
                    />
                </clipPath>
            </defs>

            <!-- SHADOW -->
            <path
                fill="#908933"
                transform="translate(5 6)"
                d="
                    M200 320
                    C120 320, 70 280, 60 230
                    C40 200, 50 150, 100 140
                    C110 80, 160 50, 230 60
                    C250 20, 320 10, 380 40
                    C420 15, 480 20, 510 60
                    C570 40, 640 80, 650 150
                    C680 140, 700 180, 700 230
                    C700 310, 650 360, 580 370
                    C560 390, 510 395, 470 375
                    C440 400, 370 405, 320 385
                    C280 405, 220 405, 200 320
                    Z
                "
            />

            <!-- IMAGE -->
            <image
                href="https://picsum.photos/360/220?random=3"
                width="700"
                height="420"
                preserveAspectRatio="xMidYMid slice"
                clip-path="url(#cloud3Clip)"
            />

            <!-- OUTLINE -->
            <path
                fill="none"
                stroke="#eafaf7"
                stroke-width="0"
                stroke-linejoin="round"
                stroke-linecap="round"
                d="
                    M200 320
                    C120 320, 70 280, 60 230
                    C40 200, 50 150, 100 140
                    C110 80, 160 50, 230 60
                    C250 20, 320 10, 380 40
                    C420 15, 480 20, 510 60
                    C570 40, 640 80, 650 150
                    C680 140, 700 180, 700 230
                    C700 310, 650 360, 580 370
                    C560 390, 510 395, 470 375
                    C440 400, 370 405, 320 385
                    C280 405, 220 405, 200 320
                    Z
                "
            />
        </svg>

        <!-- CLOUD 4 -->
        <svg class="animate-[animate-cloud2_4s_ease-in-out_infinite_alternate]" width="360" height="220" viewBox="0 0 700 420" xmlns="http://www.w3.org/2000/svg">

            <defs>
                <clipPath id="cloud4Clip">
                    <path
                        d="
                        M150 310
                        C80 310, 40 270, 35 220
                        C25 170, 60 130, 110 125
                        C125 70, 180 35, 250 50
                        C280 25, 350 15, 410 45
                        C450 25, 520 30, 550 80
                        C610 60, 670 100, 680 170
                        C695 155, 710 190, 710 240
                        C710 300, 670 350, 600 360
                        C575 385, 510 390, 460 370
                        C430 395, 350 400, 300 375
                        C260 390, 180 385, 150 310
                        Z
                        "
                    />
                </clipPath>
            </defs>

            <!-- SHADOW -->
            <path
                fill="#908933"
                transform="translate(5 6)"
                d="
                    M150 310
                    C80 310, 40 270, 35 220
                    C25 170, 60 130, 110 125
                    C125 70, 180 35, 250 50
                    C280 25, 350 15, 410 45
                    C450 25, 520 30, 550 80
                    C610 60, 670 100, 680 170
                    C695 155, 710 190, 710 240
                    C710 300, 670 350, 600 360
                    C575 385, 510 390, 460 370
                    C430 395, 350 400, 300 375
                    C260 390, 180 385, 150 310
                    Z
                "
            />

            <!-- IMAGE -->
            <image
                href="https://picsum.photos/360/220?random=4"
                width="700"
                height="420"
                preserveAspectRatio="xMidYMid slice"
                clip-path="url(#cloud4Clip)"
            />

            <!-- OUTLINE -->
            <path
                fill="none"
                stroke="#eafaf7"
                stroke-width="0"
                stroke-linejoin="round"
                stroke-linecap="round"
                d="
                    M150 310
                    C80 310, 40 270, 35 220
                    C25 170, 60 130, 110 125
                    C125 70, 180 35, 250 50
                    C280 25, 350 15, 410 45
                    C450 25, 520 30, 550 80
                    C610 60, 670 100, 680 170
                    C695 155, 710 190, 710 240
                    C710 300, 670 350, 600 360
                    C575 385, 510 390, 460 370
                    C430 395, 350 400, 300 375
                    C260 390, 180 385, 150 310
                    Z
                "
            />
        </svg>
    </div>
    <div class="content w-full flex-4"></div>
  </div>
</template>

<style scoped>
.clouds {
  position: relative;
  overflow: hidden;
}

.clouds svg {
  z-index: 2;
}

.bird {
  pointer-events: none;
}

@keyframes bird-fly-ltr {
  from {
    left: -60px;
  }
  to {
    left: 100%;
  }
}

@keyframes bird-fly-rtl {
  from {
    right: -60px;
  }
  to {
    right: 100%;
  }
}
</style>
