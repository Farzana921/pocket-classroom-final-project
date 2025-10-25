
// ---------- DOM helpers ----------
const $ = (id) => document.getElementById(id);
const navLinks = document.querySelectorAll("[data-link]");

// ---------- Global state ----------
let currentUser = JSON.parse(localStorage.getItem("pocketUser")) || null;
let capsules = JSON.parse(localStorage.getItem("pocketCapsules")) || [];

// ---------- Section router ----------
function showSection(id) {
  document.querySelectorAll(".page-section").forEach(sec => sec.classList.add("hidden"));
  const el = $(id);
  if (el) el.classList.remove("hidden");
  window.scrollTo(0, 0);
}

// Enforce auth for page navigation
const restrictedSections = ["home", "learn", "library", "quiz", "profile"];
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = link.getAttribute("href").substring(1);
    if (!currentUser && restrictedSections.includes(target)) {
      alert("🚫 Please register or log in before accessing this section.");
      showSection("login");
      return;
    }
    document.querySelectorAll(".page-section").forEach(sec => sec.classList.add("hidden"));
    $(target).classList.remove("hidden");
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
    window.scrollTo(0, 0);
  });
});

// If the URL hash changes manually, still enforce auth
window.addEventListener("hashchange", () => {
  const target = (location.hash || "#login").substring(1);
  if (!currentUser && restrictedSections.includes(target)) {
    showSection("login");
  } else {
    showSection(target);
  }
});

// ---------- Hamburger toggle ----------
$("hamburger")?.addEventListener("click", () => $("nav-links").classList.toggle("show"));

// ---------- Auth ----------
const loginForm = $("login-form");
const registerForm = $("register-form");
const logoutBtn = $("logout-btn");

function updateGreeting() {
  if (currentUser) {
    $("nav-greeting").textContent = `Good afternoon, ${currentUser.name}`;
    $("home-name").textContent = currentUser.name;
  } else {
    $("nav-greeting").textContent = "";
  }
}

loginForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("login-email").value;
  const pass = $("login-pass").value;
  const saved = JSON.parse(localStorage.getItem("pocketUser"));
  if (saved && saved.email === email && saved.pass === pass) {
    currentUser = saved;
    updateGreeting();
    showSection("home");
  } else {
    alert("Invalid credentials or user not registered.");
  }
});

registerForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = {
    name: $("reg-name").value,
    teacher: $("reg-teacher").value,
    email: $("reg-email").value,
    pass: $("reg-pass").value,
    courses: Array.from(($("courses") || $("reg-course")).selectedOptions || []).map(o => o.value)
  };
  localStorage.setItem("pocketUser", JSON.stringify(user));
  alert("Registration complete! You can now log in.");
  showSection("login");
});

logoutBtn?.addEventListener("click", () => {
  if (confirm("Are you sure you want to log out?")) {
    currentUser = null;
    localStorage.removeItem("pocketUser");
    // keep capsules local to device; do not remove unless you want to clear library too
    localStorage.removeItem("profileImage");
    updateGreeting();
    showSection("login");
    alert("You have been logged out successfully.");
  }
});

// ---------- Courses ("Learning Packages") ----------
const courses = [
  { title: "HTML Fundamentals", category: "Frontend", desc: "Semantic tags, structure, accessibility basics.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", link: "https://www.freecodecamp.org/learn/responsive-web-design/" },
  { title: "CSS Styling", category: "Frontend", desc: "Layouts, flex/grid, responsive design.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", link: "https://www.freecodecamp.org/learn/responsive-web-design/" },
  { title: "JavaScript Basics", category: "Programming", desc: "DOM, events, arrays, and functions.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", link: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/" },
  { title: "React Fundamentals", category: "Frontend", desc: "Components, props, state, and hooks.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", link: "https://www.coursera.org/learn/react-basics" },
  { title: "Node.js & Express", category: "Backend", desc: "Server-side programming and APIs.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", link: "https://www.coursera.org/learn/server-side-nodejs" },
  { title: "Python Essentials", category: "Programming", desc: "Data types, loops, and functions in Python.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", link: "https://www.coursera.org/learn/python" },
  { title: "Git & GitHub", category: "Tools", desc: "Version control, branching, collaboration workflow.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", link: "https://www.freecodecamp.org/news/git-and-github-for-beginners/" },
  { title: "APIs & JSON", category: "Programming", desc: "Working with RESTful APIs and JSON data in JS.", icon: "https://cdn-icons-png.flaticon.com/512/888/888859.png", link: "https://www.coursera.org/learn/apis" },
  { title: "Bootstrap & UI Design", category: "Frontend", desc: "Responsive design with Bootstrap components.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", link: "https://getbootstrap.com/docs/5.0/getting-started/introduction/" },
  { title: "Next.js & Fullstack", category: "Frontend", desc: "Server-side rendering, routing, API routes.", icon: "https://cdn.worldvectorlogo.com/logos/nextjs-2.svg", link: "https://nextjs.org/learn" },
  { title: "Database Basics", category: "Backend", desc: "SQL, schemas, and data management.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", link: "https://www.freecodecamp.org/learn/relational-database/" },
  { title: "Cloud Fundamentals", category: "Cloud", desc: "Learn AWS, Azure, and Google Cloud basics.", icon: "https://cdn-icons-png.flaticon.com/512/873/873120.png", link: "https://www.coursera.org/learn/aws-cloud-practitioner-essentials" },
  { title: "UX/UI Design Principles", category: "Design", desc: "Visual hierarchy, color, and usability.", icon: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png", link: "https://www.coursera.org/learn/ux-design-fundamentals" },
  { title: "Data Analysis with Python", category: "Data", desc: "NumPy, Pandas, and Matplotlib basics.", icon: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png", link: "https://www.coursera.org/learn/data-analysis-with-python" },
  { title: "AI for Beginners", category: "AI", desc: "Intro to artificial intelligence concepts.", icon: "https://cdn-icons-png.flaticon.com/512/10307/10307635.png", link: "https://www.coursera.org/learn/ai-for-everyone" }
];

function renderCourses(list) {
  const grid = $("course-grid");
  if (!grid) return;
  grid.innerHTML = `
    <h2>Learning Packages</h2>
    <p class="muted center">Curated lessons to boost your developer skills.</p>
    ${list.map(c => `
      <div class="course-card">
        <img src="${c.icon}" alt="${c.title} icon">
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
        <div class="card-actions">
          <a href="${c.link}" target="_blank" class="btn primary small">Open</a>
        </div>
      </div>
    `).join("")}
    <div style="text-align:center;margin-top:20px;">
      <a href="https://www.coursera.org/browse" target="_blank" class="btn ghost large">View All on Coursera →</a>
    </div>
  `;
}

// ---------- Profile (toast only) ----------
$("profile-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  $("saved-message").style.display = "block";
  setTimeout(() => $("saved-message").style.display = "none", 2000);
});

// ---------- Quiz ----------
const quizData = [
  { question: "Which CSS property changes text color?", options: ["font-style", "color", "text-color", "font-color"], answer: "color" },
  { question: "Which HTML tag is used for the largest heading?", options: ["<heading>", "<h6>", "<head>", "<h1>"], answer: "<h1>" },
  { question: "What does JS stand for?", options: ["JavaStyle", "JavaScript", "JustScript", "JungleScript"], answer: "JavaScript" }
];
let currentQuiz = 0;
let score = 0;
const questionEl = $("question");
const optionsEl = $("options");
const nextBtn = $("next-btn");
const scoreEl = $("score");

function loadQuiz() {
  if (!questionEl || !optionsEl || !nextBtn || !scoreEl) return;
  const current = quizData[currentQuiz];
  questionEl.textContent = current.question;
   optionsEl.innerHTML = "";
  current.options.forEach(option => {
    const li = document.createElement("li");
    li.textContent = option;
    li.addEventListener("click", () => selectAnswer(li, current.answer));
    optionsEl.appendChild(li);
  });
   nextBtn.disabled = true;
  scoreEl.classList.add("hidden");
 }
function selectAnswer(selected, correctAnswer) {
  const allOptions = optionsEl.querySelectorAll("li");
  allOptions.forEach(opt => {
    opt.style.pointerEvents = "none";
    if (opt.textContent === correctAnswer) opt.classList.add("correct");
    else if (opt === selected) opt.classList.add("wrong");
   });
  if (selected.textContent === correctAnswer) score++;
  nextBtn.disabled = false;
}
nextBtn?.addEventListener("click", () => {
  currentQuiz++;
  if (currentQuiz < quizData.length) {
    loadQuiz();
  } else {
    showScore();
  }
});
 function showScore() {
  optionsEl.innerHTML = "";
  questionEl.textContent = "🎉 Quiz Completed!";
  scoreEl.textContent = `Your score: ${score} / ${quizData.length}`;
  scoreEl.classList.remove("hidden");
  nextBtn.textContent = "Restart";
  nextBtn.disabled = false;
  nextBtn.onclick = () => {
    currentQuiz = 0;
    score = 0;
    nextBtn.textContent = "Next";
    loadQuiz();
  };
}

// ---------- Library (Capsules + Flashcards) ----------
const capsuleList = $("capsule-list");
const capsuleDialog = $("capsule-dialog");
const capsuleForm = $("capsule-form");
const newCapsuleBtn = $("new-capsule");
const capName = $("cap-name");
const capSubject = $("cap-subject");
const capNotes = $("cap-notes");
const capIndex = $("cap-index");
const flashcardsDiv = $("flashcards");
const addFlashBtn = $("add-flash");

function persistCapsules() {
  localStorage.setItem("pocketCapsules", JSON.stringify(capsules));
}

function renderCapsules() {
  if (!capsuleList) return;
  if (!capsules.length) {
    capsuleList.innerHTML = `
      <div class="empty-state">
        <img src="https://cdn-icons-png.flaticon.com/512/6134/6134065.png" width="90" alt="No data">
        <p>No learning capsules yet. Create your first one.</p>
      </div>`;
    return;
  }
  capsuleList.innerHTML = capsules.map((c, i) => `
    <div class="capsule-card card">
      <h3>${c.name}</h3>
      <div class="cap-meta"><span class="badge">${c.subject}</span></div>
      <p>${c.notes}</p>
      <div class="card-actions">
        <button class="btn subtle small" onclick="editCapsule(${i})">Edit</button>
        <button class="btn ghost small" onclick="deleteCapsule(${i})">Delete</button>
      </div>
    </div>
  `).join("");
}

// New capsule
newCapsuleBtn?.addEventListener("click", () => {
  if (!currentUser) { alert("Please log in first."); return; }
  capIndex.value = -1;
  capsuleForm.reset();
  flashcardsDiv.innerHTML = "";
  $("capsule-dialog-title").textContent = "Create Capsule";
  capsuleDialog.showModal();
});

// Cancel button — robust close
$("cancel-cap")?.addEventListener("click", (e) => {
  e.preventDefault();
capsuleDialog.close();
});

// Add one flashcard input row
function addFlashcardRow({q = "", a = ""} = {}) {
  const cardDiv = document.createElement("div");
  cardDiv.className = "flashcard-field";
  cardDiv.innerHTML = `
    <input type="text" placeholder="Question..." class="flash-q" value="${q.replace(/"/g, "&quot;")}" required />
    <input type="text" placeholder="Answer..." class="flash-a" value="${a.replace(/"/g, "&quot;")}" required />
    <button type="button" class="btn ghost small remove-flash" aria-label="Remove flashcard">✖</button>
  `;
  cardDiv.querySelector(".remove-flash").addEventListener("click", () => cardDiv.remove());
  flashcardsDiv.appendChild(cardDiv);
}

// Add flashcard button
addFlashBtn?.addEventListener("click", () => addFlashcardRow());

// Edit capsule
window.editCapsule = (i) => {
  if (!currentUser) { alert("Please log in first."); return; }
  const c = capsules[i];
  capName.value = c.name;
  capSubject.value = c.subject;
  capNotes.value = c.notes;
  capIndex.value = i;
  flashcardsDiv.innerHTML = "";
  (c.flashcards || []).forEach(card => addFlashcardRow(card));
  $("capsule-dialog-title").textContent = "Edit Capsule";
  capsuleDialog.showModal();
};

// Delete capsule
window.deleteCapsule = (i) => {
  if (!currentUser) { alert("Please log in first."); return; }
  if (confirm("Delete this capsule?")) {
    capsules.splice(i, 1);
    persistCapsules();
    renderCapsules();
    alert("Capsule deleted successfully!");
  }
};

// Save capsule (create or update) + flashcards
capsuleForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser) { alert("Please log in first."); return; }

  const data = {
    name: capName.value.trim(),
    subject: capSubject.value.trim(),
    notes: capNotes.value.trim(),
    flashcards: Array.from(flashcardsDiv.querySelectorAll(".flashcard-field")).map(div => ({
      q: div.querySelector(".flash-q").value.trim(),
      a: div.querySelector(".flash-a").value.trim(),
    }))
  };

  const idx = parseInt(capIndex.value, 10);
  if (Number.isInteger(idx) && idx >= 0) {
    capsules[idx] = data;
  } else {
    capsules.push(data);
  }
  persistCapsules();
  capsuleDialog.close();
 renderCapsules();
});

// ---------- Resources filter ----------
const resourceFilter = $("resource-filter");
resourceFilter?.addEventListener("change", () => {
  const category = resourceFilter.value;
  document.querySelectorAll(".resource-card").forEach(card => {
    const match = !category || card.dataset.category === category;
    card.style.display = match ? "block" : "none";
  });
});

// ---------- Profile photo upload ----------
const uploadBtn = $("upload-btn");
const uploadInput = $("upload-photo");
const profileImg = $("profile-img");

if (uploadBtn && uploadInput && profileImg) {
  uploadBtn.addEventListener("click", () => uploadInput.click());
  uploadInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
   if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      profileImg.src = e.target.result;
      localStorage.setItem("profileImage", e.target.result);
    };
    reader.readAsDataURL(file);
 });
  const savedPhoto = localStorage.getItem("profileImage");
  if (savedPhoto) profileImg.src = savedPhoto;
}

// ---------- App init ----------
window.addEventListener("DOMContentLoaded", () => {
  // Always render course cards
  renderCourses(courses);

  // Quiz init
  loadQuiz?.();

  // Year in footer
  $("year").textContent = new Date().getFullYear();

  // Auth gate on load
  if (!currentUser) {
    showSection("login");
  } else {
    updateGreeting();
    showSection("home");
  }

  // Initial library render
  renderCapsules();
});
// ---------- Extra Features (added safely below your code) ----------

// 🌙 Dark Mode Toggle
const darkToggle = document.createElement("button");
darkToggle.textContent = "🌙 Dark Mode";
darkToggle.className = "btn ghost small";
darkToggle.style.position = "fixed";
darkToggle.style.bottom = "20px";
darkToggle.style.right = "20px";
darkToggle.style.zIndex = "1000";
document.body.appendChild(darkToggle);

darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  darkToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("pocketTheme", isDark ? "dark" : "light");
});

// restore saved theme
window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("pocketTheme") === "dark") {
    document.body.classList.add("dark-mode");
    darkToggle.textContent = "☀️ Light Mode";
  }
});

// CSS for dark mode
const darkStyle = document.createElement("style");
darkStyle.textContent = `
  body.dark-mode {
    background-color: #1a1a1a;
    color: #f4f4f4;
  }
  body.dark-mode .card,
  body.dark-mode .course-card,
  body.dark-mode section {
    background-color: #2a2a2a;
    color: #fff;
  }
  body.dark-mode input, body.dark-mode select, body.dark-mode textarea {
    background-color: #333;
    color: #fff;
    border-color: #555;
  }
  body.dark-mode .btn {
    background-color: #444;
    color: #fff;
  }
`;
document.head.appendChild(darkStyle);

// ⏰ Welcome message with current date/time
function showWelcomeMessage() {
  const now = new Date();
  const hours = now.getHours();
  const greeting = hours < 12 ? "Good Morning" :
                   hours < 18 ? "Good Afternoon" : "Good Evening";
  const dateStr = now.toLocaleString(undefined, {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });

  alert(`${greeting}! Today is ${dateStr}. Welcome to Pocket Classroom 🚀`);
}
window.addEventListener("load", showWelcomeMessage);

// 💬 Random motivational quote
const quotes = [
  "Keep pushing forward! 💪",
  "You can learn anything! 📚",
  "Small steps every day lead to big success! 🌱",
  "Stay curious and keep growing! 🌟",
  "Every expert was once a beginner. 🚀"
];
window.addEventListener("load", () => {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  console.log(`💬 Quote of the day: ${randomQuote}`);
});
