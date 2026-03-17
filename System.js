const PLANETS = [
  {
    id: "sol",
    name: "El Sol",
    shortName: "Sol",
    color: "#ffd700",
    gradient:
      "radial-gradient(circle at 35% 30%, #fffde7, #ffd700 40%, #ff8c00 80%)",
    glow: "rgba(255,215,0,0.5)",
    size: 80,
    heroSize: 36,
    heroR: 0,
    heroAngle: 0,
    desc: "El Sol es la estrella en el centro de nuestro sistema solar. Es una gigantesca esfera de plasma caliente que genera energía mediante fusión nuclear en su núcleo. Sin el Sol, no existiría la vida en la Tierra. Su luz tarda 8 minutos en llegar hasta nosotros.",
    stats: [
      { label: "Tipo", value: "Estrella G2" },
      { label: "Diámetro", value: "1.392.700 km" },
      { label: "Temperatura", value: "5.500 °C (superficie)" },
      { label: "Distancia a la Tierra", value: "149,6 millones km" },
    ],
    curiosity: "¡El Sol contiene el 99,8% de toda la masa del sistema solar!",
    curiosityAnswer:
      "Aunque parece enorme desde la Tierra, el Sol es una estrella de tamaño mediano comparada con otras estrellas del universo. Aun así, dentro de él cabrían más de un millón de planetas Tierra.",
  },
  {
    id: "mercurio",
    name: "Mercurio",
    shortName: "Mercurio",
    color: "#b09070",
    gradient:
      "radial-gradient(circle at 35% 30%, #d4b896, #a07850 50%, #6e4e2e 90%)",
    glow: "rgba(160,120,80,0.3)",
    size: 30,
    heroSize: 10,
    heroR: 60,
    heroAngle: 30,
    desc: "Mercurio es el planeta más pequeño y el más cercano al Sol. No tiene atmósfera real, por lo que sus temperaturas van de extremo a extremo: de noche puede bajar a -180°C y de día subir a 430°C. Su superficie está llena de cráteres, muy parecida a la Luna.",
    stats: [
      { label: "Tipo", value: "Terrestre" },
      { label: "Diámetro", value: "4.879 km" },
      { label: "Temperatura", value: "-180°C a 430°C" },
      { label: "Lunas", value: "0" },
    ],
    curiosity:
      "Mercurio no es el planeta más caliente, aunque es el más cercano al Sol.",
    curiosityAnswer:
      "Venus, a pesar de estar más lejos del Sol, es más caliente que Mercurio gracias a su densa atmósfera de dióxido de carbono que atrapa el calor como un invernadero gigante.",
  },
  {
    id: "venus",
    name: "Venus",
    shortName: "Venus",
    color: "#daa520",
    gradient:
      "radial-gradient(circle at 35% 30%, #fff8e1, #f5c842 40%, #c8860a 85%)",
    glow: "rgba(218,165,32,0.35)",
    size: 40,
    heroSize: 14,
    heroR: 95,
    heroAngle: 110,
    desc: "Venus es el planeta más caliente del sistema solar con temperaturas de hasta 465°C. Su atmósfera está formada principalmente por dióxido de carbono y nubes de ácido sulfúrico. Es el único planeta que rota en sentido contrario a los demás, por lo que el Sol sale por el oeste.",
    stats: [
      { label: "Tipo", value: "Terrestre" },
      { label: "Diámetro", value: "12.104 km" },
      { label: "Temperatura", value: "465°C" },
      { label: "Lunas", value: "0" },
    ],
    curiosity: "Un día en Venus dura más que un año en Venus.",
    curiosityAnswer:
      "Venus tarda 243 días terrestres en rotar sobre su propio eje, pero solo 225 días en orbitar al Sol. ¡Su día es más largo que su año!",
  },
  {
    id: "tierra",
    name: "La Tierra",
    shortName: "Tierra",
    color: "#4fc3f7",
    gradient:
      "radial-gradient(circle at 35% 30%, #81d4fa, #1976d2 50%, #0d47a1 90%)",
    glow: "rgba(79,195,247,0.4)",
    size: 45,
    heroSize: 16,
    heroR: 130,
    heroAngle: 200,
    desc: "La Tierra es nuestro hogar y el único planeta conocido donde existe vida. Tiene agua líquida en su superficie, una atmósfera que nos protege de la radiación solar y una luna que estabiliza su eje de rotación. El 71% de su superficie está cubierta por océanos.",
    stats: [
      { label: "Tipo", value: "Terrestre" },
      { label: "Diámetro", value: "12.742 km" },
      { label: "Temperatura media", value: "15°C" },
      { label: "Lunas", value: "1 (La Luna)" },
    ],
    curiosity:
      "La Tierra es el único planeta del sistema solar con placas tectónicas activas.",
    curiosityAnswer:
      "Las placas tectónicas son enormes piezas de la corteza terrestre que se mueven lentamente. Este movimiento crea montañas, volcanes y terremotos, y es fundamental para reciclar los minerales que sostienen la vida.",
  },
  {
    id: "marte",
    name: "Marte",
    shortName: "Marte",
    color: "#ef5350",
    gradient:
      "radial-gradient(circle at 35% 30%, #ffcdd2, #e53935 50%, #b71c1c 90%)",
    glow: "rgba(229,57,53,0.35)",
    size: 35,
    heroSize: 13,
    heroR: 165,
    heroAngle: 300,
    desc: "Marte, conocido como el Planeta Rojo, debe su color al óxido de hierro en su superficie. Tiene el volcán más grande del sistema solar: el Olimpo Mons, que mide 21 km de altura. Su fina atmósfera hace que las temperaturas bajen hasta -125°C. Actualmente varios rovers de la NASA lo exploran.",
    stats: [
      { label: "Tipo", value: "Terrestre" },
      { label: "Diámetro", value: "6.779 km" },
      { label: "Temperatura", value: "-125°C a 20°C" },
      { label: "Lunas", value: "2 (Fobos y Deimos)" },
    ],
    curiosity: "El volcán más alto del sistema solar está en Marte.",
    curiosityAnswer:
      "El Olimpo Mons tiene 21 km de altura, casi tres veces el Everest. Es tan grande que desde su cima no podrías ver el horizonte porque la curvatura del planeta lo oculta.",
  },
  {
    id: "jupiter",
    name: "Júpiter",
    shortName: "Júpiter",
    color: "#ff7043",
    gradient:
      "radial-gradient(circle at 35% 30%, #ffe0b2, #ff8a65 40%, #e64a19 80%)",
    glow: "rgba(255,112,67,0.35)",
    size: 70,
    heroSize: 26,
    heroR: 210,
    heroAngle: 60,
    desc: "Júpiter es el planeta más grande del sistema solar. Es tan enorme que dentro de él cabrían 1.300 planetas Tierra. Es un gigante gaseoso formado principalmente por hidrógeno y helio. Su característica más famosa es la Gran Mancha Roja, una tormenta que lleva más de 350 años girando.",
    stats: [
      { label: "Tipo", value: "Gigante gaseoso" },
      { label: "Diámetro", value: "139.820 km" },
      { label: "Temperatura (nubes)", value: "-110°C" },
      { label: "Lunas", value: "95 conocidas" },
    ],
    curiosity:
      "Júpiter tiene una tormenta que lleva más de 350 años sin parar.",
    curiosityAnswer:
      "La Gran Mancha Roja es una tormenta anticiclónica que se observa desde el siglo XVII. Es más grande que la Tierra entera y sus vientos alcanzan 500 km/h.",
  },
  {
    id: "saturno",
    name: "Saturno",
    shortName: "Saturno",
    color: "#f9a825",
    gradient:
      "radial-gradient(circle at 35% 30%, #fff9c4, #f9a825 50%, #e65100 90%)",
    glow: "rgba(249,168,37,0.4)",
    size: 62,
    heroSize: 22,
    heroR: 258,
    heroAngle: 160,
    hasSaturnRing: true,
    desc: "Saturno es famoso por sus espectaculares anillos formados por partículas de hielo y roca. Es el segundo planeta más grande y el menos denso, ¡tan ligero que flotaría en el agua! Sus anillos tienen hasta 300.000 km de diámetro pero apenas 100 metros de grosor.",
    stats: [
      { label: "Tipo", value: "Gigante gaseoso" },
      { label: "Diámetro", value: "116.460 km" },
      { label: "Temperatura (nubes)", value: "-140°C" },
      { label: "Lunas", value: "146 conocidas" },
    ],
    curiosity:
      "Los anillos de Saturno son más delgados que una hoja de papel en relación a su tamaño.",
    curiosityAnswer:
      "Con hasta 300.000 km de diámetro pero apenas 10 a 100 metros de grosor, los anillos de Saturno son proporcionalmente más finos que una hoja de papel. Están formados por millones de trozos de hielo y roca.",
  },
  {
    id: "urano",
    name: "Urano",
    shortName: "Urano",
    color: "#4dd0e1",
    gradient:
      "radial-gradient(circle at 35% 30%, #e0f7fa, #26c6da 50%, #00838f 90%)",
    glow: "rgba(77,208,225,0.35)",
    size: 50,
    heroSize: 18,
    heroR: 300,
    heroAngle: 240,
    desc: "Urano es un gigante de hielo con una particularidad única: está inclinado de costado, rotando casi sobre su órbita. Esto significa que sus polos pasan 42 años en luz solar continua y otros 42 años en oscuridad total. Su color azul verdoso se debe al metano en su atmósfera.",
    stats: [
      { label: "Tipo", value: "Gigante de hielo" },
      { label: "Diámetro", value: "50.724 km" },
      { label: "Temperatura", value: "-195°C" },
      { label: "Lunas", value: "28 conocidas" },
    ],
    curiosity:
      'Urano rota "de costado": su eje de rotación está inclinado casi 98°.',
    curiosityAnswer:
      "Los científicos creen que un objeto enorme chocó contra Urano hace miles de millones de años y lo dejó girando de lado. Esto hace que sus estaciones duren 21 años terrestres cada una.",
  },
  {
    id: "neptuno",
    name: "Neptuno",
    shortName: "Neptuno",
    color: "#3f51b5",
    gradient:
      "radial-gradient(circle at 35% 30%, #c5cae9, #3f51b5 50%, #1a237e 90%)",
    glow: "rgba(63,81,181,0.4)",
    size: 48,
    heroSize: 17,
    heroR: 330,
    heroAngle: 320,
    desc: "Neptuno es el planeta más lejano del sistema solar y tiene los vientos más fuertes registrados: hasta 2.100 km/h. A pesar de su enorme distancia al Sol, tiene una luna llamada Tritón que orbita en sentido contrario a todos los demás, lo que sugiere que fue capturada del espacio.",
    stats: [
      { label: "Tipo", value: "Gigante de hielo" },
      { label: "Diámetro", value: "49.244 km" },
      { label: "Temperatura", value: "-200°C" },
      { label: "Lunas", value: "16 conocidas" },
    ],
    curiosity: "Neptuno tiene los vientos más rápidos del sistema solar.",
    curiosityAnswer:
      "Los vientos de Neptuno alcanzan los 2.100 km/h, más de tres veces la velocidad del sonido en la Tierra. Es extraño considerando que recibe muy poca energía del Sol.",
  },
];

const QUIZ_QUESTIONS = [
  {
    q: "¿Cuál es el planeta más grande del sistema solar?",
    opts: ["Saturno", "Júpiter", "Urano", "Neptuno"],
    correct: 1,
  },
  {
    q: "¿Qué planeta tiene los anillos más famosos y visibles del sistema solar?",
    opts: ["Júpiter", "Urano", "Saturno", "Neptuno"],
    correct: 2,
  },
  {
    q: "¿En qué planeta se encuentra el volcán más alto del sistema solar?",
    opts: ["La Tierra", "Venus", "Mercurio", "Marte"],
    correct: 3,
  },
  {
    q: "¿Cuál es el planeta más cercano al Sol?",
    opts: ["Venus", "Mercurio", "Marte", "La Tierra"],
    correct: 1,
  },
  {
    q: "¿Qué planeta es conocido por rotar de costado, con su eje inclinado casi 98°?",
    opts: ["Neptuno", "Saturno", "Urano", "Júpiter"],
    correct: 2,
  },
];

(function initStars() {
  const canvas = document.getElementById("spaceCanvas");
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    stars = [];
    for (let i = 0; i < 160; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.008 + 0.003,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((s) => {
      s.alpha += s.speed;
      if (s.alpha > 1 || s.alpha < 0) s.speed *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  draw();
})();

(function initHero() {
  const ss = document.getElementById("solarSystem");
  const panel = document.getElementById("planetPanel");
  const panelDot = document.getElementById("panelDot");
  const panelName = document.getElementById("panelName");
  const panelCta = document.getElementById("panelCta");
  const panelBtn = document.getElementById("panelBtn");

  const cx = 230,
    cy = 230;

  const ORBIT_RADII = [48, 78, 108, 136, 170, 205, 230, 248];

  const ORBIT_ANGLES = [315, 45, 135, 225, 20, 160, 270, 90];

  function getScale() {
    const w = ss.offsetWidth;
    return w <= 300 ? 0.6 : w <= 340 ? 0.68 : w <= 420 ? 0.76 : 1;
  }

  function buildPlanets() {
    document.querySelectorAll(".hero-planet").forEach((e) => e.remove());
    const scale = getScale();
    const half = ss.offsetWidth / 2;

    const planetList = PLANETS.filter((p) => p.id !== "sol");

    planetList.forEach((p, i) => {
      const el = document.createElement("div");
      el.className = "hero-planet";
      el.dataset.id = p.id;

      const r = ORBIT_RADII[i] * scale;
      const angleDeg = ORBIT_ANGLES[i];
      const angle = (angleDeg * Math.PI) / 180;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      const s = p.heroSize * scale;

      el.style.cssText = `
        width:${s * 2}px; height:${s * 2}px;
        background:${p.gradient};
        transform: translate(calc(-50% + ${x}px), calc(-50% + ${y}px));
        box-shadow: 0 0 ${s * 1.2}px 2px ${p.glow};
      `;

      if (p.id === "saturno") {
        el.style.boxShadow = `0 0 0 ${Math.round(s * 0.5)}px rgba(249,168,37,0.2), 0 0 0 ${Math.round(s * 0.85)}px rgba(249,168,37,0.08), 0 0 ${s}px 2px ${p.glow}`;
      }

      const label = document.createElement("div");
      label.className = "hero-planet-label";
      label.textContent = p.shortName.toUpperCase();
      el.appendChild(label);

      if (p.id === "urano") el.classList.add("label-below");

      el.addEventListener("click", (e) => {
        e.stopPropagation();
        document
          .querySelectorAll(".hero-planet")
          .forEach((x) => x.classList.remove("active"));
        el.classList.add("active");
        showPanel(p);
      });

      ss.appendChild(el);
    });
  }

  function showPanel(p) {
    panelDot.style.background = p.gradient;
    panelDot.style.boxShadow = `0 0 10px 3px ${p.glow}`;
    panelName.textContent = p.name;
    panelCta.textContent = `¿Querés saber más sobre ${p.name}?`;
    panelBtn.textContent = `¡Explorá ${p.name}! →`;
    panelBtn.onclick = () => {
      document
        .getElementById("planetas")
        .scrollIntoView({ behavior: "smooth" });
      setTimeout(() => selectPlanet(p.id), 600);
    };
    panel.classList.add("visible");
  }

  document.getElementById("sunBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    document
      .querySelectorAll(".hero-planet")
      .forEach((x) => x.classList.remove("active"));
    showPanel(PLANETS[0]);
  });

  document.addEventListener("click", () => {
    panel.classList.remove("visible");
    document
      .querySelectorAll(".hero-planet")
      .forEach((x) => x.classList.remove("active"));
  });

  buildPlanets();
  window.addEventListener("resize", buildPlanets);
})();

function selectPlanet(id) {
  const p = PLANETS.find((x) => x.id === id);
  if (!p) return;

  document.querySelectorAll(".planet-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.id === id);
  });

  const visual = document.getElementById("detailVisual");
  if (p.id === "saturno") {
    visual.innerHTML = `
      <div class="saturn-ring-wrapper">
        <div class="saturn-ring" style="width:${p.size * 2.4}px; height:${p.size * 2.4}px;"></div>
        <div class="saturn-ring" style="width:${p.size * 2.0}px; height:${p.size * 2.0}px; border-width:4px; border-color:rgba(249,168,37,0.2);"></div>
        <div class="planet-detail-ball" style="width:${p.size * 1.3}px; height:${p.size * 1.3}px; background:${p.gradient}; box-shadow: 0 0 30px 8px ${p.glow};"></div>
      </div>
    `;
  } else if (p.id === "sol") {
    visual.innerHTML = `<div class="planet-detail-ball" style="width:${p.size}px; height:${p.size}px; background:${p.gradient}; box-shadow: 0 0 50px 15px ${p.glow}, 0 0 100px 30px rgba(255,215,0,0.15); animation: sun-pulse 3s ease-in-out infinite;"></div>`;
  } else {
    visual.innerHTML = `<div class="planet-detail-ball" style="width:${p.size * 1.3}px; height:${p.size * 1.3}px; background:${p.gradient}; box-shadow: 0 0 30px 8px ${p.glow};"></div>`;
  }

  // Info
  document.getElementById("detailName").textContent = p.name;
  document.getElementById("detailDesc").textContent = p.desc;

  const statsEl = document.getElementById("detailStats");
  statsEl.innerHTML = p.stats
    .map(
      (s) => `
    <div class="detail-stat">
      <div class="detail-stat-label">${s.label}</div>
      <div class="detail-stat-value">${s.value}</div>
    </div>
  `,
    )
    .join("");
}

(function initPlanets() {
  const selector = document.getElementById("planetSelector");
  PLANETS.forEach((p) => {
    const tab = document.createElement("button");
    tab.className = "planet-tab";
    tab.dataset.id = p.id;
    tab.innerHTML = `
      <div class="planet-tab-dot" style="background:${p.gradient}; box-shadow:0 0 6px 1px ${p.glow};"></div>
      ${p.shortName.toUpperCase()}
    `;
    tab.addEventListener("click", () => selectPlanet(p.id));
    selector.appendChild(tab);
  });

  selectPlanet("sol");
})();

(function initCuriosities() {
  const grid = document.getElementById("curiosityGrid");
  PLANETS.forEach((p) => {
    const card = document.createElement("div");
    card.className = "curiosity-card";
    card.innerHTML = `
      <div class="curiosity-card-header">
        <div class="curiosity-planet-dot" style="background:${p.gradient}; box-shadow:0 0 6px 1px ${p.glow};"></div>
        <span class="curiosity-planet-name">${p.shortName.toUpperCase()}</span>
        <span class="curiosity-toggle">▼</span>
      </div>
      <div class="curiosity-question">${p.curiosity}</div>
      <div class="curiosity-answer">${p.curiosityAnswer}</div>
    `;
    card.addEventListener("click", () => card.classList.toggle("open"));
    grid.appendChild(card);
  });
})();

(function initQuiz() {
  let current = 0;
  let score = 0;
  let answered = false;

  function render() {
    const container = document.getElementById("quizContainer");

    if (current >= QUIZ_QUESTIONS.length) {
      renderResult(container);
      return;
    }

    const q = QUIZ_QUESTIONS[current];
    container.innerHTML = `
      <div class="quiz-progress-bar">
        ${QUIZ_QUESTIONS.map((_, i) => `<div class="quiz-seg ${i < current ? "done" : i === current ? "current" : ""}"></div>`).join("")}
      </div>
      <div class="quiz-question-text">Pregunta ${current + 1} de ${QUIZ_QUESTIONS.length}: ${q.q}</div>
      <div class="quiz-options" id="quizOpts">
        ${q.opts.map((o, i) => `<button class="quiz-opt" data-i="${i}">${o}</button>`).join("")}
      </div>
      <div class="quiz-feedback" id="quizFeedback"></div>
      <button class="quiz-next-btn" id="quizNext" style="display:none;">
        ${current < QUIZ_QUESTIONS.length - 1 ? "Siguiente pregunta →" : "Ver resultado →"}
      </button>
    `;

    answered = false;

    document.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;

        const chosen = parseInt(btn.dataset.i);
        const isCorrect = chosen === q.correct;

        if (isCorrect) score++;

        document.querySelectorAll(".quiz-opt").forEach((b, i) => {
          b.classList.add("disabled");
          if (i === q.correct) b.classList.add("correct");
          else if (i === chosen && !isCorrect) b.classList.add("wrong");
        });

        const fb = document.getElementById("quizFeedback");
        fb.textContent = isCorrect
          ? "¡Correcto! 🎉"
          : `Incorrecto. La respuesta era: ${q.opts[q.correct]}`;
        fb.style.color = isCorrect ? "#7dffad" : "#ff9b9a";

        document.getElementById("quizNext").style.display = "inline-block";
      });
    });

    document.getElementById("quizNext").addEventListener("click", () => {
      current++;
      render();
    });
  }

  function renderResult(container) {
    let sunClass, sunFace, title, text;

    if (score === QUIZ_QUESTIONS.length) {
      sunClass = "result-happy";
      sunFace = "😄";
      title = "¡Excelente, explorador espacial!";
      text = `Respondiste las ${QUIZ_QUESTIONS.length} preguntas correctamente. ¡Sos un verdadero experto del sistema solar! El universo te espera con muchos más secretos por descubrir.`;
    } else if (score === 0) {
      sunClass = "result-sad";
      sunFace = "😴";
      title = "El Sol está dormido...";
      text =
        "No acertaste ninguna esta vez, pero no te rindas. Volvé a leer sobre los planetas y animate a intentarlo de nuevo. ¡Aprender del espacio es una aventura!";
    } else {
      sunClass = "result-partial";
      sunFace = "🌤";
      title = "¡Vas bien, seguí explorando!";
      text = `Acertaste ${score} de ${QUIZ_QUESTIONS.length} preguntas. ¡Muy buen comienzo! Repasá un poco más y vas a poder responder todas correctamente la próxima vez.`;
    }

    container.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-result-sun ${sunClass}">${sunFace}</div>
        <div class="quiz-result-title">${title}</div>
        <div class="quiz-result-text">${text}</div>
        <button class="quiz-retry-btn" id="retryBtn">Jugar de nuevo ↺</button>
      </div>
    `;

    document.getElementById("retryBtn").addEventListener("click", () => {
      current = 0;
      score = 0;
      render();
    });
  }

  render();
})();

(function initFab() {
  const fab = document.getElementById("fabBtn");
  window.addEventListener("scroll", () => {
    fab.classList.toggle("visible", window.scrollY > 400);
  });
  fab.addEventListener("click", () => {
    document.getElementById("top").scrollIntoView({ behavior: "smooth" });
  });
})();
