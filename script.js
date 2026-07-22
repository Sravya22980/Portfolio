// ===== DATA =====
const SKILLS = {
  Frontend: ["HTML", "CSS", "JavaScript", "Bootstrap", "React"],
  Backend: ["Java", "Python"],
  Database: ["MySQL"],
  Tools: ["Git", "GitHub", "Postman", "VS Code"],
};
const EXPERIENCE = [
  {
    role: "Associate Software Engineer",
    org: "Bhargo Innovations Pvt Ltd",
    time: "Present",
    body: "Building production-grade React interfaces, integrating APIs, and shipping polished user experiences.",
  },
  {
    role: "Java Full Stack Developer Intern",
    org: "Millennium Software Solutions",
    time: "Internship",
    body: "Worked across full-stack Java projects with SQL databases and frontend UIs — foundation for full-stack thinking.",
  },
];
const PROJECTS = [
  { icon: "🗺️", title: "AI Powered Land Mutation Verification Portal", desc: "Automates land record mutation with AI-assisted document verification and workflow tracking.", tech: ["HTML","CSS","React","REST API"], tags: "web ai" },
  { icon: "🏫", title: "Software Schools Website", desc: "Marketing and course discovery site with responsive layouts and rich animation.", tech: ["HTML","CSS","React","Bootstrap"], tags: "web" },
  { icon: "🎓", title: "Edupoly Website Clone", desc: "Pixel-close clone of a real EdTech site to sharpen layout and component skills.", tech: ["HTML","CSS","JavaScript","Bootstrap"], tags: "web" },
  { icon: "🛒", title: "Add To Cart Application", desc: "Interactive shopping cart with quantity logic, totals, and persistent state.", tech: ["HTML","CSS","JavaScript"], tags: "app" },
  { icon: "🏦", title: "Bank Management System", desc: "Account management, transactions and reporting built on a relational core.", tech: ["Java","MySQL","JDBC"], tags: "app" },
];
// ===== RENDER =====
document.getElementById("year").textContent = new Date().getFullYear();
// loader name letters
const loaderName = document.getElementById("loaderName");
"PAPPU NAGA SRAVYA".split("").forEach((c, i) => {
  const s = document.createElement("span");
  s.textContent = c === " " ? "\u00A0" : c;
  s.style.animationDelay = `${i * 60}ms`;
  loaderName.appendChild(s);
});
// skills
const skillsWrap = document.getElementById("skillsWrap");
Object.entries(SKILLS).forEach(([group, items]) => {
  const g = document.createElement("div");
  g.className = "skill-group reveal";
  g.innerHTML = `<h4 class="skill-group-title">${group}</h4>
    <div class="skill-grid">${items.map(s => `<div class="glass skill-card"><div class="skill-dot"></div><span>${s}</span></div>`).join("")}</div>`;
  skillsWrap.appendChild(g);
});
// timeline
const timeline = document.getElementById("timeline");
EXPERIENCE.forEach(e => {
  const item = document.createElement("div");
  item.className = "tl-item reveal";
  item.innerHTML = `<div class="tl-dot"></div>
    <div class="glass tl-card">
      <div class="tl-head"><h4>${e.role}</h4><span class="tl-time">${e.time}</span></div>
      <div class="tl-org">${e.org}</div>
      <p>${e.body}</p>
    </div>`;
  timeline.appendChild(item);
});
// projects
const projectsGrid = document.getElementById("projectsGrid");
PROJECTS.forEach((p, i) => {
  const a = document.createElement("article");
  a.className = "glass pf-project reveal";
  a.dataset.tags = p.tags;
  a.innerHTML = `
    <div class="proj-media"><div class="proj-media-inner"><span>${p.icon || "📁"}</span></div></div>
    <div class="proj-body">
      <h4>${p.title}</h4>
      <p>${p.desc}</p>
      <div class="tech">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
      <div class="proj-actions">
        <a class="btn btn-outline sm" href="#" target="_blank" rel="noreferrer">GitHub</a>
        <a class="btn btn-primary sm" href="#" target="_blank" rel="noreferrer">Live Demo</a>
      </div>
    </div>`;
  projectsGrid.appendChild(a);
});
// ===== THEME =====
const root = document.documentElement;
const saved = localStorage.getItem("pf-theme") || "dark";
root.setAttribute("data-pf-theme", saved);
const themeBtn = document.getElementById("themeToggle");
const setThemeIcon = () => (themeBtn.textContent = root.getAttribute("data-pf-theme") === "dark" ? "☀︎" : "☾");
setThemeIcon();
themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-pf-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-pf-theme", next);
  localStorage.setItem("pf-theme", next);
  setThemeIcon();
});
// ===== LOADER =====
const loader = document.getElementById("pf-loader");
setTimeout(() => loader.classList.add("done"), 1600);
// ===== TYPEWRITER =====
const typedEl = document.getElementById("typed");
const words = ["Frontend Developer", "React Developer", "JavaScript Enthusiast"];
let wi = 0, ci = 0, deleting = false;
(function type() {
  const w = words[wi];
  typedEl.textContent = w.slice(0, ci);
  if (!deleting && ci < w.length) ci++;
  else if (deleting && ci > 0) ci--;
  else {
    if (!deleting) { deleting = true; setTimeout(type, 1400); return; }
    deleting = false; wi = (wi + 1) % words.length;
  }
  setTimeout(type, deleting ? 40 : 90);
})();
// ===== SCROLL PROGRESS + BACK TO TOP =====
const bar = document.getElementById("scrollBar");
const backTop = document.getElementById("backTop");
document.addEventListener("scroll", () => {
  const h = document.documentElement;
  const p = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  bar.style.width = p + "%";
  backTop.classList.toggle("show", h.scrollTop > 500);
}, { passive: true });
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
// ===== REVEAL + COUNTERS =====
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    if (e.target.classList.contains("counter")) {
      const el = e.target;
      const target = Number(el.dataset.count || "0");
      const dur = 1400, t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = Math.floor(target * (0.2 + 0.8 * p * (2 - p))).toString();
        if (p < 1) requestAnimationFrame(step); else el.textContent = String(target);
      };
      requestAnimationFrame(step);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal, .counter").forEach(el => io.observe(el));
// ===== PROJECT FILTER =====
document.querySelectorAll(".pf-filter").forEach(b => {
  b.addEventListener("click", () => {
    document.querySelectorAll(".pf-filter").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    const tag = b.dataset.tag || "all";
    document.querySelectorAll(".pf-project").forEach(card => {
      const tags = (card.dataset.tags || "").split(" ");
      card.style.display = tag === "all" || tags.includes(tag) ? "" : "none";
    });
  });
});
// ===== SMOOTH ANCHORS =====
document.querySelectorAll("a[href^='#']").forEach(a => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id && id.length > 1) {
      const el = document.querySelector(id);
      if (el) { e.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }
  });
});
// ===== CURSOR GLOW =====
const glow = document.getElementById("cursorGlow");
window.addEventListener("mousemove", (e) => {
  glow.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
});
// ===== CONTACT FORM =====
const form = document.getElementById("contactForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const status = document.getElementById("formStatus");
  status.textContent = "Thanks! Your message has been queued. I'll get back within 24h.";
  status.classList.add("ok");
  form.reset();
});