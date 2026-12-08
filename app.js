document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. แอนิเมชันหิมะตกและดวงดาวบน Canvas
  // ==========================================================================
  const canvas = document.getElementById('snowCanvas');
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const snowflakes = Array.from({ length: 95 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 1.4 + Math.random() * 3.4,
    speedY: 0.6 + Math.random() * 1.4,
    drift: Math.random() * Math.PI * 2,
    alpha: 0.45 + Math.random() * 0.55
  }));

  const stars = Array.from({ length: 45 }, () => ({
    x: Math.random() * width,
    y: Math.random() * (height * 0.65),
    r: 0.8 + Math.random() * 1.6,
    phase: Math.random() * Math.PI * 2
  }));

  function renderWinterScene() {
    ctx.clearRect(0, 0, width, height);

    // วาดดวงดาวระยิบระยับ
    stars.forEach(star => {
      star.phase += 0.03;
      const opacity = 0.35 + Math.abs(Math.sin(star.phase)) * 0.65;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(254, 249, 195, ${opacity})`;
      ctx.fill();
    });

    // วาดเกล็ดหิมะ
    snowflakes.forEach(flake => {
      flake.drift += 0.015;
      flake.y += flake.speedY;
      flake.x += Math.sin(flake.drift) * 0.6;

      if (flake.y > height + 10) {
        flake.y = -10;
        flake.x = Math.random() * width;
      }

      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${flake.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(renderWinterScene);
  }
  renderWinterScene();

  // ==========================================================================
  // 2. เอนจินเสียงเปียโนอุ่น + กล่องดนตรีฤดูหนาว (Snowman — Sia Chorus)
  // ==========================================================================
  let audioCtx = null;
  let masterVol = 1.0;

  function ensureAudio() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playWinterPianoNote(freq, durationSec = 0.75, chordFreqs = []) {
    if (!freq || masterVol <= 0) return;
    ensureAudio();
    const now = audioCtx.currentTime;

    // เสียงทำนองหลัก (เปียโน + กระดิ่งคริสตัล)
    const oscMain = audioCtx.createOscillator();
    const oscChime = audioCtx.createOscillator();
    oscMain.type = 'triangle';
    oscChime.type = 'sine';

    oscMain.frequency.setValueAtTime(freq, now);
    oscChime.frequency.setValueAtTime(freq * 2, now);

    const chimeGain = audioCtx.createGain();
    chimeGain.gain.setValueAtTime(0.08 * masterVol, now);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    const mainGain = audioCtx.createGain();
    mainGain.gain.setValueAtTime(0.0001, now);
    mainGain.gain.linearRampToValueAtTime(0.28 * masterVol, now + 0.02);
    mainGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    oscMain.connect(mainGain);
    oscChime.connect(chimeGain);
    chimeGain.connect(mainGain);
    mainGain.connect(audioCtx.destination);

    oscMain.start(now);
    oscChime.start(now);
    oscMain.stop(now + durationSec + 0.05);
    oscChime.stop(now + durationSec + 0.05);

    // เสียงคอร์ดรองพื้นอุ่นๆ
    chordFreqs.forEach(cFreq => {
      const padOsc = audioCtx.createOscillator();
      padOsc.type = 'sine';
      padOsc.frequency.setValueAtTime(cFreq, now);

      const padGain = audioCtx.createGain();
      padGain.gain.setValueAtTime(0.0001, now);
      padGain.gain.linearRampToValueAtTime(0.075 * masterVol, now + 0.06);
      padGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 1.4);

      padOsc.connect(padGain);
      padGain.connect(audioCtx.destination);
      padOsc.start(now);
      padOsc.stop(now + durationSec * 1.45);
    });
  }

  const volumeSlider = document.getElementById('volumeSlider');
  const volLabel = document.getElementById('volLabel');
  const volIcon = document.getElementById('volIcon');

  volumeSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    volLabel.textContent = `${val}%`;
    volIcon.textContent = val === 0 ? '🔇' : val < 50 ? '🔉' : '🔊';
    masterVol = Math.max(0, Math.min(1.5, val / 100));
  });

  // ==========================================================================
  // 3. ลำดับทำนองท่อนฮุก "Snowman — Sia" ซิงก์กับ Subtitle
  // ==========================================================================
  // โน้ตท่อนฮุก Snowman (Key Db / C# Major ปรับโทนอบอุ่น)
  const chorusSequence = [
    // ท่อน 1: Don't cry, snowman, not in front of me
    { f: 554.37, ms: 340, en: "Don't cry, snowman, not in front of me", th: "อย่าร้องไห้เลยนะตุ๊กตาหิมะ อย่าเสียน้ำตาต่อหน้าฉันเลย", chord: [138.59, 277.18, 349.23] },
    { f: 622.25, ms: 340, en: "Don't cry, snowman, not in front of me", th: "อย่าร้องไห้เลยนะตุ๊กตาหิมะ อย่าเสียน้ำตาต่อหน้าฉันเลย" },
    { f: 698.46, ms: 460, en: "Don't cry, snowman, not in front of me", th: "อย่าร้องไห้เลยนะตุ๊กตาหิมะ อย่าเสียน้ำตาต่อหน้าฉันเลย" },
    { f: 622.25, ms: 440, en: "Don't cry, snowman, not in front of me", th: "อย่าร้องไห้เลยนะตุ๊กตาหิมะ อย่าเสียน้ำตาต่อหน้าฉันเลย" },
    { f: 554.37, ms: 320, en: "Don't cry, snowman, not in front of me", th: "อย่าร้องไห้เลยนะตุ๊กตาหิมะ อย่าเสียน้ำตาต่อหน้าฉันเลย" },
    { f: 466.16, ms: 320, en: "Don't cry, snowman, not in front of me", th: "อย่าร้องไห้เลยนะตุ๊กตาหิมะ อย่าเสียน้ำตาต่อหน้าฉันเลย" },
    { f: 554.37, ms: 340, en: "Don't cry, snowman, not in front of me", th: "อย่าร้องไห้เลยนะตุ๊กตาหิมะ อย่าเสียน้ำตาต่อหน้าฉันเลย" },
    { f: 622.25, ms: 340, en: "Don't cry, snowman, not in front of me", th: "อย่าร้องไห้เลยนะตุ๊กตาหิมะ อย่าเสียน้ำตาต่อหน้าฉันเลย" },
    { f: 554.37, ms: 620, en: "Don't cry, snowman, not in front of me", th: "อย่าร้องไห้เลยนะตุ๊กตาหิมะ อย่าเสียน้ำตาต่อหน้าฉันเลย" },

    // ท่อน 2: Who'll catch your tears if you can't catch me, darling?
    { f: 554.37, ms: 340, en: "Who'll catch your tears if you can't catch me, darling?", th: "ใครจะคอยซับน้ำตาให้เธอ หากเธอไขว่คว้าฉันไว้ไม่ได้ ที่รัก?", chord: [116.54, 233.08, 349.23] },
    { f: 622.25, ms: 340, en: "Who'll catch your tears if you can't catch me, darling?", th: "ใครจะคอยซับน้ำตาให้เธอ หากเธอไขว่คว้าฉันไว้ไม่ได้ ที่รัก?" },
    { f: 698.46, ms: 460, en: "Who'll catch your tears if you can't catch me, darling?", th: "ใครจะคอยซับน้ำตาให้เธอ หากเธอไขว่คว้าฉันไว้ไม่ได้ ที่รัก?" },
    { f: 622.25, ms: 440, en: "Who'll catch your tears if you can't catch me, darling?", th: "ใครจะคอยซับน้ำตาให้เธอ หากเธอไขว่คว้าฉันไว้ไม่ได้ ที่รัก?" },
    { f: 554.37, ms: 320, en: "Who'll catch your tears if you can't catch me, darling?", th: "ใครจะคอยซับน้ำตาให้เธอ หากเธอไขว่คว้าฉันไว้ไม่ได้ ที่รัก?" },
    { f: 466.16, ms: 320, en: "Who'll catch your tears if you can't catch me, darling?", th: "ใครจะคอยซับน้ำตาให้เธอ หากเธอไขว่คว้าฉันไว้ไม่ได้ ที่รัก?" },
    { f: 554.37, ms: 340, en: "Who'll catch your tears if you can't catch me, darling?", th: "ใครจะคอยซับน้ำตาให้เธอ หากเธอไขว่คว้าฉันไว้ไม่ได้ ที่รัก?" },
    { f: 466.16, ms: 340, en: "Who'll catch your tears if you can't catch me, darling?", th: "ใครจะคอยซับน้ำตาให้เธอ หากเธอไขว่คว้าฉันไว้ไม่ได้ ที่รัก?" },
    { f: 415.30, ms: 640, en: "Who'll catch your tears if you can't catch me, darling?", th: "ใครจะคอยซับน้ำตาให้เธอ หากเธอไขว่คว้าฉันไว้ไม่ได้ ที่รัก?" },

    // ท่อน 3: If you can't catch me, darling
    { f: 466.16, ms: 340, en: "If you can't catch me, darling...", th: "หากเธอไม่อาจรักษาฉันไว้ได้ ที่รัก...", chord: [185.00, 277.18, 369.99] },
    { f: 554.37, ms: 340, en: "If you can't catch me, darling...", th: "หากเธอไม่อาจรักษาฉันไว้ได้ ที่รัก..." },
    { f: 622.25, ms: 460, en: "If you can't catch me, darling...", th: "หากเธอไม่อาจรักษาฉันไว้ได้ ที่รัก..." },
    { f: 554.37, ms: 460, en: "If you can't catch me, darling...", th: "หากเธอไม่อาจรักษาฉันไว้ได้ ที่รัก..." },
    { f: 466.16, ms: 380, en: "If you can't catch me, darling...", th: "หากเธอไม่อาจรักษาฉันไว้ได้ ที่รัก..." },
    { f: 415.30, ms: 720, en: "If you can't catch me, darling...", th: "หากเธอไม่อาจรักษาฉันไว้ได้ ที่รัก..." },

    // ท่อน 4: Don't cry, snowman, don't leave me this way
    { f: 554.37, ms: 340, en: "Don't cry, snowman, don't leave me this way", th: "อย่าร้องไห้เลยตุ๊กตาหิมะ อย่าทิ้งฉันไปแบบนี้เลยนะ", chord: [207.65, 311.13, 415.30] },
    { f: 622.25, ms: 340, en: "Don't cry, snowman, don't leave me this way", th: "อย่าร้องไห้เลยตุ๊กตาหิมะ อย่าทิ้งฉันไปแบบนี้เลยนะ" },
    { f: 698.46, ms: 460, en: "Don't cry, snowman, don't leave me this way", th: "อย่าร้องไห้เลยตุ๊กตาหิมะ อย่าทิ้งฉันไปแบบนี้เลยนะ" },
    { f: 622.25, ms: 440, en: "Don't cry, snowman, don't leave me this way", th: "อย่าร้องไห้เลยตุ๊กตาหิมะ อย่าทิ้งฉันไปแบบนี้เลยนะ" },
    { f: 554.37, ms: 320, en: "Don't cry, snowman, don't leave me this way", th: "อย่าร้องไห้เลยตุ๊กตาหิมะ อย่าทิ้งฉันไปแบบนี้เลยนะ" },
    { f: 466.16, ms: 340, en: "Don't cry, snowman, don't leave me this way", th: "อย่าร้องไห้เลยตุ๊กตาหิมะ อย่าทิ้งฉันไปแบบนี้เลยนะ" },
    { f: 554.37, ms: 660, en: "Don't cry, snowman, don't leave me this way", th: "อย่าร้องไห้เลยตุ๊กตาหิมะ อย่าทิ้งฉันไปแบบนี้เลยนะ" },

    // ท่อน 5: A puddle of water can't hold me close, baby
    { f: 554.37, ms: 340, en: "A puddle of water can't hold me close, baby", th: "เพราะแอ่งน้ำที่ละลายแล้วไม่อาจโอบกอดฉันไว้ได้ ที่รัก", chord: [138.59, 277.18, 349.23] },
    { f: 622.25, ms: 340, en: "A puddle of water can't hold me close, baby", th: "เพราะแอ่งน้ำที่ละลายแล้วไม่อาจโอบกอดฉันไว้ได้ ที่รัก" },
    { f: 698.46, ms: 460, en: "A puddle of water can't hold me close, baby", th: "เพราะแอ่งน้ำที่ละลายแล้วไม่อาจโอบกอดฉันไว้ได้ ที่รัก" },
    { f: 622.25, ms: 440, en: "A puddle of water can't hold me close, baby", th: "เพราะแอ่งน้ำที่ละลายแล้วไม่อาจโอบกอดฉันไว้ได้ ที่รัก" },
    { f: 554.37, ms: 320, en: "A puddle of water can't hold me close, baby", th: "เพราะแอ่งน้ำที่ละลายแล้วไม่อาจโอบกอดฉันไว้ได้ ที่รัก" },
    { f: 466.16, ms: 320, en: "A puddle of water can't hold me close, baby", th: "เพราะแอ่งน้ำที่ละลายแล้วไม่อาจโอบกอดฉันไว้ได้ ที่รัก" },
    { f: 554.37, ms: 340, en: "A puddle of water can't hold me close, baby", th: "เพราะแอ่งน้ำที่ละลายแล้วไม่อาจโอบกอดฉันไว้ได้ ที่รัก" },
    { f: 466.16, ms: 340, en: "A puddle of water can't hold me close, baby", th: "เพราะแอ่งน้ำที่ละลายแล้วไม่อาจโอบกอดฉันไว้ได้ ที่รัก" },
    { f: 415.30, ms: 660, en: "A puddle of water can't hold me close, baby", th: "เพราะแอ่งน้ำที่ละลายแล้วไม่อาจโอบกอดฉันไว้ได้ ที่รัก" },

    // ท่อน 6: Can't hold me close, baby
    { f: 466.16, ms: 360, en: "Can't hold me close, baby ❤️", th: "ไม่อาจกอดฉันไว้ใกล้ๆ ได้อีกเลย ที่รัก ❤️", chord: [138.59, 277.18, 415.30] },
    { f: 554.37, ms: 360, en: "Can't hold me close, baby ❤️", th: "ไม่อาจกอดฉันไว้ใกล้ๆ ได้อีกเลย ที่รัก ❤️" },
    { f: 622.25, ms: 480, en: "Can't hold me close, baby ❤️", th: "ไม่อาจกอดฉันไว้ใกล้ๆ ได้อีกเลย ที่รัก ❤️" },
    { f: 554.37, ms: 480, en: "Can't hold me close, baby ❤️", th: "ไม่อาจกอดฉันไว้ใกล้ๆ ได้อีกเลย ที่รัก ❤️" },
    { f: 698.46, ms: 1100, en: "Can't hold me close, baby ❄️❤️", th: "ไม่อาจกอดฉันไว้ใกล้ๆ ได้อีกเลย ที่รัก ❄️❤️" }
  ];

  // ==========================================================================
  // 4. ระบบควบคุมการเล่นแอนิเมชัน + Subtitle + เอฟเฟกต์หัวใจลอย
  // ==========================================================================
  const playBtn = document.getElementById('playBtn');
  const stopBtn = document.getElementById('stopBtn');
  const subtitleEn = document.getElementById('subtitleEn');
  const subtitleTh = document.getElementById('subtitleTh');
  const progressFill = document.getElementById('progressFill');
  const snowmanWrapper = document.getElementById('snowmanWrapper');
  const heartsContainer = document.getElementById('heartsContainer');

  let playTimer = null;
  let heartInterval = null;
  let isPlaying = false;
  let stepIndex = 0;
  let lastLineEn = '';

  function spawnFloatingHeart() {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = Math.random() > 0.4 ? '❄️' : '❤️';
    heart.style.left = `${30 + Math.random() * 40}%`;
    heart.style.top = `${25 + Math.random() * 25}%`;
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 2600);
  }

  function stopAnimation() {
    isPlaying = false;
    if (playTimer) {
      clearTimeout(playTimer);
      playTimer = null;
    }
    if (heartInterval) {
      clearInterval(heartInterval);
      heartInterval = null;
    }
    snowmanWrapper.classList.remove('is-dancing');
    playBtn.textContent = '▶ เล่นแอนิเมชัน & เพลง';
  }

  function startAnimation() {
    if (isPlaying) {
      stopAnimation();
      return;
    }

    isPlaying = true;
    stepIndex = 0;
    lastLineEn = '';
    snowmanWrapper.classList.add('is-dancing');
    playBtn.textContent = '⏸ หยุดชั่วคราว';

    spawnFloatingHeart();
    heartInterval = setInterval(spawnFloatingHeart, 950);

    const runStep = () => {
      if (!isPlaying) return;
      if (stepIndex >= chorusSequence.length) {
        progressFill.style.width = '100%';
        setTimeout(() => {
          stopAnimation();
          progressFill.style.width = '0%';
        }, 1200);
        return;
      }

      const item = chorusSequence[stepIndex];
      playWinterPianoNote(item.f, (item.ms / 1000) * 1.45, item.chord || []);

      // อัปเดตตัวหนังสือ Subtitle เมื่อขึ้นท่อนใหม่
      if (item.en !== lastLineEn) {
        lastLineEn = item.en;
        subtitleEn.textContent = item.en;
        subtitleTh.textContent = item.th;
        subtitleEn.classList.remove('pop');
        void subtitleEn.offsetWidth;
        subtitleEn.classList.add('pop');
      }

      const percent = Math.round(((stepIndex + 1) / chorusSequence.length) * 100);
      progressFill.style.width = `${percent}%`;

      stepIndex++;
      playTimer = setTimeout(runStep, item.ms);
    };

    runStep();
  }

  playBtn.addEventListener('click', startAnimation);
  stopBtn.addEventListener('click', () => {
    stopAnimation();
    progressFill.style.width = '0%';
    subtitleEn.textContent = 'กด "▶ เล่นแอนิเมชัน & เพลง" เพื่อเริ่มชม';
    subtitleTh.textContent = 'ท่อนฮุกเพลง Snowman พร้อมซับไตเติลและดนตรีบรรเลง';
  });

  // แตะที่ตัวตุ๊กตาหิมะโดยตรงเพื่อเริ่มเล่นหรือส่งหัวใจได้
  snowmanWrapper.addEventListener('click', () => {
    spawnFloatingHeart();
    if (!isPlaying) startAnimation();
  });
});
