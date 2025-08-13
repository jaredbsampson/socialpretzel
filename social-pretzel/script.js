// Projects data - this can be easily updated
const projectsData = [
    {
        "title": "The Valentines Museum - NYC",
        "description": "Head of Revenue - An immersive experience about all things love. Coming from Utah to NYC in 2026.",
        "image": "public/images/valentine.png"
    },
    {
        "title": "CCD Smiles",
        "description": "Funding Director - Raising Money for CCD Research, Care, and Outreach",
        "image": "public/images/ccd.png"
    },
    {
        "title": "Tuttle Twins Cartoon",
        "description": "Director of Marketing & Merchandising, Writer",
        "image": "public/images/tuttle.png"
    },
    {
        "title": "Streets and Beats",
        "description": "Founder - Look out for potential AGT audition in 2026",
        "image": "public/images/streets.png"
    }
];

// Salt Game Configuration - Exact normalized coordinates for 23 salt dots
const SALT_DOTS_COUNT = 23;
const saltPositions = [
    { x: 0.611, y: 0.854 },
    { x: 0.503, y: 0.858 },
    { x: 0.391, y: 0.847 },
    { x: 0.220, y: 0.769 },
    { x: 0.297, y: 0.698 },
    { x: 0.374, y: 0.624 },
    { x: 0.154, y: 0.580 },
    { x: 0.134, y: 0.432 },
    { x: 0.137, y: 0.287 },
    { x: 0.226, y: 0.187 },
    { x: 0.317, y: 0.139 },
    { x: 0.440, y: 0.220 },
    { x: 0.520, y: 0.320 },
    { x: 0.634, y: 0.157 },
    { x: 0.746, y: 0.154 },
    { x: 0.829, y: 0.231 },
    { x: 0.886, y: 0.372 },
    { x: 0.854, y: 0.517 },
    { x: 0.794, y: 0.791 },
    { x: 0.709, y: 0.695 },
    { x: 0.597, y: 0.624 },
    { x: 0.511, y: 0.554 }
];

// Game State
let currentPulsingDot = null;
let remainingSaltDots = [];
let gameCompleted = false;
let holdTimer = null;
let holdDuration = 3000; // 3 seconds

// DOM Elements - will be initialized after DOM loads
let pretzelImage;
let saltDotsContainer;
let couponContainer;
let coupon;
let carouselTrack;
let projectsGrid;
let projectsCarousel;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing Social Pretzel...');
    
    // Initialize DOM elements after DOM is loaded
    pretzelImage = document.getElementById('pretzel-image');
    saltDotsContainer = document.getElementById('salt-dots-container');
    couponContainer = document.getElementById('coupon-container');
    coupon = document.getElementById('coupon');
    carouselTrack = document.getElementById('carousel-track');
    projectsGrid = document.getElementById('projects-grid');
    projectsCarousel = document.getElementById('projects-carousel');
    
    // Log element status
    console.log('Elements found:', {
        pretzelImage: !!pretzelImage,
        saltDotsContainer: !!saltDotsContainer,
        couponContainer: !!couponContainer,
        coupon: !!coupon,
        carouselTrack: !!carouselTrack,
        projectsGrid: !!projectsGrid,
        projectsCarousel: !!projectsCarousel
    });
    
    // Wait for the pretzel image to load before initializing the game
    if (pretzelImage) {
        if (pretzelImage.complete) {
            console.log('Pretzel image already loaded');
            initializeGame();
        } else {
            console.log('Waiting for pretzel image to load...');
            pretzelImage.addEventListener('load', initializeGame);
            pretzelImage.addEventListener('error', (e) => {
                console.error('Failed to load pretzel image:', e);
            });
        }
    } else {
        console.error('Pretzel image element not found');
    }
});

function initializeGame() {
    console.log('Initializing game...');
    initializeSaltGame();
    initializeCarousel();
    setupEventListeners();
    console.log('Social Pretzel initialization complete!');
}

// Salt Game Functions
function initializeSaltGame() {
    if (!pretzelImage || !saltDotsContainer) {
        console.error('Required elements for salt game not found:', { pretzelImage, saltDotsContainer });
        return;
    }
    
    console.log('Initializing salt game...');
    remainingSaltDots = [];
    
    // Create exactly 23 salt dots positioned over the logo
    saltPositions.forEach((position, index) => {
        const saltDot = document.createElement('div');
        saltDot.className = 'salt-dot';
        saltDot.setAttribute('tabindex', '0');
        saltDot.setAttribute('role', 'button');
        saltDot.setAttribute('aria-label', `Salt crystal ${index + 1}`);
        saltDot.dataset.index = index;
        
        // Add event listeners
        saltDot.addEventListener('click', () => removeSaltDot(saltDot));
        saltDot.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                removeSaltDot(saltDot);
            }
        });
        
        // Add hold functionality for the first salt dot
        if (index === 0) {
            saltDot.addEventListener('mousedown', () => startHoldTimer());
            saltDot.addEventListener('mouseup', () => clearHoldTimer());
            saltDot.addEventListener('mouseleave', () => clearHoldTimer());
            saltDot.addEventListener('touchstart', () => startHoldTimer());
            saltDot.addEventListener('touchend', () => clearHoldTimer());
        }
        
        saltDotsContainer.appendChild(saltDot);
        remainingSaltDots.push(saltDot);
    });
    
    // Position salt dots based on actual image size
    positionSaltDots();
    
    // Start the game with first pulsing dot
    startNextPulse();
    
    console.log('Salt game initialized with', remainingSaltDots.length, 'dots');
}

function positionSaltDots() {
    if (!pretzelImage || !saltDotsContainer) {
        console.error('Cannot position salt dots - elements not found');
        return;
    }
    
    const imageRect = pretzelImage.getBoundingClientRect();
    const imageWidth = imageRect.width;
    const imageHeight = imageRect.height;
    
    console.log('Positioning salt dots:', { imageWidth, imageHeight, imageRect });
    
    // Position each salt dot based on normalized coordinates and actual image size
    saltPositions.forEach((position, index) => {
        const saltDot = saltDotsContainer.children[index];
        if (saltDot) {
            const x = position.x * imageWidth;
            const y = position.y * imageHeight;
            
            saltDot.style.left = `${x}px`;
            saltDot.style.top = `${y}px`;
            
            console.log(`Positioned dot ${index}:`, { x, y, position });
        }
    });
}

function startNextPulse() {
    if (remainingSaltDots.length === 0) {
        completeGame();
        return;
    }
    
    // Remove pulsing from current dot
    if (currentPulsingDot) {
        currentPulsingDot.classList.remove('pulsing');
    }
    
    // Select random remaining dot
    const randomIndex = Math.floor(Math.random() * remainingSaltDots.length);
    currentPulsingDot = remainingSaltDots[randomIndex];
    currentPulsingDot.classList.add('pulsing');
}

function removeSaltDot(saltDot) {
    if (saltDot.classList.contains('removed') || !saltDot.classList.contains('pulsing')) {
        return;
    }
    
    saltDot.classList.add('removed');
    saltDot.classList.remove('pulsing');
    
    // Remove from remaining dots array
    const index = remainingSaltDots.indexOf(saltDot);
    if (index > -1) {
        remainingSaltDots.splice(index, 1);
    }
    
    // Start next pulse after a short delay
    setTimeout(() => {
        startNextPulse();
    }, 300);
}

function completeGame() {
    gameCompleted = true;
    console.log('All salt dots collected!');
    
    // Create confetti animation
    createConfetti();
    
    // Show the coupon after a short delay
    setTimeout(() => {
        couponContainer.style.display = 'block';
        
        // Add click event to coupon for flipping
        coupon.addEventListener('click', flipCoupon);
        coupon.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                flipCoupon();
            }
        });
    }, 500);
}

function createConfetti() {
    const colors = ['#F07C27', '#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1'];
    const confettiCount = 50;
    
    // Get the logo image position and size
    const logoRect = pretzelImage.getBoundingClientRect();
    const logoWidth = logoRect.width;
    const logoHeight = logoRect.height;
    const logoLeft = logoRect.left;
    const logoTop = logoRect.top;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        // Position confetti within the logo area
        const x = logoLeft + (Math.random() * logoWidth);
        const y = logoTop + (Math.random() * logoHeight);
        
        confetti.style.left = x + 'px';
        confetti.style.top = y + 'px';
        confetti.style.position = 'fixed';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        document.body.appendChild(confetti);
        
        // Remove confetti element after animation
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 5000);
    }
}

function startHoldTimer() {
    if (gameCompleted) return;
    
    holdTimer = setTimeout(() => {
        // Skip to completion by removing all salt dots
        remainingSaltDots.forEach(dot => {
            dot.classList.remove('pulsing');
            dot.classList.add('removed');
            dot.style.transform = 'translate(-50%, -50%) scale(0)';
            dot.style.pointerEvents = 'none';
        });
        remainingSaltDots = [];
        completeGame();
    }, holdDuration);
}

function clearHoldTimer() {
    if (holdTimer) {
        clearTimeout(holdTimer);
        holdTimer = null;
    }
}

function flipCoupon() {
    coupon.classList.toggle('flipped');
    
    // If coupon is flipped (showing back), set a timer to make it disappear
    if (coupon.classList.contains('flipped')) {
        setTimeout(() => {
            couponContainer.style.display = 'none';
            // Change logo to "Logo with White Salt"
            pretzelImage.src = 'public/images/Logo with White Salt.png';
        }, 2000); // Wait 2 seconds after flip
    }
}



// Projects Functions
function initializeCarousel() {
    if (!projectsGrid || !projectsCarousel || !carouselTrack) {
        console.error('Required elements for carousel not found:', { projectsGrid, projectsCarousel, carouselTrack });
        return;
    }
    
    console.log('Initializing carousel...');
    renderProjects();
    setupCarousel();
    console.log('Carousel initialized');
}

function renderProjects() {
    console.log('Rendering projects:', projectsData);
    
    // Render for both grid and carousel
    const gridHTML = projectsData.map((project, index) => `
        <div class="project-card" data-index="${index}">
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}" loading="lazy">
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
            </div>
        </div>
    `).join('');
    
    console.log('Generated HTML:', gridHTML);
    
    // Update grid
    if (projectsGrid) {
        projectsGrid.innerHTML = gridHTML;
        console.log('Updated projects grid');
    }
    
    // Update carousel
    if (carouselTrack) {
        carouselTrack.innerHTML = gridHTML;
        console.log('Updated carousel track');
    }
}

// New Carousel System
let currentSlide = 0;
let autoScrollInterval;

function setupCarousel() {
    // Reset position
    currentSlide = 0;
    updateCarouselPosition();
    
    // Setup navigation
    setupCarouselNavigation();
    
    // Setup touch/swipe support
    setupTouchSupport();
    
    // Start auto-scroll on mobile
    if (window.innerWidth <= 768) {
        startAutoScroll();
    }
}

function setupTouchSupport() {
    if (!carouselTrack) return;
    
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    
    // Touch events
    carouselTrack.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        stopAutoScroll();
    });
    
    carouselTrack.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
    });
    
    carouselTrack.addEventListener('touchend', () => {
        if (!isDragging) return;
        
        const diff = startX - currentX;
        const threshold = 50; // Minimum swipe distance
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                // Swiped left - go to next slide
                goToNextSlide();
            } else {
                // Swiped right - go to previous slide
                goToPreviousSlide();
            }
        }
        
        isDragging = false;
        restartAutoScroll();
    });
    
    // Mouse events for desktop testing
    carouselTrack.addEventListener('mousedown', (e) => {
        startX = e.clientX;
        isDragging = true;
        stopAutoScroll();
    });
    
    carouselTrack.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        currentX = e.clientX;
    });
    
    carouselTrack.addEventListener('mouseup', () => {
        if (!isDragging) return;
        
        const diff = startX - currentX;
        const threshold = 50;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                goToNextSlide();
            } else {
                goToPreviousSlide();
            }
        }
        
        isDragging = false;
        restartAutoScroll();
    });
    
    carouselTrack.addEventListener('mouseleave', () => {
        isDragging = false;
        restartAutoScroll();
    });
}

function setupCarouselNavigation() {
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            goToPreviousSlide();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            goToNextSlide();
        });
    }
}

function goToPreviousSlide() {
    currentSlide--;
    if (currentSlide < 0) {
        currentSlide = projectsData.length - 1; // Loop to last slide
    }
    updateCarouselPosition();
    restartAutoScroll();
}

function goToNextSlide() {
    currentSlide++;
    if (currentSlide >= projectsData.length) {
        currentSlide = 0; // Loop to first slide
    }
    updateCarouselPosition();
    restartAutoScroll();
}

function updateCarouselPosition() {
    if (!carouselTrack) return;
    
    const slideWidth = carouselTrack.offsetWidth;
    const translateX = -currentSlide * slideWidth;
    
    // Temporarily disable transition for smooth movement
    carouselTrack.style.transition = 'none';
    carouselTrack.style.transform = `translateX(${translateX}px)`;
    
    // Re-enable transition after a brief moment
    setTimeout(() => {
        carouselTrack.style.transition = 'transform 0.4s ease-out';
    }, 10);
}

function startAutoScroll() {
    if (autoScrollInterval) {
        clearInterval(autoScrollInterval);
    }
    
    autoScrollInterval = setInterval(() => {
        goToNextSlide();
    }, 7000);
}

function stopAutoScroll() {
    if (autoScrollInterval) {
        clearInterval(autoScrollInterval);
        autoScrollInterval = null;
    }
}

function restartAutoScroll() {
    stopAutoScroll();
    if (window.innerWidth <= 768) {
        startAutoScroll();
    }
}

// Handle window resize
function handleCarouselResize() {
    // Small delay to ensure DOM is fully updated
    setTimeout(() => {
        updateCarouselPosition();
        if (window.innerWidth <= 768) {
            if (!autoScrollInterval) {
                startAutoScroll();
            }
        } else {
            stopAutoScroll();
        }
    }, 100);
}

// Event Listeners
function setupEventListeners() {
    // Navigation arrow events
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            goToPreviousSlide();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            goToNextSlide();
        });
    }
    
    // Window resize handler for responsive layout and auto-scroll
    window.addEventListener('resize', debounce(() => {
        positionSaltDots();
        handleCarouselResize(); // Handle carousel resize
    }, 250));
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Window resize handler for responsive salt positioning
    window.addEventListener('resize', debounce(() => {
        positionSaltDots();
    }, 250));
    
    // Image load handler to ensure proper positioning
    if (pretzelImage) {
        pretzelImage.addEventListener('load', () => {
            setTimeout(positionSaltDots, 100);
        });
    }
}

// Utility function for debouncing resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Copy email to clipboard function
function copyEmailToClipboard() {
    const email = 'jared@socialpretzel.co';
    
    // Create temporary textarea element
    const textarea = document.createElement('textarea');
    textarea.value = email;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    
    // Select and copy the text
    textarea.select();
    document.execCommand('copy');
    
    // Remove temporary element
    document.body.removeChild(textarea);
    
    // Show success popup
    showClipboardPopup();
}

// Show clipboard success popup
function showClipboardPopup() {
    // Remove existing popup if any
    const existingPopup = document.querySelector('.clipboard-popup');
    if (existingPopup) {
        existingPopup.remove();
    }
    
    // Create popup element
    const popup = document.createElement('div');
    popup.className = 'clipboard-popup';
    popup.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
        </svg>
        <span>Email copied to clipboard</span>
    `;
    
    // Add to body
    document.body.appendChild(popup);
    
    // Show popup
    setTimeout(() => {
        popup.classList.add('show');
    }, 10);
    
    // Hide and remove popup after 3 seconds
    setTimeout(() => {
        popup.classList.remove('show');
        setTimeout(() => {
            if (popup.parentNode) {
                popup.parentNode.removeChild(popup);
            }
        }, 300);
    }, 3000);
}

// Utility function to load projects from JSON file (for future use)
async function loadProjectsFromJSON() {
    try {
        const response = await fetch('/src/data/projects.json');
        const data = await response.json();
        return data;
    } catch (error) {
        console.warn('Could not load projects from JSON, using default data:', error);
        return projectsData;
    }
}

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { projectsData, SALT_DOTS_COUNT };
}

