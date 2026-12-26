(function () {
  "use strict";

  const STORAGE_KEY = "sarwan_portfolio_v1";
  const data = loadData();

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (err) {
      console.warn("Could not read saved portfolio data; using defaults.", err);
    }
    return window.PORTFOLIO_DEFAULT;
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function byId(items, id) {
    return items.find((item) => item.id === id) || null;
  }

  function sorted(items) {
    return [...items].sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  function publicProjects() {
    return sorted(data.projects.filter((p) => p.visibility === "public"));
  }

  function badge(status) {
    const map = {
      public: "badge-public",
      draft: "badge-draft",
      private: "badge-private",
      planned: "badge-draft",
      recording: "badge-draft",
      published: "badge-public"
    };
    return `<span class="badge ${map[status] || "badge-private"}">${esc(status || "private")}</span>`;
  }

  function imageOrPlaceholder(project) {
    if (project.image) {
      return `<img src="${esc(project.image)}" alt="${esc(project.title)}" loading="lazy" />`;
    }
    return `<span>${esc(project.stack ? project.stack.split(",").slice(0, 2).join(" · ") : "Architecture")}</span>`;
  }

  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} — ${p.role}`;
    const hero = document.getElementById("hero");
    if (!hero) return;

    hero.innerHTML = `
      <div class="hero-grid">
        <div>
          <span class="eyebrow">${esc(p.location)} · ${esc(p.role)}</span>
          <h1>${esc(p.name.split(" ")[0])} <span class="gradient-text">${esc(p.name.split(" ")[1] || "")}</span></h1>
          <div class="role">${esc(p.role)}</div>
          <p class="lead">${esc(p.headline)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${esc(p.resume)}" download>Download CV</a>
            <a class="btn btn-secondary" href="#projects">View Projects</a>
          </div>
          <div class="hero-meta">
            <span>✉️ <a href="mailto:${esc(p.email)}">${esc(p.email)}</a></span>
            <span>📍 ${esc(p.location)}</span>
            <span>🔗 <a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></span>
            ${p.youtube ? `<span>▶️ <a href="${esc(p.youtube)}" target="_blank" rel="noopener">ThinkLate</a></span>` : ""}
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-orb"></div>
          <img class="hero-portrait" src="assets/sarwan-cutout.png" alt="${esc(p.name)}" />
          <div class="hero-float one"><strong>10+</strong><span>Years experience</span></div>
          <div class="hero-float two"><strong>12+</strong><span>Enterprise systems</span></div>
        </div>
      </div>
    `;
  }

  function renderStats() {
    const el = document.getElementById("stats");
    if (!el) return;
    el.innerHTML = data.profile.stats
      .map((s) => `<div class="stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`)
      .join("");
  }

  function renderFocus() {
    const el = document.getElementById("focus");
    if (!el) return;
    el.innerHTML = `
      <div class="two-col">
        <div>
          <span class="eyebrow">What I design</span>
          <h2 style="font-size: clamp(1.6rem, 3vw, 2.2rem); margin-top: 1rem;">Architecture that holds up under real constraints.</h2>
          <p class="muted" style="margin-top: 0.8rem;">${esc(data.profile.about)}</p>
          <div class="hero-actions">
            <a class="btn btn-secondary" href="#experience">Career timeline</a>
            <a class="btn btn-ghost" href="#contact">Contact</a>
          </div>
        </div>
        <div>
          <div class="panel card-pad">
            <h3 style="font-size: 1.1rem; margin-bottom: 0.8rem;">Core focus areas</h3>
            <ul class="about-list">
              ${data.profile.focusAreas.map((item) => `<li><strong>→</strong> ${esc(item)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  function renderSkills() {
    const el = document.getElementById("skills-render");
    if (!el) return;
    el.innerHTML = `
      <div class="section-head">
        <div>
          <span class="eyebrow">Tools &amp; depth</span>
          <h2>Skills</h2>
          <p>Practical depth across backend, cloud, data, and architecture. Levels are a self-assessment for navigation, not a claim about every delivery.</p>
        </div>
        <a class="btn btn-secondary" href="admin.html">Edit portfolio</a>
      </div>
      <div class="skill-grid">
        ${sorted(data.skills).map((s) => `
          <div class="skill">
            <div class="skill-top">
              <span class="skill-name">${esc(s.name)}</span>
              <span class="skill-level">${esc(s.level)}%</span>
            </div>
            <div class="bar"><span style="width: ${Math.max(0, Math.min(100, Number(s.level) || 0))}%"></span></div>
            <div class="tiny muted" style="margin-top: 0.45rem;">${esc(s.category)} · ${esc(s.icon)}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderProjects() {
    const el = document.getElementById("projects-render");
    if (!el) return;
    const projects = publicProjects();
    el.innerHTML = `
      <div class="section-head">
        <div>
          <span class="eyebrow">Selected work</span>
          <h2>Projects &amp; case studies</h2>
          <p>NDA-safe summaries and original learning projects. Full case studies and diagrams live in the repo/workspace and can be linked here.</p>
        </div>
        <a class="btn btn-secondary" href="#learning">Learning series</a>
      </div>
      <div class="project-grid">
        ${projects.map((p) => `
          <article class="project">
            <div class="project-media">${imageOrPlaceholder(p)}</div>
            <div class="project-body">
              <div class="tiny muted mono">${esc(p.org)} · ${esc(p.role)}</div>
              <h3>${esc(p.title)}</h3>
              <p class="small muted">${esc(p.summary)}</p>
              <div class="project-stack">${String(p.stack || "").split(",").map((s) => `<span class="chip">${esc(s.trim())}</span>`).filter(Boolean).join("")}</div>
              <div class="project-footer">
                <span class="tiny muted">${esc(p.period || "")}</span>
                ${p.url ? `<a class="link" href="${esc(p.url)}" target="_blank" rel="noopener">Repo / case ↗</a>` : `<span class="tiny muted">${p.featured ? "Featured" : "Case study"}</span>`}
              </div>
            </div>
          </article>
        `).join("") || `<div class="empty">No public projects yet. Add one in the admin panel.</div>`}
      </div>
    `;
  }

  function renderExperience() {
    const el = document.getElementById("experience-render");
    if (!el) return;
    el.innerHTML = `
      <div class="section-head">
        <div>
          <span class="eyebrow">Career</span>
          <h2>Experience</h2>
          <p>From delivery management and squad leadership to architecture ownership and GenAI-enabled SDLC.</p>
        </div>
      </div>
      <div class="timeline">
        ${sorted(data.experience).map((e) => `
          <div class="timeline-item">
            <div class="tiny mono muted">${esc(e.period)}</div>
            <h3>${esc(e.company)}</h3>
            <div class="role">${esc(e.role)}</div>
            <p>${esc(e.description)}</p>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderLearning() {
    const el = document.getElementById("learning-render");
    if (!el) return;
    el.innerHTML = `
      <div class="section-head">
        <div>
          <span class="eyebrow">Locked B1 series</span>
          <h2>10 technical videos + intro</h2>
          <p>ThinkLate’s <code>V0 → V10</code> architecture series. Public production is frozen until Gate G2; these are private/raw study topics until then.</p>
        </div>
        <a class="btn btn-secondary" href="admin.html">Edit learning plan</a>
      </div>
      <div class="learning-grid">
        ${sorted(data.learning).map((l) => `
          <div class="learning">
            <span class="learning-code">${esc(l.code)}</span>
            <div>
              <h4>${esc(l.title)}</h4>
              <p>${esc(l.topic)}${l.notes ? ` · ${esc(l.notes)}` : ""}</p>
            </div>
            <div style="margin-left: auto;">${badge(l.status)}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderContact() {
    const el = document.getElementById("contact-render");
    if (!el) return;
    const p = data.profile;
    el.innerHTML = `
      <div class="contact-band">
        <div>
          <h2>Let’s build something measurable.</h2>
          <p>Open to Software Architect, Solutions Architect, and engineering leadership roles. Tell me the constraint and I’ll map the architecture.</p>
        </div>
        <div class="contact-actions">
          <a class="btn btn-primary" href="mailto:${esc(p.email)}">Email me</a>
          <a class="btn btn-secondary" href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
          <a class="btn btn-ghost" href="${esc(p.resume)}" download>Resume</a>
        </div>
      </div>
    `;
  }

  function init() {
    renderProfile();
    renderStats();
    renderFocus();
    renderSkills();
    renderProjects();
    renderExperience();
    renderLearning();
    renderContact();
    const footer = document.getElementById("year");
    if (footer) footer.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", init);
})();