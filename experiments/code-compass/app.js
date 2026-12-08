// The Programmer's Compass
//
// Coordinates:
//   x: -10 = Open World      ... +10 = Closed World
//   y: +10 = Behavior-first  ... -10 = Entity-first   (behavior is "up", like the image)
//
// Each question pushes one axis. `sign` is the direction "Strongly agree" pushes:
//   axis x: +1 = toward Closed, -1 = toward Open
//   axis y: +1 = toward Behavior, -1 = toward Entity
// 10 questions per axis, 5 keyed to each pole.

const QUESTIONS = [
  { axis: "x", sign: -1, text: "A system should continue working when it encounters data fields it doesn't recognize." },
  { axis: "y", sign: +1, text: "I prefer functions that transform data over objects that encapsulate behavior." },
  { axis: "y", sign: -1, text: "When I start a new design, I first sketch the key things in the domain and how they relate to each other." },
  { axis: "x", sign: +1, text: "A well-designed system should make invalid states impossible to represent." },
  { axis: "y", sign: -1, text: "The most natural way to model a domain is to identify its entities and assign responsibilities to them." },
  { axis: "x", sign: -1, text: "Backward compatibility matters more to me than maintaining a perfectly consistent model." },
  { axis: "y", sign: +1, text: "I find pipelines of small, composable functions easier to reason about than networks of collaborating objects." },
  { axis: "x", sign: +1, text: "When adding a new case to a system, I want the compiler or tooling to identify every place that needs updating." },
  { axis: "y", sign: -1, text: "An object's identity and lifecycle are fundamental concepts that shouldn't be reduced to data transformations." },
  { axis: "x", sign: -1, text: "A good data representation should remain useful to consumers its original designer never anticipated." },
  { axis: "y", sign: +1, text: "I prefer to describe what happens to data rather than which object is responsible for doing it." },
  { axis: "x", sign: +1, text: "Explicit contracts are worth the cost of coordinating changes across components." },
  { axis: "y", sign: -1, text: "Objects communicating through messages are a more intuitive foundation for software than functions operating on values." },
  { axis: "x", sign: -1, text: "Extending an existing system should rarely require modifying its original data model." },
  { axis: "x", sign: +1, text: "I prefer domain-specific types that precisely describe valid data over generic structures with conventions." },
  { axis: "y", sign: +1, text: "Separating data from the operations performed on it usually produces clearer abstractions." },
  { axis: "x", sign: +1, text: "When a domain changes, I'd rather explicitly revise its model than accommodate new cases implicitly." },
  { axis: "y", sign: -1, text: "Encapsulation is more important than making data freely accessible to many different operations." },
  { axis: "x", sign: -1, text: "A protocol should be designed to tolerate extensions and unforeseen participants." },
  { axis: "y", sign: +1, text: "When designing software, I first think about the operations and transformations the system must perform." },
];

const CHOICES = [
  { v: -2, label: "Strongly disagree" },
  { v: -1, label: "Disagree" },
  { v: 0, label: "Neutral" },
  { v: 1, label: "Agree" },
  { v: 2, label: "Strongly agree" },
];

const QUADRANTS = {
  tl: { name: "Functional + Open World", archetype: "Clojure-style", motto: "Evolve behavior with flexible data", core: "Composable transformations over extensible data", tone: "#7cbf73" },
  tr: { name: "Functional + Closed World", archetype: "Haskell-style", motto: "Precise behavior with explicit types", core: "Precise functions over formally modeled data", tone: "#6f9fe6" },
  bl: { name: "Object-Oriented + Open World", archetype: "Smalltalk-style", motto: "Objects that adapt and grow", core: "Adaptable objects and message passing", tone: "#dbb94a" },
  br: { name: "Object-Oriented + Closed World", archetype: "Java-style", motto: "Explicit models with clear contracts", core: "Explicit domain models and object contracts", tone: "#9a86dc" },
};

// 4x4 grid. Rows: 0 = strongly behavior ... 3 = strongly entity.
// Cols: 0 = strongly open ... 3 = strongly closed.
// Each quadrant is split 2x2: the outer ring = stronger preferences, inner ring = milder.
const REGIONS = [
  [
    {
      name: "Immutable Map Maximalist", motto: "Just use immutable maps.",
      desc: "You see programs as transformations over plain, immutable values. Data accretes new keys instead of breaking old consumers, functions are small and generic, and design happens interactively at the REPL.",
      langs: ["Clojure", "Scheme", "Datalog"],
      paradigms: ["Functional", "Data-oriented"],
      concepts: ["Immutable values", "Open maps", "Accretion over breakage", "REPL-driven development", "Homoiconicity"],
      people: ["Rich Hickey", "Gerald Sussman", "Harold Abelson"],
    },
    {
      name: "Unix Pipe Zealot", motto: "Small tools, joined by pipes.",
      desc: "You like systems built from small stages that each do one thing and pass results along. Data flows through, each stage ignores what it doesn't care about, and new stages slot in without disturbing the rest.",
      langs: ["Elixir", "Unix shell", "awk", "jq"],
      paradigms: ["Functional", "Dataflow", "Stream processing"],
      concepts: ["Pipes and filters", "Text as a universal interface", "Streams", "Pattern matching", "Composition"],
      people: ["Doug McIlroy", "Ken Thompson", "José Valim"],
    },
    {
      name: "Illegal-State Exterminator", motto: "Make illegal states unrepresentable, then ship.",
      desc: "You model the domain with algebraic data types and let exhaustive pattern matching catch the cases you forgot, but you value getting things done over theoretical purity.",
      langs: ["OCaml", "F#", "Elm"],
      paradigms: ["Typed functional", "ML family"],
      concepts: ["Algebraic data types", "Exhaustive pattern matching", "Type inference", "Railway-oriented programming", "Parse, don't validate"],
      people: ["Xavier Leroy", "Don Syme", "Yaron Minsky", "Evan Czaplicki", "Scott Wlaschin"],
    },
    {
      name: "Static Types Absolutist", motto: "If it compiles, it works.",
      desc: "You want the type system to carry as much of the specification as possible. Effects are tracked, functions are pure, and the compiler is a collaborator that proves properties for you.",
      langs: ["Haskell", "Idris", "Agda", "Lean"],
      paradigms: ["Pure functional", "Dependently typed"],
      concepts: ["Purity", "Monads & effects", "Type classes", "Dependent types", "Curry–Howard correspondence"],
      people: ["Simon Peyton Jones", "Philip Wadler", "Edwin Brady", "Leonardo de Moura"],
    },
  ],
  [
    {
      name: "JSON Cowboy", motto: "If it parses as JSON, it's fine.",
      desc: "You reach for dictionaries, lists and first-class functions. Structure is a convention, not a contract, and code that tolerates surprises beats code that refuses them.",
      langs: ["JavaScript", "Python", "Lua"],
      paradigms: ["Dynamic", "Multi-paradigm", "Scripting"],
      concepts: ["Duck typing", "JSON", "Hash maps everywhere", "First-class functions", "Optional fields"],
      people: ["Douglas Crockford", "Guido van Rossum", "Roberto Ierusalimschy"],
    },
    {
      name: "Postel's Law Disciple", motto: "Be liberal in what you accept.",
      desc: "You think in terms of messages and formats crossing boundaries between independently evolving systems. You design for versioning, unknown fields and participants you'll never meet.",
      langs: ["Go", "HTTP / REST", "Protocol Buffers"],
      paradigms: ["Procedural", "Service-oriented"],
      concepts: ["Robustness principle", "Hypermedia", "Structural interfaces", "Schema evolution", "Ignore unknown fields"],
      people: ["Jon Postel", "Roy Fielding", "Rob Pike"],
    },
    {
      name: "Borrow Checker Believer", motto: "Sum types, traits and a strict compiler.",
      desc: "You like functional techniques backed by a strong, practical type system. Errors are values, enums are exhaustive, and the compiler points to every place a change ripples through.",
      langs: ["Rust", "Scala", "TypeScript (strict)"],
      paradigms: ["Multi-paradigm", "Typed functional", "Trait-based"],
      concepts: ["Sum types + match", "Traits / type classes", "Result over exceptions", "Ownership & borrowing", "Discriminated unions"],
      people: ["Graydon Hoare", "Martin Odersky", "Anders Hejlsberg"],
    },
    {
      name: "Spec-First Formalist", motto: "Write the spec before the code.",
      desc: "You believe correctness starts with a precise description of what the system must do. You reach for formal specs, invariants and model checkers before (or alongside) implementation.",
      langs: ["Standard ML", "TLA+", "Alloy", "Dafny"],
      paradigms: ["Formal methods", "Typed functional"],
      concepts: ["Invariants", "Model checking", "Refinement", "Total functions", "Formal specification"],
      people: ["Robin Milner", "Leslie Lamport", "Daniel Jackson", "K. Rustan M. Leino"],
    },
  ],
  [
    {
      name: "Monkey-Patch Sculptor", motto: "Clone it, then reshape it.",
      desc: "Objects are malleable clay: you add slots at runtime, delegate to prototypes and evolve things while they run. There is no class to update, just objects that grow.",
      langs: ["Self", "JavaScript (prototypes)", "Io"],
      paradigms: ["Prototype-based OO", "Live programming"],
      concepts: ["Prototypes", "Delegation", "Slots", "Live environments", "Runtime extension"],
      people: ["David Ungar", "Randall Smith", "Brendan Eich"],
    },
    {
      name: "Message-Passing Romantic", motto: "It's about the messages, not the objects.",
      desc: "You see software as a society of objects that send each other messages, with late binding so that receivers can interpret messages freely, even ones they've never seen.",
      langs: ["Smalltalk", "Ruby", "Objective-C"],
      paradigms: ["Message-passing OO", "Dynamic"],
      concepts: ["Late binding", "doesNotUnderstand / method_missing", "Open classes", "Polymorphism over conditionals", "Tell, don't ask"],
      people: ["Alan Kay", "Dan Ingalls", "Adele Goldberg", "Yukihiro Matsumoto", "Kent Beck"],
    },
    {
      name: "Ubiquitous Language Evangelist", motto: "Speak the ubiquitous language.",
      desc: "You build a rich model of the business domain with entities, value objects and clear boundaries, using modern type features (sealed hierarchies, records) to keep it honest.",
      langs: ["C#", "Kotlin", "Swift"],
      paradigms: ["Object-oriented with functional features"],
      concepts: ["Domain-Driven Design", "Value objects", "Bounded contexts", "Sealed hierarchies", "Aggregates"],
      people: ["Eric Evans", "Vaughn Vernon", "Chris Lattner", "Andrey Breslav"],
    },
    {
      name: "Contract Lawyer", motto: "Every routine has a precondition.",
      desc: "Each class is a formal promise: preconditions it requires, postconditions it guarantees, invariants it never breaks. Correctness is designed in, not tested in.",
      langs: ["Eiffel", "Ada", "SPARK"],
      paradigms: ["Design by Contract", "Class-based OO"],
      concepts: ["Pre/postconditions", "Class invariants", "Command–query separation", "Open–closed principle", "Static verification"],
      people: ["Bertrand Meyer", "Jean Ichbiah", "Tucker Taft"],
    },
  ],
  [
    {
      name: "Metaobject Mad Scientist", motto: "Change the language from inside the running system.",
      desc: "Everything is an object, including classes and the language itself. You live in a reflective, image-based world where you can inspect and redefine anything while it runs.",
      langs: ["Pharo / Squeak", "Common Lisp (CLOS)", "Newspeak"],
      paradigms: ["Reflective OO", "Image-based"],
      concepts: ["Meta-object protocol", "Reflection", "Live images", "Objects all the way down", "Hot redefinition"],
      people: ["Gregor Kiczales", "Gilad Bracha", "Stéphane Ducasse"],
    },
    {
      name: "Let-It-Crash Anarchist", motto: "Isolated processes that talk and fail independently.",
      desc: "Your entities are long-lived processes with their own identity, state and mailbox. They communicate only by messages, crash on their own and get restarted, and the system keeps running.",
      langs: ["Erlang", "Akka", "Orleans"],
      paradigms: ["Actor model", "Concurrent"],
      concepts: ["Actors", "Mailboxes", "Supervision trees", "Let it crash", "Hot code loading"],
      people: ["Carl Hewitt", "Joe Armstrong", "Robert Virding"],
    },
    {
      name: "Design Pattern Devotee", motto: "Program to an interface, not an implementation.",
      desc: "You design with class hierarchies, interfaces and well-known patterns. Responsibilities are explicitly assigned, dependencies are injected and the structure is visible in a diagram.",
      langs: ["Java", "C++", "C#"],
      paradigms: ["Class-based OO"],
      concepts: ["Design patterns", "SOLID", "Dependency injection", "Interfaces", "UML"],
      people: ["Gang of Four", "Grady Booch", "James Gosling", "Robert C. Martin"],
    },
    {
      name: "UML Cathedral Builder", motto: "The model is the system.",
      desc: "You want a complete, authoritative model of every entity and relationship. Schemas are normalized, constraints are declared and code is ideally generated from the model.",
      langs: ["UML + OCL", "SQL (DDL)", "Enterprise Java"],
      paradigms: ["Model-driven engineering", "Entity–relationship modeling"],
      concepts: ["ER modeling", "Normalized schemas", "Code generation", "Model-driven architecture", "Referential integrity"],
      people: ["Peter Chen", "James Rumbaugh", "Ivar Jacobson"],
    },
  ],
];

// ---------------------------------------------------------------------------

const $ = (id) => document.getElementById(id);
const screens = { intro: $("screen-intro"), quiz: $("screen-quiz"), results: $("screen-results") };

let answers = new Array(QUESTIONS.length).fill(null);
let current = 0;
let myCell = null;

function show(name) {
  for (const [k, el] of Object.entries(screens)) el.hidden = k !== name;
  window.scrollTo({ top: 0 });
}

// --- quiz -----------------------------------------------------------------

function renderQuestion() {
  const q = QUESTIONS[current];
  const n = QUESTIONS.length;
  $("progress-label").textContent = `${current + 1} / ${n}`;
  $("progress-bar").style.width = `${(answers.filter((a) => a !== null).length / n) * 100}%`;
  $("q-num").textContent = `Statement ${current + 1}`;
  $("q-text").textContent = q.text;
  $("btn-back").disabled = current === 0;

  const box = $("answers");
  box.innerHTML = "";
  CHOICES.forEach((c, i) => {
    const b = document.createElement("button");
    b.className = "answer" + (answers[current] === c.v ? " selected" : "");
    b.dataset.v = c.v;
    b.innerHTML = `<span class="pip"></span><span class="lbl">${c.label}</span><span class="key">${i + 1}</span>`;
    b.addEventListener("click", () => answer(c.v));
    box.appendChild(b);
  });

  // restart the card animation
  const card = document.querySelector(".question-card");
  card.style.animation = "none";
  void card.offsetWidth;
  card.style.animation = "";
}

function answer(v) {
  answers[current] = v;
  // brief visual confirmation before advancing
  [...$("answers").children].forEach((b) => b.classList.toggle("selected", Number(b.dataset.v) === v));
  setTimeout(() => {
    if (current < QUESTIONS.length - 1) {
      current++;
      renderQuestion();
    } else {
      finish();
    }
  }, 160);
}

function back() {
  if (current > 0) {
    current--;
    renderQuestion();
  }
}

function startQuiz() {
  answers = new Array(QUESTIONS.length).fill(null);
  current = 0;
  history.replaceState(null, "", location.pathname + location.search);
  show("quiz");
  renderQuestion();
}

// --- scoring --------------------------------------------------------------

function score(ans) {
  let x = 0, y = 0;
  QUESTIONS.forEach((q, i) => {
    const v = (ans[i] ?? 0) * q.sign;
    if (q.axis === "x") x += v; else y += v;
  });
  // each axis: 10 questions * ±2 = ±20 -> normalize to ±10
  const perAxis = (axis) => QUESTIONS.filter((q) => q.axis === axis).length * 2;
  return { x: (x / perAxis("x")) * 10, y: (y / perAxis("y")) * 10 };
}

function cellFor(x, y) {
  const clamp = (v) => Math.max(0, Math.min(3, v));
  const col = clamp(Math.floor((x + 10) / 5));
  const row = clamp(Math.floor((10 - y) / 5));
  return { row, col };
}

const quadrantOf = (row, col) => (row < 2 ? "t" : "b") + (col < 2 ? "l" : "r");
const isOuter = (row, col) => row === 0 || row === 3 || col === 0 || col === 3;

function strength(v) {
  const a = Math.abs(v);
  if (a < 1.5) return "balanced";
  if (a < 4) return "mildly";
  if (a < 7) return "clearly";
  return "strongly";
}

function describe(x, y) {
  const xs = strength(x), ys = strength(y);
  const xPart = xs === "balanced" ? "balanced between open and closed world" : `${xs} ${x < 0 ? "open-world" : "closed-world"}`;
  const yPart = ys === "balanced" ? "balanced between behavior and entities" : `${ys} ${y > 0 ? "behavior-first" : "entity-first"}`;
  return `You are ${xPart} and ${yPart}.`;
}

// --- results --------------------------------------------------------------

function buildPlane() {
  const plane = $("plane");
  plane.querySelectorAll(".cell").forEach((c) => c.remove());
  const dot = $("dot");
  REGIONS.forEach((row, r) =>
    row.forEach((reg, c) => {
      const b = document.createElement("button");
      const q = quadrantOf(r, c);
      b.className = `cell q-${q}` + (isOuter(r, c) ? " outer" : "");
      b.dataset.row = r;
      b.dataset.col = c;
      b.innerHTML = `<span>${reg.name}</span><span class="cell-lang">${reg.langs[0]}</span>`;
      b.title = `${reg.name}: ${reg.motto}`;
      b.addEventListener("click", () => showDetail(r, c));
      plane.insertBefore(b, dot);
    })
  );
}

function chips(items, cls = "") {
  return `<div class="chips">${items.map((i) => `<span class="chip ${cls}">${i}</span>`).join("")}</div>`;
}

function showDetail(r, c) {
  const reg = REGIONS[r][c];
  const quad = QUADRANTS[quadrantOf(r, c)];
  const mine = myCell && myCell.row === r && myCell.col === c;
  const d = $("detail");
  d.style.setProperty("--tone", quad.tone);
  d.innerHTML = `
    <p class="eyebrow">${quad.name} · ${quad.archetype} · ${isOuter(r, c) ? "strong" : "mild"}</p>
    <h2>${reg.name}${mine ? '<span class="you-badge">YOU</span>' : ""}</h2>
    <p class="motto">“${reg.motto}”</p>
    <p>${reg.desc}</p>
    <h3>Languages &amp; tools</h3>${chips(reg.langs, "lang")}
    <h3>Paradigms</h3>${chips(reg.paradigms)}
    <h3>Concepts</h3>${chips(reg.concepts)}
    <h3>People</h3>${chips(reg.people)}
    ${mine ? "" : '<button class="btn back-to-mine">← Back to my region</button>'}
  `;
  const btn = d.querySelector(".back-to-mine");
  if (btn) btn.addEventListener("click", () => showDetail(myCell.row, myCell.col));
  document.querySelectorAll(".cell").forEach((el) =>
    el.classList.toggle("active", Number(el.dataset.row) === r && Number(el.dataset.col) === c)
  );
}

function finish() {
  history.replaceState(null, "", "#r=" + answers.map((a) => a + 3).join(""));
  showResults();
}

function showResults() {
  const { x, y } = score(answers);
  myCell = cellFor(x, y);
  const reg = REGIONS[myCell.row][myCell.col];
  const quad = QUADRANTS[quadrantOf(myCell.row, myCell.col)];
  const nearCenter = Math.abs(x) < 1.5 && Math.abs(y) < 1.5;

  const title = nearCenter ? `Pragmatic Centrist (leaning ${reg.name})` : reg.name;
  lastResult = { x, y, title, reg, quad, row: myCell.row, col: myCell.col };
  $("r-title").textContent = title;
  $("r-summary").textContent =
    `${describe(x, y)} That places you in the ${quad.name} quadrant (${quad.archetype}: ${quad.core.toLowerCase()}).` +
    (nearCenter ? " You sit close to the center, so you probably switch styles depending on the problem." : "");

  show("results");
  buildPlane();
  showDetail(myCell.row, myCell.col);

  const dot = $("dot");
  const sx = $("s-x"), sy = $("s-y");
  // start in the center, then animate to the final position
  dot.style.left = "50%"; dot.style.top = "50%";
  sx.style.left = "50%"; sy.style.left = "50%";
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      dot.style.left = `${((x + 10) / 20) * 100}%`;
      dot.style.top = `${((10 - y) / 20) * 100}%`;
      sx.style.left = `${((x + 10) / 20) * 100}%`;
      sy.style.left = `${((10 - y) / 20) * 100}%`; // left = behavior, right = entity
    })
  );
  const fmt = (v) => (v > 0 ? "+" : "") + v.toFixed(1);
  $("s-x-val").textContent = fmt(x);
  $("s-y-val").textContent = fmt(-y);
  $("s-x-val").title = "−10 = fully open, +10 = fully closed";
  $("s-y-val").title = "−10 = fully behavior-first, +10 = fully entity-first";

  renderReview();
}

function renderReview() {
  const labels = Object.fromEntries(CHOICES.map((c) => [c.v, c.label]));
  const pole = (q) => (q.axis === "x" ? (q.sign > 0 ? "Closed" : "Open") : q.sign > 0 ? "Behavior" : "Entity");
  $("review").innerHTML =
    "<ol>" +
    QUESTIONS.map(
      (q, i) =>
        `<li>${q.text} <span class="ans">— ${labels[answers[i] ?? 0]}</span> <span class="axis">(agree → ${pole(q)})</span></li>`
    ).join("") +
    "</ol>";
}

// --- wiring ---------------------------------------------------------------

$("btn-start").addEventListener("click", startQuiz);
$("btn-back").addEventListener("click", back);
$("btn-quit").addEventListener("click", () => {
  history.replaceState(null, "", location.pathname + location.search);
  show("intro");
});
$("btn-restart").addEventListener("click", startQuiz);
$("btn-review").addEventListener("click", () => {
  const r = $("review");
  r.hidden = !r.hidden;
  $("btn-review").textContent = r.hidden ? "Review my answers" : "Hide my answers";
});
// --- sharing --------------------------------------------------------------
//
// GitHub Pages is static, so there is no server to render a per-result preview
// image. Instead we:
//   1. encode the answers in the URL hash, so the link reproduces the result,
//   2. render a result card on a <canvas> the user can download / copy / attach,
//   3. use the Web Share API (with the image file) where available (mobile),
//   4. fall back to plain "intent" links for the usual social networks.

let lastResult = null;
let shareBlob = null;

const shareUrl = () => location.href;
// "a" vs "an" ("a Unix Pipe Zealot", "an Immutable Map Maximalist")
const article = (t) => (/^[AEIO]/i.test(t) ? "an" : "a");
const shareText = () => {
  const r = lastResult;
  return `I'm ${article(r.title)} "${r.title}" on The Programmer's Compass (${describe(r.x, r.y).replace(/^You are /, "").replace(/\.$/, "")}). Where do you land?`;
};

function flash(btn, msg) {
  const old = btn.dataset.label || (btn.dataset.label = btn.textContent);
  btn.textContent = msg;
  clearTimeout(btn._t);
  btn._t = setTimeout(() => (btn.textContent = old), 1800);
}

function wrapLines(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

const CELL_COLORS = {
  tl: ["#cfe8ca", "#dcefd8", "#2f6b2a"],
  tr: ["#c9def8", "#d7e7fb", "#24518f"],
  bl: ["#f6e6b3", "#faefcb", "#7a5c10"],
  br: ["#dcd3f3", "#e6e0f7", "#4d3c8f"],
};

function renderShareCanvas(r) {
  const W = 1200, H = 630, S = 2; // drawn at 2x for crisp output
  const cv = document.createElement("canvas");
  cv.width = W * S;
  cv.height = H * S;
  const ctx = cv.getContext("2d");
  ctx.scale(S, S);
  const font = (w, px, style = "") => `${style} ${w} ${px}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;

  ctx.fillStyle = "#fafafa";
  ctx.fillRect(0, 0, W, H);

  // --- grid
  const gx = 75, gy = 60, size = 510, cs = size / 4;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(gx, gy, size, size, 6);
  ctx.clip();
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const q = quadrantOf(row, col);
      const [outerBg, innerBg, ink] = CELL_COLORS[q];
      const cx = gx + col * cs, cy = gy + row * cs;
      ctx.fillStyle = isOuter(row, col) ? outerBg : innerBg;
      ctx.fillRect(cx, cy, cs, cs);
      const reg = REGIONS[row][col];
      ctx.fillStyle = ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = font(700, 13);
      const lines = wrapLines(ctx, reg.name, cs - 14);
      const lh = 15;
      const top = cy + cs / 2 - ((lines.length + 1) * lh) / 2 + lh / 2;
      lines.forEach((l, i) => ctx.fillText(l, cx + cs / 2, top + i * lh));
      ctx.globalAlpha = 0.7;
      ctx.font = font(400, 11.5);
      ctx.fillText(reg.langs[0], cx + cs / 2, top + lines.length * lh + 2);
      ctx.globalAlpha = 1;
    }
  }
  // highlight own cell
  ctx.strokeStyle = CELL_COLORS[quadrantOf(r.row, r.col)][2];
  ctx.lineWidth = 4;
  ctx.strokeRect(gx + r.col * cs + 2, gy + r.row * cs + 2, cs - 4, cs - 4);
  ctx.restore();

  // axes
  ctx.fillStyle = "#2b2b3a";
  ctx.fillRect(gx + size / 2 - 1, gy, 2, size);
  ctx.fillRect(gx, gy + size / 2 - 1, size, 2);

  // axis labels
  ctx.fillStyle = "#1d1d1f";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = font(700, 14);
  ctx.fillText("BEHAVIOR-CENTRIC", gx + size / 2, gy - 16);
  ctx.textBaseline = "top";
  ctx.fillText("ENTITY-CENTRIC", gx + size / 2, gy + size + 14);
  ctx.textBaseline = "middle";
  ctx.save();
  ctx.translate(gx - 26, gy + size / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText("OPEN WORLD", 0, 0);
  ctx.restore();
  ctx.save();
  ctx.translate(gx + size + 26, gy + size / 2);
  ctx.rotate(Math.PI / 2);
  ctx.fillText("CLOSED WORLD", 0, 0);
  ctx.restore();

  // dot
  const dx = gx + ((r.x + 10) / 20) * size, dy = gy + ((10 - r.y) / 20) * size;
  ctx.shadowColor = "rgba(0,0,0,.35)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;
  ctx.beginPath();
  ctx.arc(dx, dy, 14, 0, Math.PI * 2);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.beginPath();
  ctx.arc(dx, dy, 10, 0, Math.PI * 2);
  ctx.fillStyle = "#e0393e";
  ctx.fill();

  // --- text column
  const tx = 660, tw = W - tx - 60;
  let ty = 78;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#5b5b66";
  ctx.font = font(700, 15);
  ctx.fillText("THE PROGRAMMER'S COMPASS", tx, ty);

  ty += 50;
  ctx.font = font(400, 22);
  ctx.fillText(`I'm ${article(r.title)}`, tx, ty);

  ctx.fillStyle = "#1d1d1f";
  let titleSize = 50;
  ctx.font = font(800, titleSize);
  let tl = wrapLines(ctx, r.title, tw);
  while (tl.length > 3 && titleSize > 30) {
    titleSize -= 4;
    ctx.font = font(800, titleSize);
    tl = wrapLines(ctx, r.title, tw);
  }
  ty += 12;
  tl.forEach((l) => {
    ty += titleSize * 1.08;
    ctx.fillText(l, tx, ty);
  });

  ty += 38;
  ctx.fillStyle = "#5b5b66";
  ctx.font = font(400, 21, "italic");
  wrapLines(ctx, `“${r.reg.motto}”`, tw).forEach((l) => {
    ctx.fillText(l, tx, ty);
    ty += 28;
  });

  ty += 8;
  ctx.fillStyle = r.quad.tone;
  ctx.fillRect(tx, ty - 15, 6, 20);
  ctx.fillStyle = "#1d1d1f";
  ctx.font = font(600, 17);
  ctx.fillText(`${r.quad.name} · ${r.quad.archetype}`, tx + 16, ty);

  // score bars
  const bar = (y, left, right, v) => {
    ctx.fillStyle = "#5b5b66";
    ctx.font = font(400, 14);
    ctx.textAlign = "left";
    ctx.fillText(left, tx, y);
    ctx.textAlign = "right";
    ctx.fillText(right, tx + tw, y);
    ctx.textAlign = "left";
    const by = y + 12;
    const g = ctx.createLinearGradient(tx, 0, tx + tw, 0);
    g.addColorStop(0, "#cfe8ca"); g.addColorStop(0.5, "#eeeeee"); g.addColorStop(1, "#dcd3f3");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(tx, by, tw, 10, 5);
    ctx.fill();
    ctx.fillStyle = "#b9b9c4";
    ctx.fillRect(tx + tw / 2 - 1, by - 3, 2, 16);
    const mx = tx + ((v + 10) / 20) * tw;
    ctx.beginPath();
    ctx.arc(mx, by + 5, 9, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mx, by + 5, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = "#e0393e";
    ctx.fill();
  };
  ty += 44;
  bar(ty, "Open World", "Closed World", r.x);
  ty += 52;
  bar(ty, "Behavior-first", "Entity-first", -r.y);

  // kindred languages & people, as much as fits above the footer
  const kv = (label, items) => {
    ty += 34;
    if (ty > H - 90) return;
    ctx.fillStyle = "#5b5b66";
    ctx.font = font(700, 12);
    ctx.fillText(label, tx, ty);
    ctx.fillStyle = "#1d1d1f";
    ctx.font = font(500, 16);
    const line = wrapLines(ctx, items.join(" · "), tw)[0];
    ty += 22;
    ctx.fillText(line, tx, ty);
  };
  ty += 8;
  kv("KINDRED LANGUAGES", r.reg.langs);
  kv("KINDRED SPIRITS", r.reg.people);

  // footer
  ctx.fillStyle = "#5b5b66";
  ctx.font = font(400, 15);
  ctx.fillText("Where do you land?  " + (location.host + location.pathname).replace(/index\.html$/, ""), tx, H - 52);

  return cv;
}

function socialLinks() {
  const u = encodeURIComponent(shareUrl());
  const t = encodeURIComponent(shareText());
  const tu = encodeURIComponent(shareText() + " " + shareUrl());
  return [
    ["Bluesky", `https://bsky.app/intent/compose?text=${tu}`],
    ["X / Twitter", `https://x.com/intent/post?text=${t}&url=${u}`],
    ["Mastodon", `https://mastodonshare.com/?text=${t}&url=${u}`],
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ["Reddit", `https://www.reddit.com/submit?url=${u}&title=${t}`],
  ];
}

function openShare() {
  if (!lastResult) return;
  const cv = renderShareCanvas(lastResult);
  const img = $("share-preview");
  img.src = cv.toDataURL("image/png");
  shareBlob = null;
  cv.toBlob((b) => (shareBlob = b), "image/png");

  $("share-text").value = shareText() + "\n" + shareUrl();
  $("share-links").innerHTML = socialLinks()
    .map(([n, href]) => `<a class="btn" href="${href}" target="_blank" rel="noopener">${n}</a>`)
    .join("");

  // native share sheet only where files can be shared (mostly mobile)
  const testFile = new File([""], "x.png", { type: "image/png" });
  $("btn-native-share").hidden = !(navigator.canShare && navigator.canShare({ files: [testFile] }));
  $("btn-copy-img").hidden = !(window.ClipboardItem && navigator.clipboard?.write);

  $("share-dialog").showModal();
}

const fileName = () =>
  "programmers-compass-" + lastResult.reg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".png";

$("btn-share").addEventListener("click", openShare);
$("btn-share-close").addEventListener("click", () => $("share-dialog").close());
$("share-dialog").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) e.currentTarget.close(); // click on backdrop
});

$("btn-download").addEventListener("click", () => {
  const a = document.createElement("a");
  a.href = $("share-preview").src;
  a.download = fileName();
  a.click();
});

$("btn-copy-img").addEventListener("click", async (e) => {
  try {
    await navigator.clipboard.write([new ClipboardItem({ "image/png": shareBlob })]);
    flash(e.currentTarget, "Image copied!");
  } catch {
    flash(e.currentTarget, "Couldn't copy, use Download");
  }
});

$("btn-copy-link").addEventListener("click", async (e) => {
  try {
    await navigator.clipboard.writeText(shareUrl());
    flash(e.currentTarget, "Link copied!");
  } catch {
    flash(e.currentTarget, "Copy it from the address bar");
  }
});

$("btn-copy-text").addEventListener("click", async (e) => {
  try {
    await navigator.clipboard.writeText($("share-text").value);
    flash(e.currentTarget, "Copied!");
  } catch {
    $("share-text").select();
  }
});

$("btn-native-share").addEventListener("click", async () => {
  const data = { title: "The Programmer's Compass", text: shareText(), url: shareUrl() };
  if (shareBlob) data.files = [new File([shareBlob], fileName(), { type: "image/png" })];
  try {
    await navigator.share(data);
  } catch {
    /* user cancelled */
  }
});

document.addEventListener("keydown", (e) => {
  if (screens.quiz.hidden || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key >= "1" && e.key <= "5") answer(CHOICES[Number(e.key) - 1].v);
  else if (e.key === "ArrowLeft" || e.key === "Backspace") back();
});

// Load a shared result from the URL: #r=<20 digits 1..5>
function loadFromHash() {
  const m = location.hash.match(/^#r=([1-5]+)$/);
  if (m && m[1].length === QUESTIONS.length) {
    answers = [...m[1]].map((d) => Number(d) - 3);
    showResults();
    return true;
  }
  return false;
}

if (!loadFromHash()) show("intro");
window.addEventListener("hashchange", loadFromHash);
