/**
 * DHINESH BROTHERHOOD SCRAPBOOK - SCRIPT.JS
 * Vanilla JavaScript • Zero Dependencies • 100% Static Ready
 * Features: Secret Code Keypad (Code: 33), Smooth Transitions,
 * Scrapbook Interactivity, Confetti, Particles & Ambient Lo-Fi Synth Audio
 */

document.addEventListener('DOMContentLoaded', () => {

  /* =========================================================
     1. STATE & CONSTANTS
     ========================================================= */
  const SECRET_CODE = '33';
  let enteredCode = [];

  // DOM Elements - Screens
  const secretCodeScreen = document.getElementById('secretCodeScreen');
  const scrapbookScreen = document.getElementById('scrapbookScreen');
  const lockBackBtn = document.getElementById('lockBackBtn');

  // Keypad & Display
  const box1 = document.getElementById('box1');
  const box2 = document.getElementById('box2');
  const codeFeedback = document.getElementById('codeFeedback');
  const giftButtons = document.querySelectorAll('.gift-btn');
  const clearBtn = document.getElementById('clearBtn');
  const hintBtn = document.getElementById('hintBtn');

  // Scrapbook Elements
  const interactiveEnvelope = document.getElementById('interactiveEnvelope');
  const flipCards = document.querySelectorAll('.flip-card');
  const cakeInteractive = document.getElementById('cakeInteractive');
  const candleFlame = document.getElementById('candleFlame');
  const cakePrompt = document.getElementById('cakePrompt');
  const wishRevealBox = document.getElementById('wishRevealBox');
  const backToTopBtn = document.getElementById('backToTopBtn');

  // Lightbox Modal
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const zoomableImages = document.querySelectorAll('.zoomable-img');
  const videoFrames = document.querySelectorAll('.film-frame-video');

  // Audio Widget
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const musicIcon = document.getElementById('musicIcon');
  const musicText = document.getElementById('musicText');


  /* =========================================================
     2. AMBIENT PARTICLES (Stars, Sparks & Vibes)
     ========================================================= */
  const particlesBg = document.getElementById('particlesBg');
  const emojis = ['⚡', '✨', '🔥', '⭐', '🤝', '🏆', '💫', '🎞️'];

  function createFloatingParticle() {
    if (!particlesBg) return;
    const particle = document.createElement('span');
    particle.className = 'particle';
    particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    const size = (0.9 + Math.random() * 1.1).toFixed(2);
    const left = (Math.random() * 100).toFixed(1);
    const duration = (6 + Math.random() * 6).toFixed(1);
    const delay = (Math.random() * 2).toFixed(1);

    particle.style.cssText = `
      left: ${left}vw;
      font-size: ${size}rem;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;

    particlesBg.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, (parseFloat(duration) + parseFloat(delay)) * 1000);
  }

  // Initial batch and recurring interval
  for (let i = 0; i < 12; i++) {
    createFloatingParticle();
  }
  setInterval(createFloatingParticle, 1200);


  /* =========================================================
     3. WEB AUDIO API SYNTH (Chill Lo-Fi Ambient Melody)
     ========================================================= */
  let audioCtx = null;
  let isAudioPlaying = false;
  let melodyInterval = null;

  function initAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playTone(freq, type = 'sine', duration = 0.35, gainLevel = 0.08) {
    if (!audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(gainLevel, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn('Audio tone error:', e);
    }
  }

  // Button key tap feedback sound
  function playKeyClickSound() {
    initAudioContext();
    playTone(520, 'triangle', 0.08, 0.05);
  }

  // Celebratory victory sound
  function playUnlockChime() {
    initAudioContext();
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((note, index) => {
      setTimeout(() => {
        playTone(note, 'sine', 0.5, 0.12);
      }, index * 120);
    });
  }

  // Ambient lo-fi background melody generator
  function startLoFiMelody() {
    if (!audioCtx) initAudioContext();
    isAudioPlaying = true;
    audioToggleBtn.classList.add('playing');
    musicIcon.textContent = '🎶';
    musicText.textContent = 'Music: Playing';

    // Warm pentatonic lo-fi notes
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

    melodyInterval = setInterval(() => {
      if (!isAudioPlaying || !audioCtx) return;
      const note = scale[Math.floor(Math.random() * scale.length)];
      playTone(note, 'sine', 1.8, 0.035);
    }, 1800);
  }

  function stopLoFiMelody() {
    isAudioPlaying = false;
    audioToggleBtn.classList.remove('playing');
    musicIcon.textContent = '🎵';
    musicText.textContent = 'Music: Paused';
    if (melodyInterval) {
      clearInterval(melodyInterval);
      melodyInterval = null;
    }
  }

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', () => {
      initAudioContext();
      if (isAudioPlaying) {
        stopLoFiMelody();
      } else {
        startLoFiMelody();
      }
    });
  }


  /* =========================================================
     4. SECRET CODE KEYPAD LOGIC (Code: 33)
     ========================================================= */
  function updateCodeDisplay() {
    box1.textContent = enteredCode[0] || '';
    box2.textContent = enteredCode[1] || '';

    if (enteredCode.length >= 1) box1.classList.add('filled');
    else box1.classList.remove('filled');

    if (enteredCode.length >= 2) box2.classList.add('filled');
    else box2.classList.remove('filled');
  }

  function handleDigitInput(digit) {
    if (enteredCode.length >= 2) return;

    playKeyClickSound();
    enteredCode.push(digit.toString());
    updateCodeDisplay();

    if (enteredCode.length === 2) {
      validateCode();
    }
  }

  function validateCode() {
    const codeString = enteredCode.join('');

    if (codeString === SECRET_CODE) {
      box1.classList.add('success');
      box2.classList.add('success');
      codeFeedback.textContent = '🎉 Vault unlocked! Welcome, Dhinesh...';
      codeFeedback.className = 'code-feedback success-msg';

      playUnlockChime();
      triggerConfettiBurst(window.innerWidth / 2, window.innerHeight / 2, 70);

      setTimeout(() => {
        unlockToScrapbook();
      }, 750);
    } else {
      box1.classList.add('error');
      box2.classList.add('error');
      codeFeedback.textContent = 'Nope! Secret code hint: 33 🤫';
      codeFeedback.className = 'code-feedback error-msg';
      playTone(180, 'sawtooth', 0.25, 0.1);

      setTimeout(() => {
        enteredCode = [];
        updateCodeDisplay();
        box1.classList.remove('error');
        box2.classList.remove('error');
      }, 900);
    }
  }

  function unlockToScrapbook() {
    secretCodeScreen.classList.remove('active-screen');
    secretCodeScreen.classList.add('hidden-screen');

    scrapbookScreen.classList.remove('hidden-screen');
    scrapbookScreen.classList.add('active-screen');

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (!isAudioPlaying) {
      startLoFiMelody();
    }
  }

  function lockBackToSecret() {
    scrapbookScreen.classList.remove('active-screen');
    scrapbookScreen.classList.add('hidden-screen');

    secretCodeScreen.classList.remove('hidden-screen');
    secretCodeScreen.classList.add('active-screen');

    enteredCode = [];
    updateCodeDisplay();
    codeFeedback.textContent = 'Enter code using the gift boxes below';
    codeFeedback.className = 'code-feedback';
    box1.classList.remove('success', 'error', 'filled');
    box2.classList.remove('success', 'error', 'filled');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  giftButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const digit = btn.getAttribute('data-digit');
      if (digit) handleDigitInput(digit);
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      playKeyClickSound();
      enteredCode = [];
      updateCodeDisplay();
      box1.classList.remove('error', 'success', 'filled');
      box2.classList.remove('error', 'success', 'filled');
      codeFeedback.textContent = 'Enter code using the gift boxes below';
      codeFeedback.className = 'code-feedback';
    });
  }

  if (hintBtn) {
    hintBtn.addEventListener('click', () => {
      codeFeedback.textContent = '💡 Hint: The secret code is 33 ⚡';
      codeFeedback.className = 'code-feedback success-msg';
      triggerConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.6, 20);
    });
  }

  if (lockBackBtn) {
    lockBackBtn.addEventListener('click', () => {
      lockBackToSecret();
    });
  }

  // Keyboard support for typing digits 1-9
  window.addEventListener('keydown', (e) => {
    if (secretCodeScreen.classList.contains('active-screen')) {
      if (e.key >= '1' && e.key <= '9') {
        handleDigitInput(e.key);
      } else if (e.key === 'Backspace') {
        if (enteredCode.length > 0) {
          playKeyClickSound();
          enteredCode.pop();
          updateCodeDisplay();
        }
      }
    }
  });


  /* =========================================================
     5. SCRAPBOOK INTERACTIONS
     ========================================================= */

  // Interactive 3D Envelope
  if (interactiveEnvelope) {
    interactiveEnvelope.addEventListener('click', () => {
      initAudioContext();
      playTone(660, 'sine', 0.25, 0.08);
      interactiveEnvelope.classList.toggle('opened');

      const rect = interactiveEnvelope.getBoundingClientRect();
      triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 25);
    });

    interactiveEnvelope.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        interactiveEnvelope.click();
      }
    });
  }

  // Flip Cards for Secret Dossier
  flipCards.forEach(card => {
    card.addEventListener('click', () => {
      initAudioContext();
      playTone(480, 'triangle', 0.15, 0.06);
      card.classList.toggle('flipped');

      const rect = card.getBoundingClientRect();
      triggerSparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  // Interactive Birthday Cake & Candle Flame
  if (cakeInteractive) {
    cakeInteractive.addEventListener('click', () => {
      initAudioContext();
      if (!candleFlame.classList.contains('extinguished')) {
        candleFlame.classList.add('extinguished');
        playUnlockChime();
        cakePrompt.textContent = '✨ Wish locked in! ✨';

        const rect = cakeInteractive.getBoundingClientRect();
        triggerConfettiBurst(rect.left + rect.width / 2, rect.top + 40, 50);

        if (wishRevealBox) {
          wishRevealBox.style.display = 'block';
        }
      } else {
        candleFlame.classList.remove('extinguished');
        cakePrompt.textContent = 'Tap to blow the candle 🕯️💨';
        playTone(720, 'sine', 0.2, 0.08);
      }
    });

    cakeInteractive.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        cakeInteractive.click();
      }
    });
  }

  // Back to top button
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* =========================================================
     6. PHOTO & VIDEO LIGHTBOX MODAL
     ========================================================= */
  zoomableImages.forEach(img => {
    img.addEventListener('click', (e) => {
      e.stopPropagation();
      lightboxModal.classList.remove('is-video');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;

      if (img.closest('#sectionFilmstrip') || !img.alt) {
        lightboxModal.classList.add('no-caption');
        lightboxCaption.textContent = '';
      } else {
        lightboxModal.classList.remove('no-caption');
        lightboxCaption.textContent = img.alt;
      }

      lightboxModal.classList.add('active');
      lightboxModal.setAttribute('aria-hidden', 'false');
    });
  });

  function openVideoLightbox(videoSrc) {
    if (!lightboxVideo || !videoSrc) return;

    if (isAudioPlaying) {
      stopLoFiMelody();
    }

    lightboxModal.classList.add('is-video', 'no-caption');
    lightboxCaption.textContent = '';
    lightboxImg.removeAttribute('src');

    lightboxVideo.src = videoSrc;
    lightboxVideo.muted = false;
    lightboxVideo.volume = 1.0;
    lightboxVideo.currentTime = 0;

    lightboxModal.classList.add('active');
    lightboxModal.setAttribute('aria-hidden', 'false');

    const playPromise = lightboxVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err) => {
        console.warn('Video play error:', err);
      });
    }
  }

  videoFrames.forEach(frame => {
    frame.addEventListener('click', (e) => {
      e.stopPropagation();
      const videoSrc = frame.getAttribute('data-video-src');
      openVideoLightbox(videoSrc);
    });

    frame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        frame.click();
      }
    });
  });

  function closeLightbox() {
    lightboxModal.classList.remove('active', 'is-video', 'no-caption');
    lightboxModal.setAttribute('aria-hidden', 'true');
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.currentTime = 0;
      lightboxVideo.removeAttribute('src');
      lightboxVideo.load();
    }
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
      closeLightbox();
    }
  });


  /* =========================================================
     7. CONFETTI & SPARKLE FX
     ========================================================= */
  function triggerConfettiBurst(x, y, count = 35) {
    const colors = ['#f6c85f', '#d9483b', '#00e676', '#3b82f6', '#ff9100', '#ffffff', '#ffca28'];

    for (let i = 0; i < count; i++) {
      const conf = document.createElement('div');
      conf.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: ${Math.floor(Math.random() * 8 + 6)}px;
        height: ${Math.floor(Math.random() * 12 + 6)}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        transition: transform 1.2s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 1.2s ease;
      `;
      document.body.appendChild(conf);

      const angle = Math.random() * Math.PI * 2;
      const velocity = 80 + Math.random() * 220;
      const destX = Math.cos(angle) * velocity;
      const destY = Math.sin(angle) * velocity + 40;
      const rot = Math.random() * 720 - 360;

      requestAnimationFrame(() => {
        conf.style.transform = `translate(${destX}px, ${destY}px) rotate(${rot}deg)`;
        conf.style.opacity = '0';
      });

      setTimeout(() => conf.remove(), 1300);
    }
  }

  function triggerSparkleBurst(x, y) {
    const sparkleEmojis = ['✨', '⚡', '⭐', '🔥'];
    sparkleEmojis.forEach((emoji, index) => {
      const sp = document.createElement('span');
      sp.textContent = emoji;
      sp.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: 1.4rem;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        transition: transform 0.8s ease-out, opacity 0.8s ease-out;
      `;
      document.body.appendChild(sp);

      const angle = (index / sparkleEmojis.length) * Math.PI * 2;
      const destX = Math.cos(angle) * 50;
      const destY = Math.sin(angle) * 50;

      requestAnimationFrame(() => {
        sp.style.transform = `translate(${destX}px, ${destY}px) scale(1.4)`;
        sp.style.opacity = '0';
      });

      setTimeout(() => sp.remove(), 900);
    });
  }

});

