/* =========================================================================
   AMIR INTERVIEW PODCAST — OFFICIAL CEFR ENGLISH LEVEL DIAGNOSTIC (A1 -> C1)
   Anti-Cheat Proctoring + 4-Skill Scoring + Live Writing Grader + Auto-Email
   ========================================================================= */

// Paste your deployed Google Apps Script Web App URL here to activate automatic emails + Google Sheet logging:
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwh_DKtkw5Hi8ngRBL4ZDx6wEkUO3nrKK9sMpAIUKxkxN7LTkRNq1SdMV6PVfnJyvZ2/exec";

const EXAM_DURATION_SECONDS = 20 * 60; // 20 minutes
const MAX_AUDIO_PLAYS = 2;

const QUESTIONS = [
  // ---------- PART 1: GRAMMAR & PRECISION (10 Qs = 25 pts: A1 -> C1) ----------
  {
    id: "g0a",
    section: "grammar",
    sectionLabel: "Part 01 • Grammar & Precision",
    band: "A1",
    pts: 2,
    type: "mcq",
    prompt: "Hi! My name is Sara, and I ___ twenty-two years old.",
    options: ["have", "am", "is", "are"],
    answer: 1,
  },
  {
    id: "g0b",
    section: "grammar",
    sectionLabel: "Part 01 • Grammar & Precision",
    band: "A1 / A2",
    pts: 2,
    type: "mcq",
    prompt: "Every morning, Omar ___ coffee before he starts working.",
    options: ["drink", "drinking", "drinks", "is drink"],
    answer: 2,
  },
  {
    id: "g1",
    section: "grammar",
    sectionLabel: "Part 01 • Grammar & Precision",
    band: "A2",
    pts: 2,
    type: "mcq",
    prompt: "I'm sorry, I ___ to the gym yesterday because I wasn't feeling well.",
    options: ["didn't went", "didn't go", "wasn't go", "don't went"],
    answer: 1,
  },
  {
    id: "g2",
    section: "grammar",
    sectionLabel: "Part 01 • Grammar & Precision",
    band: "A2 / B1",
    pts: 2,
    type: "mcq",
    prompt: "We have lived in this neighborhood ___ almost five years now.",
    options: ["since", "from", "for", "during"],
    answer: 2,
  },
  {
    id: "g3",
    section: "grammar",
    sectionLabel: "Part 01 • Grammar & Precision",
    band: "B1",
    pts: 2,
    type: "mcq",
    prompt: "Honestly, I completely ___ with your point of view on this topic.",
    options: ["am agree", "agree", "agreeing", "am agreeing"],
    answer: 1,
  },
  {
    id: "g4",
    section: "grammar",
    sectionLabel: "Part 01 • Grammar & Precision",
    band: "B1",
    pts: 3,
    type: "mcq",
    prompt: "You must ___ calm and listen carefully even when someone sounds stressed.",
    options: ["to stay", "staying", "stay", "to staying"],
    answer: 2,
  },
  {
    id: "g5",
    section: "grammar",
    sectionLabel: "Part 01 • Grammar & Precision",
    band: "B1+",
    pts: 3,
    type: "mcq",
    prompt: "Before the session started, she explained the entire schedule ___ me very clearly.",
    options: ["to", "for", "(no word needed)", "at"],
    answer: 0,
  },
  {
    id: "g6",
    section: "grammar",
    sectionLabel: "Part 01 • Grammar & Precision",
    band: "B2",
    pts: 3,
    type: "mcq",
    prompt: "Thank you for your time today — I'm really looking forward to ___ from you soon.",
    options: ["hear", "heard", "hearing", "be hearing"],
    answer: 2,
  },
  {
    id: "g7",
    section: "grammar",
    sectionLabel: "Part 01 • Grammar & Precision",
    band: "B2",
    pts: 3,
    type: "mcq",
    prompt: "If I ___ more time last night, I would have reviewed all my notes twice.",
    options: ["have", "had", "would have", "had had"],
    answer: 3,
  },
  {
    id: "g8",
    section: "grammar",
    sectionLabel: "Part 01 • Grammar & Precision",
    band: "C1",
    pts: 3,
    type: "mcq",
    prompt: "Not only ___ the update clearly, but she also answered every follow-up question calmly.",
    options: ["she delivered", "did she deliver", "she did deliver", "was she deliver"],
    answer: 1,
  },

  // ---------- PART 2: NATIVE LISTENING COMPREHENSION (7 Clips = 25 pts: A1 -> C1) ----------
  {
    id: "l0",
    section: "listening",
    sectionLabel: "Part 02 • Native Listening",
    band: "A1",
    pts: 3,
    type: "listening",
    audio: "audio/q0_library.mp3",
    audioLabel: "Clip 01 • US Female Speaker (Slow & Clear)",
    prompt: "What time does the library open?",
    options: [
      "8:00 AM",
      "9:00 AM",
      "5:00 PM",
      "10:00 AM",
    ],
    answer: 1,
  },
  {
    id: "l1",
    section: "listening",
    sectionLabel: "Part 02 • Native Listening",
    band: "A2 / B1",
    pts: 3,
    type: "listening",
    audio: "audio/q1_reschedule.mp3",
    audioLabel: "Clip 02 • US Male Speaker",
    prompt: "When does the caller want the new appointment?",
    options: [
      "Tuesday morning",
      "Thursday afternoon at 3:00 PM",
      "Thursday afternoon at 3:30 PM",
      "Tuesday afternoon at 3:30 PM",
    ],
    answer: 2,
  },
  {
    id: "l2",
    section: "listening",
    sectionLabel: "Part 02 • Native Listening",
    band: "B1",
    pts: 3,
    type: "listening",
    audio: "audio/q2_habit.mp3",
    audioLabel: "Clip 03 • US Female Speaker",
    prompt: "Why did the speaker's English confidence improve?",
    options: [
      "She started studying for three hours every day",
      "She hired a private tutor twice a week",
      "She switched to shorter, consistent daily practice in the evening",
      "She stopped practicing in the evening completely",
    ],
    answer: 2,
  },
  {
    id: "l3",
    section: "listening",
    sectionLabel: "Part 02 • Native Listening",
    band: "B1+",
    pts: 4,
    type: "listening",
    audio: "audio/q3_package.mp3",
    audioLabel: "Clip 04 • UK Female Speaker",
    prompt: "What has the company ALREADY done for the customer?",
    options: [
      "Delivered the package this morning",
      "Refunded the shipping fee",
      "Cancelled the delayed order",
      "Asked the customer to visit the warehouse",
    ],
    answer: 1,
  },
  {
    id: "l4",
    section: "listening",
    sectionLabel: "Part 02 • Native Listening",
    band: "B2",
    pts: 4,
    type: "listening",
    audio: "audio/q4_fluency.mp3",
    audioLabel: "Clip 05 • US Male Speaker",
    prompt: "What is the speaker's main advice for sounding fluent?",
    options: [
      "Speak as quickly as possible to impress listeners",
      "Memorize long speeches word for word",
      "Pause briefly to organize your thought instead of rushing",
      "Avoid pausing at all during a conversation",
    ],
    answer: 2,
  },
  {
    id: "l5",
    section: "listening",
    sectionLabel: "Part 02 • Native Listening",
    band: "B2",
    pts: 4,
    type: "listening",
    audio: "audio/q5_launch.mp3",
    audioLabel: "Clip 06 • UK Male Speaker",
    prompt: "Based on the announcement, when will the new training launch now?",
    options: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Next Monday",
    ],
    answer: 2,
  },
  {
    id: "l6",
    section: "listening",
    sectionLabel: "Part 02 • Native Listening",
    band: "C1",
    pts: 4,
    type: "listening",
    audio: "audio/q6_remote.mp3",
    audioLabel: "Clip 07 • US Female Speaker",
    prompt: "What is the speaker's stance on remote work?",
    options: [
      "She is completely against remote work in all cases",
      "She believes remote work never causes burnout",
      "She supports it, provided healthy boundaries between work and personal time exist",
      "She prefers working longer office hours from home",
    ],
    answer: 2,
  },

  // ---------- PART 3: VOCABULARY & REAL-LIFE SITUATIONS (8 x 3 pts = 24 pts: A1 -> C1) ----------
  {
    id: "v0a",
    section: "vocab",
    sectionLabel: "Part 03 • Vocabulary & Situations",
    band: "A1",
    pts: 3,
    type: "mcq",
    prompt: "Excuse me, ___ is the nearest metro station?",
    options: ["who", "where", "when", "why"],
    answer: 1,
  },
  {
    id: "v0b",
    section: "vocab",
    sectionLabel: "Part 03 • Vocabulary & Situations",
    band: "A2",
    pts: 3,
    type: "mcq",
    prompt: "Someone says to you: 'Thank you so much for your help!' What is the most natural polite reply?",
    options: [
      "Thanks to you too, sorry.",
      "Yes, okay.",
      "You're very welcome! Happy to help.",
      "No, goodbye now.",
    ],
    answer: 2,
  },
  {
    id: "v1",
    section: "vocab",
    sectionLabel: "Part 03 • Vocabulary & Situations",
    band: "B1",
    pts: 3,
    type: "mcq",
    prompt: "Could you please give me some ___ on how to speak more clearly?",
    options: ["advices", "an advice", "advice", "advise"],
    answer: 2,
  },
  {
    id: "v2",
    section: "vocab",
    sectionLabel: "Part 03 • Vocabulary & Situations",
    band: "B1",
    pts: 3,
    type: "mcq",
    prompt: "The buyer was upset about the damaged item and wanted to make a formal ___.",
    options: ["compliment", "complaint", "explain", "agreement"],
    answer: 1,
  },
  {
    id: "v3",
    section: "vocab",
    sectionLabel: "Part 03 • Vocabulary & Situations",
    band: "B1+",
    pts: 3,
    type: "mcq",
    prompt: "My internet disconnected right before an important meeting, which was really ___.",
    options: ["frustrated", "frustrating", "frustrate", "frustration"],
    answer: 1,
  },
  {
    id: "v4",
    section: "vocab",
    sectionLabel: "Part 03 • Vocabulary & Situations",
    band: "B2",
    pts: 3,
    type: "mcq",
    prompt: "Which reply sounds MOST polite and professional if you didn't catch what someone said?",
    options: [
      "What? Say that again.",
      "You speak too fast, please repeat.",
      "I didn't understand nothing you said.",
      "I'm sorry, could you please repeat that? I want to make sure I got it right.",
    ],
    answer: 3,
  },
  {
    id: "v5",
    section: "vocab",
    sectionLabel: "Part 03 • Vocabulary & Situations",
    band: "B2",
    pts: 3,
    type: "mcq",
    prompt: "Even though the deadline was moved up, Omar stayed calm and ___ the most urgent tasks first.",
    options: ["postponed", "ignored", "prioritized", "memorized"],
    answer: 2,
  },
  {
    id: "v6",
    section: "vocab",
    sectionLabel: "Part 03 • Vocabulary & Situations",
    band: "C1",
    pts: 3,
    type: "mcq",
    prompt: "The manager appreciated how Hana handled the disagreement with ___, keeping everyone respected and solution-focused.",
    options: ["diplomacy", "stubbornness", "hesitation", "indifference"],
    answer: 0,
  },

  // ---------- PART 4: LIVE WRITING DIAGNOSTIC (2 x 13 pts = 26 pts) ----------
  {
    id: "w1",
    section: "writing",
    sectionLabel: "Part 04 • Live Writing Diagnostic",
    band: "A2 → C1",
    pts: 13,
    type: "writing",
    prompt: "Writing Task 1 of 2: Do you prefer working alone or working in a team? Explain your opinion clearly and give one short example.",
    hint: "Target: 40–90 words • Direct typing only (Copy/Paste locked). Use clear sentences & a connector (because, for example, however, overall).",
    topicKeywords: [
      "team", "alone", "work", "working", "prefer", "people", "ideas", "help",
      "project", "example", "solo", "independently", "together", "group",
      "faster", "focus", "share", "tasks", "opinion", "reason", "experience",
    ],
  },
  {
    id: "w2",
    section: "writing",
    sectionLabel: "Part 04 • Live Writing Diagnostic",
    band: "A2 → C1",
    pts: 13,
    type: "writing",
    prompt: "Writing Task 2 of 2: Imagine someone messages you frustrated because a delivery they expected today is late. Write a calm, polite reply explaining how you will help.",
    hint: "Target: 35–80 words • Show empathy, apologize clearly, explain your next step, and close politely.",
    topicKeywords: [
      "sorry", "apologize", "understand", "frustration", "delay", "delayed",
      "late", "order", "delivery", "package", "check", "help", "update",
      "soon", "tomorrow", "thank", "patience", "inconvenience", "resolve",
      "right", "away", "status", "assist", "number", "shipping",
    ],
  },
];

// ---------- STATE ----------
const state = {
  currentIndex: 0,
  answers: {},
  audioPlays: {},
  examActive: false,
  timerSeconds: EXAM_DURATION_SECONDS,
  timerInterval: null,
  focusWarnings: 0,
  pasteAttempts: 0,
  lastBlurTs: 0,
  activeAudioEl: null,
  gradedReport: null,
  student: { name: "", email: "", phone: "", goal: "" },
};

// ---------- DOM REFERENCES ----------
const screens = {
  welcome: document.getElementById("screen-welcome"),
  exam: document.getElementById("screen-exam"),
  emailGate: document.getElementById("screen-email-gate"),
  result: document.getElementById("screen-result"),
};

const elSectionLabel = document.getElementById("exam-section-label");
const elStepSub = document.getElementById("exam-step-sub");
const elTimer = document.getElementById("badge-timer");
const elShield = document.getElementById("badge-shield");
const elProgress = document.getElementById("exam-progress-fill");
const elQContainer = document.getElementById("question-container");
const elToast = document.getElementById("toast");

let toastTimeout = null;
function showToast(msg, type = "warn") {
  elToast.textContent = msg;
  elToast.className = "toast show" + (type === "success" ? " success" : "");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    elToast.classList.remove("show");
  }, 3200);
}

function showScreen(name) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- ANTI-CHEAT PROCTORING ENGINE ----------
function enableAntiCheat() {
  state.examActive = true;
  document.body.classList.add("exam-locked");
}

function disableAntiCheat() {
  state.examActive = false;
  document.body.classList.remove("exam-locked");
  stopActiveAudio();
}

function recordPasteBlock(reason) {
  state.pasteAttempts += 1;
  showToast(`🔒 ${reason} — Direct typing only during the test!`);
}

function recordFocusWarning() {
  if (!state.examActive) return;
  const now = Date.now();
  if (now - state.lastBlurTs < 2200) return;
  state.lastBlurTs = now;
  state.focusWarnings += 1;
  elShield.textContent = `⚠️ Switches: ${state.focusWarnings}`;
  elShield.classList.add("warn");
  showToast(`⚠️ Tab/App switch detected (#${state.focusWarnings}). Staying inside the test ensures an honest diagnosis.`);
}

["copy", "cut", "paste", "drop", "dragover", "contextmenu"].forEach((evt) => {
  document.addEventListener(evt, (e) => {
    if (!state.examActive) return;
    e.preventDefault();
    if (evt === "paste" || evt === "drop") {
      recordPasteBlock("Paste/Drop blocked");
    } else if (evt === "copy" || evt === "cut") {
      showToast("🔒 Copying exam content is disabled during the test.");
    }
  }, true);
});

document.addEventListener("keydown", (e) => {
  if (!state.examActive) return;
  const key = (e.key || "").toLowerCase();
  if ((e.ctrlKey || e.metaKey) && ["c", "v", "x", "u", "s"].includes(key)) {
    e.preventDefault();
    if (key === "v") recordPasteBlock("Ctrl+V blocked");
    else showToast("🔒 Keyboard shortcuts are disabled during the exam.");
  }
  if (e.key === "F12") {
    e.preventDefault();
  }
}, true);

document.addEventListener("visibilitychange", () => {
  if (document.hidden && state.examActive) {
    recordFocusWarning();
  }
});

window.addEventListener("blur", () => {
  if (state.examActive) {
    recordFocusWarning();
  }
});

// ---------- TIMER ----------
function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function startTimer() {
  clearInterval(state.timerInterval);
  state.timerSeconds = EXAM_DURATION_SECONDS;
  elTimer.textContent = `⏱️ ${formatTime(state.timerSeconds)}`;
  elTimer.classList.remove("urgent");

  state.timerInterval = setInterval(() => {
    state.timerSeconds -= 1;
    elTimer.textContent = `⏱️ ${formatTime(Math.max(0, state.timerSeconds))}`;
    if (state.timerSeconds <= 90) {
      elTimer.classList.add("urgent");
    }
    if (state.timerSeconds <= 0) {
      clearInterval(state.timerInterval);
      showToast("⏱️ Time is up! Grading your answers now...", "success");
      finishExam();
    }
  }, 1000);
}

// ---------- AUDIO HELPERS ----------
function stopActiveAudio() {
  if (state.activeAudioEl) {
    state.activeAudioEl.pause();
    state.activeAudioEl = null;
  }
}

// ---------- RENDER CURRENT QUESTION ----------
function renderQuestion() {
  stopActiveAudio();
  const q = QUESTIONS[state.currentIndex];
  const total = QUESTIONS.length;
  const num = state.currentIndex + 1;

  elSectionLabel.textContent = q.sectionLabel;
  elStepSub.textContent = `Item ${num} of ${total}`;
  elProgress.style.width = `${Math.round(((num - 1) / total) * 100)}%`;

  let html = `
    <div class="q-meta">
      <span class="q-num">${q.sectionLabel} • #${num}</span>
      <span class="q-band">Target: ${q.band}</span>
    </div>
  `;

  if (q.type === "listening") {
    const used = state.audioPlays[q.id] || 0;
    const left = Math.max(0, MAX_AUDIO_PLAYS - used);
    html += `
      <div class="audio-box">
        <div class="audio-controls">
          <button id="btn-audio-play" type="button" class="play-circle" ${left === 0 ? "disabled" : ""} aria-label="Play audio">▶</button>
          <div class="audio-info">
            <div class="audio-title-row">
              <span>🎧 ${q.audioLabel}</span>
              <span id="audio-plays-left" style="color: ${left > 0 ? "var(--teal)" : "var(--warn)"};">Plays left: ${left} / ${MAX_AUDIO_PLAYS}</span>
            </div>
            <div class="audio-bar">
              <div id="audio-bar-fill" class="audio-bar-fill"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  html += `<div class="q-prompt">${q.prompt}</div>`;

  if (q.type === "mcq" || q.type === "listening") {
    const letters = ["A", "B", "C", "D"];
    const chosen = state.answers[q.id];
    html += `<div class="options-list">`;
    q.options.forEach((opt, idx) => {
      const sel = chosen === idx ? " selected" : "";
      html += `
        <button type="button" class="opt-btn${sel}" data-idx="${idx}">
          <span class="opt-key">${letters[idx]}</span>
          <span>${opt}</span>
        </button>
      `;
    });
    html += `</div>`;
  } else if (q.type === "writing") {
    const existing = state.answers[q.id] || "";
    const wc = countWords(existing);
    html += `
      <p class="writing-hint">${q.hint}</p>
      <textarea
        id="writing-input"
        class="writing-area"
        placeholder="Type your response here naturally in English..."
        autocomplete="off"
        autocorrect="off"
        spellcheck="false"
      ></textarea>
      <div class="writing-footer">
        <span>🔒 Paste &amp; clipboard autofill blocked</span>
        <span id="word-counter" class="word-counter ${wc >= 30 ? "good" : ""}">Words: ${wc} (aim for 35+)</span>
      </div>
    `;
  }

  const isLast = state.currentIndex === total - 1;
  const hasAnswer =
    q.type === "writing"
      ? countWords(state.answers[q.id] || "") >= 8
      : state.answers[q.id] !== undefined;

  html += `
    <div class="nav-row">
      <button id="btn-prev" type="button" class="btn btn-ghost" ${state.currentIndex === 0 ? "disabled" : ""}>← Back</button>
      <button id="btn-next" type="button" class="btn btn-gold" ${hasAnswer ? "" : "disabled"}>
        ${isLast ? "Submit & Grade Exam →" : "Next →"}
      </button>
    </div>
  `;

  elQContainer.innerHTML = html;

  // Bind Option clicks
  if (q.type === "mcq" || q.type === "listening") {
    elQContainer.querySelectorAll(".opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        state.answers[q.id] = idx;
        elQContainer.querySelectorAll(".opt-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        document.getElementById("btn-next").disabled = false;
      });
    });
  }

  // Bind Audio player
  if (q.type === "listening") {
    const playBtn = document.getElementById("btn-audio-play");
    const playsLbl = document.getElementById("audio-plays-left");
    const barFill = document.getElementById("audio-bar-fill");
    const audio = new Audio(q.audio);
    state.activeAudioEl = audio;
    let countedCurrentPlay = false;

    audio.addEventListener("timeupdate", () => {
      if (audio.duration) {
        barFill.style.width = `${Math.min(100, (audio.currentTime / audio.duration) * 100)}%`;
      }
    });

    audio.addEventListener("ended", () => {
      playBtn.textContent = "▶";
      barFill.style.width = "100%";
      countedCurrentPlay = false;
      const left = Math.max(0, MAX_AUDIO_PLAYS - (state.audioPlays[q.id] || 0));
      playsLbl.textContent = `Plays left: ${left} / ${MAX_AUDIO_PLAYS}`;
      if (left <= 0) {
        playsLbl.style.color = "var(--warn)";
        playBtn.disabled = true;
      }
    });

    playBtn.addEventListener("click", () => {
      const used = state.audioPlays[q.id] || 0;
      if (!audio.paused) {
        audio.pause();
        playBtn.textContent = "▶";
        return;
      }
      if (!countedCurrentPlay) {
        if (used >= MAX_AUDIO_PLAYS) {
          showToast("🎧 Maximum 2 replays reached for this listening clip.");
          playBtn.disabled = true;
          return;
        }
        state.audioPlays[q.id] = used + 1;
        countedCurrentPlay = true;
        const left = Math.max(0, MAX_AUDIO_PLAYS - state.audioPlays[q.id]);
        playsLbl.textContent = `Playing… (${left} left after this)`;
      }
      audio.play().catch(() => {
        showToast("🎧 Tap play again to enable audio playback.");
      });
      playBtn.textContent = "❚❚";
    });
  }

  // Bind Writing anti-paste + live counter
  if (q.type === "writing") {
    const ta = document.getElementById("writing-input");
    const wcEl = document.getElementById("word-counter");
    const nextBtn = document.getElementById("btn-next");
    ta.value = state.answers[q.id] || "";
    let lastSafeVal = ta.value;

    ta.addEventListener("beforeinput", (e) => {
      const t = e.inputType || "";
      if (t === "insertFromPaste" || t === "insertFromDrop") {
        e.preventDefault();
        recordPasteBlock("Clipboard paste blocked");
      } else if (e.data && e.data.length > 18) {
        e.preventDefault();
        recordPasteBlock("Bulk paste blocked");
      }
    });

    ta.addEventListener("input", () => {
      const diff = ta.value.length - lastSafeVal.length;
      if (diff > 20) {
        ta.value = lastSafeVal;
        recordPasteBlock("Mobile clipboard paste blocked");
        return;
      }
      lastSafeVal = ta.value;
      state.answers[q.id] = ta.value;
      const wc = countWords(ta.value);
      wcEl.textContent = `Words: ${wc} (aim for 35+)`;
      wcEl.classList.toggle("good", wc >= 30);
      nextBtn.disabled = wc < 8;
    });
  }

  // Navigation
  document.getElementById("btn-prev").addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  });

  document.getElementById("btn-next").addEventListener("click", () => {
    if (state.currentIndex < total - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      finishExam();
    }
  });
}

// ---------- SMART CEFR WRITING GRADER ----------
const COMMON_ENGLISH_WORDS = new Set([
  "the","be","to","of","and","a","in","that","have","i","it","for","not","on",
  "with","he","as","you","do","at","this","but","his","by","from","they","we",
  "say","her","she","or","an","will","my","one","all","would","there","their",
  "what","so","up","out","if","about","who","get","which","go","me","when",
  "make","can","like","time","no","just","him","know","take","people","into",
  "year","your","good","some","could","them","see","other","than","then","now",
  "look","only","come","its","over","think","also","back","after","use","two",
  "how","our","work","first","well","way","even","new","want","because","any",
  "these","give","day","most","us","is","are","was","were","am","very","more",
  "team","alone","order","sorry","help","late","delay","delayed","check","soon",
  "please","thank","thanks","really","feel","understand","prefer","example",
  "working","today","tomorrow","issue","problem","solution","company","message",
]);

const B2_VOCAB = new Set([
  "collaborate","collaboration","perspective","efficient","efficiently","productive",
  "productivity","deadline","communicate","communication","apologize","apologies",
  "inconvenience","frustration","frustrated","immediately","resolve","resolved",
  "update","appreciate","patience","priority","prioritize","experience","environment",
  "responsible","responsibility","solution","solutions","opportunity","definitely",
  "comfortable","flexible","transparent","professional","professionally","sincerely",
  "delivery","delivered","tracking","warehouse","refund","compensate","support",
  "independently","effectively","however","although","therefore","furthermore",
  "moreover","meanwhile","overall","instance","particularly","especially","ensure",
  "reliable","quality","feedback","challenge","challenging","motivate","motivated",
]);

const CONNECTORS = [
  "because", "however", "although", "even though", "for example", "for instance",
  "therefore", "in addition", "overall", "first", "second", "finally",
  "on the other hand", "personally", "in my opinion", "honestly", "as soon as",
  "make sure", "right away", "please let me know", "thank you for your patience",
];

const GRAMMAR_TRAPS = [
  {
    re: /\b(i am|i'm)\s+(agree|understand|prefer|think|need|want|work|like|believe)\b/i,
    msg: "Avoid 'I am agree / I am understand' — use 'I agree' or 'I understand' directly (no 'am' before action verbs).",
  },
  {
    re: /\b(i|he|she|we|they)\s+(don't|doesn't|didn't)\s+(happy|angry|sad|ready|late|sorry|tired|sure|busy|frustrated)\b/i,
    msg: "Use 'wasn't / am not' before adjectives (e.g., 'I wasn't happy', never 'I don't happy').",
  },
  {
    re: /\b(must|should|can|could|will|would)\s+to\s+[a-z]+\b/i,
    msg: "Never put 'to' after must / should / can / will (say 'must stay' or 'should check', not 'must to stay').",
  },
  {
    re: /\b(must|should)\s+[a-z]{3,}ing\b/i,
    msg: "Use the base verb after must / should (e.g., 'should finish', not 'should finishing').",
  },
  {
    re: /\bdidn't\s+(went|saw|did|had|made|took|came|gave|told|bought|felt|got|was|were)\b/i,
    msg: "After 'didn't', always use the base verb ('didn't go', 'didn't get', not 'didn't went').",
  },
  {
    re: /\bmore\s+(better|faster|easier|bigger|worse|quicker)\b/i,
    msg: "Avoid double comparatives like 'more better' — use 'much better' or simply 'better'.",
  },
  {
    re: /\bsince\s+\d+\s+(year|month|week|day|hour)s?\b/i,
    msg: "Use 'FOR' with durations ('for 3 days'), and 'SINCE' only with starting points ('since Monday').",
  },
  {
    re: /\b(advices|informations|feedbacks|homeworks)\b/i,
    msg: "'Advice', 'information', and 'feedback' are uncountable — never add '-s'.",
  },
  {
    re: /\bexplain\s+(me|him|her|us|them)\b/i,
    msg: "Always say 'explain [something] TO [someone]', not 'explain me'.",
  },
  {
    re: /\blook(ing)?\s+forward\s+to\s+(meet|hear|see|work|talk|receive)\b/i,
    msg: "After 'look forward to', always use verb-ING ('looking forward to hearing / seeing').",
  },
  {
    re: /\b(have|has)\s+\d+\s+years?\s+old\b/i,
    msg: "Use 'am / is / are' for age ('I am 22 years old'), never 'have'.",
  },
  {
    re: /\bmake\s+a\s+compliment\b/i,
    msg: "Watch out: 'complaint' = formal issue, while 'compliment' = nice praise!",
  },
  {
    re: /\bcan\s+you\s+help\s+us\b/i,
    msg: "Closing flip: ask 'Is there anything else I can help YOU with?' instead of 'can you help us?'.",
  },
];

function countWords(text) {
  const cleaned = (text || "").trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

function gradeWritingAnswer(rawText, q) {
  const text = (rawText || "").trim();
  const words = text.toLowerCase().match(/[a-z']+/g) || [];
  const wc = words.length;
  const issues = [];
  const strengths = [];

  if (wc < 10) {
    return {
      score: 1,
      issues: [`${q.id.toUpperCase()}: Response was too short (${wc} words) to demonstrate B1/B2 writing fluency.`],
      strengths: [],
    };
  }

  // Spam / Gibberish / Non-English detection
  const uniqueWords = new Set(words);
  const uniqueRatio = uniqueWords.size / wc;
  const knownCount = words.filter((w) => COMMON_ENGLISH_WORDS.has(w) || B2_VOCAB.has(w) || q.topicKeywords.includes(w)).length;
  const englishRatio = knownCount / wc;
  const topicHits = q.topicKeywords.filter((k) => words.includes(k)).length;

  if (uniqueRatio < 0.34 || englishRatio < 0.25 || topicHits === 0) {
    return {
      score: 2,
      issues: [`${q.id.toUpperCase()}: Answer appeared off-topic, repetitive, or unclear — try writing natural complete English sentences matching the prompt.`],
      strengths: [],
    };
  }

  // 1) Task & Length (max 3.5)
  let lengthPts = 0;
  if (wc >= 38) lengthPts = 3.5;
  else if (wc >= 28) lengthPts = 2.8;
  else if (wc >= 18) lengthPts = 2.0;
  else lengthPts = 1.2;

  if (topicHits >= 3) {
    strengths.push("Directly addressed the prompt with clear, relevant context.");
  } else {
    lengthPts = Math.max(1, lengthPts - 0.8);
    issues.push(`${q.id.toUpperCase()}: Stay closer to the exact prompt details and include a concrete example or action step.`);
  }

  // 2) Grammar Accuracy & Trap Scan (max 4.0)
  let grammarPts = 4.0;
  GRAMMAR_TRAPS.forEach((trap) => {
    if (trap.re.test(text)) {
      grammarPts -= 1.0;
      issues.push(trap.msg);
    }
  });

  // Lowercase standalone "i"
  if (/(^|\s)i(\s|[.,!?']|$)/.test(text)) {
    grammarPts -= 0.4;
    issues.push("Always capitalize the pronoun 'I' in professional English writing.");
  }

  // Sentence structure / punctuation check
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter((s) => countWords(s) >= 3);
  if (wc >= 30 && sentences.length < 2) {
    grammarPts -= 0.6;
    issues.push("Break long thoughts into 2–4 clean sentences using periods (.) instead of one long run-on line.");
  } else if (sentences.length >= 3) {
    strengths.push("Good multi-sentence flow and readable punctuation.");
  }

  grammarPts = Math.max(0.5, grammarPts);

  // 3) Cohesion & Discourse Connectors (max 3.0)
  const lower = text.toLowerCase();
  const connHits = CONNECTORS.filter((c) => lower.includes(c)).length;
  let cohesionPts = Math.min(3.0, connHits * 0.95);
  if (connHits >= 2) {
    strengths.push("Effective use of linking phrases to organize your ideas smoothly.");
  } else {
    issues.push("Add clear connectors ('because', 'for example', 'however', 'overall') to sound more B2+.");
  }

  // 4) Vocabulary Range (max 3.5)
  const b2Hits = [...uniqueWords].filter((w) => B2_VOCAB.has(w)).length;
  const longWords = [...uniqueWords].filter((w) => w.length >= 6).length;
  let vocabPts = Math.min(3.5, (b2Hits * 0.65) + (Math.min(longWords, 8) * 0.22));
  if (b2Hits >= 3) {
    strengths.push("Strong upper-intermediate (B2+) vocabulary choices.");
  }

  const rawScore = lengthPts + grammarPts + cohesionPts + vocabPts;
  return {
    score: Math.min(q.pts || 13, Math.max(1, Math.round((rawScore / 14) * (q.pts || 13)))),
    issues,
    strengths,
  };
}

// ---------- FULL EXAM GRADING ----------
function gradeFullExam() {
  let grammar = 0;
  let listening = 0;
  let vocab = 0;
  let writing = 0;

  QUESTIONS.forEach((q) => {
    if (q.type === "mcq" || q.type === "listening") {
      if (state.answers[q.id] === q.answer) {
        if (q.section === "grammar") grammar += q.pts;
        if (q.section === "listening") listening += q.pts;
        if (q.section === "vocab") vocab += q.pts;
      }
    }
  });

  const w1 = gradeWritingAnswer(state.answers["w1"] || "", QUESTIONS.find((q) => q.id === "w1"));
  const w2 = gradeWritingAnswer(state.answers["w2"] || "", QUESTIONS.find((q) => q.id === "w2"));
  writing = w1.score + w2.score;

  const total = Math.min(100, grammar + listening + vocab + writing);

  // CEFR Band Mapping
  let cefr = "A1";
  let title = "Beginner Foundation";
  let roadmap = "";

  if (total >= 90) {
    cefr = "C1";
    title = "Advanced Fluent Communicator";
    roadmap = "Outstanding control across grammar, native listening, and structured writing! Focus on executive nuance, effortless storytelling under pressure, and mentoring or leading live conversations.";
  } else if (total >= 78) {
    cefr = "B2";
    title = "Upper-Intermediate (Interview Ready!)";
    roadmap = "Strong B2 command! You understand real native speech and express organized thoughts clearly. Spend 15 minutes nightly shadowing natural US/UK clips and polishing any minor grammar/pronunciation habits to stay sharp for English interviews.";
  } else if (total >= 66) {
    cefr = "B1+";
    title = "Strong Intermediate (One Step From B2!)";
    roadmap = "You are right on the doorstep of B2! Your core ideas are clear, and fixing just 3–4 repeating grammar traps + practicing 20 minutes of nightly shadowing & P.R.E.P answers will push you cleanly into B2 within 2–4 weeks.";
  } else if (total >= 52) {
    cefr = "B1";
    title = "Intermediate Communicator";
    roadmap = "Solid everyday foundation! Your next big leap is stopping word-for-word Arabic translation, mastering past-tense & modal verbs (must/should), and training your ear with 10 minutes of daily shadowing on @AmirInterviewPodcast.";
  } else if (total >= 35) {
    cefr = "A2";
    title = "Elementary Builder";
    roadmap = "Great starting point! Focus first on core everyday sentence patterns (present, past, polite requests) and repeat short 30-second English clips aloud every evening so speaking becomes automatic.";
  } else {
    cefr = "A1";
    title = "Beginner Starter";
    roadmap = "Welcome to your English journey! Start with 15 minutes daily listening to slow clear clips, learning common everyday phrases as chunks, and building simple 1-sentence habits without fear.";
  }

  // Deduplicate writing feedback
  const allIssues = [...new Set([...w1.issues, ...w2.issues])];
  const allStrengths = [...new Set([...w1.strengths, ...w2.strengths])];

  // Identify weakest skill
  const pcts = [
    { name: "Grammar & Precision", pct: Math.round((grammar / 25) * 100), score: grammar, max: 25 },
    { name: "Native Listening", pct: Math.round((listening / 25) * 100), score: listening, max: 25 },
    { name: "Vocabulary & Situations", pct: Math.round((vocab / 24) * 100), score: vocab, max: 24 },
    { name: "Live Writing", pct: Math.round((writing / 26) * 100), score: writing, max: 26 },
  ];
  const weakest = [...pcts].sort((a, b) => a.pct - b.pct)[0];

  return {
    total,
    cefr,
    title,
    roadmap,
    skills: pcts,
    weakestSkill: weakest.name,
    writingIssues: allIssues,
    writingStrengths: allStrengths,
    focusWarnings: state.focusWarnings,
    pasteAttempts: state.pasteAttempts,
    w1Text: (state.answers["w1"] || "").trim(),
    w2Text: (state.answers["w2"] || "").trim(),
    completedAt: new Date().toISOString(),
  };
}

function finishExam() {
  clearInterval(state.timerInterval);
  disableAntiCheat();
  state.gradedReport = gradeFullExam();
  showScreen("emailGate");
}

// ---------- SEND AUTO-EMAIL VIA GOOGLE APPS SCRIPT ----------
async function dispatchEmailReport(report, student) {
  const statusEl = document.getElementById("res-email-status");
  if (!APPS_SCRIPT_URL) {
    statusEl.innerHTML = `📋 Your instant CEFR Diagnostic Report is unlocked below! Tap <b>Save / Print PDF Report</b> to keep a copy.`;
    return;
  }

  statusEl.innerHTML = `⏳ Sending your full CEFR report to <b>${student.email}</b>...`;

  const payload = {
    name: student.name,
    email: student.email,
    phone: student.phone,
    goal: student.goal,
    cefr: report.cefr,
    cefrTitle: report.title,
    totalScore: report.total,
    grammarScore: `${report.skills[0].score}/25 (${report.skills[0].pct}%)`,
    listeningScore: `${report.skills[1].score}/25 (${report.skills[1].pct}%)`,
    vocabScore: `${report.skills[2].score}/24 (${report.skills[2].pct}%)`,
    writingScore: `${report.skills[3].score}/26 (${report.skills[3].pct}%)`,
    weakestSkill: report.weakestSkill,
    focusWarnings: report.focusWarnings,
    pasteAttempts: report.pasteAttempts,
    writingIssues: report.writingIssues,
    roadmap: report.roadmap,
    w1Text: report.w1Text,
    w2Text: report.w2Text,
  };

  try {
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    statusEl.innerHTML = `✅ Full CEFR Diagnostic Report sent automatically to <b style="color: var(--teal);">${student.email}</b>! (Check Inbox or Promotions/Spam)`;
  } catch (err) {
    statusEl.innerHTML = `⚠️ Could not reach email server right now — use the <b>Save / Print PDF Report</b> button below to keep your results!`;
  }
}

// ---------- RENDER RESULT SCREEN ----------
function renderResults() {
  const r = state.gradedReport;
  const s = state.student;

  document.getElementById("res-student-name").textContent = s.name;
  const dateEl = document.getElementById("res-date-pill");
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }
  document.getElementById("res-cefr-badge").textContent = r.cefr;
  document.getElementById("res-cefr-title").textContent = r.title;
  document.getElementById("res-total-score").textContent = `${r.total} / 100 Points`;

  const integ = document.getElementById("res-integrity-pill");
  if (r.focusWarnings === 0 && r.pasteAttempts === 0) {
    integ.textContent = "🛡️ Proctoring Verified Clean (0 Tab Switches)";
    integ.className = "badge-pill badge-shield";
  } else {
    integ.textContent = `⚠️ Integrity Note: ${r.focusWarnings} Tab Switch(es) • ${r.pasteAttempts} Blocked Paste(s)`;
    integ.className = "badge-pill badge-shield warn";
  }

  // Skill Bars
  const barsEl = document.getElementById("res-skill-bars");
  barsEl.innerHTML = r.skills
    .map(
      (sk) => `
      <div>
        <div class="skill-row-head">
          <span>${sk.name}</span>
          <span style="color: var(--gold-light);">${sk.score} / ${sk.max} (${sk.pct}%)</span>
        </div>
        <div class="skill-track">
          <div class="skill-fill" style="width: ${sk.pct}%;"></div>
        </div>
      </div>
    `
    )
    .join("");

  // Writing Feedback
  const fbEl = document.getElementById("res-writing-feedback");
  const fbItems = [];
  if (r.writingStrengths.length > 0) {
    r.writingStrengths.forEach((st) => {
      fbItems.push(`<li class="feedback-item good">✅ <b>Strength:</b> ${st}</li>`);
    });
  }
  if (r.writingIssues.length > 0) {
    r.writingIssues.forEach((iss) => {
      fbItems.push(`<li class="feedback-item warn">🔍 <b>Fix Next:</b> ${iss}</li>`);
    });
  } else {
    fbItems.push(`<li class="feedback-item good">🏆 <b>Clean Writing!</b> Zero common B1 grammar traps were detected in your written responses.</li>`);
  }
  fbEl.innerHTML = fbItems.join("");

  document.getElementById("res-roadmap-text").innerHTML =
    `${r.roadmap}<br/><br/><b style="color: var(--gold-light);">🎯 #1 Priority Skill to Boost First:</b> ${r.weakestSkill}.`;

  showScreen("result");
  dispatchEmailReport(r, s);
}

// ---------- EVENT WIRING ----------
document.getElementById("btn-start-exam").addEventListener("click", () => {
  state.currentIndex = 0;
  state.answers = {};
  state.audioPlays = {};
  state.focusWarnings = 0;
  state.pasteAttempts = 0;
  elShield.textContent = "🛡️ Clean (0)";
  elShield.classList.remove("warn");
  enableAntiCheat();
  showScreen("exam");
  startTimer();
  renderQuestion();
});

document.getElementById("email-gate-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("input-name").value.trim();
  const email = document.getElementById("input-email").value.trim();
  const phone = document.getElementById("input-phone").value.trim();
  const goal = document.getElementById("input-goal").value;
  if (!name || !email || !email.includes("@")) {
    showToast("Please enter a valid name and email address.");
    return;
  }
  if (!phone || phone.replace(/\D/g, "").length < 8) {
    showToast("Please enter a valid WhatsApp / phone number.");
    return;
  }
  state.student = { name, email, phone, goal };
  renderResults();
});

document.getElementById("btn-copy-wa").addEventListener("click", () => {
  const r = state.gradedReport;
  const s = state.student;
  const msg =
    `🎯 *My Official English Level Result — Amir Interview Podcast*\n\n` +
    `👤 Name: *${s.name}*\n` +
    `🏆 CEFR Level: *${r.cefr} (${r.title})*\n` +
    `📊 Score: *${r.total} / 100*\n` +
    `• Grammar: ${r.skills[0].pct}%\n` +
    `• Native Listening: ${r.skills[1].pct}%\n` +
    `• Situations: ${r.skills[2].pct}%\n` +
    `• Live Writing: ${r.skills[3].pct}%\n\n` +
    `🔥 Test your real English level free (with Native Audio + Writing Check):\n` +
    `https://amirosama-dev.github.io/english-level-test/`;

  navigator.clipboard.writeText(msg).then(() => {
    showToast("✅ Score card copied! Paste it into WhatsApp now.", "success");
  }).catch(() => {
    showToast("Copy ready — take a screenshot of your Score Card above!", "success");
  });
});

document.getElementById("btn-print-pdf").addEventListener("click", () => {
  window.print();
});

document.getElementById("btn-retake").addEventListener("click", () => {
  showScreen("welcome");
});
