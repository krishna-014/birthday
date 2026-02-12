/* ===========================
   BIRTHDAY CELEBRATION - script.js
   Full interactive experience
   =========================== */

(function () {
  'use strict';

  // ============ GLOBALS ============
  let birthdayName = 'Your Friend';
  let musicPlaying = false;
  let audioCtx = null;
  let musicInterval = null;

  // ============ DOM READY ============
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    // Mark body as loaded for CSS transitions
    document.body.classList.add('loaded');

    // Initialize all modules
    setupNameModal();
    setupCountdown();
    setupBalloons();
    setupParticles();
    setupSparkles();
    setupCake();
    setupEnterButton();
    setupScrollReveal();
    setupLightbox();
    setupFinale();
    setupCelebrateAgain();
    setupMusicToggle();
  }

  // ============ NAME MODAL ============
  function setupNameModal() {
    const modal = document.getElementById('name-modal');
    const input = document.getElementById('name-input');
    const submitBtn = document.getElementById('name-submit');

    if (!modal || !submitBtn || !input) return;

    function handleSubmit() {
      const name = input.value.trim();
      if (name.length > 0) {
        birthdayName = name;
      }
      // Update all name references
      updateName(birthdayName);
      // Hide modal with animation
      modal.style.animation = 'fadeOut 0.5s ease forwards';
      setTimeout(() => {
        modal.classList.add('hidden');
        modal.style.animation = '';
        // Launch a confetti burst to celebrate
        launchConfetti(40);
      }, 450);
    }

    submitBtn.addEventListener('click', handleSubmit);

    // Also allow Enter key
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        handleSubmit();
      }
    });
  }

  function updateName(name) {
    // Update hero name
    const heroName = document.getElementById('hero-name');
    if (heroName) {
      heroName.textContent = name + ' 🌟';
    }
    // Update finale text (will be typed out)
    // Store for later use by typewriter
    window._birthdayName = name;
  }

  // ============ ENTER BUTTON (Landing → Hero) ============
  function setupEnterButton() {
    const enterBtn = document.getElementById('enter-btn');
    if (!enterBtn) return;

    enterBtn.addEventListener('click', () => {
      const heroSection = document.getElementById('hero');
      if (heroSection) {
        heroSection.scrollIntoView({ behavior: 'smooth' });
        // Trigger curtain open after a short delay
        setTimeout(() => {
          heroSection.classList.add('curtains-open');
          // Launch confetti when curtains open
          setTimeout(() => launchConfetti(60), 1500);
        }, 600);
      }
    });
  }

  // ============ COUNTDOWN TIMER ============
  function setupCountdown() {
    const hoursEl = document.getElementById('countdown-hours');
    const minutesEl = document.getElementById('countdown-minutes');
    const secondsEl = document.getElementById('countdown-seconds');

    if (!hoursEl || !minutesEl || !secondsEl) return;

    // Get remaining time until midnight tonight
    function updateCountdown() {
      const now = new Date();
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      const diff = midnight - now;

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      hoursEl.textContent = String(hours).padStart(2, '0');
      minutesEl.textContent = String(minutes).padStart(2, '0');
      secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // ============ FLOATING BALLOONS ============
  function setupBalloons() {
    const container = document.getElementById('balloons-container');
    if (!container) return;

    const balloonEmojis = ['🎈', '🎈', '🎈', '🎈', '🎈', '🎉', '🎊', '🎀', '💜', '💖'];

    function createBalloon() {
      const balloon = document.createElement('div');
      balloon.classList.add('balloon');
      balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
      balloon.style.left = Math.random() * 100 + '%';
      balloon.style.fontSize = (2 + Math.random() * 2) + 'rem';
      balloon.style.animationDuration = (8 + Math.random() * 10) + 's';
      balloon.style.animationDelay = Math.random() * 2 + 's';
      container.appendChild(balloon);

      // Remove after animation ends
      setTimeout(() => {
        balloon.remove();
      }, 20000);
    }

    // Create balloons periodically
    setInterval(createBalloon, 3000);
    // Initial batch
    for (let i = 0; i < 5; i++) {
      setTimeout(createBalloon, i * 500);
    }
  }

  // ============ PARTICLES ============
  function setupParticles() {
    const containers = document.querySelectorAll('.particles');
    containers.forEach(container => {
      for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (4 + Math.random() * 4) + 's';

        const colors = ['#a78bfa', '#ec4899', '#fbbf24', '#22d3ee', '#f472b6'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.width = (2 + Math.random() * 4) + 'px';
        particle.style.height = particle.style.width;

        container.appendChild(particle);
      }
    });
  }

  // ============ SPARKLES (Hero Section) ============
  function setupSparkles() {
    const container = document.getElementById('hero-sparkles');
    if (!container) return;

    for (let i = 0; i < 30; i++) {
      const sparkle = document.createElement('div');
      sparkle.classList.add('sparkle');
      sparkle.style.left = Math.random() * 100 + '%';
      sparkle.style.top = Math.random() * 100 + '%';
      sparkle.style.animationDelay = Math.random() * 3 + 's';
      sparkle.style.animationDuration = (2 + Math.random() * 3) + 's';
      container.appendChild(sparkle);
    }
  }

  // ============ CAKE INTERACTION ============
  function setupCake() {
    const cakeWrapper = document.getElementById('cake-wrapper');
    const wishText = document.getElementById('wish-text');
    if (!cakeWrapper) return;

    let candlesLit = false;

    cakeWrapper.addEventListener('click', () => {
      const flames = document.querySelectorAll('.flame');
      if (!candlesLit) {
        // Light candles one by one
        flames.forEach((flame, i) => {
          setTimeout(() => {
            flame.classList.add('lit');
          }, i * 200);
        });
        candlesLit = true;
        // Show wish text
        if (wishText) {
          setTimeout(() => {
            wishText.classList.add('show');
          }, flames.length * 200 + 300);
        }
        // Launch confetti
        setTimeout(() => launchConfetti(50), 800);
      } else {
        // Blow out candles
        flames.forEach((flame, i) => {
          setTimeout(() => {
            flame.classList.remove('lit');
          }, i * 100);
        });
        candlesLit = false;
        if (wishText) {
          wishText.classList.remove('show');
        }
      }
    });
  }

  // ============ SCROLL REVEAL ============
  function setupScrollReveal() {
    const fadeElements = document.querySelectorAll('.fade-up');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(el => observer.observe(el));

    // Also observe the hero section for curtain animation
    const heroSection = document.getElementById('hero');
    if (heroSection) {
      const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !heroSection.classList.contains('curtains-open')) {
            setTimeout(() => {
              heroSection.classList.add('curtains-open');
              setTimeout(() => launchConfetti(40), 1500);
            }, 500);
          }
        });
      }, { threshold: 0.4 });

      heroObserver.observe(heroSection);
    }

    // Observe finale section for typewriter and fireworks
    const finaleSection = document.getElementById('finale');
    if (finaleSection) {
      const finaleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            startFinale();
            finaleObserver.unobserve(finaleSection);
          }
        });
      }, { threshold: 0.3 });

      finaleObserver.observe(finaleSection);
    }
  }

  // ============ LIGHTBOX ============
  function setupLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxContent = document.getElementById('lightbox-content');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (!lightbox || !lightboxContent) return;

    let currentIndex = 0;

    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => {
        currentIndex = index;
        openLightbox(index);
      });
    });

    function openLightbox(index) {
      const item = galleryItems[index];
      const img = item.querySelector('img');
      const placeholder = item.querySelector('.gallery-placeholder');

      lightboxContent.innerHTML = '';

      if (img) {
        const lightboxImg = document.createElement('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || 'Memory';
        lightboxContent.appendChild(lightboxImg);
      } else if (placeholder) {
        const info = document.createElement('div');
        info.style.cssText = 'text-align:center; color: rgba(255,255,255,0.7); font-size: 1.3rem;';
        info.innerHTML = '<p style="font-size:4rem; margin-bottom:15px;">📷</p><p>Add your photos to bring this memory alive!</p>';
        lightboxContent.appendChild(info);
      }

      lightbox.classList.add('active');
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        lightbox.classList.remove('active');
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
        openLightbox(currentIndex);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % galleryItems.length;
        openLightbox(currentIndex);
      });
    }

    // Close on backdrop click
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
      }
    });
  }

  // ============ FINALE (Typewriter + Fireworks) ============
  let finaleStarted = false;

  function setupFinale() {
    // Will be triggered by scroll observer
  }

  function startFinale() {
    if (finaleStarted) return;
    finaleStarted = true;

    const finaleText = document.getElementById('finale-text');
    if (!finaleText) return;

    const name = window._birthdayName || birthdayName;
    const message = `Happy Birthday, ${name}! 🎂🎉 Wishing you a year filled with magic, love, and endless joy!`;

    // Typewriter effect
    typeWriter(finaleText, message, 50);

    // Start fireworks
    startFireworks();

    // Launch a big confetti burst
    launchConfetti(80);
  }

  function typeWriter(element, text, speed) {
    let i = 0;
    element.innerHTML = '<span class="cursor"></span>';

    function type() {
      if (i < text.length) {
        const cursor = element.querySelector('.cursor');
        if (cursor) {
          cursor.insertAdjacentText('beforebegin', text.charAt(i));
        } else {
          element.textContent += text.charAt(i);
        }
        i++;
        setTimeout(type, speed);
      } else {
        // Remove cursor after typing is done
        const cursor = element.querySelector('.cursor');
        if (cursor) {
          setTimeout(() => cursor.remove(), 2000);
        }
      }
    }
    type();
  }

  // ============ FIREWORKS ============
  function startFireworks() {
    const canvas = document.getElementById('fireworks-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const fireworks = [];
    const particles = [];

    class Firework {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.targetY = 100 + Math.random() * (canvas.height * 0.4);
        this.speed = 3 + Math.random() * 3;
        this.exploded = false;
        this.trail = [];
        this.hue = Math.random() * 360;
      }

      update() {
        if (!this.exploded) {
          this.trail.push({ x: this.x, y: this.y });
          if (this.trail.length > 8) this.trail.shift();

          this.y -= this.speed;
          if (this.y <= this.targetY) {
            this.explode();
          }
        }
      }

      explode() {
        this.exploded = true;
        const count = 40 + Math.floor(Math.random() * 30);
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 / count) * i;
          const speed = 1 + Math.random() * 4;
          particles.push(new Particle(this.x, this.y, angle, speed, this.hue));
        }
      }

      draw() {
        if (this.exploded) return;
        // Draw trail
        this.trail.forEach((point, i) => {
          ctx.beginPath();
          ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${this.hue}, 100%, 70%, ${i / this.trail.length * 0.5})`;
          ctx.fill();
        });
        // Draw head
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${this.hue}, 100%, 80%)`;
        ctx.fill();
      }
    }

    class Particle {
      constructor(x, y, angle, speed, hue) {
        this.x = x;
        this.y = y;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.decay = 0.01 + Math.random() * 0.02;
        this.hue = hue + Math.random() * 30 - 15;
        this.size = 1 + Math.random() * 2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.04; // gravity
        this.vx *= 0.99;
        this.vy *= 0.99;
        this.alpha -= this.decay;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, 100%, 65%, ${this.alpha})`;
        ctx.fill();
      }
    }

    let animFrameId;

    function animate() {
      ctx.fillStyle = 'rgba(10, 10, 15, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add new firework randomly
      if (Math.random() < 0.06) {
        fireworks.push(new Firework());
      }

      // Update and draw fireworks
      for (let i = fireworks.length - 1; i >= 0; i--) {
        fireworks[i].update();
        fireworks[i].draw();
        if (fireworks[i].exploded) {
          fireworks.splice(i, 1);
        }
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].alpha <= 0) {
          particles.splice(i, 1);
        }
      }

      animFrameId = requestAnimationFrame(animate);
    }

    animate();

    // Handle resize
    window.addEventListener('resize', () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    });
  }

  // ============ CONFETTI ============
  function launchConfetti(count) {
    const colors = ['#fbbf24', '#ec4899', '#7c3aed', '#22d3ee', '#a78bfa', '#f472b6', '#fde68a', '#34d399'];
    const shapes = ['square', 'circle'];

    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const piece = document.createElement('div');
        piece.classList.add('confetti-piece');

        const color = colors[Math.floor(Math.random() * colors.length)];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        const size = 6 + Math.random() * 8;

        piece.style.left = Math.random() * 100 + 'vw';
        piece.style.width = size + 'px';
        piece.style.height = size + 'px';
        piece.style.background = color;
        piece.style.borderRadius = shape === 'circle' ? '50%' : '2px';
        piece.style.animationDuration = (2 + Math.random() * 3) + 's';
        piece.style.animationDelay = '0s';
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;

        document.body.appendChild(piece);

        // Remove after animation
        setTimeout(() => piece.remove(), 5000);
      }, i * 30);
    }
  }

  // ============ CELEBRATE AGAIN ============
  function setupCelebrateAgain() {
    const btn = document.getElementById('celebrate-again');
    if (!btn) return;

    btn.addEventListener('click', () => {
      // Scroll back to top
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Reset states
      finaleStarted = false;
      const finaleText = document.getElementById('finale-text');
      if (finaleText) finaleText.innerHTML = '';

      // Reset curtains
      const heroSection = document.getElementById('hero');
      if (heroSection) heroSection.classList.remove('curtains-open');

      // Reset candles
      document.querySelectorAll('.flame').forEach(f => f.classList.remove('lit'));
      const wishText = document.getElementById('wish-text');
      if (wishText) wishText.classList.remove('show');

      // Big confetti burst
      launchConfetti(80);
    });
  }

  // ============ BACKGROUND MUSIC (Web Audio API) ============
  function setupMusicToggle() {
    const toggle = document.getElementById('music-toggle');
    const icon = toggle ? toggle.querySelector('.music-icon') : null;
    if (!toggle || !icon) return;

    toggle.addEventListener('click', () => {
      if (!musicPlaying) {
        startMusic();
        icon.textContent = '🔊';
        toggle.classList.add('playing');
        musicPlaying = true;
      } else {
        stopMusic();
        icon.textContent = '🔇';
        toggle.classList.remove('playing');
        musicPlaying = false;
      }
    });
  }

  function startMusic() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    // Play a simple birthday melody loop
    const tempo = 280; // ms per note
    // Happy Birthday melody (frequencies in Hz)
    const melody = [
      // Happy Birthday to you
      { freq: 262, dur: 0.75 }, // C
      { freq: 262, dur: 0.25 }, // C
      { freq: 294, dur: 1 },    // D
      { freq: 262, dur: 1 },    // C
      { freq: 349, dur: 1 },    // F
      { freq: 330, dur: 2 },    // E
      // Happy Birthday to you
      { freq: 262, dur: 0.75 }, // C
      { freq: 262, dur: 0.25 }, // C
      { freq: 294, dur: 1 },    // D
      { freq: 262, dur: 1 },    // C
      { freq: 392, dur: 1 },    // G
      { freq: 349, dur: 2 },    // F
      // Happy Birthday dear ...
      { freq: 262, dur: 0.75 }, // C
      { freq: 262, dur: 0.25 }, // C
      { freq: 523, dur: 1 },    // C5
      { freq: 440, dur: 1 },    // A
      { freq: 349, dur: 1 },    // F
      { freq: 330, dur: 1 },    // E
      { freq: 294, dur: 1 },    // D
      // Happy Birthday to you
      { freq: 466, dur: 0.75 }, // Bb
      { freq: 466, dur: 0.25 }, // Bb
      { freq: 440, dur: 1 },    // A
      { freq: 349, dur: 1 },    // F
      { freq: 392, dur: 1 },    // G
      { freq: 349, dur: 2 },    // F
      // Rest
      { freq: 0, dur: 1 },
    ];

    function playMelody() {
      let time = audioCtx.currentTime + 0.1;

      melody.forEach(note => {
        const duration = note.dur * tempo / 1000;

        if (note.freq > 0) {
          // Create oscillator
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(note.freq, time);

          // Envelope
          gain.gain.setValueAtTime(0, time);
          gain.gain.linearRampToValueAtTime(0.15, time + 0.05);
          gain.gain.setValueAtTime(0.15, time + duration * 0.7);
          gain.gain.linearRampToValueAtTime(0, time + duration);

          osc.connect(gain);
          gain.connect(audioCtx.destination);

          osc.start(time);
          osc.stop(time + duration + 0.01);

          // Add a softer harmonic for richness
          const osc2 = audioCtx.createOscillator();
          const gain2 = audioCtx.createGain();
          osc2.type = 'triangle';
          osc2.frequency.setValueAtTime(note.freq * 2, time);
          gain2.gain.setValueAtTime(0, time);
          gain2.gain.linearRampToValueAtTime(0.04, time + 0.05);
          gain2.gain.linearRampToValueAtTime(0, time + duration);
          osc2.connect(gain2);
          gain2.connect(audioCtx.destination);
          osc2.start(time);
          osc2.stop(time + duration + 0.01);
        }

        time += duration;
      });

      // Return total duration so we know when to loop
      const totalDuration = melody.reduce((acc, n) => acc + n.dur * tempo / 1000, 0);
      return totalDuration;
    }

    const totalDuration = playMelody();
    // Loop the melody
    musicInterval = setInterval(() => {
      if (musicPlaying) {
        playMelody();
      }
    }, totalDuration * 1000);
  }

  function stopMusic() {
    if (musicInterval) {
      clearInterval(musicInterval);
      musicInterval = null;
    }
    if (audioCtx) {
      audioCtx.close();
      audioCtx = null;
    }
  }

  // ============ INJECT fadeOut KEYFRAMES ============
  // (needed for modal closing animation)
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
  `;
  document.head.appendChild(styleSheet);

})();
