document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. สคริปต์โค้ดท่อนเพลง Snowman — Sia (จัดรูปแบบเหมือนหน้าจอเขียนโค้ด)
  // ==========================================================================
  const codeScriptLines = [
    {
      duration: 900,
      tokens: [
        { t: 'async function ', c: 'tok-kw' },
        { t: 'mrsSnow', c: 'tok-fn' },
        { t: '(', c: 'tok-punct' },
        { t: 'you', c: 'tok-obj' },
        { t: ') {', c: 'tok-punct' }
      ]
    },
    {
      // "I want you to know that I'm never leaving"
      duration: 2850,
      zoom: true,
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
      // "'Cause I'm Mrs. Snow, 'til death we'll be freezing"
      duration: 2950,
      autocomplete: ['freezing', 'forever', 'seasons'],
      tokens: [
        { t: '  ', c: 'tok-punct' },
        { t: '// \'Cause I\'m Mrs. Snow, \'til death we\'ll be ', c: 'tok-comment' },
        { t: 'freezing', c: 'tok-comment squiggly' }
      ]
    },
    {
      // "Yeah, you are my home, my home for all seasons"
      duration: 2950,
      zoom: true,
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
      // "So come on, let's go"
      duration: 1850,
      zoom: false,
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
      // "Let's go below zero, and hide from the sun"
      duration: 2950,
      zoom: true,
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
      // "I'll love you forever, oh, we'll have some fun"
      duration: 2950,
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
      // "Yes, let's hit the North Pole and live happily"
      duration: 2950,
      zoom: true,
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
      // "Please don't cry no tears now, it's Christmas, baby"
      duration: 3200,
      zoom: false,
      tokens: [
        { t: '  ', c: 'tok-punct' },
        { t: 'return ', c: 'tok-kw' },
        { t: 'dontCry', c: 'tok-fn' },
        { t: '(', c: 'tok-punct' },
        { t: '"no tears now, it\'s Christmas, baby"', c: 'tok-str squiggly' },
        { t: ');', c: 'tok-punct' }
      ]
    },
    {
      duration: 600,
      tokens: [
        { t: '}', c: 'tok-punct' }
      ]
    }
  ];

  // ==========================================================================
  // 2. เอนจินเสียงเปียโนอุ่น + จังหวะเพลง Snowman — Sia (Verse / Pre-Chorus)
  // ==========================================================================
  let audioCtx = null;
  let masterVol = 1.0;

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playPianoNote(freq, durSec = 0.65, chordFreqs = []) {
    if (!freq || masterVol <= 0) return;
    ensureAudio();
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const bell = audioCtx.createOscillator();
    osc.type = 'triangle';
    bell.type = 'sine';

    osc.frequency.setValueAtTime(freq, now);
    bell.frequency.setValueAtTime(freq * 2, now);

    const bellGain = audioCtx.createGain();
    bellGain.gain.setValueAtTime(0.06 * masterVol, now);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.24 * masterVol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec);

    osc.connect(gain);
    bell.connect(bellGain);
    bellGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    bell.start(now);
    osc.stop(now + durSec + 0.04);
    bell.stop(now + durSec + 0.04);

    chordFreqs.forEach(cFreq => {
      const pad = audioCtx.createOscillator();
      pad.type = 'sine';
      pad.frequency.setValueAtTime(cFreq, now);

      const padGain = audioCtx.createGain();
      padGain.gain.setValueAtTime(0.0001, now);
      padGain.gain.linearRampToValueAtTime(0.07 * masterVol, now + 0.05);
      padGain.gain.exponentialRampToValueAtTime(0.0001, now + durSec * 1.4);

      pad.connect(padGain);
      padGain.connect(audioCtx.destination);
      pad.start(now);
      pad.stop(now + durSec * 1.45);
    });
  }

  // เสียงเคาะคีย์บอร์ดเบาๆ ตอนพิมพ์ตัวอักษร
  function playKeyClick() {
    if (masterVol <= 0) return;
    ensureAudio();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(900 + Math.random() * 250, now);
    gain.gain.setValueAtTime(0.018 * masterVol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.03);
  }

  // โน้ตทำนองท่อน "I want you to know that I'm never leaving..."
  const melodyTimeline = [
    // I want you to know that I'm never leaving
    { f: 415.30, ms: 260, chord: [138.59, 277.18, 349.23] },
    { f: 466.16, ms: 260 },
    { f: 554.37, ms: 340 },
    { f: 554.37, ms: 260 },
    { f: 622.25, ms: 360 },
    { f: 554.37, ms: 260 },
    { f: 466.16, ms: 260 },
    { f: 415.30, ms: 300 },
    { f: 466.16, ms: 300 },
    { f: 415.30, ms: 460 },

    // 'Cause I'm Mrs. Snow, 'til death we'll be freezing
    { f: 415.30, ms: 260, chord: [116.54, 233.08, 349.23] },
    { f: 466.16, ms: 260 },
    { f: 554.37, ms: 340 },
    { f: 554.37, ms: 260 },
    { f: 622.25, ms: 360 },
    { f: 554.37, ms: 260 },
    { f: 466.16, ms: 260 },
    { f: 415.30, ms: 300 },
    { f: 349.23, ms: 300 },
    { f: 415.30, ms: 460 },

    // Yeah, you are my home, my home for all seasons
    { f: 415.30, ms: 280, chord: [185.00, 277.18, 369.99] },
    { f: 466.16, ms: 280 },
    { f: 554.37, ms: 360 },
    { f: 622.25, ms: 360 },
    { f: 554.37, ms: 280 },
    { f: 466.16, ms: 280 },
    { f: 415.30, ms: 300 },
    { f: 466.16, ms: 300 },
    { f: 554.37, ms: 480 },

    // So come on, let's go
    { f: 466.16, ms: 340, chord: [207.65, 311.13, 415.30] },
    { f: 554.37, ms: 340 },
    { f: 622.25, ms: 420 },
    { f: 698.46, ms: 580 },

    // Let's go below zero, and hide from the sun
    { f: 554.37, ms: 280, chord: [138.59, 277.18, 349.23] },
    { f: 622.25, ms: 280 },
    { f: 698.46, ms: 380 },
    { f: 622.25, ms: 360 },
    { f: 554.37, ms: 280 },
    { f: 466.16, ms: 280 },
    { f: 554.37, ms: 300 },
    { f: 622.25, ms: 300 },
    { f: 554.37, ms: 480 },

    // I'll love you forever, oh, we'll have some fun
    { f: 554.37, ms: 280, chord: [116.54, 233.08, 349.23] },
    { f: 622.25, ms: 280 },
    { f: 698.46, ms: 380 },
    { f: 622.25, ms: 360 },
    { f: 554.37, ms: 280 },
    { f: 466.16, ms: 280 },
    { f: 554.37, ms: 300 },
    { f: 466.16, ms: 300 },
    { f: 415.30, ms: 480 },

    // Yes, let's hit the North Pole and live happily
    { f: 466.16, ms: 280, chord: [185.00, 277.18, 369.99] },
    { f: 554.37, ms: 280 },
    { f: 622.25, ms: 380 },
    { f: 554.37, ms: 360 },
    { f: 466.16, ms: 280 },
    { f: 415.30, ms: 280 },
    { f: 466.16, ms: 300 },
    { f: 554.37, ms: 300 },
    { f: 466.16, ms: 480 },

    // Please don't cry no tears now, it's Christmas, baby
    { f: 415.30, ms: 280, chord: [207.65, 311.13, 415.30] },
    { f: 466.16, ms: 280 },
    { f: 554.37, ms: 380 },
    { f: 466.16, ms: 340 },
    { f: 415.30, ms: 320 },
    { f: 349.23, ms: 340 },
    { f: 415.30, ms: 420 },
    { f: 554.37, ms: 900 }
  ];

  // ==========================================================================
  // 3. ระบบพิมพ์โค้ดทีละตัวอักษรซิงก์กับดนตรี (Code Typewriter Engine)
  // ==========================================================================
  const codeLinesEl = document.getElementById('codeLines');
  const codeCamera = document.getElementById('codeCamera');
  const autocompletePopup = document.getElementById('autocompletePopup');
  const termStatus = document.getElementById('termStatus');
  const playBtn = document.getElementById('playBtn');
  const stopBtn = document.getElementById('stopBtn');
  const volumeSlider = document.getElementById('volumeSlider');

  volumeSlider.addEventListener('input', (e) => {
    masterVol = Math.max(0, Math.min(1.5, parseInt(e.target.value, 10) / 100));
  });

  let isRunning = false;
  let activeTimeouts = [];

  function clearAllTimers() {
    activeTimeouts.forEach(id => clearTimeout(id));
    activeTimeouts = [];
  }

  function resetEditor() {
    isRunning = false;
    clearAllTimers();
    codeLinesEl.innerHTML = '';
    codeCamera.classList.remove('zoom-in');
    autocompletePopup.classList.add('hidden');
    playBtn.textContent = '▶ Run Code & Music';
    termStatus.textContent = 'Ready — Click "▶ Run Code & Music" to start';
  }

  function startCodeLyricShow() {
    if (isRunning) {
      resetEditor();
      return;
    }

    resetEditor();
    isRunning = true;
    playBtn.textContent = '⏸ Stop';
    termStatus.textContent = 'Now playing: Sia - Snowman (mrsSnow.ts)';

    // เล่นทำนองดนตรีตาม Timeline
    let musicOffset = 800;
    melodyTimeline.forEach(note => {
      const tId = setTimeout(() => {
        if (!isRunning) return;
        playPianoNote(note.f, (note.ms / 1000) * 1.45, note.chord || []);
      }, musicOffset);
      activeTimeouts.push(tId);
      musicOffset += note.ms;
    });

    // พิมพ์โค้ดทีละบรรทัด ทีละตัวอักษร
    let lineOffset = 0;
    codeScriptLines.forEach((lineObj, lineIdx) => {
      const lineStartTimer = setTimeout(() => {
        if (!isRunning) return;

        // ลบไฮไลต์บรรทัดเก่า
        document.querySelectorAll('.code-line').forEach(el => el.classList.remove('active-line'));
        document.querySelectorAll('.cursor-caret').forEach(el => el.remove());

        // ซูมกล้องเข้า-ออกตามจังหวะ
        if (lineObj.zoom === true) {
          codeCamera.classList.add('zoom-in');
        } else if (lineObj.zoom === false) {
          codeCamera.classList.remove('zoom-in');
        }

        // แสดงกล่อง Autocomplete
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

        // แตกตัวอักษรทั้งหมดในบรรทัดเพื่อพิมพ์ทีละตัว
        const charQueue = [];
        lineObj.tokens.forEach(tok => {
          for (const ch of tok.t) {
            charQueue.push({ ch, cls: tok.c });
          }
        });

        const charInterval = Math.max(22, Math.floor((lineObj.duration * 0.78) / Math.max(1, charQueue.length)));
        charQueue.forEach((item, cIdx) => {
          const chTimer = setTimeout(() => {
            if (!isRunning) return;
            const span = document.createElement('span');
            span.className = item.cls;
            span.textContent = item.ch;
            contentSpan.appendChild(span);
            if (item.ch.trim()) playKeyClick();
          }, cIdx * charInterval);
          activeTimeouts.push(chTimer);
        });
      }, lineOffset);

      activeTimeouts.push(lineStartTimer);
      lineOffset += lineObj.duration;
    });

    // จบการทำงานเมื่อครบทุกบรรทัด
    const endTimer = setTimeout(() => {
      if (!isRunning) return;
      codeCamera.classList.remove('zoom-in');
      autocompletePopup.classList.add('hidden');
      termStatus.textContent = 'Process exited with code 0 — Snowman (Sia)';
      playBtn.textContent = '▶ Replay';
      isRunning = false;
    }, lineOffset + 1200);
    activeTimeouts.push(endTimer);
  }

  playBtn.addEventListener('click', startCodeLyricShow);
  stopBtn.addEventListener('click', resetEditor);
});
