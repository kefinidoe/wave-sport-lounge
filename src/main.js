import './style.css';
import emailjs from '@emailjs/browser';

// 1. Imports - Vite processes these from src/assets
import venue1 from './assets/venue-interior-1.jpg';
import venue2 from './assets/venue-interior-2.jpg';
import venue3 from './assets/venue-interior-3.jpg';

// 2. Configuration
const API_CONFIG = {
    URL: `https://api.allorigins.win/get?url=${encodeURIComponent('https://api.football-data.org/v4/competitions/PL/matches?dateFrom=2026-05-07&dateTo=2026-05-14')}`,
    // This pulls the key from your secret file instead of hardcoding it
    KEY: import.meta.env.VITE_FOOTBALL_API_KEY, 
    REFRESH_RATE: 60000
};

// 3. Hero Slider Logic (Combined & Fixed)
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const sliderInner = document.querySelector('.slider-inner');
    const images = [venue1, venue2, venue3];

    if (slides.length > 0) {
        // Apply Background Images
        slides.forEach((slide, index) => {
            if (images[index]) {
                slide.style.backgroundImage = `url(${images[index]})`;
                slide.style.backgroundSize = 'cover';
                slide.style.backgroundPosition = 'center';
            }
        });

        // Sliding Animation
        let currentSlide = 0;
        setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            if (sliderInner) {
                sliderInner.style.transform = `translateX(-${currentSlide * 100}%)`;
            }
        }, 5000);
        console.log("✅ Slider initialized with", slides.length, "images.");
    } else {
        console.warn("⚠️ No slides found. Check if .slide exists in index.html");
    }
}

// 4. Football API Logic (Fully Restored)
async function updateMatches() {
    const matchGrid = document.getElementById('match-grid');
    if (!matchGrid) return;

    try {
        const response = await fetch(API_CONFIG.URL);
        const wrapper = await response.json();
        const data = JSON.parse(wrapper.contents); 
        const matches = data.matches || [];

        if (matches.length === 0) {
            matchGrid.innerHTML = `<p class="muted">No matches scheduled for this week.</p>`;
            return;
        }

        matchGrid.innerHTML = matches.slice(0, 6).map(match => `
            <div class="feature-card active">
                <div class="live-header">
                    <span class="muted" style="font-size: 10px;">${match.competition.name}</span>
                    ${match.status === 'IN_PLAY' ? '<div class="dot pulse"></div>' : ''}
                </div>
                <h3 class="display-font">
                    ${match.homeTeam.shortName} <span class="gold-text">VS</span> ${match.awayTeam.shortName}
                </h3>
                <div style="display: flex; justify-content: space-between; margin-top: 15px;">
                    <span class="gold-text">${new Date(match.utcDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <span class="muted">${match.status.replace(/_/g, ' ')}</span>
                </div>
            </div>
        `).join('');

    } catch (error) {
        console.error("Match Update Failed:", error);
        matchGrid.innerHTML = `<p class="muted">Live updates temporarily unavailable.</p>`;
    }
}

// 5. EmailJS Logic
function initEmailJS() {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (publicKey) {
        emailjs.init(publicKey);
    }
}

function setupReservationForm() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
            const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

            emailjs.sendForm(serviceID, templateID, contactForm)
                .then(() => {
                    alert('Reservation request sent successfully!');
                    contactForm.reset();
                })
                .catch((error) => {
                    console.error('FAILED...', error);
                    alert('Oops! Something went wrong.');
                });
        });
    }
}

// 6. Global Animation Styles
function addAnimationStyles() {
    if (!document.querySelector('#live-dot-styles')) {
        const style = document.createElement('style');
        style.id = 'live-dot-styles';
        style.textContent = `
            @keyframes pulse { 0% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(1.2); } 100% { opacity: 1; transform: scale(1); } }
            .pulse { animation: pulse 2s infinite; background: #ff4b2b; width: 8px; height: 8px; border-radius: 50%; }
        `;
        document.head.appendChild(style);
    }
}

// 7. App Initialization
function initApp() {
    initHeroSlider();
    initEmailJS();
    setupReservationForm();
    addAnimationStyles();
    updateMatches();
    setInterval(updateMatches, API_CONFIG.REFRESH_RATE);
}

// Start the app
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}