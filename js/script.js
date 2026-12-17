/* =====================================================
   PART 1: YOUR CONTENT (edit these lists)
   ===================================================== */

// Delete anything you have not started learning
const skills = [
  ["Programming languages", ["C", "Python", "Java", "JavaScript"]],
  ["Web development", ["HTML", "CSS", "JavaScript"]],
  ["CS fundamentals", ["Data Structures and Algorithms", "Object-Oriented Programming", "DBMS", "Computer Networks", "Operating Systems"]],
  ["Tools and platforms", ["Git and GitHub", "VS Code", "MySQL", "Linux basics"]]
];

// Set sample to false only for genuine achievements.
// image: "proof.jpg" and link: "https://..." are optional.
const achievements = [
  { category: "Academic", title: "Semester result or subject topper", text: "Add your score, rank or subject." },
  { category: "Academic", title: "Academic or department award", text: "Name the award and who gave it." },
  { category: "Programming", title: "HackerRank problem solving", text: "Add problems solved or badges earned." },
  { category: "Programming", title: "Coding or algorithm challenge", text: "Name the contest and your actual result." },
  { category: "Projects", title: "Personal portfolio website", text: "Describe what you built and learned." },
  { category: "Projects", title: "Mini project or database application", text: "For example a calculator, Python or student management app." },
  { category: "Technical events", title: "Hackathon or coding event", text: "Describe your role and what your team made." },
  { category: "Technical events", title: "Project or paper presentation", text: "Add the topic and the event." },
  { category: "Learning", title: "Online or NPTEL course", text: "Add the course name and platform." },
  { category: "Learning", title: "New language or learning challenge", text: "Say what you completed." },
  { category: "Leadership", title: "Volunteering at a college event", text: "Describe what you organised or helped with." },
  { category: "Leadership", title: "Coding club or peer learning", text: "Describe how you contributed." }
].map(a => ({ date: "[Date or academic year]", image: "", link: "", sample: true, ...a }));

// [title, description, technologies, GitHub link, live demo link, image]
const projects = [
  ["Personal Portfolio Website", "A responsive site showing my learning journey.", "HTML, CSS, JavaScript"],
  ["Simple Calculator", "Basic arithmetic with a clean button layout.", "HTML, CSS, JavaScript"],
  ["Student Record Management System", "Add, search and update student records.", "Python"],
  ["To-Do List Application", "Add, complete and delete daily tasks.", "JavaScript"],
  ["Library Management System", "Track books, members and issue dates.", "Python, MySQL"],
  ["Number Guessing Game", "Guess a random number using hints.", "Python"],
  ["Tic-Tac-Toe Game", "A two-player game with win detection.", "HTML, CSS, JavaScript"]
];

// [title, organisation, date, image]
const certificates = ["Programming", "Python", "Web development", "Database", "Technical workshop", "Online course completion"]
  .map(name => [name + " certificate (placeholder)", "[Issuing organisation]", "[Completion date]", ""]);

// [activity, what to write]
const activities = [
  ["College workshop", "Topic and what you learned"], ["Technical seminar", "Speaker or subject"],
  ["Coding bootcamp", "Duration and skills practised"], ["Hackathon", "Team, idea and your role"],
  ["Department activity", "Your contribution"], ["Tech fest", "Events you joined"],
  ["Volunteering", "Your responsibility"], ["Peer-learning session", "Topic you shared or studied"]
];

/* =====================================================
   PART 2: BUILD THE CARDS
   ===================================================== */
const $ = id => document.getElementById(id);

// Draws a simple placeholder picture with a label
function placeholder(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="100%" height="100%" fill="#1C2541"/><rect x="12" y="12" width="616" height="336" fill="none" stroke="#FF7A30" stroke-width="3" stroke-dasharray="12"/><text x="320" y="188" fill="#fff" font-family="sans-serif" font-size="30" text-anchor="middle">${label}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

$("skillList").innerHTML = skills.map(([group, items]) =>
  `<article class="card"><h3>${group}</h3>${items.map(s => `<span class="tag">${s}</span>`).join("")}<p class="muted">Beginner, developing</p></article>`
).join("");

function showAchievements(category) {
  $("achievementList").innerHTML = achievements
    .filter(a => category === "All" || a.category === category)
    .map(a => `<article class="card">
      <img src="${a.image || placeholder("Proof image")}" alt="Proof for ${a.title}">
      <span class="tag">${a.category}</span>${a.sample ? '<span class="tag">Sample</span>' : ""}
      <h3>${a.title}</h3><p>${a.text}</p><p class="muted">${a.date}</p>
      <div class="row">
        <button class="btn small" type="button" data-preview="${a.title}">View proof</button>
        ${a.link ? `<a class="link" href="${a.link}" target="_blank" rel="noopener">More details</a>` : ""}
      </div></article>`).join("");
}

// Category filter buttons
const categories = ["All", ...new Set(achievements.map(a => a.category))];
$("filters").innerHTML = categories.map((c, i) =>
  `<button type="button" class="btn small ${i ? "ghost" : ""}" data-filter="${c}">${c}</button>`).join("");
showAchievements("All");

// A button that opens a link, or explains how to add one
const linkButton = (url, text, style) => url
  ? `<a class="btn small ${style}" href="${url}" target="_blank" rel="noopener">${text}</a>`
  : `<button type="button" class="btn small ${style}" data-message="${text} link not added yet. Add it in js/script.js.">${text}</button>`;

$("projectList").innerHTML = projects.map(([title, text, tech, github, demo, image]) =>
  `<article class="card"><img src="${image || placeholder("Project preview")}" alt="Preview of ${title}">
   <span class="tag">Sample idea</span><h3>${title}</h3><p>${text}</p><p class="muted">${tech}</p>
   <div class="row">${linkButton(github, "GitHub", "ghost")}${linkButton(demo, "Live Demo", "")}</div></article>`).join("");

$("certList").innerHTML = certificates.map(([title, org, date, image]) =>
  `<article class="card"><img src="${image || placeholder("Certificate")}" alt="${title}">
   <h3>${title}</h3><p>${org}</p><p class="muted">${date}</p>
   <div class="row"><button class="btn small" type="button" data-preview="${title}">View Certificate</button></div></article>`).join("");

$("activityList").innerHTML = activities.map(([name, detail]) =>
  `<li><h3>${name}</h3><p>${detail}</p><p class="muted">[Date] (sample)</p></li>`).join("");

// Profile photo placeholder
document.querySelectorAll("img[data-placeholder]").forEach(img => img.src = placeholder(img.dataset.placeholder));

/* =====================================================
   PART 3: INTERACTIVITY
   ===================================================== */

// Small pop-up message
let toastTimer;
function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 3000);
}

// One click listener handles all the generated buttons
document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const { filter, preview, message } = button.dataset;

  if (filter) {
    showAchievements(filter);
    document.querySelectorAll("[data-filter]").forEach(b => b.classList.toggle("ghost", b !== button));
  }
  if (preview) {
    const picture = button.closest(".card").querySelector("img");
    $("previewTitle").textContent = preview;
    $("previewImg").src = picture.src;
    $("previewImg").alt = picture.alt;
    $("preview").showModal();
  }
  if (message) toast(message);
});
$("closeBtn").addEventListener("click", () => $("preview").close());

// Resume download
$("resumeBtn").addEventListener("click", () => {
  const file = $("resumeBtn").dataset.file;
  if (!file) return toast("Resume not added yet. Set data-file in index.html.");
  const a = document.createElement("a");
  a.href = file;
  a.download = "";
  a.click();
});

// Mobile menu
function setMenu(open) {
  $("menu").classList.toggle("open", open);
  $("menuBtn").setAttribute("aria-expanded", open);
}
$("menuBtn").addEventListener("click", () => setMenu(!$("menu").classList.contains("open")));
$("menu").addEventListener("click", () => setMenu(false));

// Dark / light mode (remembered if the browser allows it)
try { if (localStorage.getItem("theme") === "light") document.body.classList.add("light"); } catch (e) {}
$("themeBtn").addEventListener("click", () => {
  const light = document.body.classList.toggle("light");
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
});

// Active navigation link and back-to-top button
function onScroll() {
  let current = "home";
  document.querySelectorAll("main section").forEach(section => {
    const inMenu = document.querySelector(`.menu a[href="#${section.id}"]`);
    if (inMenu && section.getBoundingClientRect().top <= 150) current = section.id;
  });
  // The last section may be too short to reach the top
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = "contact";
  document.querySelectorAll(".menu a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
  $("topBtn").classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll);
onScroll();
$("topBtn").addEventListener("click", () => window.scrollTo({ top: 0 }));

// Reveal sections as they scroll into view
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.remove("hidden");
      observer.unobserve(entry.target);
    }
  }), { rootMargin: "0px 0px -60px 0px" });
  document.querySelectorAll(".reveal").forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
  });
}

// Typing animation
const words = ["Python", "web development", "problem-solving", "to build projects"];
let word = 0, letters = 0, deleting = false;
function type() {
  letters += deleting ? -1 : 1;
  $("typed").textContent = words[word].slice(0, letters);
  let delay = deleting ? 50 : 100;
  if (!deleting && letters === words[word].length) { deleting = true; delay = 1400; }
  else if (deleting && letters === 0) { deleting = false; word = (word + 1) % words.length; delay = 300; }
  setTimeout(type, delay);
}
$("typed").textContent = "";
type();

// Contact form validation (nothing is sent: there is no server)
$("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  let valid = true;
  event.target.querySelectorAll("input, textarea").forEach(field => {
    const value = field.value.trim();
    let error = "";
    if (!value) error = "Please enter your " + field.name + ".";
    else if (field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = "Enter an email like name@example.com.";
    else if (field.name === "message" && value.length < 10) error = "Write at least 10 characters.";
    field.nextElementSibling.textContent = error;
    field.setAttribute("aria-invalid", Boolean(error));
    if (error) valid = false;
  });
  $("formStatus").textContent = valid ? "Your message looks complete. It has not been sent; please email it directly." : "";
});

$("year").textContent = new Date().getFullYear();
