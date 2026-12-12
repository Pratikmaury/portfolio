const DATA = {
  roles: ["Salesforce Developer", "Full Stack Developer", "Mobile App Developer"],
  facts: [
    ["Salesforce Associate Developer", "KloudCodey, Varanasi"],
    ["MCA (2025–2027)", "AKTU"],
    ["BCA, 7.9 CGPA", "MGKVP, 2022–2025"],
    ["3 internships", "Web, Android, Frontend"]
  ],
  skills: {
    "Salesforce": [
      ["Apex & Triggers", 75, "Working"], ["Lightning Web Components", 75, "Working"],
      ["SOQL & SOSL", 80, "Proficient"], ["Flows & Automation", 70, "Working"],
      ["Sales Cloud", 65, "Working"], ["Service Cloud", 55, "Learning"],
      ["Experience Cloud", 50, "Learning"], ["Agentforce", 45, "Learning"],
      ["Einstein AI & Data Cloud", 40, "Learning"], ["Web-to-Lead & Integrations", 65, "Working"]
    ],
    "Web": [
      ["HTML", 92, "Proficient"], ["CSS", 85, "Proficient"], ["JavaScript", 78, "Working"],
      ["React", 70, "Working"], ["Node.js", 60, "Learning"], ["MySQL", 72, "Working"]
    ],
    "Mobile & Languages": [
      ["React Native", 68, "Working"], ["Kotlin & Jetpack", 50, "Learning"],
      ["Java", 70, "Working"], ["C / C++", 72, "Working"], ["Python", 65, "Working"]
    ],
    "Tools": [
      ["Git & GitHub", 75, "Working"], ["Salesforce DX & VS Code", 65, "Working"],
      ["REST APIs", 68, "Working"], ["Problem solving", 85, "Proficient"]
    ]
  },
  services: [
    ["fa-brands fa-salesforce", "Salesforce Development", "Custom Apex, triggers, Lightning Web Components and flows built to clean, scalable patterns for client requirements."],
    ["fa-solid fa-robot", "Agentforce & AI", "Exploring Agentforce agents, Einstein AI and Data Cloud to bring automation and smarter CRM workflows."],
    ["fa-solid fa-cloud", "Sales & Service Cloud", "Configuring objects, lead and case processes, reports and automation across Sales Cloud and Service Cloud."],
    ["fa-solid fa-code", "Frontend Development", "Responsive, accessible interfaces with HTML, CSS, JavaScript and React."],
    ["fa-solid fa-mobile-screen-button", "Mobile Apps", "React Native apps with API integration and Node.js backends, including my college project."],
    ["fa-solid fa-database", "Backend & Databases", "Node.js APIs, authentication and MySQL with CRUD, joins and structured data flow."]
  ],
  // Add "github" and "live" URLs to show buttons on a card
  projects: [
    { title: "Portfolio with Salesforce Integration", desc: "This site: data-driven sections, a Web-to-Lead contact form that creates Leads in my Salesforce org, and an Embedded Messaging chat widget.", tags: ["HTML", "CSS", "JavaScript", "Salesforce"], github: "https://github.com/Pratikmaury/portfolio", live: "https://pratikmaury.github.io/portfolio/" },
    { title: "Mobile App (UniRent)", desc: "Cross-platform app with multiple screens, API integration and basic backend logic.", tags: ["React Native", "Node.js", "REST API"], github: "", live: "" },
    { title: "CodeCamps", desc: "Mobile app that provide facility for students to practice and evaluate itself using Ai and gain certificate of the test.", tags: ["JavaScript", "Node.js", "MySQL"], github: "", live: "" },
    { title: "MyQR", desc: "Created a Website that scan provide the QR facility with static and dynamic with the prebuild template.", tags: ["Html", "css","Js"], github: "", live: "" }
  ],
  experience: [
    ["Present", "Salesforce Associate Developer · KloudCodey", "Building Apex, LWC and configuration solutions for real client requirements, with automation and custom components."],
    ["Internship", "App Development · Internshala", "Supported app tasks and built my college project, learning project flow and app structure with Kotlin and Jetpack."],
    ["Internship", "Frontend Developer · CodeShape IT Solution", "Built responsive, user-friendly interfaces with HTML, CSS and JavaScript."],
    ["Internship", "Frontend Developer · Codesoft", "My first IT role: coding, project handling and practical problem solving."]
  ],
  education: [
    ["2025–2027", "Master of Computer Applications · AKTU", "Advanced software development, databases and system design."],
    ["2022–2025", "BCA · MGKVP", "Graduated with a 7.9 CGPA. Programming, databases and computer systems."],
    ["2022", "Intermediate (12th, PCM)", "Physics, Chemistry and Mathematics, building logical thinking for technical study."],
    ["2020", "High School", "Secured 73% overall."]
  ]
};

const $ = (s, r = document) => r.querySelector(s);
const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstChild; };

// Typed text
new Typed(".typed", { strings: DATA.roles, typeSpeed: 70, backSpeed: 40, backDelay: 1400, loop: true });

// Facts, services, timelines
$("#facts").append(...DATA.facts.map(([a, b]) => el(`<div class="fact reveal"><b>${a}</b><span>${b}</span></div>`)));
$("#cards").append(...DATA.services.map(([i, t, p]) => el(`<article class="card reveal"><i class="${i}"></i><h3>${t}</h3><p>${p}</p></article>`)));
$("#projectGrid").append(...DATA.projects.map(p => el(`<article class="project reveal"><h3>${p.title}</h3><p>${p.desc}</p><div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div><div class="plinks">${p.github ? `<a href="${p.github}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Code</a>` : ""}${p.live ? `<a href="${p.live}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live</a>` : ""}</div></article>`)));
const tl = (arr) => arr.map(([d, t, p]) => el(`<div class="item reveal"><small>${d}</small><h4>${t}</h4><p>${p}</p></div>`));
$("#exp").append(...tl(DATA.experience));
$("#edu").append(...tl(DATA.education));

// Skills with tabs
const tabs = $("#tabs"), grid = $("#skillGrid");
function showSkills(group) {
  [...tabs.children].forEach(b => b.setAttribute("aria-selected", b.dataset.g === group));
  grid.replaceChildren(...DATA.skills[group].map(([n, v, l]) =>
    el(`<div class="skill"><div class="top"><span>${n}</span><small>${l}</small></div><div class="bar"><i data-w="${v}"></i></div></div>`)));
  requestAnimationFrame(() => requestAnimationFrame(() =>
    grid.querySelectorAll("i").forEach(i => i.style.width = i.dataset.w + "%")));
}
Object.keys(DATA.skills).forEach(g => {
  const b = el(`<button class="tab" role="tab" data-g="${g}">${g}</button>`);
  b.onclick = () => showSkills(g);
  tabs.append(b);
});
showSkills("Salesforce");

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(n => io.observe(n));

// Mobile menu + active link
const links = $("#links"), btn = $("#menuBtn");
btn.onclick = () => btn.setAttribute("aria-expanded", links.classList.toggle("open"));
links.addEventListener("click", e => { if (e.target.tagName === "A") { links.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
const secs = [...links.querySelectorAll("a")].map(a => [a, $(a.getAttribute("href"))]);
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) secs.forEach(([a, x]) => a.classList.toggle("active", x === e.target));
}), { rootMargin: "-45% 0px -50% 0px" });
secs.forEach(([, s]) => spy.observe(s));

// Web-to-Lead: return to this page after submit
$("#retURL").value = location.href.split("#")[0];
$("#year").textContent = new Date().getFullYear();
