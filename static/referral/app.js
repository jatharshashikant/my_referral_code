/* =============================================
   SPECTRUM CONNECT + EARN — Frontend JS
   Features:
   - Fetch referral data from Django API
   - Animated number counters
   - Copy-to-clipboard with toast feedback
   - Parallax hero on scroll
   - Intersection Observer reveal animations
   - Sticky nav active-link highlight
   - FAQ accordion keyboard support
   - Reward calculator
   ============================================= */

'use strict';

// ─── API ─────────────────────────────────────────────────────────────────────
async function loadReferralData() {
  try {
    const res = await fetch('/api/referral/');
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    applyReferralData(data);
  } catch (e) {
    console.warn('API unavailable, using static data:', e.message);
  }
}

function applyReferralData(data) {
  // Update any [data-referral-url] anchors dynamically from the API
  document.querySelectorAll('[data-referral-url]').forEach(el => {
    el.href = data.referral_url;
    if (el.classList.contains('link-url')) el.textContent = data.referral_url;
  });
  document.querySelectorAll('[data-reward]').forEach(el => {
    el.textContent = '$' + data.reward_amount;
  });
  // Update the hidden input used by copy-to-clipboard
  const input = document.getElementById('referral-link-input');
  if (input) input.value = data.referral_url;
}

// ─── ANIMATED COUNTER ────────────────────────────────────────────────────────
function animateCounter(el, target, duration = 1800, prefix = '', suffix = '') {
  const start = performance.now();
  const isInfinity = target === Infinity;

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);

    if (isInfinity) {
      el.textContent = '∞';
      return;
    }
    const value = Math.round(eased * target);
    el.textContent = prefix + value.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        const target = entry.target.dataset.counter;
        const prefix = entry.target.dataset.prefix || '';
        const suffix = entry.target.dataset.suffix || '';
        if (target === 'inf') {
          entry.target.textContent = '∞';
        } else {
          animateCounter(entry.target, parseInt(target, 10), 1600, prefix, suffix);
        }
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ─── COPY TO CLIPBOARD ───────────────────────────────────────────────────────
function initCopyButton() {
  const btn = document.getElementById('copy-btn');
  const input = document.getElementById('referral-link-input');
  const toast = document.getElementById('copy-toast');
  if (!btn || !input) return;

  btn.addEventListener('click', async () => {
    const text = input.value;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // fallback
      input.select();
      document.execCommand('copy');
    }
    // Show toast
    toast.classList.add('show');
    btn.innerHTML = `<svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414L8.414 15l-4.121-4.121a1 1 0 011.414-1.414L8.414 12.172l6.879-6.879a1 1 0 011.414 0z" clip-rule="evenodd"/></svg> Copied!`;
    btn.classList.add('copied');
    setTimeout(() => {
      toast.classList.remove('show');
      btn.innerHTML = `<svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16"><path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z"/><path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z"/></svg> Copy link`;
      btn.classList.remove('copied');
    }, 2500);
  });
}

// ─── PARALLAX HERO ───────────────────────────────────────────────────────────
function initParallax() {
  const leftArt  = document.querySelector('.hero-art-left img');
  const rightArt = document.querySelector('.hero-art-right img');
  if (!leftArt || !rightArt) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const shift = y * 0.12;
        leftArt.style.transform  = `translateY(${shift}px)`;
        rightArt.style.transform = `translateY(${shift}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ─── SCROLL REVEAL ───────────────────────────────────────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

// ─── STICKY NAV ACTIVE LINK ──────────────────────────────────────────────────
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}

// ─── REWARD CALCULATOR ───────────────────────────────────────────────────────
function initCalculator() {
  const slider  = document.getElementById('referral-count');
  const display = document.getElementById('calc-display');
  const total   = document.getElementById('calc-total');
  if (!slider || !display || !total) return;

  function update() {
    const count = parseInt(slider.value, 10);
    const earned = count * 150;
    display.textContent = count;
    total.textContent = '$' + earned.toLocaleString();
    // Update progress fill
    const pct = ((count - 1) / (slider.max - 1)) * 100;
    slider.style.setProperty('--fill', pct + '%');
  }

  slider.addEventListener('input', update);
  update();
}

// ─── HERO CTA PULSE ──────────────────────────────────────────────────────────
function initHeroPulse() {
  const btn = document.querySelector('.btn-hero');
  if (!btn) return;
  // Add a subtle pulse ring on first load
  setTimeout(() => btn.classList.add('pulse-once'), 1200);
  btn.addEventListener('animationend', () => btn.classList.remove('pulse-once'));
}

// ─── MOBILE NAV TOGGLE ───────────────────────────────────────────────────────
function initMobileNav() {
  const hamburger = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
    hamburger.innerHTML = open
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// ─── BOOT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadReferralData();
  initCounters();
  initCopyButton();
  initParallax();
  initReveal();
  initActiveNav();
  initCalculator();
  initHeroPulse();
  initMobileNav();
});
