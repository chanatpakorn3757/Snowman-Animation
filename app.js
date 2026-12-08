document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. สคริปต์โค้ด + จังหวะเวลาเพลง Snowman — Sia (00:00 - 00:33) + มุมกล้อง
  // ==========================================================================
  const codeScriptLines = [
    {
      startMs: 0,
      duration: 900,
      cam: { scale: 1.0, x: 0, y: 0, rot: 0 },
      tokens: [
        { t: 'async function ', c: 'tok-kw' },
        { t: 'mrsSnow', c: 'tok-fn' },
        { t: '(', c: 'tok-punct' },
        { t: 'you', c: 'tok-obj' },
        { t: ') {', c: 'tok-punct' }
      ]
    },
    {
      // 00:01 - 00:04: I want you to know that I'm never leaving
      startMs: 1000,
      duration: 3000,
      cam: { scale: 1.24, x: -35, y: 8, rot: -0.8 },
      tokens: [
        { t: '  ', c: 'tok-punct' },
        { t: 'i', c: 'tok-obj' },
        { t: '.', c: 'tok-punct' },
        { t: 'want', c: 'tok-method' },
        { t: '(', c: 'tok-punct' },
        { t: 'you', c: 'tok-obj' },
        { t: ').', c: 'tok-punct' },
        { t: 'toKnow', c: 'tok-method' },
        { t: '(', c: 'tok-punct' },
        { t: '"that I\'m never leaving"', c: 'tok-str' },
        { t: ');', c: 'tok-punct' }
      ]
    },
    {
      // 00:04 - 00:08: 'Cause I'm Mrs. Snow, 'til death we'll be freezing
      startMs: 4100,
      duration: 3600,
      cam: { scale: 1.18, x: -75, y: -12, rot: 0.7 },
      autocomplete: ['freezing', 'forever', 'seasons'],
      tokens: [
        { t: '  ', c: 'tok-punct' },
        { t: '// \'Cause I\'m Mrs. Snow, \'til death we\'ll be ', c: 'tok-comment' },
        { t: 'freezing', c: 'tok-comment squiggly' }
      ]
    },
    {
      // 00:08 - 00:11: Yeah, you are my home, my home for all seasons
      startMs: 7900,
      duration: 3100,
      cam: { scale: 1.28, x: -45, y: -28, rot: -0.6 },
      tokens: [
        { t: '  ', c: 'tok-punct' },
        { t: 'you', c: 'tok-obj' },
        { t: '.', c: 'tok-punct' },
        { t: 'are', c: 'tok-method' },
        { t: '(', c: 'tok-punct' },
        { t: '"my home"', c: 'tok-str' },
        { t: ').', c: 'tok-punct' },
        { t: 'forAll', c: 'tok-method' },
        { t: '(', c: 'tok-punct' },
        { t: '"seasons"', c: 'tok-str' },
        { t: ');', c: 'tok-punct' }
      ]
    },
    {
      // 00:11 - 00:15: So come on, let's go
      startMs: 11200,
      duration: 3400,
      cam: { scale: 1.12, x: 10, y: -35, rot: 0.9 },
      tokens: [
        { t: '  ', c: 'tok-punct' },
        { t: 'so', c: 'tok-kw' },
        { t: '(', c: 'tok-punct' },
        { t: 'comeOn', c: 'tok-fn' },
        { t: '.', c: 'tok-punct' },
        { t: 'letsGo', c: 'tok-method' },
        { t: '());', c: 'tok-punct' }
      ]
    },
    {
      // 00:15 - 00:18: Let's go below zero, and hide from the sun
      startMs: 14800,
      duration: 3100,
      cam: { scale: 1.26, x: -50, y: -55, rot: -0.8 },
      tokens: [
        { t: '  ', c: 'tok-punct' },
        { t: 'lets', c: 'tok-obj' },
        { t: '.', c: 'tok-punct' },
        { t: 'go', c: 'tok-method' },
        { t: '(', c: 'tok-punct' },
        { t: '"below zero"', c: 'tok-str' },
        { t: ').', c: 'tok-punct' },
        { t: 'hideFrom', c: 'tok-method' },
        { t: '(', c: 'tok-punct' },
        { t: '"the sun"', c: 'tok-str' },
        { t: ');', c: 'tok-punct' }
      ]
    },
    {
      // 00:18 - 00:21: I'll love you forever, oh, we'll have some fun
      startMs: 18000,
      duration: 3100,
      cam: { scale: 1.22, x: -80, y: -72, rot: 0.6 },
      autocomplete: ['forever', 'happily', 'together'],
      tokens: [
        { t: '  ', c: 'tok-punct' },
        { t: 'i', c: 'tok-obj' },
        { t: '.', c: 'tok-punct' },
        { t: 'love', c: 'tok-method' },
        { t: '(', c: 'tok-punct' },
        { t: 'you', c: 'tok-obj' },
        { t: ', ', c: 'tok-punct' },
        { t: '"forever"', c: 'tok-str' },
        { t: ').', c: 'tok-punct' },
        { t: 'have', c: 'tok-method' },
        { t: '(', c: 'tok-punct' },
        { t: '"some fun"', c: 'tok-str' },
        { t: ');', c: 'tok-punct' }
      ]
    },
    {
      // 00:21 - 00:25: Yes, let's hit the North Pole and live happily
      startMs: 21200,
      duration: 3600,
      cam: { scale: 1.28, x: -55, y: -95, rot: -0.7 },
      tokens: [
        { t: '  ', c: 'tok-punct' },
        { t: 'we', c: 'tok-obj' },
        { t: '.', c: 'tok-punct' },
        { t: 'hit', c: 'tok-method' },
        { t: '(', c: 'tok-punct' },
        { t: '"the North Pole"', c: 'tok-str' },
        { t: ').', c: 'tok-punct' },
        { t: 'live', c: 'tok-method' },
        { t: '(', c: 'tok-punct' },
        { t: '"happily"', c: 'tok-str' },
        { t: ');', c: 'tok-punct' }
      ]
    },
    {
      // 00:25 - 00:28: Please don't cry no tears now, it's Christmas, baby
      startMs: 25000,
      duration: 3100,
      cam: { scale: 1.20, x: -70, y: -115, rot: 0.5 },
      tokens: [
        { t: '  ', c: 'tok-punct' },
        { t: 'dontCry', c: 'tok-fn' },
        { t: '(', c: 'tok-punct' },
        { t: '"no tears now, it\'s Christmas, baby"', c: 'tok-str squiggly' },
        { t: ');', c: 'tok-punct' }
      ]
    },
    {
      // 00:28 - 00:32: My snowman and me, hey
      startMs: 28200,
      duration: 3600,
      cam: { scale: 1.15, x: -15, y: -125, rot: 0 },
      tokens: [
        { t: '  ', c: 'tok-punct' },
        { t: 'return ', c: 'tok-kw' },
        { t: '"My snowman and me, hey"', c: 'tok-str' },
        { t: ';', c: 'tok-punct' }
      ]
    },
    {
      startMs: 32000,
      duration: 800,
      cam: { scale: 1.0, x: 0, y: -80, rot: 0 },
      tokens: [
        { t: '}', c: 'tok-punct' }
      ]
    }
  ];

  // ==========================================================================
  // 2. ระบบจัดการไฟล์เพลงจริง (MP3) + เสียงดนตรีสำรองอัตโนมัติ
  // ==========================================================================
  const realAudioPlayer = document.getElementById('realAudioPlayer');
  const audioFileInput = document.getElementById('audioFileInput');
  const audioSourceLabel = document.getElementById('audioSourceLabel');
  const volumeSlider = document.getElementById('volumeSlider');

  let hasRealAudio = false;
  let audioCtx = null;

  realAudioPlayer.addEventListener('canplaythrough', () => {
    hasRealAudio = true;
    audioSourceLabel.textContent = '🎵 Real Audio Ready: snowman.mp3';
  });

  realAudioPlayer.addEventListener('error', () => {
    hasRealAudio = false;
    audioSourceLabel.textContent = '🎹 Synth Audio Mode (อัปโหลด snowman.mp3 เพื่อใช้เพลงจริง)';
  });

  audioFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fileUrl = URL.createObjectURL(file);
    realAudioPlayer.src = fileUrl;
    hasRealAudio = true;
    audioSourceLabel.textContent = `🎵 Loaded: ${file.name}`;
  });

  volumeSlider.addEventListener('input', (e) => {
    const vol = parseInt(e.target.value, 10) / 100;
    realAudioPlayer.volume = vol;
  });

  function playFallbackSynthNote(freq, durSec = 0.6) {
    if (hasRealAudio) return;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const vol = (parseInt(volumeSlider.value, 10) / 100) * 0.22;
    if (vol <= 0) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + durSec + 0.04);
  }

  const synthNotes = [415.3, 466.16, 554.37, 622.25, 554.37, 466.16, 415.3, 349.23, 554.37, 622.25, 698.46, 622.25, 554.37, 466.16, 554.37];

  // ==========================================================================
  // 3. ระบบ Camera Movement & Typewriter Sync
  // ==========================================================================
  const codeLinesEl = document.getElementById('codeLines');
  const codeCamera = document.getElementById('codeCamera');
  const autocompletePopup = document.getElementById('autocompletePopup');
  const termStatus = document.getElementById('termStatus');
  const playBtn = document.getElementById('playBtn');
  const stopBtn = document.getElementById('stopBtn');

  let isRunning = false;
  let timers = [];
  let synthInterval = null;

  function applyCameraTransform(cam) {
    if (!cam) return;
    const isMobile = window.innerWidth <= 680;
    const scale = isMobile ? Math.max(1.0, cam.scale - 0.12) : cam.scale;
    const x = isMobile ? cam.x * 0.45 : cam.x;
    const y = isMobile ? cam.y * 0.75 : cam.y;
    codeCamera.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${cam.rot}deg)`;
  }

  function clearTimers() {
    timers.forEach(id => clearTimeout(id));
    timers = [];
    if (synthInterval) {
      clearInterval(synthInterval);
      synthInterval = null;
    }
  }

  function resetAll() {
    isRunning = false;
    clearTimers();
    realAudioPlayer.pause();
    realAudioPlayer.currentTime = 0;
    codeLinesEl.innerHTML = '';
    codeCamera.classList.remove('is-live');
    applyCameraTransform({ scale: 1, x: 0, y: 0, rot: 0 });
    autocompletePopup.classList.add('hidden');
    playBtn.textContent = '▶ Run Code & Music';
    termStatus.textContent = 'Ready — กด "▶ Run Code & Music" เพื่อเริ่ม';
  }

  function startShow() {
    if (isRunning) {
      resetAll();
      return;
    }

    resetAll();
    isRunning = true;
    playBtn.textContent = '⏸ Stop';
    codeCamera.classList.add('is-live');

    realAudioPlayer.currentTime = 0;
    const playPromise = realAudioPlayer.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        hasRealAudio = true;
        termStatus.textContent = 'Playing real audio + Camera Movement: Snowman — Sia';
      }).catch(() => {
        hasRealAudio = false;
        termStatus.textContent = 'Playing synth melody + Camera Movement (เลือกไฟล์ .mp3 ด้านบนเพื่อใช้เสียงร้องจริง)';
        let nIdx = 0;
        synthInterval = setInterval(() => {
          if (!isRunning) return;
          playFallbackSynthNote(synthNotes[nIdx % synthNotes.length], 0.55);
          nIdx++;
        }, 420);
      });
    }

    codeScriptLines.forEach((lineObj, lineIdx) => {
      const lineTimer = setTimeout(() => {
        if (!isRunning) return;

        document.querySelectorAll('.code-line').forEach(el => el.classList.remove('active-line'));
        document.querySelectorAll('.cursor-caret').forEach(el => el.remove());

        applyCameraTransform(lineObj.cam);

        if (lineObj.autocomplete) {
          document.getElementById('acWord1').textContent = lineObj.autocomplete[0];
          document.getElementById('acWord2').textContent = lineObj.autocomplete[1];
          document.getElementById('acWord3').textContent = lineObj.autocomplete[2];
          autocompletePopup.classList.remove('hidden');
        } else {
          autocompletePopup.classList.add('hidden');
        }

        const lineDiv = document.createElement('div');
        lineDiv.className = 'code-line active-line';

        const numSpan = document.createElement('span');
        numSpan.className = 'line-num';
        numSpan.textContent = String(lineIdx + 1).padStart(2, '0');
        lineDiv.appendChild(numSpan);

        const contentSpan = document.createElement('span');
        lineDiv.appendChild(contentSpan);

        const caret = document.createElement('span');
        caret.className = 'cursor-caret';
        lineDiv.appendChild(caret);

        codeLinesEl.appendChild(lineDiv);

        const charQueue = [];
        lineObj.tokens.forEach(tok => {
          for (const ch of tok.t) {
            charQueue.push({ ch, cls: tok.c });
          }
        });

        const charDelay = Math.max(20, Math.floor((lineObj.duration * 0.72) / Math.max(1, charQueue.length)));
        charQueue.forEach((item, cIdx) => {
          const cTimer = setTimeout(() => {
            if (!isRunning) return;
            const span = document.createElement('span');
            span.className = item.cls;
            span.textContent = item.ch;
            contentSpan.appendChild(span);

            if (cIdx % 6 === 0 && lineObj.cam) {
              const panShift = Math.min(35, cIdx * 0.8);
              applyCameraTransform({
                scale: lineObj.cam.scale,
                x: lineObj.cam.x - panShift,
                y: lineObj.cam.y,
                rot: lineObj.cam.rot
              });
            }
          }, cIdx * charDelay);
          timers.push(cTimer);
        });
      }, lineObj.startMs);

      timers.push(lineTimer);
    });

    const finishTimer = setTimeout(() => {
      if (!isRunning) return;
      applyCameraTransform({ scale: 1.0, x: 0, y: -40, rot: 0 });
      autocompletePopup.classList.add('hidden');
      codeCamera.classList.remove('is-live');
      if (synthInterval) clearInterval(synthInterval);
      termStatus.textContent = 'Process exited with code 0 — My snowman and me, hey ❄️';
      playBtn.textContent = '▶ Replay';
      isRunning = false;
    }, 33500);
    timers.push(finishTimer);
  }

  playBtn.addEventListener('click', startShow);
  stopBtn.addEventListener('click', resetAll);
});
