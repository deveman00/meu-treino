(() => {
  "use strict";

  const STORE_KEY = "meu-treino-v1";
  const DAY_NAMES = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const PAGE_NAMES = { dashboard: "Visão geral", workouts: "Meus treinos", session: "Treino ativo", library: "Exercícios", progress: "Evolução", history: "Histórico", reminders: "Lembretes", profile: "Meu perfil", settings: "Configurações" };
  const MUSCLE_DETAILS = {
    Peito: ["Tríceps, deltoide anterior", "Mantenha os pés apoiados e os punhos alinhados; controle a descida."],
    Costas: ["Bíceps, deltoide posterior", "Inicie o movimento pelas costas e evite usar impulso do tronco."],
    Ombros: ["Trapézio, tríceps", "Use uma carga controlável, mantenha o tronco estável e evite compensações."],
    Bíceps: ["Braquial, antebraços", "Mantenha os cotovelos próximos ao corpo e controle a volta."],
    Tríceps: ["Deltoide anterior", "Mantenha os cotovelos estáveis e faça a extensão sem balançar o tronco."],
    Antebraços: ["Flexores do punho, pegada", "Use amplitude confortável e mantenha os movimentos lentos e controlados."],
    Quadríceps: ["Glúteos, posteriores", "Mantenha os pés firmes, joelhos acompanhando a direção dos pés e tronco estável."],
    Posteriores: ["Glúteos, lombar", "Faça a flexão do quadril com coluna neutra e amplitude confortável."],
    Glúteos: ["Posteriores, quadríceps", "Contraia os glúteos no final do movimento sem hiperestender a lombar."],
    Panturrilhas: ["Sóleo", "Use uma amplitude controlada, com pausa breve no alongamento e na contração."],
    Abdômen: ["Core", "Mantenha a respiração controlada e evite compensar com a lombar."]
  };
  const EXERCISE_GUIDES = {
    "Supino reto com barra": "Empurre a barra a partir do peito, deitado em um banco horizontal.",
    "Supino inclinado com halteres": "Empurre os halteres para cima em um banco inclinado.",
    "Crucifixo na máquina": "Aproxime os braços à frente do corpo usando a máquina.",
    "Puxada frontal": "Puxe a barra em direção à parte superior do peito.",
    "Remada curvada": "Puxe a barra em direção ao abdômen com o tronco inclinado.",
    "Remada baixa": "Puxe o acessório em direção ao abdômen mantendo o tronco estável.",
    "Desenvolvimento com halteres": "Empurre os halteres acima da cabeça a partir da altura dos ombros.",
    "Elevação lateral": "Eleve os halteres lateralmente até uma altura confortável.",
    "Rosca direta": "Flexione os cotovelos para elevar a barra sem balançar o tronco.",
    "Rosca martelo": "Eleve os halteres com as palmas voltadas uma para a outra.",
    "Tríceps na polia": "Estenda os cotovelos para baixo mantendo os braços próximos ao corpo.",
    "Agachamento livre": "Flexione quadris e joelhos mantendo os pés apoiados e o tronco firme.",
    "Leg press 45°": "Empurre a plataforma com os pés e retorne com controle.",
    "Cadeira extensora": "Estenda os joelhos contra a resistência da máquina.",
    "Mesa flexora": "Flexione os joelhos aproximando os calcanhares dos glúteos.",
    "Levantamento terra romeno": "Desloque o quadril para trás enquanto conduz a barra junto às pernas.",
    "Elevação pélvica": "Eleve o quadril contraindo os glúteos, com apoio seguro.",
    "Panturrilha em pé": "Eleve os calcanhares e retorne lentamente à posição inicial.",
    "Prancha": "Sustente o corpo alinhado apoiado nos antebraços e nos pés.",
    "Abdominal na polia": "Flexione o tronco contra a resistência mantendo o quadril estável.",
    "Encolhimento com halteres": "Eleve os ombros em direção às orelhas e retorne com controle.",
    "Rosca punho": "Flexione os punhos segurando os halteres com antebraços apoiados."
  };
  const DEFAULT_EXERCISES = [
    ["Supino reto com barra", "Peito", "Barra"], ["Supino inclinado com halteres", "Peito", "Halteres"], ["Crucifixo na máquina", "Peito", "Máquina"],
    ["Puxada frontal", "Costas", "Polia"], ["Remada curvada", "Costas", "Barra"], ["Remada baixa", "Costas", "Polia"],
    ["Desenvolvimento com halteres", "Ombros", "Halteres"], ["Elevação lateral", "Ombros", "Halteres"],
    ["Rosca direta", "Bíceps", "Barra"], ["Rosca martelo", "Bíceps", "Halteres"], ["Tríceps na polia", "Tríceps", "Polia"],
    ["Agachamento livre", "Quadríceps", "Barra"], ["Leg press 45°", "Quadríceps", "Máquina"], ["Cadeira extensora", "Quadríceps", "Máquina"],
    ["Mesa flexora", "Posteriores", "Máquina"], ["Levantamento terra romeno", "Posteriores", "Barra"], ["Elevação pélvica", "Glúteos", "Barra"],
    ["Panturrilha em pé", "Panturrilhas", "Máquina"], ["Prancha", "Abdômen", "Peso corporal"], ["Abdominal na polia", "Abdômen", "Polia"],
    ["Encolhimento com halteres", "Ombros", "Halteres"], ["Rosca punho", "Antebraços", "Halteres"],
    ["Supino reto com halteres", "Peito", "Halteres"], ["Supino inclinado com barra", "Peito", "Barra"], ["Supino declinado com barra", "Peito", "Barra"],
    ["Crucifixo com halteres", "Peito", "Halteres"], ["Crossover na polia alta", "Peito", "Polia"], ["Crossover na polia baixa", "Peito", "Polia"],
    ["Flexão de braços", "Peito", "Peso corporal"], ["Peck deck", "Peito", "Máquina"],
    ["Barra fixa", "Costas", "Peso corporal"], ["Puxada com pegada neutra", "Costas", "Polia"], ["Puxada com pegada fechada", "Costas", "Polia"],
    ["Remada unilateral com halter", "Costas", "Halteres"], ["Remada cavalinho", "Costas", "Barra T"], ["Remada articulada", "Costas", "Máquina"],
    ["Remada com apoio no peito", "Costas", "Máquina"], ["Pulldown com braços retos", "Costas", "Polia"],
    ["Desenvolvimento com barra", "Ombros", "Barra"], ["Desenvolvimento na máquina", "Ombros", "Máquina"], ["Elevação frontal com halteres", "Ombros", "Halteres"],
    ["Crucifixo inverso", "Ombros", "Máquina"], ["Face pull", "Ombros", "Polia"], ["Elevação lateral na polia", "Ombros", "Polia"], ["Desenvolvimento Arnold", "Ombros", "Halteres"],
    ["Rosca Scott", "Bíceps", "Barra"], ["Rosca alternada inclinada", "Bíceps", "Halteres"], ["Rosca concentrada", "Bíceps", "Halteres"],
    ["Rosca na polia", "Bíceps", "Polia"], ["Rosca no banco Scott", "Bíceps", "Máquina"], ["Rosca inversa", "Bíceps", "Barra"],
    ["Tríceps francês com halter", "Tríceps", "Halteres"], ["Tríceps testa", "Tríceps", "Barra"], ["Extensão de tríceps acima da cabeça", "Tríceps", "Polia"],
    ["Supino fechado", "Tríceps", "Barra"], ["Tríceps coice", "Tríceps", "Halteres"], ["Extensão unilateral de tríceps", "Tríceps", "Polia"],
    ["Rosca inversa de punho", "Antebraços", "Barra"], ["Farmer walk", "Antebraços", "Halteres"], ["Wrist roller", "Antebraços", "Rolo"],
    ["Rosca martelo cruzada", "Antebraços", "Halteres"], ["Pinça de anilhas", "Antebraços", "Anilhas"],
    ["Agachamento frontal", "Quadríceps", "Barra"], ["Agachamento goblet", "Quadríceps", "Halteres"], ["Agachamento hack", "Quadríceps", "Máquina"],
    ["Agachamento no Smith", "Quadríceps", "Máquina"], ["Afundo", "Quadríceps", "Halteres"], ["Passada no Smith", "Quadríceps", "Máquina"],
    ["Step-up", "Quadríceps", "Caixa"], ["Agachamento búlgaro", "Quadríceps", "Halteres"],
    ["Cadeira flexora", "Posteriores", "Máquina"], ["Flexora deitada", "Posteriores", "Máquina"], ["Flexora unilateral em pé", "Posteriores", "Máquina"],
    ["Levantamento terra com pernas rígidas", "Posteriores", "Barra"], ["Nordic curl", "Posteriores", "Peso corporal"],
    ["Ponte de glúteos", "Glúteos", "Peso corporal"], ["Coice de glúteo na polia", "Glúteos", "Polia"], ["Abdução de quadril na máquina", "Glúteos", "Máquina"],
    ["Abdução de quadril na polia", "Glúteos", "Polia"], ["Agachamento sumô", "Glúteos", "Halteres"], ["Pull-through na polia", "Glúteos", "Polia"],
    ["Panturrilha sentada", "Panturrilhas", "Máquina"], ["Panturrilha no leg press", "Panturrilhas", "Máquina"], ["Panturrilha unilateral em pé", "Panturrilhas", "Halteres"],
    ["Panturrilha no Smith", "Panturrilhas", "Máquina"], ["Panturrilha donkey", "Panturrilhas", "Máquina"],
    ["Elevação de joelhos na barra", "Abdômen", "Peso corporal"], ["Abdominal reverso", "Abdômen", "Peso corporal"], ["Ab wheel", "Abdômen", "Roda abdominal"],
    ["Dead bug", "Abdômen", "Peso corporal"], ["Prancha lateral", "Abdômen", "Peso corporal"], ["Russian twist", "Abdômen", "Anilha"],
    ["Abdominal bicicleta", "Abdômen", "Peso corporal"]
  ].map(([name, group, equipment], i) => ({
    id: `base-${i + 1}`, name, group, equipment, secondary: MUSCLE_DETAILS[group][0],
    description: EXERCISE_GUIDES[name] || `Exercício de ${group.toLowerCase()} com ${equipment.toLowerCase()}.`,
    cues: MUSCLE_DETAILS[group][1],
    tips: "Ajuste a carga à sua capacidade, mantenha o movimento sem dor e peça orientação profissional quando necessário.",
    custom: false
  }));

  function mergeExercises(savedExercises = []) {
    const savedById = new Map(savedExercises.map(exercise => [exercise.id, exercise]));
    const defaults = DEFAULT_EXERCISES.map(exercise => ({
      ...exercise,
      ...(savedById.get(exercise.id) || {})
    }));
    const custom = savedExercises.filter(exercise => !DEFAULT_EXERCISES.some(base => base.id === exercise.id));
    return [...defaults, ...custom];
  }

  function initialState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (saved && typeof saved === "object") return {
        routines: saved.routines || [], exercises: mergeExercises(saved.exercises || []),
        history: saved.history || [], reminders: saved.reminders || [], measures: saved.measures || [],
        profile: saved.profile || { name: "", weight: "", height: "", goal: "", level: "" },
        settings: saved.settings || { autoRest: true, defaultRest: 90, notifications: false },
        activeWorkout: saved.activeWorkout || null,
        cloud: { url: "", key: "", session: null, ownerId: null, syncReady: false, ...(saved.cloud || {}) }
      };
    } catch (error) {
      console.error("Não foi possível ler os dados salvos.", error);
    }
    return {
      routines: [], exercises: DEFAULT_EXERCISES, history: [], reminders: [], measures: [],
      profile: { name: "", weight: "", height: "", goal: "", level: "" },
      settings: { autoRest: true, defaultRest: 90, notifications: false }, activeWorkout: null,
      cloud: { url: "", key: "", session: null, ownerId: null, syncReady: false }
    };
  }

  let state = initialState();
  let currentPage = "dashboard";
  let libraryQuery = "";
  let libraryGroup = "Todos";
  let progressExercise = "Todos";
  let progressGroup = "Todos";
  let progressPeriod = "all";
  let progressFrom = "";
  let progressTo = "";
  let historyQuery = "";
  let syncTimer = 0;
  let audioContext = null;
  let deferredInstallPrompt = null;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const num = value => Number(value) || 0;
  const parseDate = value => /^\d{4}-\d{2}-\d{2}$/.test(String(value)) ? new Date(`${value}T12:00:00`) : new Date(value);
  const fmtDate = value => new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).format(parseDate(value));
  const fmtTime = value => new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(parseDate(value));
  const fmtDuration = seconds => {
    const total = Math.max(0, Math.floor(num(seconds)));
    if (!total) return "0 min";
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    if (hours) return `${hours} h ${minutes} min`;
    if (minutes) return `${minutes} min`;
    return `${total} s`;
  };
  const countText = (count, singular, plural = `${singular}s`) => `${count} ${count === 1 ? singular : plural}`;
  const todayKey = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  };
  const groupList = ["Peito", "Costas", "Ombros", "Bíceps", "Tríceps", "Antebraços", "Quadríceps", "Posteriores", "Glúteos", "Panturrilhas", "Abdômen"];

  function exerciseOptions(selectedId = "") {
    const groups = groupList.map(group => {
      const exercises = state.exercises.filter(exercise => exercise.group === group);
      if (!exercises.length) return "";
      return `<optgroup label="${esc(group)}">${exercises.map(exercise => `<option value="${esc(exercise.id)}" ${selectedId === exercise.id ? "selected" : ""}>${esc(exercise.name)} · ${esc(exercise.equipment || "Sem equipamento")}</option>`).join("")}</optgroup>`;
    });
    const otherExercises = state.exercises.filter(exercise => !groupList.includes(exercise.group));
    if (otherExercises.length) {
      groups.push(`<optgroup label="Outros">${otherExercises.map(exercise => `<option value="${esc(exercise.id)}" ${selectedId === exercise.id ? "selected" : ""}>${esc(exercise.name)}</option>`).join("")}</optgroup>`);
    }
    return groups.join("");
  }

  function persist({ cloud = true } = {}) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      updateStorageLabel();
      if (cloud && state.cloud.session && state.cloud.syncReady) scheduleCloudSync();
    } catch (error) {
      toast("Não foi possível salvar. Verifique o espaço disponível no navegador.", true);
      console.error(error);
    }
  }

  function toast(message, error = false) {
    const node = document.createElement("div");
    node.className = `toast${error ? " error" : ""}`;
    node.textContent = message;
    $("#toast-root").append(node);
    setTimeout(() => node.remove(), 3500);
  }

  function navigate(page) {
    if (!PAGE_NAMES[page]) return;
    currentPage = page;
    $$(".nav-item, .mobile-nav button").forEach(button => button.classList.toggle("active", button.dataset.page === page));
    $("#page-title").textContent = PAGE_NAMES[page];
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function pageHeading(title, subtitle, action = "") {
    return `<div class="page-heading"><div><h1>${title}</h1><div class="subheading">${subtitle}</div></div>${action}</div>`;
  }
  function emptyState(icon, title, copy, action = "") {
    return `<div class="empty-state"><div class="empty-icon">${icon}</div><h3>${title}</h3><p>${copy}</p>${action}</div>`;
  }
  function actionButton(label, action, cls = "btn", extra = "") {
    return `<button class="${cls}" data-action="${action}" ${extra}>${label}</button>`;
  }
  function routineById(id) { return state.routines.find(routine => routine.id === id); }
  function exerciseById(id) { return state.exercises.find(exercise => exercise.id === id); }
  function logVolume(logs) { return logs.reduce((sum, log) => sum + num(log.weight) * num(log.reps), 0); }
  function allLogs() { return state.history.flatMap(session => session.logs.map(log => ({ ...log, exerciseGroup: exerciseById(log.exerciseId)?.group || "", sessionName: session.name, sessionDate: session.date, sessionId: session.id }))); }
  function hasUserData() {
    return Boolean(state.routines.length || state.history.length || state.reminders.length || state.measures.length || state.activeWorkout || state.profile.name || state.exercises.some(exercise => exercise.custom));
  }
  function currentWeekSessions() {
    const start = new Date();
    const diff = (start.getDay() + 6) % 7;
    start.setDate(start.getDate() - diff);
    start.setHours(0, 0, 0, 0);
    return state.history.filter(session => new Date(session.date) >= start);
  }

  function render() {
    const content = $("#content");
    const renderers = { dashboard: renderDashboard, workouts: renderWorkouts, session: renderSession, library: renderLibrary, progress: renderProgress, history: renderHistory, reminders: renderReminders, profile: renderProfile, settings: renderSettings };
    content.innerHTML = renderers[currentPage]();
    updateClocks();
  }

  function renderDashboard() {
    const name = state.profile.name.trim().split(/\s+/)[0] || "atleta";
    const weekly = currentWeekSessions();
    const volume = weekly.reduce((sum, session) => sum + logVolume(session.logs), 0);
    const seconds = weekly.reduce((sum, session) => sum + num(session.duration), 0);
    let streak = 0;
    const dates = new Set(state.history.map(session => new Date(session.date).toDateString()));
    const cursor = new Date();
    if (!dates.has(cursor.toDateString())) cursor.setDate(cursor.getDate() - 1);
    while (dates.has(cursor.toDateString())) { streak++; cursor.setDate(cursor.getDate() - 1); }
    const day = new Date().getDay();
    const scheduled = state.routines.find(routine => (routine.days || []).includes(day));
    const chart = DAY_NAMES.slice(1).concat(DAY_NAMES[0]);
    const values = chart.map((_, index) => {
      const dayIndex = (index + 1) % 7;
      const date = new Date(); date.setDate(date.getDate() - ((date.getDay() - dayIndex + 7) % 7));
      return state.history.filter(session => new Date(session.date).toDateString() === date.toDateString()).length;
    });
    const max = Math.max(1, ...values);
    const recent = state.history.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
    const reminders = state.reminders.filter(item => item.enabled).slice(0, 3);
    const prs = Array.from(new Set(allLogs().map(log => log.exerciseName))).map(exerciseName => {
      const personalBest = allLogs().filter(log => log.exerciseName === exerciseName).sort((a, b) => num(b.weight) - num(a.weight))[0];
      return personalBest;
    }).filter(Boolean).sort((a, b) => new Date(b.sessionDate) - new Date(a.sessionDate)).slice(0, 3);
    return `
      ${pageHeading(`Olá, ${esc(name)} 👋`, new Intl.DateTimeFormat("pt-BR", { dateStyle: "full" }).format(new Date()))}
      ${showInstallOption() ? `<div class="card install-card"><img class="install-mark" src="assets/logo-onca.png" alt=""><div class="install-copy"><strong>Leve seu treino com você</strong><span>Adicione o Meu Treino à tela inicial do celular.</span></div>${actionButton("Instalar", "install-app", "btn btn-primary btn-small")}</div>` : ""}
      <div class="grid stats-grid">
        <div class="card stat-card"><div class="stat-label">Treinos nesta semana</div><div class="stat-icon">▤</div><div class="stat-value">${weekly.length}</div><div class="stat-foot">sessões registradas</div></div>
        <div class="card stat-card"><div class="stat-label">Tempo de treino</div><div class="stat-icon">◷</div><div class="stat-value">${fmtDuration(seconds)}</div><div class="stat-foot">nesta semana</div></div>
        <div class="card stat-card"><div class="stat-label">Volume levantado</div><div class="stat-icon">↗</div><div class="stat-value">${volume.toLocaleString("pt-BR")} <small style="font-size:12px">kg</small></div><div class="stat-foot">carga × repetições</div></div>
        <div class="card stat-card"><div class="stat-label">Sequência atual</div><div class="stat-icon">⚡</div><div class="stat-value">${streak} <small style="font-size:12px">${streak === 1 ? "dia" : "dias"}</small></div><div class="stat-foot">dias seguidos treinando</div></div>
      </div>
      <div class="grid dash-grid">
        <div class="grid">
          <div class="card workout-hero">
            <div class="eyebrow">${scheduled ? "TREINO DE HOJE" : "SEU PRÓXIMO TREINO"}</div>
            <h2>${scheduled ? esc(scheduled.name) : state.routines.length ? esc(state.routines[0].name) : "Vamos montar sua rotina?"}</h2>
            <p>${scheduled ? esc(scheduled.group || "Treino programado para hoje") : state.routines.length ? `${countText(state.routines[0].exercises.length, "exercício")} · ${esc(state.routines[0].group || "Rotina pessoal")}` : "Crie seu primeiro treino e comece a registrar sua evolução."}</p>
            ${state.activeWorkout ? actionButton("Continuar treino →", "go-session", "btn btn-primary") : scheduled || state.routines.length ? actionButton("▶  Iniciar treino", "start-routine", "btn btn-primary", `data-id="${(scheduled || state.routines[0]).id}"`) : actionButton("+  Criar meu primeiro treino", "new-routine", "btn btn-primary")}
          </div>
          <div class="card">
            <div class="card-heading"><h2>Frequência semanal</h2><span class="badge">${weekly.length} ${weekly.length === 1 ? "treino" : "treinos"}</span></div>
            <div class="week-chart">${chart.map((label, index) => `<div class="chart-day"><div class="chart-bar-wrap"><div class="chart-bar ${index === (new Date().getDay() + 6) % 7 ? "today" : values[index] ? "done" : ""}" style="height:${Math.max(values[index] ? 24 : 4, values[index] / max * 100)}%"></div></div><span>${label}</span></div>`).join("")}</div>
          </div>
          <div class="card">
            <div class="card-heading"><h2>Treinos recentes</h2><button class="text-link" data-page="history">Ver histórico →</button></div>
            ${recent.length ? `<div class="list-stack">${recent.map(session => `<div class="list-row"><div><div class="list-primary">${esc(session.name)}</div><div class="list-secondary">${fmtDate(session.date)} · ${fmtTime(session.date)} · ${countText(session.logs.length, "série")}</div></div><div class="list-trailing">${logVolume(session.logs).toLocaleString("pt-BR")} kg</div></div>`).join("")}</div>` : `<div class="subheading">Seus treinos concluídos aparecerão aqui.</div>`}
          </div>
        </div>
        <div class="grid">
          <div class="card"><div class="card-heading"><h2>Próximos lembretes</h2><button class="text-link" data-page="reminders">Ver todos</button></div>${reminders.length ? `<div class="list-stack">${reminders.map(item => `<div class="list-row"><div><div class="list-primary">${esc(item.name)}</div><div class="list-secondary">${(item.days || []).map(day => DAY_NAMES[day]).join(", ")}</div></div><div class="list-trailing">${esc(item.time)}</div></div>`).join("")}</div>` : `<div class="subheading">Configure um lembrete para manter a consistência.</div>`}</div>
          <div class="card"><div class="card-heading"><h2>Recordes recentes</h2><button class="text-link" data-page="progress">Evolução</button></div>${prs.length ? `<div class="list-stack">${prs.map(log => `<div class="list-row"><div><div class="list-primary">${esc(log.exerciseName)}</div><div class="list-secondary">${fmtDate(log.sessionDate)} · ${log.reps} repetições</div></div><div class="list-trailing">${log.weight} kg</div></div>`).join("")}</div>` : `<div class="subheading">Seus recordes serão calculados a partir das séries registradas.</div>`}</div>
        </div>
      </div>`;
  }

  function renderWorkouts() {
    const action = actionButton("+  Novo treino", "new-routine", "btn btn-primary");
    return `${pageHeading("Meus treinos", "Crie rotinas que acompanham seus objetivos.", action)}
      ${state.routines.length ? `<div class="grid routine-grid">${state.routines.map(routine => `
        <article class="card routine-card">
          <div class="routine-top"><div><span class="tag">${esc(routine.group || "Treino personalizado")}</span><h2 style="margin-top:11px">${esc(routine.name)}</h2><div class="subheading">${esc(routine.description || "Rotina de treino pessoal")}</div></div><button class="icon-btn" data-action="edit-routine" data-id="${routine.id}" aria-label="Editar treino">⋯</button></div>
          <div class="routine-meta"><span>${countText(routine.exercises.length, "exercício")}</span><span>${(routine.days || []).length ? (routine.days || []).map(day => DAY_NAMES[day]).join(" · ") : "Sem dias definidos"}</span></div>
          ${routine.exercises.length ? `<div class="routine-exercises">${routine.exercises.slice(0, 4).map((item, index) => `<div class="exercise-mini"><span>${index + 1}. ${esc(item.name)}</span><span>${item.sets} × ${esc(item.reps)} reps</span></div>`).join("")}${routine.exercises.length > 4 ? `<div class="list-secondary">+ ${routine.exercises.length - 4} exercícios</div>` : ""}</div>` : emptyState("＋", "Adicione exercícios", "Monte sua sequência para este treino.", actionButton("Adicionar exercício", "add-routine-exercise", "btn btn-small", `data-id="${routine.id}"`))}
          <div class="card-actions">${actionButton("▶  Iniciar", "start-routine", "btn btn-primary btn-small", `data-id="${routine.id}"`)}${actionButton("+ Exercício", "add-routine-exercise", "btn btn-small", `data-id="${routine.id}"`)}${actionButton("Duplicar", "duplicate-routine", "btn btn-small", `data-id="${routine.id}"`)}${actionButton("Excluir", "delete-routine", "btn btn-danger btn-small", `data-id="${routine.id}"`)}</div>
        </article>`).join("")}</div>` : emptyState("▤", "Sua jornada começa com um treino", "Crie uma rotina personalizada e adicione exercícios, séries, repetições e descanso.", actionButton("+ Criar primeiro treino", "new-routine", "btn btn-primary"))}`;
  }

  function renderSession() {
    const active = state.activeWorkout;
    if (!active) return `${pageHeading("Treino ativo", "Tudo o que você precisa, bem aqui.")}<div class="session-layout">${state.routines.length ? emptyState("▶", "Pronto para começar?", "Escolha uma rotina e registre suas séries durante o treino.", `<button class="btn btn-primary" data-page="workouts">Escolher treino</button>`) : emptyState("＋", "Crie uma rotina primeiro", "Adicione exercícios para iniciar seu treino.", actionButton("Criar treino", "new-routine", "btn btn-primary"))}</div>`;
    const exercise = active.exercises[active.currentIndex] || active.exercises[0];
    const exerciseLogs = active.logs.filter(log => log.entryId === exercise.id || (!log.entryId && log.exerciseId === exercise.id));
    const lastLog = allLogs().filter(log => log.exerciseName === exercise.name).sort((a, b) => new Date(b.sessionDate) - new Date(a.sessionDate))[0];
    const elapsed = Math.floor((Date.now() - active.startedAt) / 1000);
    const completed = exerciseLogs.length;
    const rest = active.rest;
    return `${pageHeading("Treino ativo", "Registre cada série. Seus dados são salvos automaticamente.")}
      <div class="session-layout">
        <div class="session-header"><div><div class="eyebrow">${esc(active.group || "SESSÃO EM ANDAMENTO")}</div><h2 style="margin:5px 0">${esc(active.name)}</h2><div class="subheading"><span id="session-clock">${fmtDuration(elapsed)}</span> · Exercício ${active.currentIndex + 1} de ${active.exercises.length}</div></div><button class="icon-btn" data-action="fullscreen" aria-label="Tela cheia">⛶</button></div>
        <div class="card" style="margin-bottom:14px"><div class="card-heading"><h2>Exercício ${active.currentIndex + 1}</h2><span class="tag">${esc(exercise.group || "Geral")}</span></div>
          <div class="active-exercise">
            <div class="eyebrow">${esc(exercise.equipment || "EXERCÍCIO")}</div><h2>${esc(exercise.name)}</h2>
            <div class="subheading">${exercise.sets} séries planejadas · ${esc(exercise.reps)} repetições por série</div>
            ${lastLog ? `<div class="notice" style="margin-top:13px">Última vez: ${lastLog.weight} kg × ${lastLog.reps} reps · ${fmtDate(lastLog.sessionDate)}</div>` : ""}
            <div style="display:flex;justify-content:space-between;align-items:center;margin:20px 0 8px"><h3 style="margin:0">Séries</h3>${actionButton("+ Série", "add-set", "btn btn-small")}</div>
            <div class="set-grid header"><span>SÉRIE</span><span>CARGA (KG)</span><span>REPS</span><span>RIR</span><span>RPE</span><span></span></div>
            ${Array.from({ length: Math.max(exercise.sets, completed) }, (_, index) => {
              const log = exerciseLogs[index];
              return `<div class="set-grid set-row ${log ? "done" : ""}"><span class="set-number">${String(index + 1).padStart(2, "0")}</span><span class="set-value">${log ? log.weight : exercise.weight || "—"}</span><span class="set-value">${log ? log.reps : exercise.reps}</span><span class="set-value">${log && log.rir !== "" ? log.rir : "—"}</span><span class="set-value">${log && log.rpe !== "" ? log.rpe : "—"}</span><button class="set-complete" ${log || index !== completed ? "disabled" : ""} data-action="complete-set" data-index="${index}" aria-label="${log ? "Série concluída" : "Registrar série"}">${log ? "✓" : "＋"}</button></div>`;
            }).join("")}
            <div class="session-controls">${actionButton("← Anterior", "previous-exercise", "btn btn-small", active.currentIndex === 0 ? "disabled" : "")}${actionButton("Próximo →", "next-exercise", "btn btn-small", active.currentIndex >= active.exercises.length - 1 ? "disabled" : "")}${actionButton("+ Adicionar exercício", "add-session-exercise", "btn btn-small")}</div>
          </div>
        </div>
        ${rest ? `<div class="rest-box"><div class="eyebrow">DESCANSO</div><div class="rest-time" id="rest-clock">--:--</div><div class="rest-progress"><span id="rest-progress" style="width:0%"></span></div><div class="session-controls" style="justify-content:center">${actionButton(rest.paused ? "Continuar" : "Pausar", "toggle-rest", "btn btn-small")}${actionButton("Reiniciar", "restart-rest", "btn btn-small")}${actionButton("Pular descanso", "skip-rest", "btn btn-small")}</div></div>` : actionButton("▶  Iniciar descanso", "start-rest", "btn btn-quiet btn-small", `data-seconds="${exercise.rest || state.settings.defaultRest}"`)}
        <div class="session-controls" style="justify-content:space-between;margin-top:18px">${actionButton("Adicionar exercício", "add-session-exercise", "btn btn-small")}${actionButton("Finalizar treino", "finish-workout", "btn btn-danger btn-small")}</div>
      </div>`;
  }

  function renderLibrary() {
    const exercises = state.exercises.filter(exercise => {
      const matches = `${exercise.name} ${exercise.group} ${exercise.equipment}`.toLowerCase().includes(libraryQuery.toLowerCase());
      return matches && (libraryGroup === "Todos" || exercise.group === libraryGroup);
    });
    const filters = `<div class="filters"><input class="input" id="library-search" placeholder="Pesquisar exercício..." value="${esc(libraryQuery)}"><select id="library-group" class="select"><option>Todos</option>${groupList.map(group => `<option ${libraryGroup === group ? "selected" : ""}>${group}</option>`).join("")}</select></div>`;
    const action = actionButton("+  Novo exercício", "new-exercise", "btn btn-primary");
    return `${pageHeading("Biblioteca de exercícios", `${state.exercises.length} exercícios · encontre e organize seus movimentos.`, action)}${filters}
      ${exercises.length ? `<div class="grid exercise-grid">${exercises.map(exercise => `<article class="card exercise-card"><span class="tag">${esc(exercise.group)}</span><h3>${esc(exercise.name)}</h3><div class="routine-meta"><span>${esc(exercise.equipment || "Equipamento livre")}</span>${exercise.custom ? `<span class="badge">PERSONALIZADO</span>` : ""}</div><p>${esc(exercise.description || "Descrição não informada.")}</p>${exercise.secondary ? `<div class="list-secondary">Músculos secundários: ${esc(exercise.secondary)}</div>` : ""}${exercise.cues ? `<p style="margin-top:10px"><strong>Execução:</strong> ${esc(exercise.cues)}</p>` : ""}${exercise.tips ? `<p><strong>Dica:</strong> ${esc(exercise.tips)}</p>` : ""}${exercise.custom ? `<div class="card-actions">${actionButton("Editar", "edit-exercise", "btn btn-small", `data-id="${exercise.id}"`)}${actionButton("Excluir", "delete-exercise", "btn btn-danger btn-small", `data-id="${exercise.id}"`)}</div>` : ""}</article>`).join("")}</div>` : emptyState("⌕", "Nenhum exercício encontrado", "Tente outra busca ou filtro.")}`;
  }

  function renderProgress() {
    const logs = allLogs();
    const groupLogs = progressGroup === "Todos" ? logs : logs.filter(log => log.exerciseGroup === progressGroup);
    const exercises = Array.from(new Set(groupLogs.map(log => log.exerciseName)));
    let startDate = null;
    let endDate = null;
    if (progressPeriod === "week") {
      startDate = new Date();
      startDate.setDate(startDate.getDate() - ((startDate.getDay() + 6) % 7));
      startDate.setHours(0, 0, 0, 0);
    } else if (progressPeriod === "month") {
      const now = new Date();
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (progressPeriod === "custom") {
      startDate = progressFrom ? parseDate(progressFrom) : null;
      endDate = progressTo ? parseDate(progressTo) : null;
      if (startDate) startDate.setHours(0, 0, 0, 0);
      if (endDate) endDate.setHours(23, 59, 59, 999);
    }
    const periodLogs = groupLogs.filter(log => (!startDate || new Date(log.sessionDate) >= startDate) && (!endDate || new Date(log.sessionDate) <= endDate));
    const filtered = progressExercise === "Todos" ? periodLogs : periodLogs.filter(log => log.exerciseName === progressExercise);
    const volume = filtered.reduce((sum, log) => sum + num(log.weight) * num(log.reps), 0);
    const maxWeight = filtered.reduce((max, log) => Math.max(max, num(log.weight)), 0);
    const maxReps = filtered.reduce((max, log) => Math.max(max, num(log.reps)), 0);
    const bySession = state.history.slice().sort((a, b) => new Date(a.date) - new Date(b.date)).slice(-8);
    const maxVolume = Math.max(1, ...bySession.map(session => logVolume(session.logs)));
    const records = Array.from(new Set(filtered.map(log => log.exerciseName))).map(name => {
      const personalBest = filtered.filter(log => log.exerciseName === name).sort((a, b) => num(b.weight) - num(a.weight))[0];
      return { name, weight: num(personalBest?.weight), date: personalBest?.sessionDate };
    }).sort((a, b) => b.weight - a.weight).slice(0, 8);
    const trackedExercise = progressExercise === "Todos" ? records[0]?.name : progressExercise;
    const performanceMap = new Map();
    filtered.filter(log => log.exerciseName === trackedExercise).forEach(log => {
      if (!performanceMap.has(log.sessionId)) performanceMap.set(log.sessionId, { date: log.sessionDate, weights: [], reps: [] });
      performanceMap.get(log.sessionId).weights.push(num(log.weight));
      performanceMap.get(log.sessionId).reps.push(num(log.reps));
    });
    const performance = Array.from(performanceMap.values()).map(item => ({ date: item.date, weight: Math.max(...item.weights), reps: Math.max(...item.reps) })).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(-8);
    const maxPerformanceWeight = Math.max(1, ...performance.map(item => item.weight));
    return `${pageHeading("Sua evolução", "Acompanhe seus números reais, série por série.")}
      <div class="filters"><select id="progress-exercise" class="select"><option>Todos</option>${exercises.map(name => `<option ${progressExercise === name ? "selected" : ""}>${esc(name)}</option>`).join("")}</select><select id="progress-group" class="select"><option>Todos</option>${groupList.map(group => `<option ${progressGroup === group ? "selected" : ""}>${group}</option>`).join("")}</select><select id="progress-period" class="select"><option value="all" ${progressPeriod === "all" ? "selected" : ""}>Todo o período</option><option value="week" ${progressPeriod === "week" ? "selected" : ""}>Esta semana</option><option value="month" ${progressPeriod === "month" ? "selected" : ""}>Este mês</option><option value="custom" ${progressPeriod === "custom" ? "selected" : ""}>Personalizado</option></select>${progressPeriod === "custom" ? `<input id="progress-from" class="input" type="date" value="${esc(progressFrom)}" aria-label="Data inicial"><input id="progress-to" class="input" type="date" value="${esc(progressTo)}" aria-label="Data final">` : ""}</div>
      <div class="grid metric-grid" style="margin-bottom:16px"><div class="card metric-card"><div class="stat-label">Volume registrado</div><div class="stat-value">${volume.toLocaleString("pt-BR")} kg</div></div><div class="card metric-card"><div class="stat-label">Maior carga</div><div class="stat-value">${maxWeight} kg</div></div><div class="card metric-card"><div class="stat-label">Maior série de reps</div><div class="stat-value">${maxReps} reps</div></div></div>
      <div class="grid dash-grid">
        <div class="card"><div class="card-heading"><h2>Volume por treino</h2><span class="subheading">kg × repetições</span></div>${bySession.length ? `<div class="progress-chart">${bySession.map(session => { const val = logVolume(session.logs); return `<div class="progress-column"><span>${Math.round(val).toLocaleString("pt-BR")}</span><div class="chart-bar-wrap"><div class="chart-bar" style="height:${Math.max(3, val / maxVolume * 100)}%"></div></div><span>${new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" }).format(new Date(session.date))}</span></div>`; }).join("")}</div>` : emptyState("↗", "Ainda sem dados de evolução", "Conclua um treino para ver seu volume registrado.")}</div>
        <div class="card"><div class="card-heading"><h2>Recordes pessoais</h2></div>${records.length ? `<div class="list-stack">${records.map(record => `<div class="list-row"><div><div class="list-primary">${esc(record.name)}</div><div class="list-secondary">${fmtDate(record.date)}</div></div><div class="list-trailing">${record.weight} kg</div></div>`).join("")}</div>` : `<div class="subheading">Os recordes serão calculados com base nas séries registradas.</div>`}</div>
      </div>
      <div class="card" style="margin-top:15px"><div class="card-heading"><h2>Evolução de carga e repetições</h2><span class="subheading">${trackedExercise ? esc(trackedExercise) : "Selecione um exercício após registrar séries"}</span></div>${performance.length ? `<div class="progress-chart">${performance.map(item => `<div class="progress-column"><span>${item.weight} kg</span><div class="chart-bar-wrap"><div class="chart-bar" style="height:${Math.max(3, item.weight / maxPerformanceWeight * 100)}%"></div></div><span>${item.reps} reps</span><span>${new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" }).format(new Date(item.date))}</span></div>`).join("")}</div>` : `<div class="subheading">Conclua sessões do mesmo exercício para comparar cargas e repetições ao longo do tempo.</div>`}</div>`;
  }

  function renderHistory() {
    const sessions = state.history.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).filter(session => `${session.name} ${session.notes || ""}`.toLowerCase().includes(historyQuery.toLowerCase()));
    const action = state.history.length ? `<div class="session-controls">${state.history.length > 1 ? actionButton("⇄ Comparar treinos", "compare-sessions", "btn") : ""}${actionButton("↓ Exportar CSV", "export-csv", "btn")}</div>` : "";
    const dayGroups = new Map();
    sessions.forEach(session => {
      const key = new Date(session.date).toDateString();
      if (!dayGroups.has(key)) dayGroups.set(key, []);
      dayGroups.get(key).push(session);
    });
    return `${pageHeading("Histórico de treinos", `${state.history.length} sessões registradas. Seus dados, sem atalhos.`, action)}
      <div class="filters"><input id="history-search" class="input" placeholder="Filtrar por nome ou observação..." value="${esc(historyQuery)}"></div>
      <div class="card">${dayGroups.size ? `<div class="history-list">${[...dayGroups.entries()].map(([dayKey, daySessions]) => {
        const first = daySessions[0];
        const exercises = new Set(daySessions.flatMap(session => session.logs.map(log => log.exerciseName))).size;
        const sets = daySessions.reduce((total, session) => total + session.logs.length, 0);
        const volume = daySessions.reduce((total, session) => total + logVolume(session.logs), 0);
        return `<button class="history-day" type="button" data-action="open-history-day" data-id="${esc(dayKey)}">
          <span class="history-day-icon"><img src="assets/logo-onca.png" alt=""></span>
          <span><h3>${fmtDate(first.date)}</h3><span class="history-day-summary">${countText(daySessions.length, "treino")} · ${countText(exercises, "exercício")} · ${countText(sets, "série")}</span></span>
          <span><span class="pill">${volume.toLocaleString("pt-BR")} kg</span><span class="history-day-arrow" style="margin-left:10px">›</span></span>
        </button>`;
      }).join("")}</div>` : emptyState("◷", "Seu histórico está vazio", "Finalize seu primeiro treino para ter um registro completo.")}</div>`;
  }

  function renderReminders() {
    const action = actionButton("+  Novo lembrete", "new-reminder", "btn btn-primary");
    return `${pageHeading("Lembretes", "Crie um horário e um motivo para aparecer na academia.", action)}
      <div class="notice warning" style="margin-bottom:16px">Notificações do navegador exigem sua permissão e dependem do navegador e do dispositivo. Sem um serviço de push, os lembretes são verificados enquanto o site estiver aberto — notificações em segundo plano não são garantidas.</div>
      <div class="card"><div class="card-heading"><h2>Seus lembretes</h2>${actionButton("Ativar notificações", "request-notifications", "btn btn-small")}</div>
      ${state.reminders.length ? state.reminders.map(item => `<div class="reminder-row"><div><div class="list-primary">${esc(item.name)}</div><div class="list-secondary">${(item.days || []).map(day => DAY_NAMES[day]).join(" · ") || "Sem dias"}${item.message ? ` · ${esc(item.message)}` : ""}</div></div><div class="reminder-time list-trailing">${esc(item.time)}</div><div style="display:flex;align-items:center;gap:8px"><button class="switch ${item.enabled ? "on" : ""}" data-action="toggle-reminder" data-id="${item.id}" aria-label="Ativar ou desativar lembrete"></button>${actionButton("Editar", "edit-reminder", "btn btn-small", `data-id="${item.id}"`)}${actionButton("Excluir", "delete-reminder", "btn btn-danger btn-small", `data-id="${item.id}"`)}</div></div>`).join("") : emptyState("♧", "Nenhum lembrete ainda", "Escolha dias e horário. O site avisa quando estiver aberto.", actionButton("Criar lembrete", "new-reminder", "btn btn-primary"))}
      </div>`;
  }

  function renderProfile() {
    const lastWeight = state.measures.slice().sort((a, b) => new Date(b.date) - new Date(a.date))[0]?.weight || state.profile.weight || "—";
    const sorted = state.measures.slice().sort((a, b) => new Date(a.date) - new Date(b.date)).slice(-12);
    const max = Math.max(1, ...sorted.map(item => num(item.weight)));
    return `${pageHeading("Meu perfil", "Suas informações e medidas corporais.")}
      <div class="grid profile-grid">
        <div class="card"><div style="display:flex;align-items:center;gap:14px;margin-bottom:20px"><div class="profile-avatar"><img src="assets/logo-onca.png" alt="Logo Meu Treino"></div><div><h2 style="margin:0 0 3px">${esc(state.profile.name || "Seu perfil")}</h2><div class="subheading">${esc(state.profile.goal || "Defina seu objetivo de treino")}</div></div></div>
          <form id="profile-form" class="field-grid">
            <div class="field full"><label for="profile-name">Nome</label><input id="profile-name" class="input" name="name" value="${esc(state.profile.name)}" placeholder="Como podemos te chamar?"></div>
            <div class="field"><label for="profile-weight">Peso atual (kg)</label><input id="profile-weight" class="input" name="weight" type="number" min="0" step="0.1" value="${esc(state.profile.weight)}" placeholder="Ex.: 72,5"></div>
            <div class="field"><label for="profile-height">Altura (cm)</label><input class="input" name="height" type="number" min="0" step="1" value="${esc(state.profile.height)}" placeholder="Ex.: 175"></div>
            <div class="field"><label for="profile-goal">Objetivo</label><select class="select" name="goal"><option value="">Selecione</option>${["Hipertrofia", "Força", "Condicionamento", "Emagrecimento", "Saúde e bem-estar"].map(value => `<option ${state.profile.goal === value ? "selected" : ""}>${value}</option>`).join("")}</select></div>
            <div class="field"><label for="profile-level">Nível de treino</label><select class="select" name="level"><option value="">Selecione</option>${["Iniciante", "Intermediário", "Avançado"].map(value => `<option ${state.profile.level === value ? "selected" : ""}>${value}</option>`).join("")}</select></div>
            <div class="field full">${actionButton("Salvar perfil", "save-profile", "btn btn-primary")}</div>
          </form>
        </div>
        <div class="grid">
          <div class="card"><div class="card-heading"><h2>Peso corporal</h2>${actionButton("+ Registrar", "add-measure", "btn btn-small")}</div><div class="stat-value" style="margin-top:0">${lastWeight}${lastWeight !== "—" ? " kg" : ""}</div><div class="stat-foot">medida mais recente</div>
            ${sorted.length ? `<div class="progress-chart" style="height:130px">${sorted.map(item => `<div class="progress-column"><span>${item.weight}</span><div class="chart-bar-wrap" style="height:75px"><div class="chart-bar" style="height:${Math.max(5, num(item.weight) / max * 100)}%;background:var(--lime)"></div></div><span>${new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" }).format(new Date(item.date))}</span></div>`).join("")}</div>` : `<div class="subheading" style="margin-top:14px">Registre seu peso para acompanhar a evolução ao longo do tempo.</div>`}
          </div>
          <div class="card"><div class="card-heading"><h2>Configurações de treino</h2><button class="text-link" data-page="settings">Abrir configurações</button></div><div class="list-row"><div><div class="list-primary">Descanso padrão</div><div class="list-secondary">Para novos exercícios</div></div><div class="list-trailing">${state.settings.defaultRest} s</div></div><div class="list-row"><div><div class="list-primary">Descanso automático</div><div class="list-secondary">Após registrar uma série</div></div><div class="list-trailing">${state.settings.autoRest ? "Ativado" : "Desativado"}</div></div></div>
        </div>
      </div>`;
  }

  function renderSettings() {
    const cloud = state.cloud || {};
    const connected = Boolean(cloud.session?.access_token && cloud.syncReady);
    return `${pageHeading("Configurações", "Preferências de treino, dados e sincronização.")}
      <div class="grid profile-grid">
        <div class="grid">
          <div class="card settings-section"><div class="card-heading"><h2>Treino</h2></div><div class="field-grid">
            <div class="field"><label>Descanso padrão (segundos)</label><select id="default-rest" class="select">${[30, 45, 60, 90, 120, 180].map(value => `<option value="${value}" ${state.settings.defaultRest === value ? "selected" : ""}>${value} segundos</option>`).join("")}</select></div>
            <div class="field"><label>Descanso automático</label><button class="switch ${state.settings.autoRest ? "on" : ""}" data-action="toggle-auto-rest" aria-label="Alternar descanso automático"></button></div>
          </div></div>
          <div class="card"><div class="card-heading"><h2>Seus dados</h2></div><div class="list-stack">${actionButton("↓ Baixar backup JSON", "export-backup", "btn")}${actionButton("↑ Restaurar backup JSON", "import-backup", "btn")}${actionButton("↓ Exportar histórico CSV", "export-csv", "btn", state.history.length ? "" : "disabled")}${actionButton("Apagar todos os dados locais", "clear-data", "btn btn-danger")}</div><p class="field-help" style="margin:12px 0 0">Os dados são salvos automaticamente neste navegador. Exporte um backup regularmente.</p></div>
        </div>
        <div class="card"><div class="card-heading"><h2>Conta e sincronização</h2><span class="tag">${connected ? "Conectado" : "Local"}</span></div>
          ${connected ? `<div class="notice" style="margin-bottom:14px">Sincronizado como ${esc(cloud.session.user?.email || "usuário Supabase")}.</div>${actionButton("Sincronizar agora", "sync-now", "btn btn-primary")}${actionButton("Sair da conta", "cloud-logout", "btn btn-quiet", "style='margin-left:8px'")}` : `<p class="subheading">Conecte seu projeto Supabase para autenticação e sincronização privada entre dispositivos. Sem configuração, o app continua funcionando localmente.</p>
            <div class="field-grid" style="margin:15px 0"><div class="field full"><label>URL do projeto Supabase</label><input id="supabase-url" class="input" placeholder="https://seu-projeto.supabase.co" value="${esc(cloud.url || "")}"></div><div class="field full"><label>Chave pública (anon)</label><input id="supabase-key" class="input" placeholder="Chave anon/public do projeto" value="${esc(cloud.key || "")}"></div></div>
            <div class="notice warning" style="margin-bottom:14px">Nunca cole aqui a chave service_role. Use somente a chave pública (anon); os dados dependem das políticas RLS do banco.</div>
            <div class="field-grid" style="margin-bottom:14px"><div class="field full"><label>E-mail</label><input id="auth-email" class="input" type="email" autocomplete="email" placeholder="voce@email.com"></div><div class="field full"><label>Senha</label><input id="auth-password" class="input" type="password" autocomplete="current-password" placeholder="Mínimo de 6 caracteres"></div></div>
            <div class="session-controls">${actionButton("Entrar", "cloud-login", "btn btn-primary")}${actionButton("Criar conta", "cloud-signup", "btn")}${actionButton("Recuperar senha", "cloud-reset", "btn btn-quiet btn-small")}</div>
            <p class="field-help" style="margin:14px 0 0">Configure a tabela e as políticas RLS executando <code>schema.sql</code> no SQL Editor do Supabase. O endereço e a chave pública ficam neste dispositivo.</p>`}
        </div>
      </div>`;
  }

  function updateStorageLabel() {
    const label = $("#storage-label");
    if (label) label.textContent = state.cloud.session?.access_token && state.cloud.syncReady ? "Sincronização Supabase ativa" : "Seus dados neste dispositivo";
  }

  function updateClocks() {
    const active = state.activeWorkout;
    if (!active) return;
    const clock = $("#session-clock");
    if (clock) clock.textContent = fmtDuration(Math.floor((Date.now() - active.startedAt) / 1000));
    const rest = active.rest;
    if (!rest) return;
    const remaining = rest.paused ? rest.remaining : Math.max(0, Math.ceil((rest.endsAt - Date.now()) / 1000));
    const node = $("#rest-clock");
    if (node) node.textContent = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
    const progress = $("#rest-progress");
    if (progress) progress.style.width = `${Math.max(0, Math.min(100, (1 - remaining / rest.duration) * 100))}%`;
    if (remaining <= 0 && !rest.paused) {
      active.rest = null;
      persist();
      render();
      finishRestAlert();
    }
  }

  function finishRestAlert() {
    try {
      const context = audioContext || new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.connect(gain); gain.connect(context.destination);
      oscillator.frequency.value = 880; gain.gain.value = 0.06;
      oscillator.start(); oscillator.stop(context.currentTime + 0.18);
      if (navigator.vibrate) navigator.vibrate([150, 70, 150]);
    } catch (error) { console.info("Áudio de descanso indisponível neste dispositivo.", error); }
    toast("Descanso concluído. Próxima série!");
    if (state.settings.notifications && "Notification" in window && Notification.permission === "granted") new Notification("Descanso concluído", { body: "Hora de continuar seu treino." });
  }

  setInterval(() => {
    updateClocks();
    checkReminders();
  }, 1000);

  function checkReminders() {
    if (!state.settings.notifications || !("Notification" in window) || Notification.permission !== "granted") return;
    const now = new Date();
    const minute = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const key = `${todayKey()}-${minute}`;
    state.reminders.filter(item => item.enabled && (item.days || []).includes(now.getDay()) && item.time === minute).forEach(item => {
      const sentKey = `meu-treino-reminder-${item.id}-${key}`;
      if (localStorage.getItem(sentKey)) return;
      localStorage.setItem(sentKey, "1");
      const title = item.name || "Hora do seu treino!";
      if ("serviceWorker" in navigator && navigator.serviceWorker.controller) navigator.serviceWorker.ready.then(registration => registration.showNotification(title, { body: item.message || "Está na hora do seu treino de hoje!", icon: "./" }));
      else new Notification(title, { body: item.message || "Está na hora do seu treino de hoje!" });
    });
  }

  document.addEventListener("click", event => {
    if (event.target.classList.contains("modal-backdrop")) { $("#modal-root").innerHTML = ""; return; }
    const pageButton = event.target.closest("[data-page]");
    if (pageButton) { event.preventDefault(); navigate(pageButton.dataset.page); return; }
    const button = event.target.closest("[data-action]");
    if (!button || button.disabled) return;
    handleAction(button.dataset.action, button);
  });

  document.addEventListener("input", event => {
    if (event.target.id === "library-search") { libraryQuery = event.target.value; render(); const field = $("#library-search"); field.focus(); field.setSelectionRange(field.value.length, field.value.length); }
    if (event.target.id === "history-search") { historyQuery = event.target.value; render(); const field = $("#history-search"); field.focus(); field.setSelectionRange(field.value.length, field.value.length); }
    if (event.target.id === "global-search") {
      libraryQuery = event.target.value;
      if (event.target.value) { navigate("library"); const field = $("#library-search"); if (field) { field.value = libraryQuery; field.focus(); } }
      else if (currentPage === "library") render();
    }
  });

  document.addEventListener("change", event => {
    if (event.target.id === "library-group") { libraryGroup = event.target.value; render(); }
    if (event.target.id === "progress-exercise") { progressExercise = event.target.value; render(); }
    if (event.target.id === "progress-group") { progressGroup = event.target.value; progressExercise = "Todos"; render(); }
    if (event.target.id === "progress-period") { progressPeriod = event.target.value; render(); }
    if (event.target.id === "progress-from") { progressFrom = event.target.value; render(); }
    if (event.target.id === "progress-to") { progressTo = event.target.value; render(); }
    if (event.target.id === "default-rest") { state.settings.defaultRest = num(event.target.value); persist(); toast("Descanso padrão atualizado."); }
    if (event.target.id === "profile-form") saveProfile(event.target);
    if (event.target.id === "import-file") importBackup(event.target.files[0]);
  });

  document.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.target;
    if (form.id === "profile-form") saveProfile(form);
    else if (form.dataset.form) submitModal(form);
  });

  document.addEventListener("keydown", event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); const search = $("#global-search"); search.focus(); }
    if (event.key === "Escape") $("#modal-root").innerHTML = "";
  });

  function openModal(title, body) {
    $("#modal-root").innerHTML = `<div class="modal-backdrop" data-action="close-modal"><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-head"><h2>${esc(title)}</h2><button class="icon-btn" data-action="close-modal" aria-label="Fechar">×</button></div>${body}</div></div>`;
    $(".modal input, .modal select, .modal textarea")?.focus();
  }

  function modalForm(title, formName, fields, submitText = "Salvar") {
    openModal(title, `<form class="modal-body" data-form="${formName}">${fields}<div class="modal-actions"><button type="button" class="btn btn-quiet" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">${submitText}</button></div></form>`);
  }

  function field(label, name, value = "", type = "text", placeholder = "", attrs = "") {
    return `<div class="field"><label>${label}</label><input class="input" name="${name}" type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}" ${attrs}></div>`;
  }

  function handleAction(action, button) {
    const id = button.dataset.id;
    switch (action) {
      case "new-routine": openRoutineModal(); break;
      case "edit-routine": openRoutineModal(routineById(id)); break;
      case "delete-routine": if (confirm("Excluir este treino? Os registros do histórico serão mantidos.")) { state.routines = state.routines.filter(item => item.id !== id); persist(); render(); toast("Treino excluído."); } break;
      case "duplicate-routine": { const item = routineById(id); if (item) { state.routines.push({ ...JSON.parse(JSON.stringify(item)), id: uid(), name: `${item.name} (cópia)` }); persist(); render(); toast("Treino duplicado."); } break; }
      case "add-routine-exercise": openRoutineExerciseModal(id); break;
      case "remove-routine-exercise": removeRoutineExercise(button.dataset.routine, id); break;
      case "edit-routine-exercise": openRoutineExerciseModal(button.dataset.routine, id); break;
      case "move-routine-exercise": moveRoutineExercise(button.dataset.routine, num(button.dataset.index), num(button.dataset.direction)); break;
      case "start-routine": startWorkout(id); break;
      case "go-session": navigate("session"); break;
      case "complete-set": prepareAudio(); openSetModal(num(button.dataset.index)); break;
      case "add-set": { const exercise = state.activeWorkout?.exercises[state.activeWorkout.currentIndex]; if (exercise) { exercise.sets++; persist(); render(); } break; }
      case "previous-exercise": if (state.activeWorkout?.currentIndex > 0) { state.activeWorkout.currentIndex--; persist(); render(); } break;
      case "next-exercise": if (state.activeWorkout && state.activeWorkout.currentIndex < state.activeWorkout.exercises.length - 1) { state.activeWorkout.currentIndex++; persist(); render(); } break;
      case "add-session-exercise": openSessionExerciseModal(); break;
      case "start-rest": prepareAudio(); startRest(num(button.dataset.seconds)); break;
      case "toggle-rest": toggleRest(); break;
      case "restart-rest": if (state.activeWorkout?.rest) { startRest(state.activeWorkout.rest.duration); } break;
      case "skip-rest": if (state.activeWorkout) { state.activeWorkout.rest = null; persist(); render(); } break;
      case "finish-workout": finishWorkout(); break;
      case "fullscreen": toggleFullscreen(); break;
      case "install-app": installApp(); break;
      case "new-exercise": openExerciseModal(); break;
      case "edit-exercise": openExerciseModal(exerciseById(id)); break;
      case "delete-exercise": if (confirm("Excluir este exercício personalizado?")) { state.exercises = state.exercises.filter(item => item.id !== id); persist(); render(); toast("Exercício excluído."); } break;
      case "new-reminder": openReminderModal(); break;
      case "edit-reminder": openReminderModal(state.reminders.find(item => item.id === id)); break;
      case "delete-reminder": if (confirm("Excluir este lembrete?")) { state.reminders = state.reminders.filter(item => item.id !== id); persist(); render(); } break;
      case "toggle-reminder": { const item = state.reminders.find(reminder => reminder.id === id); if (item) item.enabled = !item.enabled; persist(); render(); break; }
      case "request-notifications": requestNotifications(); break;
      case "toggle-auto-rest": state.settings.autoRest = !state.settings.autoRest; persist(); render(); break;
      case "add-measure": openMeasureModal(); break;
      case "export-csv": exportCSV(); break;
      case "export-backup": exportBackup(); break;
      case "import-backup": openImportPicker(); break;
      case "clear-data": clearData(); break;
      case "save-profile": break;
      case "edit-log": openEditLogModal(id, num(button.dataset.index)); break;
      case "open-history-day": openHistoryDayModal(id); break;
      case "compare-sessions": openCompareModal(); break;
      case "cloud-login": saveCloudConfig().then(cloudLogin).catch(err => toast(err.message, true)); break;
      case "cloud-signup": saveCloudConfig().then(cloudSignup).catch(err => toast(err.message, true)); break;
      case "cloud-reset": saveCloudConfig().then(cloudReset).catch(err => toast(err.message, true)); break;
      case "cloud-logout": cloudLogout(); break;
      case "sync-now": syncCloud(true); break;
      case "close-modal": if (event.target === button) $("#modal-root").innerHTML = ""; break;
    }
  }

  function prepareAudio() {
    try {
      if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === "suspended") audioContext.resume();
    } catch (error) { console.info("Áudio de descanso indisponível neste dispositivo.", error); }
  }

  function showInstallOption() {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    return window.matchMedia("(max-width: 720px)").matches && !standalone;
  }

  async function installApp() {
    if (deferredInstallPrompt) {
      try {
        await deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice.outcome === "accepted") toast("Meu Treino instalado no celular.");
        deferredInstallPrompt = null;
        render();
      } catch (error) {
        toast(`Não foi possível iniciar a instalação: ${error.message}`, true);
      }
      return;
    }

    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const instructions = isIOS
      ? `<p class="subheading">No Safari, toque em <strong>Compartilhar</strong> <span aria-label="ícone compartilhar">□↑</span> e escolha <strong>Adicionar à Tela de Início</strong>. Confirme em <strong>Adicionar</strong>.</p>`
      : `<p class="subheading">Abra o menu do navegador <strong>⋮</strong> e escolha <strong>Instalar app</strong> ou <strong>Adicionar à tela inicial</strong>.</p>`;
    openModal("Instalar no celular", `<div class="modal-body">${instructions}<p class="field-help">Se a opção não aparecer, abra este site no navegador principal do celular e tente novamente.</p></div>`);
  }

  function openRoutineModal(routine = null) {
    const days = routine?.days || [];
    const fields = `<div class="field-grid">
      <div class="field full"><label>Nome do treino</label><input class="input" name="name" required maxlength="60" value="${esc(routine?.name || "")}" placeholder="Ex.: Treino A — Peito e tríceps"></div>
      <div class="field"><label>Grupo muscular / divisão</label><select class="select" name="group"><option value="">Selecione</option>${groupList.map(group => `<option ${routine?.group === group ? "selected" : ""}>${group}</option>`).join("")}<option ${routine?.group === "Corpo todo" ? "selected" : ""}>Corpo todo</option><option ${routine?.group === "Divisão personalizada" ? "selected" : ""}>Divisão personalizada</option></select></div>
      <div class="field"><label>Dias da semana</label><div class="checkbox-group">${DAY_NAMES.map((day, index) => `<label><input type="checkbox" name="days" value="${index}" ${days.includes(index) ? "checked" : ""}>${day}</label>`).join("")}</div></div>
      <div class="field full"><label>Descrição / observações</label><textarea class="textarea" name="description" placeholder="Anote o foco e as observações desta rotina.">${esc(routine?.description || "")}</textarea></div>
    </div>
    ${routine ? `<div><div class="card-heading"><h3 style="margin:0">Exercícios da rotina (${routine.exercises.length})</h3><button type="button" class="btn btn-small" data-action="add-routine-exercise" data-id="${routine.id}">+ Adicionar</button></div>${routine.exercises.length ? `<div class="routine-exercises">${routine.exercises.map((item, index) => `<div class="exercise-mini"><span>${index + 1}. ${esc(item.name)}</span><span style="display:flex;align-items:center;gap:4px">${item.sets} × ${esc(item.reps)}<button type="button" class="icon-btn" style="width:24px;height:24px" data-action="move-routine-exercise" data-index="${index}" data-direction="-1" data-routine="${routine.id}" aria-label="Mover para cima" ${index === 0 ? "disabled" : ""}>↑</button><button type="button" class="icon-btn" style="width:24px;height:24px" data-action="move-routine-exercise" data-index="${index}" data-direction="1" data-routine="${routine.id}" aria-label="Mover para baixo" ${index === routine.exercises.length - 1 ? "disabled" : ""}>↓</button><button type="button" class="icon-btn" style="width:24px;height:24px" data-action="edit-routine-exercise" data-id="${item.id}" data-routine="${routine.id}" aria-label="Editar exercício">✎</button><button type="button" class="icon-btn" style="width:24px;height:24px" data-action="remove-routine-exercise" data-id="${item.id}" data-routine="${routine.id}" aria-label="Remover exercício">×</button></span></div>`).join("")}</div>` : `<div class="field-help">Ainda não há exercícios. Adicione pelo botão acima.</div>`}</div>` : ""}
    <input type="hidden" name="id" value="${esc(routine?.id || "")}">`;
    modalForm(routine ? "Editar treino" : "Criar treino", "routine", fields, routine ? "Salvar alterações" : "Criar treino");
  }

  function openRoutineExerciseModal(routineId, entryId = "") {
    const routine = routineById(routineId);
    if (!routine) return;
    const entry = routine.exercises.find(item => item.id === entryId);
    const fields = `<input type="hidden" name="routineId" value="${routine.id}">
      <input type="hidden" name="entryId" value="${esc(entryId)}">
      <div class="field"><label>Exercício</label><select class="select" name="exerciseId" required>${exerciseOptions(entry?.exerciseId)}</select></div>
      <div class="field-grid">${field("Séries", "sets", entry?.sets || "3", "number", "", 'min="1" max="30" required')}${field("Repetições", "reps", entry?.reps || "8–12", "text", "Ex.: 8–12", 'required')}${field("Carga sugerida (kg)", "weight", entry?.weight ?? "0", "number", "", 'min="0" step="0.5"')}<div class="field"><label>Descanso</label><select class="select" name="rest">${[30, 45, 60, 90, 120, 180].map(value => `<option value="${value}" ${value === (entry?.rest || state.settings.defaultRest) ? "selected" : ""}>${value} s</option>`).join("")}</select></div></div>
      ${field("Observações", "notes", entry?.notes || "", "text", "Opcional")}`;
    modalForm(`${entry ? "Editar" : "Adicionar"} exercício · ${routine.name}`, "routine-exercise", fields, entry ? "Salvar exercício" : "Adicionar à rotina");
  }

  function removeRoutineExercise(routineId, entryId) {
    const routine = routineById(routineId);
    if (!routine) return;
    routine.exercises = routine.exercises.filter(item => item.id !== entryId);
    persist();
    openRoutineModal(routine);
  }

  function moveRoutineExercise(routineId, index, direction) {
    const routine = routineById(routineId);
    if (!routine) return;
    const next = index + direction;
    if (next < 0 || next >= routine.exercises.length) return;
    [routine.exercises[index], routine.exercises[next]] = [routine.exercises[next], routine.exercises[index]];
    persist();
    openRoutineModal(routine);
  }

  function openExerciseModal(exercise = null) {
    const fields = `<div class="field-grid">
      <div class="field full"><label>Nome do exercício</label><input class="input" name="name" required maxlength="80" value="${esc(exercise?.name || "")}" placeholder="Ex.: Supino inclinado"></div>
      <div class="field"><label>Grupo muscular</label><select class="select" name="group" required><option value="">Selecione</option>${groupList.map(group => `<option ${exercise?.group === group ? "selected" : ""}>${group}</option>`).join("")}</select></div>
      ${field("Equipamento", "equipment", exercise?.equipment || "", "text", "Ex.: Halteres")}
      ${field("Músculos secundários", "secondary", exercise?.secondary || "", "text", "Ex.: tríceps, deltoide anterior")}
      <div class="field full"><label>Descrição</label><textarea class="textarea" name="description" placeholder="Descreva o movimento.">${esc(exercise?.description || "")}</textarea></div>
      <div class="field full"><label>Orientações e dicas</label><textarea class="textarea" name="cues" placeholder="Orientações de execução, dicas...">${esc(exercise?.cues || "")}</textarea></div>
      <div class="field full"><label>Dicas extras</label><textarea class="textarea" name="tips" placeholder="Dicas de uso e segurança.">${esc(exercise?.tips || "")}</textarea></div>
      <input type="hidden" name="id" value="${esc(exercise?.id || "")}">
    </div>`;
    modalForm(exercise ? "Editar exercício" : "Novo exercício personalizado", "exercise", fields);
  }

  function openSessionExerciseModal() {
    const fields = `<div class="field"><label>Exercício</label><select class="select" name="exerciseId" required>${exerciseOptions()}</select></div>
      <div class="field-grid">${field("Séries", "sets", "3", "number", "", 'min="1" max="30" required')}${field("Repetições", "reps", "8–12", "text", "Ex.: 8–12", "required")}${field("Carga sugerida (kg)", "weight", "0", "number", "", 'min="0" step="0.5"')}<div class="field"><label>Descanso</label><select class="select" name="rest">${[30, 45, 60, 90, 120, 180].map(value => `<option value="${value}" ${value === state.settings.defaultRest ? "selected" : ""}>${value} s</option>`).join("")}</select></div></div>`;
    modalForm("Adicionar ao treino ativo", "session-exercise", fields, "Adicionar exercício");
  }

  function openSetModal(setIndex) {
    const active = state.activeWorkout;
    if (!active) return;
    const exercise = active.exercises[active.currentIndex];
    const lastLog = allLogs().filter(log => log.exerciseName === exercise.name).sort((a, b) => new Date(b.sessionDate) - new Date(a.sessionDate))[0];
    const targetReps = String(exercise.reps || "").match(/\d+/)?.[0] || lastLog?.reps || "10";
    const fields = `<div class="notice">${esc(exercise.name)} · Série ${setIndex + 1}${lastLog ? ` · Último registro: ${lastLog.weight} kg × ${lastLog.reps}` : ""}</div>
      <div class="field-grid">${field("Carga (kg)", "weight", exercise.weight || lastLog?.weight || "0", "number", "", 'min="0" step="0.1" required')}${field("Repetições", "reps", targetReps, "number", "", 'min="0" step="1" required')}${field("RIR", "rir", "", "number", "Opcional", 'min="0" max="10" step="1"')}${field("RPE", "rpe", "", "number", "Opcional", 'min="1" max="10" step="0.5"')}</div>
      ${field("Observações da série", "notes", "", "text", "Opcional")}`;
    modalForm(`Registrar série ${setIndex + 1}`, "set", fields, "Salvar série");
  }

  function openEditLogModal(sessionId, index) {
    const session = state.history.find(item => item.id === sessionId);
    const log = session?.logs[index];
    if (!log) return;
    const fields = `<div class="notice">${esc(log.exerciseName)} · ${fmtDate(session.date)}</div>
      <div class="field-grid">${field("Carga (kg)", "weight", log.weight, "number", "", 'min="0" step="0.1" required')}${field("Repetições", "reps", log.reps, "number", "", 'min="0" required')}${field("RIR", "rir", log.rir, "number", "Opcional", 'min="0" max="10"')}${field("RPE", "rpe", log.rpe, "number", "Opcional", 'min="1" max="10" step="0.5"')}</div>
      ${field("Observações", "notes", log.notes || "", "text", "Opcional")}<input type="hidden" name="sessionId" value="${sessionId}"><input type="hidden" name="index" value="${index}">`;
    modalForm("Editar série registrada", "edit-log", fields);
  }

  function openHistoryDayModal(dayKey) {
    const sessions = state.history.slice().sort((a, b) => new Date(a.date) - new Date(b.date)).filter(session => new Date(session.date).toDateString() === dayKey);
    if (!sessions.length) return;
    const body = `<div class="history-detail">${sessions.map(session => {
      const exerciseGroups = new Map();
      session.logs.forEach(log => {
        if (!exerciseGroups.has(log.exerciseName)) exerciseGroups.set(log.exerciseName, []);
        exerciseGroups.get(log.exerciseName).push(log);
      });
      return `<article class="history-session">
        <div class="history-session-head"><div><h3>${esc(session.name)}</h3><div class="subheading">${fmtTime(session.date)} · ${fmtDuration(session.duration)}</div></div><span class="pill">${logVolume(session.logs).toLocaleString("pt-BR")} kg</span></div>
        <div class="history-exercises">${[...exerciseGroups.entries()].map(([exerciseName, logs]) => `<div class="history-exercise">
          <div class="history-exercise-name">${esc(exerciseName)}</div>
          ${logs.map(log => `<div class="history-set"><span>Série ${esc(log.setNumber)}</span><span>${log.weight} kg × ${log.reps} reps${log.rir !== "" ? ` · RIR ${log.rir}` : ""}${log.rpe !== "" ? ` · RPE ${log.rpe}` : ""}${log.notes ? ` · ${esc(log.notes)}` : ""}</span></div>`).join("")}
        </div>`).join("")}</div>
        ${session.notes ? `<p class="subheading" style="margin:0;padding:0 14px 14px">Nota: ${esc(session.notes)}</p>` : ""}
      </article>`;
    }).join("")}</div>`;
    openModal(fmtDate(sessions[0].date), body);
  }

  function openCompareModal() {
    const sessions = state.history.slice().sort((a, b) => new Date(b.date) - new Date(a.date));
    if (sessions.length < 2) return toast("Registre pelo menos dois treinos para comparar.", true);
    const options = sessions.map(session => `<option value="${session.id}">${esc(session.name)} · ${fmtDate(session.date)} ${fmtTime(session.date)} · ${logVolume(session.logs).toLocaleString("pt-BR")} kg</option>`).join("");
    const fields = `<div class="field"><label>Treino atual</label><select class="select" name="first" required>${options}</select></div><div class="field"><label>Comparar com</label><select class="select" name="second" required>${sessions.slice(1).map(session => `<option value="${session.id}">${esc(session.name)} · ${fmtDate(session.date)} ${fmtTime(session.date)} · ${logVolume(session.logs).toLocaleString("pt-BR")} kg</option>`).join("")}</select></div>`;
    modalForm("Comparar treinos", "compare", fields, "Comparar");
  }

  function openReminderModal(reminder = null) {
    const days = reminder?.days || [];
    const fields = `<div class="field full"><label>Nome do lembrete</label><input class="input" name="name" required value="${esc(reminder?.name || "")}" placeholder="Ex.: Treino de pernas"></div>
      <div class="field"><label>Horário</label><input class="input" name="time" type="time" required value="${esc(reminder?.time || "18:00")}"></div>
      <div class="field"><label>Dias da semana</label><div class="checkbox-group">${DAY_NAMES.map((day, index) => `<label><input type="checkbox" name="days" value="${index}" ${days.includes(index) ? "checked" : ""}>${day}</label>`).join("")}</div></div>
      <div class="field full"><label>Mensagem da notificação</label><input class="input" name="message" maxlength="120" value="${esc(reminder?.message || "")}" placeholder="Está na hora do seu treino de hoje!"></div>
      <input type="hidden" name="id" value="${esc(reminder?.id || "")}">`;
    modalForm(reminder ? "Editar lembrete" : "Novo lembrete", "reminder", fields);
  }

  function openMeasureModal() {
    const fields = `<div class="field-grid">${field("Peso corporal (kg)", "weight", "", "number", "Ex.: 72,5", 'min="0" step="0.1" required')}${field("Data", "date", todayKey(), "date", "", "required")}</div>${field("Observação", "notes", "", "text", "Opcional")}`;
    modalForm("Registrar peso corporal", "measure", fields);
  }

  function startWorkout(routineId) {
    if (state.activeWorkout && !confirm("Já existe um treino em andamento. Deseja descartá-lo e começar outro?")) return;
    const routine = routineById(routineId);
    if (!routine) return toast("Treino não encontrado.", true);
    if (!routine.exercises.length) return toast("Adicione pelo menos um exercício antes de iniciar.", true);
    state.activeWorkout = {
      id: uid(), routineId: routine.id, name: routine.name, group: routine.group, startedAt: Date.now(),
      currentIndex: 0, exercises: JSON.parse(JSON.stringify(routine.exercises)), logs: [], rest: null
    };
    persist();
    navigate("session");
  }

  function startRest(seconds) {
    if (!state.activeWorkout) return;
    const duration = Math.max(1, seconds || state.settings.defaultRest);
    state.activeWorkout.rest = { duration, remaining: duration, endsAt: Date.now() + duration * 1000, paused: false };
    persist();
    render();
  }

  function toggleRest() {
    const rest = state.activeWorkout?.rest;
    if (!rest) return;
    if (rest.paused) { rest.endsAt = Date.now() + rest.remaining * 1000; rest.paused = false; }
    else { rest.remaining = Math.max(0, Math.ceil((rest.endsAt - Date.now()) / 1000)); rest.paused = true; }
    persist();
    render();
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(error => toast(`Não foi possível ativar tela cheia: ${error.message}`, true));
    else document.exitFullscreen?.();
  }

  async function requestNotifications() {
    if (!("Notification" in window)) return toast("Este navegador não oferece notificações.", true);
    try {
      const permission = await Notification.requestPermission();
      state.settings.notifications = permission === "granted";
      persist();
      render();
      toast(permission === "granted" ? "Notificações ativadas." : "Permissão de notificação não concedida.", permission !== "granted");
    } catch (error) { toast(`Não foi possível solicitar permissão: ${error.message}`, true); }
  }

  function submitModal(form) {
    const data = new FormData(form);
    const value = name => String(data.get(name) || "").trim();
    switch (form.dataset.form) {
      case "routine": {
        const id = value("id");
        const days = data.getAll("days").map(Number);
        const record = { id: id || uid(), name: value("name"), group: value("group"), description: value("description"), days, exercises: id ? routineById(id)?.exercises || [] : [] };
        if (id) state.routines = state.routines.map(item => item.id === id ? record : item);
        else state.routines.push(record);
        persist(); $("#modal-root").innerHTML = ""; render(); toast(id ? "Treino atualizado." : "Treino criado."); break;
      }
      case "routine-exercise": {
        const routine = routineById(value("routineId"));
        const exercise = exerciseById(value("exerciseId"));
        if (!routine || !exercise) return toast("Selecione um exercício válido.", true);
        const entry = { id: value("entryId") || uid(), exerciseId: exercise.id, name: exercise.name, group: exercise.group, equipment: exercise.equipment, sets: num(value("sets")) || 3, reps: value("reps"), weight: num(value("weight")), rest: num(value("rest")) || state.settings.defaultRest, notes: value("notes") };
        const existingIndex = routine.exercises.findIndex(item => item.id === entry.id);
        if (existingIndex >= 0) routine.exercises[existingIndex] = entry;
        else routine.exercises.push(entry);
        persist(); $("#modal-root").innerHTML = ""; render(); toast(existingIndex >= 0 ? "Exercício atualizado." : "Exercício adicionado à rotina."); break;
      }
      case "exercise": {
        const id = value("id");
        const current = id ? exerciseById(id) : null;
        const exercise = { id: id || uid(), name: value("name"), group: value("group"), equipment: value("equipment"), secondary: value("secondary"), description: value("description"), cues: value("cues"), tips: value("tips"), custom: true };
        if (current) state.exercises = state.exercises.map(item => item.id === id ? exercise : item);
        else state.exercises.push(exercise);
        persist(); $("#modal-root").innerHTML = ""; render(); toast(id ? "Exercício atualizado." : "Exercício criado."); break;
      }
      case "session-exercise": {
        const exercise = exerciseById(value("exerciseId"));
        if (!exercise || !state.activeWorkout) return toast("Exercício não encontrado.", true);
        state.activeWorkout.exercises.push({ id: uid(), exerciseId: exercise.id, name: exercise.name, group: exercise.group, equipment: exercise.equipment, sets: num(value("sets")) || 3, reps: value("reps"), weight: num(value("weight")), rest: num(value("rest")) || state.settings.defaultRest, notes: "" });
        state.activeWorkout.currentIndex = state.activeWorkout.exercises.length - 1;
        persist(); $("#modal-root").innerHTML = ""; render(); toast("Exercício adicionado ao treino."); break;
      }
      case "set": {
        const active = state.activeWorkout;
        if (!active) return;
        const exercise = active.exercises[active.currentIndex];
        const currentCount = active.logs.filter(log => log.entryId === exercise.id || (!log.entryId && log.exerciseId === exercise.id)).length;
        const log = {
          id: uid(), entryId: exercise.id, exerciseId: exercise.exerciseId || exercise.id, exerciseName: exercise.name,
          setNumber: currentCount + 1, weight: num(value("weight")), reps: num(value("reps")),
          rir: value("rir"), rpe: value("rpe"), date: new Date().toISOString(),
          rest: num(exercise.rest) || state.settings.defaultRest, notes: value("notes")
        };
        active.logs.push(log);
        exercise.weight = log.weight;
        persist();
        $("#modal-root").innerHTML = "";
        toast(`Série ${log.setNumber} salva automaticamente.`);
        if (state.settings.autoRest) startRest(log.rest);
        else render();
        break;
      }
      case "edit-log": {
        const session = state.history.find(item => item.id === value("sessionId"));
        const log = session?.logs[num(value("index"))];
        if (!log) return toast("Série não encontrada.", true);
        Object.assign(log, { weight: num(value("weight")), reps: num(value("reps")), rir: value("rir"), rpe: value("rpe"), notes: value("notes") });
        persist(); $("#modal-root").innerHTML = ""; render(); toast("Série atualizada."); break;
      }
      case "reminder": {
        const days = data.getAll("days").map(Number);
        if (!days.length) return toast("Selecione pelo menos um dia da semana.", true);
        const id = value("id");
        const oldReminder = state.reminders.find(item => item.id === id);
        const reminder = { id: id || uid(), name: value("name"), time: value("time"), days, message: value("message"), enabled: oldReminder?.enabled ?? true };
        if (oldReminder) state.reminders = state.reminders.map(item => item.id === id ? reminder : item);
        else state.reminders.push(reminder);
        persist(); $("#modal-root").innerHTML = ""; render(); toast(oldReminder ? "Lembrete atualizado." : "Lembrete criado."); break;
      }
      case "measure": {
        const measure = { id: uid(), weight: num(value("weight")), date: value("date") || todayKey(), notes: value("notes") };
        state.measures.push(measure);
        state.profile.weight = measure.weight;
        persist(); $("#modal-root").innerHTML = ""; render(); toast("Peso corporal registrado."); break;
      }
      case "finish": {
        const active = state.activeWorkout;
        if (!active) return;
        const session = { id: uid(), routineId: active.routineId, name: active.name, date: new Date().toISOString(), duration: Math.max(0, Math.floor((Date.now() - active.startedAt) / 1000)), logs: active.logs, notes: value("notes") };
        state.history.push(session);
        state.activeWorkout = null;
        persist(); $("#modal-root").innerHTML = ""; navigate("history"); toast("Treino finalizado e salvo no histórico."); break;
      }
      case "compare": {
        const first = state.history.find(session => session.id === value("first"));
        const second = state.history.find(session => session.id === value("second"));
        if (!first || !second || first.id === second.id) return toast("Escolha dois treinos diferentes.", true);
        const exercises = Array.from(new Set([...first.logs, ...second.logs].map(log => log.exerciseName)));
        const row = (session, exercise) => {
          const logs = session.logs.filter(log => log.exerciseName === exercise);
          const best = Math.max(0, ...logs.map(log => num(log.weight)));
          return `${countText(logs.length, "série")} · ${best} kg · ${logVolume(logs).toLocaleString("pt-BR")} kg`;
        };
        const comparison = `<div class="table-wrap"><table><thead><tr><th>Indicador</th><th>${esc(first.name)}<br>${fmtDate(first.date)} ${fmtTime(first.date)}</th><th>${esc(second.name)}<br>${fmtDate(second.date)} ${fmtTime(second.date)}</th></tr></thead><tbody><tr><td>Duração</td><td>${fmtDuration(first.duration)}</td><td>${fmtDuration(second.duration)}</td></tr><tr><td>Séries</td><td>${first.logs.length}</td><td>${second.logs.length}</td></tr><tr><td>Volume total</td><td>${logVolume(first.logs).toLocaleString("pt-BR")} kg</td><td>${logVolume(second.logs).toLocaleString("pt-BR")} kg</td></tr>${exercises.map(exercise => `<tr><td>${esc(exercise)}</td><td>${row(first, exercise)}</td><td>${row(second, exercise)}</td></tr>`).join("")}</tbody></table></div>`;
        openModal("Comparação de treinos", comparison);
        break;
      }
    }
  }

  function saveProfile(form) {
    if (!form) return;
    const data = new FormData(form);
    const nextWeight = data.get("weight") || "";
    const changed = nextWeight && String(nextWeight) !== String(state.profile.weight);
    state.profile = { name: String(data.get("name") || "").trim(), weight: nextWeight, height: data.get("height") || "", goal: data.get("goal") || "", level: data.get("level") || "" };
    if (changed) state.measures.push({ id: uid(), weight: num(nextWeight), date: todayKey(), notes: "Atualizado no perfil" });
    persist(); render(); toast("Perfil salvo.");
  }

  function finishWorkout() {
    const active = state.activeWorkout;
    if (!active) return;
    if (!active.logs.length && !confirm("Este treino não tem séries registradas. Deseja salvar mesmo assim?")) return;
    const fields = `<div class="notice">${esc(active.name)} · ${countText(active.logs.length, "série")} · ${logVolume(active.logs).toLocaleString("pt-BR")} kg de volume</div><div class="field"><label>Observações do treino</label><textarea class="textarea" name="notes" placeholder="Como foi o treino?"></textarea></div>`;
    modalForm("Finalizar treino", "finish", fields, "Salvar treino");
  }

  function exportCSV() {
    if (!state.history.length) return toast("Ainda não há treinos para exportar.", true);
    const quote = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
    const rows = [["Data", "Treino", "Exercício", "Série", "Carga (kg)", "Repetições", "RIR", "RPE", "Descanso (s)", "Observações"]];
    state.history.forEach(session => session.logs.forEach(log => rows.push([
      new Date(session.date).toLocaleString("pt-BR"), session.name, log.exerciseName, log.setNumber,
      log.weight, log.reps, log.rir, log.rpe, log.rest, log.notes
    ])));
    downloadFile(`meu-treino-${todayKey()}.csv`, `\uFEFF${rows.map(row => row.map(quote).join(";")).join("\r\n")}`, "text/csv;charset=utf-8");
    toast("Histórico CSV exportado.");
  }

  function exportBackup() {
    const copy = JSON.parse(JSON.stringify(state));
    if (copy.cloud) copy.cloud = { url: "", key: "", session: null };
    downloadFile(`meu-treino-backup-${todayKey()}.json`, JSON.stringify(copy, null, 2), "application/json");
    toast("Backup JSON exportado.");
  }

  function downloadFile(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = filename; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function openImportPicker() {
    const input = document.createElement("input");
    input.type = "file"; input.accept = "application/json,.json";
    input.addEventListener("change", () => importBackup(input.files[0]));
    input.click();
  }

  async function importBackup(file) {
    if (!file) return;
    try {
      const imported = JSON.parse(await file.text());
      const required = ["routines", "exercises", "history", "reminders", "measures", "profile", "settings"];
      if (!required.every(key => key in imported)) throw new Error("Este arquivo não parece ser um backup válido do Meu Treino.");
      if (!confirm("Importar este backup substituirá os dados atuais neste dispositivo. Continuar?")) return;
      const cloud = state.cloud;
      state = { ...imported, cloud };
      persist(); render(); toast("Backup restaurado com sucesso.");
    } catch (error) { toast(`Não foi possível restaurar o backup: ${error.message}`, true); }
  }

  function clearData() {
    if (!confirm("Apagar permanentemente todos os dados salvos neste navegador? Exporte um backup antes, se necessário.")) return;
    const cloudWarning = state.cloud.session ? " A cópia sincronizada do Supabase também será substituída." : "";
    if (!confirm(`Confirma a exclusão de treinos, histórico, medidas e perfil?${cloudWarning}`)) return;
    const cloud = state.cloud;
    localStorage.removeItem(STORE_KEY);
    state = initialState();
    state.cloud = cloud;
    persist();
    render();
    toast("Dados locais apagados.");
  }

  async function saveCloudConfig() {
    const urlField = $("#supabase-url");
    const keyField = $("#supabase-key");
    if (urlField && keyField) {
      const url = urlField.value.trim().replace(/\/+$/, "");
      const key = keyField.value.trim();
      if (!/^https:\/\/[a-zA-Z0-9.-]+$/.test(url) || !key) throw new Error("Informe uma URL HTTPS válida e a chave pública (anon) do Supabase.");
      state.cloud.url = url;
      state.cloud.key = key;
      persist({ cloud: false });
    }
    if (!state.cloud.url || !state.cloud.key) throw new Error("Configure a URL e a chave pública do Supabase primeiro.");
  }

  function authFields() {
    const email = $("#auth-email")?.value.trim();
    const password = $("#auth-password")?.value;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Informe um e-mail válido.");
    if (!password || password.length < 6) throw new Error("A senha deve ter pelo menos 6 caracteres.");
    return { email, password };
  }

  async function supabaseRequest(path, { method = "GET", body, token, headers = {} } = {}) {
    const cloud = state.cloud;
    const response = await fetch(`${cloud.url}${path}`, {
      method,
      headers: { apikey: cloud.key, "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...headers },
      ...(body === undefined ? {} : { body: JSON.stringify(body) })
    });
    let result = null;
    try { result = await response.json(); } catch (_) { /* Empty success response. */ }
    if (!response.ok) throw new Error(result?.msg || result?.message || result?.error_description || result?.error || `Supabase respondeu com HTTP ${response.status}.`);
    return result;
  }

  async function cloudLogin() {
    let session;
    try {
      const { email, password } = authFields();
      session = await supabaseRequest("/auth/v1/token?grant_type=password", { method: "POST", body: { email, password } });
      state.cloud.session = session;
      state.cloud.syncReady = false;
      persist({ cloud: false });
    } catch (error) { toast(`Não foi possível entrar: ${error.message}`, true); return; }
    try {
      await loadCloudData();
      navigate("dashboard");
      toast("Login realizado e dados sincronizados.");
    } catch (error) {
      state.cloud.session = null;
      state.cloud.syncReady = false;
      persist({ cloud: false });
      navigate("dashboard");
      toast(`Login não concluído: não foi possível sincronizar com segurança. Seus dados locais foram preservados: ${error.message}`, true);
    }
  }

  async function cloudSignup() {
    try {
      const { email, password } = authFields();
      const result = await supabaseRequest("/auth/v1/signup", { method: "POST", body: { email, password } });
      if (!result.access_token) { toast("Conta criada. Verifique seu e-mail para confirmar o cadastro e depois entre."); return; }
      state.cloud.session = result;
      state.cloud.syncReady = false;
      persist({ cloud: false });
      await loadCloudData();
      navigate("dashboard");
      toast("Conta criada e dados sincronizados.");
    } catch (error) {
      if (state.cloud.session) state.cloud.session = null;
      state.cloud.syncReady = false;
      persist({ cloud: false });
      toast(`Não foi possível concluir o cadastro e sincronizar: ${error.message}`, true);
    }
  }

  async function cloudReset() {
    try {
      const email = $("#auth-email")?.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Informe seu e-mail para receber o link de recuperação.");
      await supabaseRequest("/auth/v1/recover", { method: "POST", body: { email } });
      toast("Se a conta existir, o Supabase enviará as instruções de recuperação.");
    } catch (error) { toast(`Não foi possível solicitar a recuperação: ${error.message}`, true); }
  }

  function cloudLogout() {
    const token = state.cloud.session?.access_token;
    if (!token) return;
    const finish = error => {
      state.cloud.session = null;
      state.cloud.syncReady = false;
      persist({ cloud: false });
      render();
      if (error) {
        console.error("Erro ao encerrar sessão no Supabase.", error);
        toast(`Sessão local encerrada; o Supabase não confirmou o logout: ${error.message}`, true);
      } else toast("Sessão encerrada. Os dados locais permanecem neste dispositivo.");
    };
    supabaseRequest("/auth/v1/logout", { method: "POST", token }).then(() => finish(null), finish);
  }

  function scheduleCloudSync() {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => syncCloud(false), 1200);
  }

  async function validAccessToken() {
    const session = state.cloud.session;
    if (!session?.access_token) throw new Error("Entre na sua conta Supabase.");
    if (!session.expires_at || session.expires_at * 1000 > Date.now() + 60_000) return session.access_token;
    if (!session.refresh_token) throw new Error("A sessão expirou. Entre novamente.");
    const refreshed = await supabaseRequest("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: { refresh_token: session.refresh_token } });
    state.cloud.session = refreshed;
    persist({ cloud: false });
    return refreshed.access_token;
  }

  async function syncCloud(showToast) {
    const session = state.cloud.session;
    if (!session?.access_token || !state.cloud.syncReady) return false;
    try {
      const token = await validAccessToken();
      const userId = state.cloud.session.user?.id;
      if (!userId) throw new Error("A sessão não contém um usuário válido. Entre novamente.");
      const payload = {
        routines: state.routines, exercises: state.exercises, history: state.history,
        reminders: state.reminders, measures: state.measures, profile: state.profile,
        settings: state.settings, activeWorkout: state.activeWorkout
      };
      await supabaseRequest("/rest/v1/user_data?on_conflict=user_id", {
        method: "POST", token, headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: { user_id: userId, payload, updated_at: new Date().toISOString() }
      });
      state.cloud.ownerId = userId;
      persist({ cloud: false });
      if (showToast) toast("Dados sincronizados com o Supabase.");
      return true;
    } catch (error) {
      console.error("Sincronização com Supabase falhou.", error);
      toast(`Falha na sincronização; os dados locais foram preservados: ${error.message}`, true);
      return false;
    }
  }

  async function loadCloudData() {
    const session = state.cloud.session;
    if (!session?.access_token) return;
    const token = await validAccessToken();
    const userId = state.cloud.session.user?.id;
    const previousOwner = state.cloud.ownerId;
    const localDataExists = hasUserData();
    if (previousOwner && previousOwner !== userId && !confirm("Este dispositivo tem dados vinculados a outra conta. Ao continuar, os dados deste usuário do Supabase substituirão os dados locais. Cancele e exporte um backup se quiser guardá-los.")) {
      throw new Error("Sincronização cancelada para proteger os dados locais.");
    }
    const rows = await supabaseRequest(`/rest/v1/user_data?user_id=eq.${encodeURIComponent(userId)}&select=payload`, { token });
    if (!rows.length) {
      if (previousOwner && previousOwner !== userId) {
        state.routines = [];
        state.exercises = DEFAULT_EXERCISES;
        state.history = [];
        state.reminders = [];
        state.measures = [];
        state.profile = { name: "", weight: "", height: "", goal: "", level: "" };
        state.settings = { autoRest: true, defaultRest: 90, notifications: false };
        state.activeWorkout = null;
      }
      state.cloud.ownerId = userId;
      state.cloud.syncReady = true;
      persist({ cloud: false });
      if (!await syncCloud(false)) throw new Error("Não foi possível enviar os dados locais ao Supabase.");
      return;
    }
    if (!previousOwner && localDataExists && !confirm("Já existem dados nesta conta Supabase. Deseja substituir os dados locais por eles? Exporte um backup se quiser guardar os dados deste dispositivo.")) {
      throw new Error("Carregamento cancelado para proteger os dados locais.");
    }
    const payload = rows[0].payload || {};
    for (const key of ["routines", "exercises", "history", "reminders", "measures", "profile", "settings", "activeWorkout"]) {
      if (key in payload && key !== "exercises") state[key] = payload[key];
    }
    state.exercises = mergeExercises(payload.exercises || state.exercises);
    state.cloud.ownerId = userId;
    state.cloud.syncReady = true;
    persist({ cloud: false });
  }

  async function startCloudSession() {
    if (!state.cloud.session?.access_token) return;
    try { await loadCloudData(); }
    catch (error) {
      state.cloud.session = null;
      state.cloud.syncReady = false;
      persist({ cloud: false });
      toast(`Sessão desconectada para proteger seus dados; não foi possível sincronizar: ${error.message}`, true);
    }
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (currentPage === "dashboard" && showInstallOption()) render();
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    if (currentPage === "dashboard") render();
    toast("Meu Treino instalado no celular.");
  });
  window.matchMedia("(max-width: 720px)").addEventListener?.("change", () => {
    if (currentPage === "dashboard") render();
  });
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("./sw.js").catch(error => console.warn("Service Worker indisponível neste endereço.", error));
  }
  if (state.cloud.session?.access_token) startCloudSession();
  updateStorageLabel();
  render();
})();
