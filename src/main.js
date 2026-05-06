import './style.css'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { setupCounter } from './counter.js'
import emailjs from '@emailjs/browser';

// 1. Initialize EmailJS with your Public Key from the .env file
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
emailjs.init(publicKey);

document.querySelector('#app').innerHTML = `
<section id="center">
  <div class="hero">
    <img src="${heroImg}" class="base" width="170" height="179">
    <img src="${javascriptLogo}" class="framework" alt="JavaScript logo"/>
    <img src="${viteLogo}" class="vite" alt="Vite logo" />
  </div>
  <div>
    <h1>Get started</h1>
    <p>Edit <code>src/main.js</code> and save to test <code>HMR</code></p>
  </div>
  <button id="counter" type="button" class="counter"></button>
</section>

<div class="ticks"></div>

<!-- NEW: Contact/Reservation Form Section -->
<section id="contact-section">
  <div class="container">
    <h2>Make a Reservation</h2>
    <form id="contact-form">
      <div class="form-group">
        <input type="text" name="user_name" placeholder="Your Name" required>
      </div>
      <div class="form-group">
        <input type="email" name="user_email" placeholder="Your Email" required>
      </div>
      <div class="form-group">
        <textarea name="message" placeholder="Reservation Details (Date, Time, People)" required></textarea>
      </div>
      <button type="submit" class="btn-submit">Send Request</button>
    </form>
  </div>
</section>

<div class="ticks"></div>

<section id="next-steps">
  <div id="docs">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
    <h2>Documentation</h2>
    <p>Your questions, answered</p>
    <ul>
      <li>
        <a href="https://vite.dev/" target="_blank">
          <img class="logo" src="${viteLogo}" alt="" />
          Explore Vite
        </a>
      </li>
      <li>
        <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
          <img class="button-icon" src="${javascriptLogo}" alt="">
          Learn more
        </a>
      </li>
    </ul>
  </div>
  <div id="social">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
    <h2>Connect with us</h2>
    <p>Join the Vite community</p>
    <ul>
      <li><a href="https://github.com/vitejs/vite" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
      <li><a href="https://chat.vite.dev/" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
      <li><a href="https://x.com/vite_js" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
      <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
    </ul>
  </div>
</section>

<div class="ticks"></div>
<section id="spacer"></section>
`

// 2. Setup the counter logic
setupCounter(document.querySelector('#counter'))

// 3. EmailJS Form Submission Logic
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    // Use environment variables for Service and Template IDs
    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    emailjs.sendForm(serviceID, templateID, contactForm)
      .then(() => {
        alert('Reservation request sent successfully!');
        contactForm.reset();
      }, (error) => {
        console.error('FAILED...', error);
        alert('Oops! Something went wrong. Please try again.');
      });
  });
}
// 1. Define the Match Data
const upcomingMatches = [
    {
        homeTeam: "Arsenal",
        awayTeam: "Man United",
        time: "20:30",
        date: "SAT, MAY 09",
        league: "Premier League",
        isLive: false
    },
    {
        homeTeam: "Real Madrid",
        awayTeam: "Barcelona",
        time: "22:00",
        date: "SUN, MAY 10",
        league: "La Liga",
        isLive: true
    }
];

// 2. Function to Render Matches
function renderMatches() {
    const matchGrid = document.getElementById('match-grid');
    
    matchGrid.innerHTML = upcomingMatches.map(match => `
        <div class="feature-card reveal-up">
            <div class="live-header">
                <span class="muted" style="font-size: 12px; letter-spacing: 2px;">${match.league}</span>
                ${match.isLive ? '<div class="dot"></div>' : ''}
            </div>
            <h3 class="display-font" style="margin: 10px 0;">
                ${match.homeTeam} <span class="gold-text">VS</span> ${match.awayTeam}
            </h3>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px;">
                <span class="gold-text" style="font-family: var(--font-display); font-size: 24px;">${match.time}</span>
                <span class="muted">${match.date}</span>
            </div>
        </div>
    `).join('');
}

// 3. Initialize
renderMatches();