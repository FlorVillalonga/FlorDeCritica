const STORAGE_KEY = "florDeCriticaState";

const seedWorks = [
  {
    id: "w1",
    title: "Orgullo y Prejuicio",
    type: "book",
    genre: "Clasico",
    description: "Una novela sobre orgullo, primeras impresiones y afectos que se defienden con inteligencia.",
    createdAt: Date.now() - 24000,
  },
  {
    id: "w2",
    title: "Antes del Amanecer",
    type: "movie",
    genre: "Romance",
    description: "Dos personas conversan durante una noche y convierten una ciudad en una pregunta abierta.",
    createdAt: Date.now() - 23000,
  },
  {
    id: "w3",
    title: "Fleabag",
    type: "series",
    genre: "Dramedia",
    description: "Humor seco, duelo, deseo y una protagonista que mira de frente al espectador.",
    createdAt: Date.now() - 22000,
  },
  {
    id: "w4",
    title: "Inception",
    type: "movie",
    genre: "Ciencia ficcion",
    description: "Un thriller sobre sueños, memoria y una idea que se instala como una semilla.",
    createdAt: Date.now() - 21000,
  },
  {
    id: "w5",
    title: "Parasite",
    type: "movie",
    genre: "Drama",
    description: "Una familia, una casa y una critica social que cambia de forma a cada escena.",
    createdAt: Date.now() - 20000,
  },
  {
    id: "w6",
    title: "La Sociedad de la Nieve",
    type: "movie",
    genre: "Drama",
    description: "Supervivencia, memoria y comunidad frente a una situacion extrema.",
    createdAt: Date.now() - 19000,
  },
  {
    id: "w7",
    title: "Todo en Todas Partes al Mismo Tiempo",
    type: "movie",
    genre: "Aventura",
    description: "Un viaje multiversal sobre familia, cansancio, deseo y posibilidades infinitas.",
    createdAt: Date.now() - 18000,
  },
  {
    id: "w8",
    title: "El Viaje de Chihiro",
    type: "movie",
    genre: "Animacion",
    description: "Una fantasia delicada y extraña sobre crecer, recordar y encontrar coraje.",
    createdAt: Date.now() - 17000,
  },
  {
    id: "w9",
    title: "Dark",
    type: "series",
    genre: "Misterio",
    description: "Una serie sobre tiempo, familias, secretos y ciclos dificiles de romper.",
    createdAt: Date.now() - 16000,
  },
  {
    id: "w10",
    title: "Succession",
    type: "series",
    genre: "Drama",
    description: "Poder, herencia y afectos rotos dentro de una familia que convierte todo en estrategia.",
    createdAt: Date.now() - 15000,
  },
  {
    id: "w11",
    title: "Severance",
    type: "series",
    genre: "Ciencia ficcion",
    description: "Una oficina inquietante donde separar trabajo y vida tiene un costo oscuro.",
    createdAt: Date.now() - 14000,
  },
  {
    id: "w12",
    title: "The Bear",
    type: "series",
    genre: "Drama",
    description: "Cocina, duelo, presion y una familia elegida intentando funcionar.",
    createdAt: Date.now() - 13000,
  },
  {
    id: "w13",
    title: "The Last of Us",
    type: "series",
    genre: "Drama",
    description: "Una historia de supervivencia donde el vinculo pesa tanto como el peligro.",
    createdAt: Date.now() - 12000,
  },
  {
    id: "w14",
    title: "Sherlock",
    type: "series",
    genre: "Misterio",
    description: "Casos brillantes, deducciones veloces y una amistad llena de tension narrativa.",
    createdAt: Date.now() - 11000,
  },
  {
    id: "w15",
    title: "Cien Anos de Soledad",
    type: "book",
    genre: "Realismo magico",
    description: "Una saga familiar donde memoria, mito e historia se mezclan en Macondo.",
    createdAt: Date.now() - 10000,
  },
  {
    id: "w16",
    title: "1984",
    type: "book",
    genre: "Distopia",
    description: "Una novela sobre vigilancia, lenguaje y control politico llevados al extremo.",
    createdAt: Date.now() - 9000,
  },
  {
    id: "w17",
    title: "El Principito",
    type: "book",
    genre: "Fabula",
    description: "Un viaje breve y luminoso sobre amistad, mirada y cosas esenciales.",
    createdAt: Date.now() - 8000,
  },
  {
    id: "w18",
    title: "Matar a un Ruisenor",
    type: "book",
    genre: "Clasico",
    description: "Infancia, justicia y prejuicio en una comunidad atravesada por desigualdades.",
    createdAt: Date.now() - 7000,
  },
  {
    id: "w19",
    title: "La Sombra del Viento",
    type: "book",
    genre: "Misterio",
    description: "Libros secretos, Barcelona y una historia que se abre como un laberinto.",
    createdAt: Date.now() - 6000,
  },
  {
    id: "w20",
    title: "Frankenstein",
    type: "book",
    genre: "Gotico",
    description: "Una criatura, un creador y una pregunta moral que sigue viva.",
    createdAt: Date.now() - 5000,
  },
];

const curatedContent = {
  "the bear": {
    genre: "Drama",
    description: "Un chef joven vuelve a Chicago para hacerse cargo del local familiar y transformar una cocina atravesada por presion, duelo y vinculos intensos.",
  },
  severance: {
    genre: "Ciencia ficcion",
    description: "Una oficina inquietante donde separar trabajo y vida tiene un costo oscuro.",
  },
  succession: {
    genre: "Drama",
    description: "Poder, herencia y afectos rotos dentro de una familia que convierte todo en estrategia.",
  },
  dark: {
    genre: "Misterio",
    description: "Una serie sobre tiempo, familias, secretos y ciclos dificiles de romper.",
  },
  fleabag: {
    genre: "Dramedia",
    description: "Humor seco, duelo, deseo y una protagonista que mira de frente al espectador.",
  },
  sherlock: {
    genre: "Misterio",
    description: "Casos brillantes, deducciones veloces y una amistad llena de tension narrativa.",
  },
  "the last of us": {
    genre: "Drama",
    description: "Una historia de supervivencia donde el vinculo pesa tanto como el peligro.",
  },
  inception: {
    genre: "Ciencia ficcion",
    description: "Un thriller sobre sueños, memoria y una idea que se instala como una semilla.",
  },
  parasite: {
    genre: "Drama",
    description: "Una familia, una casa y una critica social que cambia de forma a cada escena.",
  },
  roma: {
    genre: "Drama",
    description: "Un retrato intimo de memoria, hogar y desigualdad en una familia marcada por cambios silenciosos.",
  },
  "pulp fiction": {
    genre: "Crimen",
    description: "Historias cruzadas, humor negro y violencia estilizada en una pelicula de estructura fragmentada.",
  },
  "the matrix": {
    genre: "Ciencia ficcion",
    description: "Una realidad aparente se quiebra y abre una pregunta sobre libertad, control y eleccion.",
  },
  "batman begins": {
    genre: "Accion",
    description: "El origen de Bruce Wayne como Batman, entre trauma, entrenamiento y una ciudad atravesada por miedo y corrupcion.",
  },
  "star wars: episodio iv - una nueva esperanza": {
    genre: "Ciencia ficcion",
    description: "Una aventura espacial sobre rebeldia, destino y una lucha que cambia el rumbo de la galaxia.",
  },
  "snow white and the seven dwarfs": {
    genre: "Animacion",
    description: "Un clasico animado sobre inocencia, celos y refugio en un mundo de cuento.",
  },
  "spirited away": {
    title: "El Viaje de Chihiro",
    genre: "Animacion",
    description: "Una fantasia delicada y extraña sobre crecer, recordar y encontrar coraje.",
  },
  "everything everywhere all at once": {
    title: "Todo en Todas Partes al Mismo Tiempo",
    genre: "Aventura",
    description: "Un viaje multiversal sobre familia, cansancio, deseo y posibilidades infinitas.",
  },
};

const initialState = {
  currentUserId: null,
  selectedWorkId: "w1",
  filter: "all",
  genreFilter: "all",
  users: [],
  works: structuredClone(seedWorks),
  ratings: [
    { id: "r1", workId: "w1", userId: "seed", value: 5 },
    { id: "r2", workId: "w2", userId: "seed", value: 4 },
  ],
  comments: [
    {
      id: "c1",
      workId: "w1",
      userId: "seed",
      text: "Me encanta cuando una historia romantica tambien tiene tanta ironia.",
      createdAt: Date.now() - 2000,
    },
  ],
  threads: [
    {
      id: "t1",
      workId: "w3",
      userId: "seed",
      text: "El humor de esta serie funciona porque nunca esquiva lo incomodo.",
      createdAt: Date.now() - 1000,
    },
  ],
};

let state = loadState();
let authMode = "login";

const els = {
  sessionPanel: document.querySelector("#sessionPanel"),
  authForm: document.querySelector("#authForm"),
  authTitle: document.querySelector("#authTitle"),
  authSubmit: document.querySelector("#authSubmit"),
  authToggle: document.querySelector("#authToggle"),
  nameInput: document.querySelector("#nameInput"),
  emailInput: document.querySelector("#emailInput"),
  passwordInput: document.querySelector("#passwordInput"),
  adminPanel: document.querySelector("#adminPanel"),
  workForm: document.querySelector("#workForm"),
  importExternal: document.querySelector("#importExternal"),
  importStatus: document.querySelector("#importStatus"),
  catalog: document.querySelector("#catalog"),
  catalogCount: document.querySelector("#catalogCount"),
  detail: document.querySelector("#detail"),
  emptyDetail: document.querySelector("#emptyDetail"),
  genreFilter: document.querySelector("#genreFilter"),
  filters: document.querySelectorAll(".filter"),
};

function loadState() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return structuredClone(initialState);

  try {
    return sanitizeState({ ...structuredClone(initialState), ...JSON.parse(stored) });
  } catch {
    return structuredClone(initialState);
  }
}

function sanitizeState(nextState) {
  const blockedExternalIds = new Set(["wikidata:Q483941", "wikidata:Q106519"]);
  nextState.genreFilter = nextState.genreFilter || "all";
  nextState.users = nextState.users.filter((user) => user.id !== "u-admin");
  if (!nextState.users.some((user) => user.id === nextState.currentUserId)) {
    nextState.currentUserId = null;
  }

  const seenWorks = new Set();
  nextState.works = nextState.works.map(normalizeWork).filter((work) => {
    if (blockedExternalIds.has(work.externalId)) return false;
    if (/^Q\d+$/.test(work.title || "")) return false;
    if (work.title === "Darth Vader") return false;

    const key = `${work.type}:${normalizeTitle(work.title)}`;
    if (seenWorks.has(key)) return false;
    seenWorks.add(key);
    return true;
  });

  seedWorks.forEach((seedWork) => {
    const key = `${seedWork.type}:${normalizeTitle(seedWork.title)}`;
    if (seenWorks.has(key)) return;
    nextState.works.push({ ...seedWork });
    seenWorks.add(key);
  });

  if (!nextState.works.some((work) => work.id === nextState.selectedWorkId)) {
    nextState.selectedWorkId = nextState.works[0]?.id || null;
  }

  return nextState;
}

function normalizeWork(work) {
  const key = normalizeTitle(work.title);
  const curated = curatedContent[key];
  return {
    ...work,
    title: curated?.title || work.title,
    genre: curated?.genre || translateGenre(work.genre),
    description: curated?.description || translateDescription(work),
  };
}

function translateGenre(genre) {
  const normalized = normalizeTitle(genre || "");
  const genres = {
    adventure: "Aventura",
    animation: "Animacion",
    classic: "Clasico",
    classics: "Clasico",
    comedy: "Comedia",
    crime: "Crimen",
    drama: "Drama",
    dramedy: "Dramedia",
    fantasy: "Fantasia",
    gothic: "Gotico",
    history: "Historico",
    horror: "Terror",
    literature: "Literatura",
    mystery: "Misterio",
    pelicula: "General",
    romance: "Romance",
    "science fiction": "Ciencia ficcion",
    "sci-fi": "Ciencia ficcion",
    thriller: "Suspenso",
  };
  return genres[normalized] || genre || "General";
}

function translateDescription(work) {
  const text = cleanText(work.description);
  if (!text) return "Obra disponible para puntuar, comentar y debatir.";

  const looksEnglish = /\b(the|and|with|from|whose|which|between|their|work|life|follows|story|family)\b/i.test(text);
  if (!looksEnglish) return text;

  if (work.type === "series") return "Serie disponible para puntuar, comentar y debatir en comunidad.";
  if (work.type === "movie") return "Pelicula disponible para puntuar, comentar y debatir en comunidad.";
  return "Libro disponible para puntuar, comentar y debatir en comunidad.";
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function currentUser() {
  return state.users.find((user) => user.id === state.currentUserId) || null;
}

function isAdmin() {
  return currentUser()?.role === "admin";
}

function uid(prefix) {
  return `${prefix}-${crypto.randomUUID()}`;
}

function typeLabel(type) {
  return {
    movie: "Pelicula",
    series: "Serie",
    book: "Libro",
  }[type];
}

function averageRating(workId) {
  const ratings = state.ratings.filter((rating) => rating.workId === workId);
  if (!ratings.length) return 0;
  return ratings.reduce((sum, rating) => sum + rating.value, 0) / ratings.length;
}

function stars(value) {
  const rounded = Math.round(value);
  return "★★★★★".slice(0, rounded) + "☆☆☆☆☆".slice(0, 5 - rounded);
}

function userName(userId) {
  if (userId === "seed") return "Flor de Critica";
  return state.users.find((user) => user.id === userId)?.name || "Usuario";
}

function render() {
  renderSession();
  renderAdmin();
  renderFilters();
  renderCatalog();
  renderDetail();
}

function renderSession() {
  const user = currentUser();
  if (!user) {
    els.sessionPanel.innerHTML = "<span>No has iniciado sesion</span>";
    els.authForm.classList.remove("hidden");
    return;
  }

  els.authForm.classList.add("hidden");
  els.sessionPanel.innerHTML = `
    <span>Sesion activa</span>
    <button class="ghost" type="button" data-action="logout">Salir</button>
  `;
}

function renderAdmin() {
  els.adminPanel.classList.toggle("hidden", !isAdmin());
}

function renderFilters() {
  els.filters.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === state.filter);
  });
  renderGenreOptions();
}

function renderGenreOptions() {
  const genres = [...new Set(getWorksByType().map((work) => work.genre).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, "es"),
  );

  if (state.genreFilter !== "all" && !genres.includes(state.genreFilter)) {
    state.genreFilter = "all";
  }

  els.genreFilter.innerHTML = [
    '<option value="all">Todos los generos</option>',
    ...genres.map((genre) => `<option value="${escapeHtml(genre)}">${escapeHtml(genre)}</option>`),
  ].join("");
  els.genreFilter.value = state.genreFilter;
}

function getWorksByType() {
  return state.works.filter((work) => state.filter === "all" || work.type === state.filter);
}

function getVisibleWorks() {
  return getWorksByType()
    .filter((work) => state.genreFilter === "all" || work.genre === state.genreFilter)
    .sort((a, b) => b.createdAt - a.createdAt);
}

function renderCatalog() {
  const works = getVisibleWorks();
  els.catalogCount.textContent = works.length === 1 ? "1 obra" : `${works.length} obras`;

  if (!works.length) {
    els.catalog.innerHTML = '<div class="empty"><p>No hay obras con ese filtro.</p></div>';
    return;
  }

  els.catalog.innerHTML = works
    .map((work) => {
      const comments = state.comments.filter((comment) => comment.workId === work.id).length;
      const threadCount = state.threads.filter((thread) => thread.workId === work.id).length;
      const average = averageRating(work.id);
      return `
        <button class="work-card ${state.selectedWorkId === work.id ? "active" : ""}" type="button" data-work-id="${work.id}">
          <div class="badge-row">
            <span class="badge">${typeLabel(work.type)}</span>
            <span class="badge">${work.genre}</span>
          </div>
          <h3>${escapeHtml(work.title)}</h3>
          <p>${escapeHtml(work.description)}</p>
          <div>
            <span class="rating">${average ? stars(average) : "Sin votos"}</span>
            <p>${comments} comentarios · ${threadCount} mensajes en hilo</p>
          </div>
        </button>
      `;
    })
    .join("");
}

function renderDetail() {
  const work = state.works.find((item) => item.id === state.selectedWorkId);
  if (!work) {
    els.detail.innerHTML = els.emptyDetail.innerHTML;
    return;
  }

  const user = currentUser();
  const userRating = state.ratings.find((rating) => rating.workId === work.id && rating.userId === user?.id);
  const comments = state.comments.filter((comment) => comment.workId === work.id);
  const thread = state.threads.filter((message) => message.workId === work.id);
  const average = averageRating(work.id);

  els.detail.innerHTML = `
    <div class="badge-row">
      <span class="badge">${typeLabel(work.type)}</span>
      <span class="badge">${escapeHtml(work.genre)}</span>
    </div>
    <h2>${escapeHtml(work.title)}</h2>
    <p>${escapeHtml(work.description)}</p>
    <p><strong>${average ? average.toFixed(1) : "Sin puntuacion"}</strong> ${average ? stars(average) : ""}</p>

    <div class="divider"></div>

    <section>
      <p class="eyebrow">Tu puntuacion</p>
      <div class="stars">
        ${[1, 2, 3, 4, 5]
          .map(
            (value) => `
              <button class="star ${userRating?.value >= value ? "selected" : ""}" type="button" data-rate="${value}" ${user ? "" : "disabled"}>★</button>
            `,
          )
          .join("")}
      </div>
      ${user ? "" : '<p class="hint">Inicia sesion para puntuar.</p>'}
    </section>

    <section class="stack-form">
      <p class="eyebrow">Comentarios</p>
      <form class="stack-form" data-form="comment">
        <textarea placeholder="Deja una reseña breve" ${user ? "" : "disabled"} required></textarea>
        <button class="primary" type="submit" ${user ? "" : "disabled"}>Comentar</button>
      </form>
      <div class="comment-list">
        ${comments.length ? comments.map(renderComment).join("") : '<p class="hint">Todavia no hay comentarios.</p>'}
      </div>
    </section>

    <section class="thread-form">
      <p class="eyebrow">Hilo de debate</p>
      <form class="thread-form" data-form="thread">
        <textarea placeholder="Abre una idea, pregunta o debate" ${user ? "" : "disabled"} required></textarea>
        <button class="primary" type="submit" ${user ? "" : "disabled"}>Enviar al hilo</button>
      </form>
      <div class="thread-list">
        ${thread.length ? thread.map(renderThread).join("") : '<p class="hint">El hilo esta esperando su primera conversacion.</p>'}
      </div>
    </section>
  `;
}

function renderComment(comment) {
  return `
    <div class="comment">
      <strong>${escapeHtml(userName(comment.userId))}</strong>
      <p>${escapeHtml(comment.text)}</p>
    </div>
  `;
}

function renderThread(message) {
  return `
    <div class="message">
      <strong>${escapeHtml(userName(message.userId))}</strong>
      <p>${escapeHtml(message.text)}</p>
    </div>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

els.authToggle.addEventListener("click", () => {
  authMode = authMode === "login" ? "register" : "login";
  els.authTitle.textContent = authMode === "login" ? "Entrar" : "Crear cuenta";
  els.authSubmit.textContent = authMode === "login" ? "Iniciar sesion" : "Registrarme";
  els.authToggle.textContent = authMode === "login" ? "Crear cuenta" : "Ya tengo cuenta";
  els.nameInput.parentElement.classList.toggle("hidden", authMode === "login");
});

els.authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = els.emailInput.value.trim().toLowerCase();
  const password = els.passwordInput.value;

  if (authMode === "login") {
    const user = state.users.find((item) => item.email === email && item.password === password);
    if (!user) {
      alert("Email o password incorrectos.");
      return;
    }
    state.currentUserId = user.id;
  } else {
    const name = els.nameInput.value.trim();
    if (!name || password.length < 6) {
      alert("Necesitas nombre y un password de al menos 6 caracteres.");
      return;
    }
    if (state.users.some((item) => item.email === email)) {
      alert("Ese email ya esta registrado.");
      return;
    }
    const user = {
      id: uid("u"),
      name,
      email,
      password,
      role: state.users.length === 0 ? "admin" : "user",
    };
    state.users.push(user);
    state.currentUserId = user.id;
  }

  els.authForm.reset();
  saveState();
  render();
});

els.sessionPanel.addEventListener("click", (event) => {
  if (event.target.dataset.action !== "logout") return;
  state.currentUserId = null;
  saveState();
  render();
});

els.workForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!isAdmin()) return;

  const work = {
    id: uid("w"),
    title: document.querySelector("#workTitle").value.trim(),
    type: document.querySelector("#workType").value,
    genre: document.querySelector("#workGenre").value.trim(),
    description: document.querySelector("#workDescription").value.trim(),
    createdAt: Date.now(),
  };

  state.works.push(work);
  state.selectedWorkId = work.id;
  els.workForm.reset();
  saveState();
  render();
});

els.importExternal.addEventListener("click", async () => {
  if (!isAdmin()) return;

  els.importExternal.disabled = true;
  els.importStatus.textContent = "Buscando titulos externos...";

  try {
    const imported = await importExternalWorks();
    const added = addExternalWorks(imported);
    saveState();
    render();
    els.importStatus.textContent =
      added === 1 ? "Se agrego 1 titulo externo." : `Se agregaron ${added} titulos externos.`;
  } catch (error) {
    els.importStatus.textContent = "No se pudo importar ahora. Revisa la conexion e intenta otra vez.";
  } finally {
    els.importExternal.disabled = false;
  }
});

async function importExternalWorks() {
  const [series, books, movies] = await Promise.all([fetchSeries(), fetchBooks(), fetchMovies()]);
  return [...series, ...books, ...movies];
}

function addExternalWorks(works) {
  const existingKeys = new Set(state.works.map((work) => `${work.type}:${normalizeTitle(work.title)}`));

  let added = 0;
  works.forEach((work) => {
    const key = `${work.type}:${normalizeTitle(work.title)}`;
    if (existingKeys.has(key) || !work.title) return;

    existingKeys.add(key);
    state.works.push({
      ...work,
      id: uid("w"),
      createdAt: Date.now() + added,
    });
    added += 1;
  });

  if (added > 0) {
    state.filter = "all";
    state.genreFilter = "all";
    state.selectedWorkId = state.works[state.works.length - 1].id;
  }

  return added;
}

async function fetchSeries() {
  const queries = ["Fleabag", "Dark", "Succession", "Severance", "The Bear"];
  const responses = await Promise.all(
    queries.map((query) => fetchJson(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`)),
  );

  return responses
    .map((items) => items?.[0]?.show)
    .filter(Boolean)
    .map((show) =>
      normalizeWork({
        title: show.name,
        type: "series",
        genre: translateGenre(show.genres?.[0] || "Serie"),
        description: cleanText(show.summary) || `Serie estrenada ${show.premiered || "sin fecha registrada"}.`,
        externalId: `tvmaze:${show.id}`,
      }),
    );
}

async function fetchBooks() {
  const data = await fetchJson(
    "https://openlibrary.org/search.json?q=classic%20literature&limit=8&fields=key,title,author_name,first_publish_year,subject",
  );

  return (data.docs || []).slice(0, 8).map((book) => ({
    title: book.title,
    type: "book",
    genre: "Literatura",
    description: `${book.author_name?.[0] || "Autor no registrado"}${book.first_publish_year ? `, ${book.first_publish_year}` : ""}.`,
    externalId: `openlibrary:${book.key}`,
  }));
}

async function fetchMovies() {
  const query = `
    SELECT DISTINCT ?film ?filmLabel ?filmDescription WHERE {
      VALUES ?lookup {
        "Inception"@en
        "Pulp Fiction"@en
        "Parasite"@en
        "Spirited Away"@en
        "The Matrix"@en
        "Roma"@en
        "Everything Everywhere All at Once"@en
      }
      ?film wdt:P31 wd:Q11424;
            rdfs:label ?lookup.
      SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". }
    }
  `;
  const url = `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(query)}`;
  const data = await fetchJson(url);

  return (data.results?.bindings || [])
    .map((item) => ({
      title: item.filmLabel?.value,
      type: "movie",
      genre: "Pelicula",
      description: item.filmDescription?.value || "Pelicula importada desde Wikidata.",
      externalId: `wikidata:${item.film?.value?.split("/").pop()}`,
    }))
    .map(normalizeWork)
    .filter((movie) => movie.title && !/^Q\d+$/.test(movie.title));
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

function cleanText(value) {
  return (value || "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeTitle(title) {
  return String(title).trim().toLowerCase();
}

els.filters.forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    state.genreFilter = "all";
    const firstWork = getVisibleWorks()[0];
    state.selectedWorkId = firstWork?.id || null;
    saveState();
    render();
  });
});

els.genreFilter.addEventListener("change", () => {
  state.genreFilter = els.genreFilter.value;
  const firstWork = getVisibleWorks()[0];
  state.selectedWorkId = firstWork?.id || null;
  saveState();
  render();
});

els.catalog.addEventListener("click", (event) => {
  const card = event.target.closest("[data-work-id]");
  if (!card) return;
  state.selectedWorkId = card.dataset.workId;
  saveState();
  render();
});

els.detail.addEventListener("click", (event) => {
  const rateButton = event.target.closest("[data-rate]");
  if (!rateButton || !currentUser()) return;

  const existing = state.ratings.find(
    (rating) => rating.workId === state.selectedWorkId && rating.userId === state.currentUserId,
  );

  if (existing) {
    existing.value = Number(rateButton.dataset.rate);
  } else {
    state.ratings.push({
      id: uid("r"),
      workId: state.selectedWorkId,
      userId: state.currentUserId,
      value: Number(rateButton.dataset.rate),
    });
  }

  saveState();
  render();
});

els.detail.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!currentUser()) return;

  const form = event.target;
  const textarea = form.querySelector("textarea");
  const text = textarea.value.trim();
  if (!text) return;

  const bucket = form.dataset.form === "comment" ? state.comments : state.threads;
  bucket.push({
    id: uid(form.dataset.form === "comment" ? "c" : "t"),
    workId: state.selectedWorkId,
    userId: state.currentUserId,
    text,
    createdAt: Date.now(),
  });

  textarea.value = "";
  saveState();
  render();
});

els.nameInput.parentElement.classList.add("hidden");
state = sanitizeState(state);
saveState();
render();
