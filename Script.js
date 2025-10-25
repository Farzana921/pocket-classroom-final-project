
// Utility: DOM shortcuts
const $ = (id) => document.getElementById(id);
const navLinks = document.querySelectorAll("[data-link]");

// Section navigation
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = link.getAttribute("href").substring(1);
    document.querySelectorAll(".page-section").forEach(sec => sec.classList.add("hidden"));
    $(target).classList.remove("hidden");
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
    window.scrollTo(0,0);
  });
});

// Hamburger toggle
const hamburger = $("hamburger");
const navMenu = $("nav-links");
hamburger.addEventListener("click", () => navMenu.classList.toggle("show"));

// Login / Registration
const loginForm = $("login-form");
const registerForm = $("register-form");
const logoutBtn = $("logout-btn");

let currentUser = JSON.parse(localStorage.getItem("pocketUser")) || null;

function updateGreeting() {
  if (currentUser) {
    $("nav-greeting").textContent = `Good afternoon, ${currentUser.name}`;
    $("home-name").textContent = currentUser.name;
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
    courses: Array.from($("reg-course").selectedOptions).map(o => o.value)
  };
  localStorage.setItem("pocketUser", JSON.stringify(user));
  alert("Registration complete! You can now log in.");
  showSection("login");
});

logoutBtn?.addEventListener("click", () => {
  if (confirm("Are you sure you want to log out?")) {
    currentUser = null;
    localStorage.removeItem("pocketUser");
    localStorage.removeItem("profileImage"); // also clear photo if you added it
    document.getElementById("nav-greeting").textContent = "";
    showSection("login");
    alert("You have been logged out successfully.");
  }
});

function showSection(id) {
  document.querySelectorAll(".page-section").forEach(sec => sec.classList.add("hidden"));
  $(id).classList.remove("hidden");
}

// ====================================
// COURSES — "Learning Packages" Section
// ====================================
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

window.addEventListener("DOMContentLoaded", () => {
  if (currentUser) showSection("home");
  updateGreeting();
  renderCourses(courses);
  $("year").textContent = new Date().getFullYear();
});


// Library, Quiz, Profile (minimal logic)

const profileForm = $("profile-form");
profileForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  $("saved-message").style.display = "block";
  setTimeout(() => $("saved-message").style.display = "none", 2000);
});

// QUIZ LOGIC — Single Unified Version

const quizData = [
  {
    question: "Which CSS property changes text color?",
    options: ["font-style", "color", "text-color", "font-color"],
    answer: "color"
  },
  {
    question: "Which HTML tag is used for the largest heading?",
    options: ["<heading>", "<h6>", "<head>", "<h1>"],
    answer: "<h1>"
  },
  {
    question: "What does JS stand for?",
    options: [
      "JavaStyle",
      "JavaScript",
      "JustScript",
      "JungleScript"
    ],
    answer: "JavaScript"
  }
];

let currentQuiz = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

function loadQuiz() {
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

nextBtn.addEventListener("click", () => {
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
  nextBtn.onclick = restartQuiz;
}

function restartQuiz() {
  currentQuiz = 0;
  score = 0;
  nextBtn.textContent = "Next";
  loadQuiz();
}

document.addEventListener("DOMContentLoaded", loadQuiz);

// Learning Capsules Logic

const capsuleList = document.getElementById("capsule-list");
const capsuleDialog = document.getElementById("capsule-dialog");
const capsuleForm = document.getElementById("capsule-form");
const newCapsuleBtn = document.getElementById("new-capsule");
const capName = document.getElementById("cap-name");
const capSubject = document.getElementById("cap-subject");
const capNotes = document.getElementById("cap-notes");
const capIndex = document.getElementById("cap-index");

let capsules = JSON.parse(localStorage.getItem("pocketCapsules")) || [];

// --- Render capsules ---
function renderCapsules() {
  if (!capsuleList) return;
  
  if (capsules.length === 0) {
    capsuleList.innerHTML = `
      <div class="empty-state">
        <img src="https://cdn-icons-png.flaticon.com/512/6134/6134065.png" width="90" alt="No data">
        <p>No learning capsules yet. Create your first one.</p>
      </div>`;
    return;
  }

  capsuleList.innerHTML = capsules
    .map((c, i) => `
      <div class="capsule-card card">
        <h3>${c.name}</h3>
        <div class="cap-meta"><span class="badge">${c.subject}</span></div>
        <p>${c.notes}</p>
        <div class="card-actions">
          <button class="btn subtle small" onclick="editCapsule(${i})">Edit</button>
          <button class="btn ghost small" onclick="deleteCapsule(${i})">Delete</button>
        </div>
      </div>
    `)
    .join("");
}

// --- Open dialog ---
newCapsuleBtn?.addEventListener("click", () => {
  capIndex.value = -1;
  capsuleForm.reset();
  document.getElementById("capsule-dialog-title").textContent = "Create Capsule";
  capsuleDialog.showModal();
});

// --- Save capsule ---
capsuleForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const newCapsule = {
    name: capName.value.trim(),
    subject: capSubject.value.trim(),
    notes: capNotes.value.trim()
  };
  const idx = parseInt(capIndex.value);
  if (idx >= 0) {
    capsules[idx] = newCapsule;
  } else {
    capsules.push(newCapsule);
  }
  localStorage.setItem("pocketCapsules", JSON.stringify(capsules));
  capsuleDialog.close();
  renderCapsules();
});

// --- Edit capsule ---
window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".page-section").forEach(sec => sec.classList.add("hidden"));
  if (currentUser) {
    showSection("home");
    updateGreeting();
  } else {
    showSection("login");
  }
  renderCourses(courses);
  $("year").textContent = new Date().getFullYear();
});

  // Reset and rebuild flashcards
  flashcardsDiv.innerHTML = "";
  if (c.flashcards && Array.isArray(c.flashcards)) {
    c.flashcards.forEach(card => {
      const cardDiv = document.createElement("div");
      cardDiv.className = "flashcard-field";
      cardDiv.innerHTML = `
        <input type="text" value="${card.q}" placeholder="Question..." class="flash-q" required />
        <input type="text" value="${card.a}" placeholder="Answer..." class="flash-a" required />
        <button type="button" class="btn ghost small remove-flash">✖</button>
      `;
      flashcardsDiv.appendChild(cardDiv);

      // remove button event
      cardDiv.querySelector(".remove-flash").addEventListener("click", () => {
        cardDiv.remove();
      });
    });
  }

  document.getElementById("capsule-dialog-title").textContent = "Edit Capsule";
   capsuleDialog.showModal();

// --- Delete capsule ---
window.deleteCapsule = (i) => {
  if (confirm("Delete this capsule?")) {
    capsules.splice(i, 1);
    localStorage.setItem("pocketCapsules", JSON.stringify(capsules));
    renderCapsules();
    alert("Capsule deleted successfully!");
  }
};


// --- Close or cancel ---
document.getElementById("cancel-cap")?.addEventListener("click", () => {
  capsuleDialog.close();
});

// --- Load on start ---
document.addEventListener("DOMContentLoaded", renderCapsules);
// Restrict access to certain sections if not logged in
navLinks.forEach(link => {
  link.addEventListener("click", e => {
    const target = link.getAttribute("href").substring(1);
    const restricted = ["learn", "library", "quiz"];
    if (!currentUser && restricted.includes(target)) {
      e.preventDefault();
      alert("Please register or log in before accessing this section.");
      showSection("login");
    }
  });
});

// FLASHCARDS LOGIC

const flashcardsDiv = document.getElementById("flashcards");
const addFlashBtn = document.getElementById("add-flash");

// --- Add flashcard fields ---
addFlashBtn?.addEventListener("click", () => {
  const cardDiv = document.createElement("div");
  cardDiv.className = "flashcard-field";
  cardDiv.innerHTML = `
    <input type="text" placeholder="Question..." class="flash-q" required />
    <input type="text" placeholder="Answer..." class="flash-a" required />
    <button type="button" class="btn ghost small remove-flash">✖</button>
  `;
  flashcardsDiv.appendChild(cardDiv);

  // Remove a flashcard field
  cardDiv.querySelector(".remove-flash").addEventListener("click", () => {
    cardDiv.remove();
  });
});

// --- Save flashcards inside capsule ---
capsuleForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const newCapsule = {
    name: capName.value.trim(),
    subject: capSubject.value.trim(),
    notes: capNotes.value.trim(),
    flashcards: Array.from(flashcardsDiv.querySelectorAll(".flashcard-field")).map(div => ({
      q: div.querySelector(".flash-q").value.trim(),
      a: div.querySelector(".flash-a").value.trim(),
    }))
  };

  const idx = parseInt(capIndex.value);
  if (idx >= 0) {
    capsules[idx] = newCapsule;
  } else {
    capsules.push(newCapsule);
  }
  localStorage.setItem("pocketCapsules", JSON.stringify(capsules));
  capsuleDialog.close();
  renderCapsules();
  flashcardsDiv.innerHTML = "";
});
// ===============================
// RESOURCE FILTER LOGIC
// ===============================
const resourceFilter = document.getElementById("resource-filter");
if (resourceFilter) {
  resourceFilter.addEventListener("change", () => {
    const category = resourceFilter.value;
    document.querySelectorAll(".resource-card").forEach(card => {
      const match = !category || card.dataset.category === category;
      card.style.display = match ? "block" : "none";
    });
  });
}
// ===============================
// PROFILE PHOTO UPLOAD
// ===============================
const uploadBtn = document.getElementById("upload-btn");
const uploadInput = document.getElementById("upload-photo");
const profileImg = document.getElementById("profile-img");

if (uploadBtn && uploadInput && profileImg) {
  // When clicking the button, open the file picker
  uploadBtn.addEventListener("click", () => {
    uploadInput.click();
  });

  // When a file is selected, preview it immediately
  uploadInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      profileImg.src = e.target.result;
      localStorage.setItem("profileImage", e.target.result); // Save it locally
    };
    reader.readAsDataURL(file);
  });

  // Restore saved photo on reload
  const savedPhoto = localStorage.getItem("profileImage");
  if (savedPhoto) profileImg.src = savedPhoto;
}
