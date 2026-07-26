(() => {
  const DURATIONS = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };
  const LABELS = { focus: "Hora de focar!", short: "Pausa curta", long: "Pausa longa" };
  const STAGES_PER_BLOOM = 7; // seed(0) + stem(1) + 4 leaves(2-5) + flower(6)

  const timeDisplay = document.getElementById("time-display");
  const startBtn = document.getElementById("start-btn");
  const pauseBtn = document.getElementById("pause-btn");
  const resetBtn = document.getElementById("reset-btn");
  const tabs = document.querySelectorAll(".tab");
  const sessionCountEl = document.getElementById("session-count");
  const newPlantBtn = document.getElementById("new-plant-btn");
  const toast = document.getElementById("toast");

  const stem = document.getElementById("stem");
  const growthParts = ["leaf1", "leaf2", "leaf3", "leaf4", "flower"].map(id => document.getElementById(id));

  let mode = "focus";
  let remaining = DURATIONS[mode];
  let timerId = null;
  let running = false;

  let totalSessions = parseInt(localStorage.getItem("focusflow_sessions") || "0", 10);

  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  function render() {
    timeDisplay.textContent = formatTime(remaining);
    sessionCountEl.textContent = totalSessions;
    document.title = `${formatTime(remaining)} · ${LABELS[mode]}`;
  }

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function renderPlant() {
    const stage = totalSessions % STAGES_PER_BLOOM;
    stem.style.strokeDashoffset = stage >= 1 ? 0 : 100;

    growthParts.forEach((part, idx) => {
      const requiredStage = idx + 2; // leaves at stage 2-5, flower at stage 6
      part.style.opacity = stage >= requiredStage ? "1" : "0";
    });
  }

  function tick() {
    remaining--;
    if (remaining <= 0) {
      completeSession();
      return;
    }
    render();
  }

  function completeSession() {
    stop();
    remaining = 0;
    render();

    if (mode === "focus") {
      totalSessions++;
      localStorage.setItem("focusflow_sessions", totalSessions);
      const stageAfter = totalSessions % STAGES_PER_BLOOM;
      if (stageAfter === 0) {
        showToast("🌸 Sua plantinha floresceu! Uma nova começa a crescer.");
      } else {
        showToast("✅ Sessão concluída! Sua plantinha cresceu um pouco.");
      }
      renderPlant();
      switchMode("short", false);
    } else {
      showToast("⏰ Pausa terminada. Hora de voltar ao foco!");
      switchMode("focus", false);
    }
    render();
  }

  function start() {
    if (running) return;
    running = true;
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    timerId = setInterval(tick, 1000);
  }

  function stop() {
    running = false;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    clearInterval(timerId);
  }

  function reset() {
    stop();
    remaining = DURATIONS[mode];
    render();
  }

  function switchMode(newMode, userInitiated = true) {
    mode = newMode;
    tabs.forEach(t => t.classList.toggle("active", t.dataset.mode === newMode));
    stop();
    remaining = DURATIONS[mode];
    render();
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => switchMode(tab.dataset.mode));
  });

  startBtn.addEventListener("click", start);
  pauseBtn.addEventListener("click", stop);
  resetBtn.addEventListener("click", reset);

  newPlantBtn.addEventListener("click", () => {
    totalSessions = totalSessions - (totalSessions % STAGES_PER_BLOOM);
    localStorage.setItem("focusflow_sessions", totalSessions);
    renderPlant();
    render();
    showToast("🌱 Uma nova plantinha foi plantada.");
  });

  renderPlant();
  render();
})();
