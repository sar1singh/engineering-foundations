(function () {
  "use strict";

  const STORAGE_KEY = "sarwan_portfolio_v1";
  const AUTH_KEY = "sarwan_portfolio_admin";
  const DEFAULT_PASS = "admin123";

  let data = loadData();
  let currentView = "dashboard";
  let editingId = null;

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.profile && Array.isArray(parsed.projects)) return parsed;
      }
    } catch (err) {
      console.warn("Could not read saved portfolio data.", err);
    }
    return JSON.parse(JSON.stringify(window.PORTFOLIO_DEFAULT));
  }

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    toast("Saved to this browser.");
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function uid(prefix) {
    return prefix + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function sorted(items) {
    return [...items].sort((a, b) => (a.order || 0) - (b.order || 0));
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

  function toast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function getForm(form) {
    return Object.fromEntries(new FormData(form).entries());
  }

  function checkAuth() {
    return sessionStorage.getItem(AUTH_KEY) === "1";
  }

  function showLogin() {
    document.getElementById("login").hidden = false;
    document.getElementById("app").hidden = true;
    document.getElementById("login-error").textContent = "";
  }

  function showApp() {
    document.getElementById("login").hidden = true;
    document.getElementById("app").hidden = false;
    renderAdmin();
  }

  function init() {
    data.settings = data.settings || {};
    data.settings.adminPasscode = data.settings.adminPasscode || DEFAULT_PASS;

    document.getElementById("login-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const pass = document.getElementById("passcode").value;
      if (pass === data.settings.adminPasscode) {
        sessionStorage.setItem(AUTH_KEY, "1");
        showApp();
      } else {
        document.getElementById("login-error").textContent = "Incorrect passcode.";
      }
    });

    document.getElementById("logout").addEventListener("click", () => {
      sessionStorage.removeItem(AUTH_KEY);
      showLogin();
    });

    document.getElementById("admin-nav").addEventListener("click", (event) => {
      const button = event.target.closest("[data-view]");
      if (!button) return;
      currentView = button.dataset.view;
      editingId = null;
      document.querySelectorAll("#admin-nav button").forEach((b) => b.classList.toggle("active", b === button));
      renderAdmin();
    });

    document.getElementById("refresh-btn").addEventListener("click", () => {
      data = loadData();
      renderAdmin();
      toast("Data refreshed.");
    });

    document.getElementById("export-btn").addEventListener("click", exportJson);

    renderAdmin();
  }

  function renderAdmin() {
    const titles = {
      dashboard: ["Dashboard", "Overview and quick actions."],
      projects: ["Projects", "Add, edit, order, and publish case studies."],
      skills: ["Skills", "Manage the skills shown on the landing page."],
      experience: ["Experience", "Manage the career timeline."],
      learning: ["Learning plan", "Manage the V0–V10 architecture study series."],
      settings: ["Settings", "Profile, passcode, and data backup."]
    };
    const [title, subtitle] = titles[currentView] || titles.dashboard;
    document.getElementById("view-title").textContent = title;
    document.getElementById("view-subtitle").textContent = subtitle;

    const view = document.getElementById("view");
    if (currentView === "dashboard") view.innerHTML = dashboardView();
    else if (currentView === "projects") view.innerHTML = projectsView();
    else if (currentView === "skills") view.innerHTML = skillsView();
    else if (currentView === "experience") view.innerHTML = experienceView();
    else if (currentView === "learning") view.innerHTML = learningView();
    else view.innerHTML = settingsView();

    bindViewEvents();
  }

  function dashboardView() {
    const publicCount = data.projects.filter((p) => p.visibility === "public").length;
    const learningCount = data.learning.length;
    return `
      <div class="admin-grid cols-3">
        <div class="kpi"><strong>${data.projects.length}</strong><span>Projects</span></div>
        <div class="kpi"><strong>${publicCount}</strong><span>Public projects</span></div>
        <div class="kpi"><strong>${data.skills.length}</strong><span>Skills</span></div>
        <div class="kpi"><strong>${data.experience.length}</strong><span>Experience entries</span></div>
      </div>
      <div class="admin-grid cols-2 mt-6">
        <div class="panel">
          <div class="panel-head"><h2>Learning plan</h2><span class="tiny muted">${learningCount} entries</span></div>
          <div class="panel-body">
            <div class="actions">
              <button class="btn btn-primary" data-goto="learning">Edit learning plan</button>
              <a class="btn btn-secondary" href="index.html#learning" target="_blank" rel="noopener">View landing section</a>
            </div>
            <div class="table-wrap mt-4">
              <table>
                <thead><tr><th>Code</th><th>Title</th><th>Status</th></tr></thead>
                <tbody>
                  ${sorted(data.learning).slice(0, 5).map((l) => `<tr><td>${esc(l.code)}</td><td>${esc(l.title)}</td><td>${badge(l.status)}</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h2>Quick actions</h2><span class="tiny muted">Data is local</span></div>
          <div class="panel-body">
            <div class="actions">
              <button class="btn btn-primary" data-goto="projects">Add project</button>
              <button class="btn btn-secondary" data-goto="skills">Edit skills</button>
              <button class="btn btn-secondary" data-goto="experience">Edit experience</button>
              <button class="btn btn-secondary" data-goto="settings">Backup / settings</button>
            </div>
            <p class="admin-help mt-4">Use <strong>Export JSON</strong> before big changes. The landing page reads this browser’s localStorage, so changes appear immediately when you refresh it.</p>
          </div>
        </div>
      </div>
    `;
  }

  function projectsView() {
    const editing = editingId ? data.projects.find((p) => p.id === editingId) : null;
    return `
      <div class="admin-grid cols-2">
        <div class="panel">
          <div class="panel-head"><h2>${editing ? "Edit project" : "Add project"}</h2><span class="tiny muted">${data.projects.length} total</span></div>
          <div class="panel-body">
            <form id="project-form" class="form-grid">
              <div class="field"><label for="p-title">Title</label><input id="p-title" name="title" required value="${esc(editing?.title || "")}" /></div>
              <div class="field"><label for="p-org">Organization / client</label><input id="p-org" name="org" value="${esc(editing?.org || "")}" /></div>
              <div class="field"><label for="p-role">Your role</label><input id="p-role" name="role" value="${esc(editing?.role || "")}" /></div>
              <div class="field"><label for="p-period">Period</label><input id="p-period" name="period" placeholder="2023 – Present" value="${esc(editing?.period || "")}" /></div>
              <div class="field full"><label for="p-summary">Summary</label><textarea id="p-summary" name="summary" required>${esc(editing?.summary || "")}</textarea></div>
              <div class="field full"><label for="p-stack">Stack (comma separated)</label><input id="p-stack" name="stack" value="${esc(editing?.stack || "")}" /></div>
              <div class="field"><label for="p-image">Image URL or upload</label><input id="p-image" name="image" value="${esc(editing?.image || "")}" placeholder="assets/proj-cox.png" /></div>
              <div class="field"><label for="p-file">Upload image</label><input id="p-file" type="file" accept="image/*" /></div>
              <div class="field"><label for="p-url">Repo / case URL</label><input id="p-url" name="url" value="${esc(editing?.url || "")}" /></div>
              <div class="field"><label for="p-order">Order</label><input id="p-order" name="order" type="number" value="${esc(editing?.order ?? data.projects.length + 1)}" /></div>
              <div class="field"><label>Visibility</label><select id="p-visibility" name="visibility">
                <option value="public" ${editing?.visibility === "public" ? "selected" : ""}>Public</option>
                <option value="draft" ${editing?.visibility === "draft" ? "selected" : ""}>Draft</option>
              </select></div>
              <div class="field"><label>Flags</label><label class="field-check"><input id="p-featured" name="featured" type="checkbox" ${editing?.featured ? "checked" : ""} /> Featured</label></div>
              <div class="field full"><div class="actions">
                <button class="btn btn-primary" type="submit">${editing ? "Update project" : "Create project"}</button>
                <button class="btn btn-secondary" type="button" id="reset-project">Reset</button>
              </div></div>
            </form>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h2>All projects</h2><span class="tiny muted">Sorted by order</span></div>
          <div class="panel-body table-wrap">
            <table>
              <thead><tr><th>Order</th><th>Title / org</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${sorted(data.projects).map((p) => `
                  <tr>
                    <td class="mono">${esc(p.order)}</td>
                    <td><strong>${esc(p.title)}</strong><div class="tiny muted">${esc(p.org)}</div></td>
                    <td>${badge(p.visibility)} ${p.featured ? '<span class="badge badge-draft">Featured</span>' : ""}</td>
                    <td><div class="row-actions">
                      <button class="btn btn-sm btn-secondary" data-action="edit-project" data-id="${esc(p.id)}">Edit</button>
                      <button class="btn btn-sm btn-secondary" data-action="move-project" data-id="${esc(p.id)}" data-dir="-1">↑</button>
                      <button class="btn btn-sm btn-secondary" data-action="move-project" data-id="${esc(p.id)}" data-dir="1">↓</button>
                      <button class="btn btn-sm btn-danger" data-action="delete-project" data-id="${esc(p.id)}">Delete</button>
                    </div></td>
                  </tr>
                `).join("") || `<tr><td colspan="4" class="empty">No projects yet.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function skillsView() {
    const editing = editingId ? data.skills.find((s) => s.id === editingId) : null;
    return `
      <div class="admin-grid cols-2">
        <div class="panel">
          <div class="panel-head"><h2>${editing ? "Edit skill" : "Add skill"}</h2><span class="tiny muted">${data.skills.length} total</span></div>
          <div class="panel-body">
            <form id="skill-form" class="form-grid">
              <div class="field"><label for="s-name">Skill name</label><input id="s-name" name="name" required value="${esc(editing?.name || "")}" /></div>
              <div class="field"><label for="s-level">Level (0–100)</label><input id="s-level" name="level" type="number" min="0" max="100" value="${esc(editing?.level ?? 80)}" /></div>
              <div class="field"><label for="s-category">Category</label><input id="s-category" name="category" value="${esc(editing?.category || "Backend")}" /></div>
              <div class="field"><label for="s-icon">Icon / short label</label><input id="s-icon" name="icon" value="${esc(editing?.icon || "")}" /></div>
              <div class="field full"><div class="actions">
                <button class="btn btn-primary" type="submit">${editing ? "Update skill" : "Create skill"}</button>
                <button class="btn btn-secondary" type="button" id="reset-skill">Reset</button>
              </div></div>
            </form>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h2>All skills</h2><span class="tiny muted">Sorted by level</span></div>
          <div class="panel-body table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Category</th><th>Level</th><th>Actions</th></tr></thead>
              <tbody>
                ${[...data.skills].sort((a, b) => (b.level || 0) - (a.level || 0)).map((s) => `
                  <tr>
                    <td><strong>${esc(s.name)}</strong><div class="tiny muted">${esc(s.icon)}</div></td>
                    <td>${esc(s.category)}</td>
                    <td>${esc(s.level)}%</td>
                    <td><div class="row-actions">
                      <button class="btn btn-sm btn-secondary" data-action="edit-skill" data-id="${esc(s.id)}">Edit</button>
                      <button class="btn btn-sm btn-danger" data-action="delete-skill" data-id="${esc(s.id)}">Delete</button>
                    </div></td>
                  </tr>
                `).join("") || `<tr><td colspan="4" class="empty">No skills yet.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function experienceView() {
    const editing = editingId ? data.experience.find((e) => e.id === editingId) : null;
    return `
      <div class="admin-grid cols-2">
        <div class="panel">
          <div class="panel-head"><h2>${editing ? "Edit experience" : "Add experience"}</h2><span class="tiny muted">${data.experience.length} total</span></div>
          <div class="panel-body">
            <form id="experience-form" class="form-grid">
              <div class="field"><label for="e-company">Company / project</label><input id="e-company" name="company" required value="${esc(editing?.company || "")}" /></div>
              <div class="field"><label for="e-role">Role</label><input id="e-role" name="role" value="${esc(editing?.role || "")}" /></div>
              <div class="field"><label for="e-period">Period</label><input id="e-period" name="period" placeholder="Jul 2023 – Present" value="${esc(editing?.period || "")}" /></div>
              <div class="field"><label for="e-order">Order</label><input id="e-order" name="order" type="number" value="${esc(editing?.order ?? data.experience.length + 1)}" /></div>
              <div class="field full"><label for="e-description">Description</label><textarea id="e-description" name="description" required>${esc(editing?.description || "")}</textarea></div>
              <div class="field full"><div class="actions">
                <button class="btn btn-primary" type="submit">${editing ? "Update experience" : "Create experience"}</button>
                <button class="btn btn-secondary" type="button" id="reset-experience">Reset</button>
              </div></div>
            </form>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h2>Timeline</h2><span class="tiny muted">Sorted by order</span></div>
          <div class="panel-body table-wrap">
            <table>
              <thead><tr><th>Order</th><th>Company / role</th><th>Actions</th></tr></thead>
              <tbody>
                ${sorted(data.experience).map((e) => `
                  <tr>
                    <td class="mono">${esc(e.order)}</td>
                    <td><strong>${esc(e.company)}</strong><div class="tiny muted">${esc(e.role)} · ${esc(e.period)}</div></td>
                    <td><div class="row-actions">
                      <button class="btn btn-sm btn-secondary" data-action="edit-experience" data-id="${esc(e.id)}">Edit</button>
                      <button class="btn btn-sm btn-secondary" data-action="move-experience" data-id="${esc(e.id)}" data-dir="-1">↑</button>
                      <button class="btn btn-sm btn-secondary" data-action="move-experience" data-id="${esc(e.id)}" data-dir="1">↓</button>
                      <button class="btn btn-sm btn-danger" data-action="delete-experience" data-id="${esc(e.id)}">Delete</button>
                    </div></td>
                  </tr>
                `).join("") || `<tr><td colspan="3" class="empty">No experience entries yet.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function learningView() {
    const editing = editingId ? data.learning.find((l) => l.id === editingId) : null;
    return `
      <div class="admin-grid cols-2">
        <div class="panel">
          <div class="panel-head"><h2>${editing ? "Edit learning entry" : "Add learning entry"}</h2><span class="tiny muted">${data.learning.length} total</span></div>
          <div class="panel-body">
            <form id="learning-form" class="form-grid">
              <div class="field"><label for="l-code">Code (V0, V1, etc.)</label><input id="l-code" name="code" required value="${esc(editing?.code || "")}" /></div>
              <div class="field"><label for="l-status">Status</label><select id="l-status" name="status">
                ${["private", "planned", "recording", "public"].map((s) => `<option value="${s}" ${editing?.status === s ? "selected" : ""}>${esc(s)}</option>`).join("")}
              </select></div>
              <div class="field full"><label for="l-title">Title</label><input id="l-title" name="title" required value="${esc(editing?.title || "")}" /></div>
              <div class="field full"><label for="l-topic">Topic / angle</label><input id="l-topic" name="topic" value="${esc(editing?.topic || "")}" /></div>
              <div class="field"><label for="l-order">Order</label><input id="l-order" name="order" type="number" value="${esc(editing?.order ?? data.learning.length + 1)}" /></div>
              <div class="field"><label>&nbsp;</label><div class="field-check"><input id="l-notes" name="notes" type="hidden" /> Notes are below</div></div>
              <div class="field full"><label for="l-notes-text">Notes</label><textarea id="l-notes-text" name="notes-text">${esc(editing?.notes || "")}</textarea></div>
              <div class="field full"><div class="actions">
                <button class="btn btn-primary" type="submit">${editing ? "Update entry" : "Create entry"}</button>
                <button class="btn btn-secondary" type="button" id="reset-learning">Reset</button>
              </div></div>
            </form>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h2>All entries</h2><span class="tiny muted">V0–V10</span></div>
          <div class="panel-body table-wrap">
            <table>
              <thead><tr><th>Code</th><th>Title / topic</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${sorted(data.learning).map((l) => `
                  <tr>
                    <td class="mono">${esc(l.code)}</td>
                    <td><strong>${esc(l.title)}</strong><div class="tiny muted">${esc(l.topic)}</div></td>
                    <td>${badge(l.status)}</td>
                    <td><div class="row-actions">
                      <button class="btn btn-sm btn-secondary" data-action="edit-learning" data-id="${esc(l.id)}">Edit</button>
                      <button class="btn btn-sm btn-secondary" data-action="move-learning" data-id="${esc(l.id)}" data-dir="-1">↑</button>
                      <button class="btn btn-sm btn-secondary" data-action="move-learning" data-id="${esc(l.id)}" data-dir="1">↓</button>
                      <button class="btn btn-sm btn-danger" data-action="delete-learning" data-id="${esc(l.id)}">Delete</button>
                    </div></td>
                  </tr>
                `).join("") || `<tr><td colspan="4" class="empty">No learning entries yet.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function settingsView() {
    const p = data.profile;
    const s = data.settings;
    return `
      <div class="admin-grid cols-2">
        <div class="panel">
          <div class="panel-head"><h2>Profile &amp; site settings</h2><span class="tiny muted">Landing page</span></div>
          <div class="panel-body">
            <form id="settings-form" class="form-grid">
              <div class="field"><label for="set-name">Name</label><input id="set-name" name="name" value="${esc(p.name)}" /></div>
              <div class="field"><label for="set-role">Role / title</label><input id="set-role" name="role" value="${esc(p.role)}" /></div>
              <div class="field full"><label for="set-headline">Headline</label><input id="set-headline" name="headline" value="${esc(p.headline)}" /></div>
              <div class="field"><label for="set-location">Location</label><input id="set-location" name="location" value="${esc(p.location)}" /></div>
              <div class="field"><label for="set-email">Email</label><input id="set-email" name="email" type="email" value="${esc(p.email)}" /></div>
              <div class="field"><label for="set-phone">Phone</label><input id="set-phone" name="phone" value="${esc(p.phone)}" /></div>
              <div class="field"><label for="set-linkedin">LinkedIn URL</label><input id="set-linkedin" name="linkedin" value="${esc(p.linkedin)}" /></div>
              <div class="field"><label for="set-youtube">YouTube URL</label><input id="set-youtube" name="youtube" value="${esc(p.youtube)}" /></div>
              <div class="field"><label for="set-github">GitHub URL</label><input id="set-github" name="github" value="${esc(p.github || "")}" /></div>
              <div class="field"><label for="set-resume">Resume file / URL</label><input id="set-resume" name="resume" value="${esc(p.resume)}" /></div>
              <div class="field full"><label for="set-about">About</label><textarea id="set-about" name="about">${esc(p.about)}</textarea></div>
              <div class="field full"><label for="set-focus">Focus areas (one per line)</label><textarea id="set-focus" name="focus">${esc((p.focusAreas || []).join("\n"))}</textarea></div>
              <div class="field"><label for="set-site-title">Site title</label><input id="set-site-title" name="siteTitle" value="${esc(s.siteTitle || "")}" /></div>
              <div class="field"><label for="set-hero-badge">Hero badge</label><input id="set-hero-badge" name="heroBadge" value="${esc(s.heroBadge || "")}" /></div>
              <div class="field"><label for="set-passcode">Admin passcode</label><input id="set-passcode" name="adminPasscode" value="${esc(s.adminPasscode || DEFAULT_PASS)}" /></div>
              <div class="field full"><div class="actions">
                <button class="btn btn-primary" type="submit">Save settings</button>
                <button class="btn btn-secondary" type="button" id="reset-settings">Reset to defaults</button>
              </div></div>
            </form>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h2>Backup &amp; data</h2><span class="tiny muted">localStorage</span></div>
          <div class="panel-body">
            <div class="actions">
              <button class="btn btn-primary" id="export-2">Export JSON</button>
              <button class="btn btn-secondary" id="import-btn">Import JSON</button>
              <input type="file" id="import-file" accept="application/json" hidden />
              <button class="btn btn-danger" id="reset-data">Reset all demo data</button>
            </div>
            <p class="admin-help mt-4">Export before changes you want to keep. Import replaces the current local data. This is a local prototype; the passcode is stored in the browser and is not production security.</p>
            <div class="panel mt-4" style="padding: 1rem;">
              <strong class="small">Data health</strong>
              <div class="tiny muted mt-2">
                Projects: ${data.projects.length} · Skills: ${data.skills.length} · Experience: ${data.experience.length} · Learning: ${data.learning.length}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindViewEvents() {
    const view = document.getElementById("view");

    view.querySelectorAll("[data-goto]").forEach((button) => {
      button.addEventListener("click", () => {
        currentView = button.dataset.goto;
        editingId = null;
        document.querySelectorAll("#admin-nav button").forEach((b) => b.classList.toggle("active", b.dataset.view === currentView));
        renderAdmin();
      });
    });

    view.querySelectorAll("[data-action]").forEach((button) => {
      button.addEventListener("click", () => handleAction(button.dataset.action, button.dataset.id, button.dataset.dir));
    });

    const projectForm = document.getElementById("project-form");
    if (projectForm) {
      projectForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const fd = getForm(projectForm);
        const file = document.getElementById("p-file").files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = () => { fd.image = reader.result; saveProject(fd); };
          reader.readAsDataURL(file);
        } else {
          saveProject(fd);
        }
      });
      document.getElementById("reset-project").addEventListener("click", () => { editingId = null; renderAdmin(); });
    }

    const skillForm = document.getElementById("skill-form");
    if (skillForm) {
      skillForm.addEventListener("submit", (event) => {
        event.preventDefault();
        saveSkill(getForm(skillForm));
      });
      document.getElementById("reset-skill").addEventListener("click", () => { editingId = null; renderAdmin(); });
    }

    const experienceForm = document.getElementById("experience-form");
    if (experienceForm) {
      experienceForm.addEventListener("submit", (event) => {
        event.preventDefault();
        saveExperience(getForm(experienceForm));
      });
      document.getElementById("reset-experience").addEventListener("click", () => { editingId = null; renderAdmin(); });
    }

    const learningForm = document.getElementById("learning-form");
    if (learningForm) {
      learningForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const fd = getForm(learningForm);
        fd.notes = document.getElementById("l-notes-text").value;
        saveLearning(fd);
      });
      document.getElementById("reset-learning").addEventListener("click", () => { editingId = null; renderAdmin(); });
    }

    const settingsForm = document.getElementById("settings-form");
    if (settingsForm) {
      settingsForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const fd = getForm(settingsForm);
        saveSettings(fd);
      });
      document.getElementById("reset-settings").addEventListener("click", () => {
        if (!confirm("Reset profile and settings to defaults?")) return;
        data = JSON.parse(JSON.stringify(window.PORTFOLIO_DEFAULT));
        data.settings.adminPasscode = DEFAULT_PASS;
        persistAndRender("Defaults restored.");
      });
    }

    document.getElementById("export-2")?.addEventListener("click", exportJson);
    document.getElementById("import-btn")?.addEventListener("click", () => document.getElementById("import-file").click());
    document.getElementById("import-file")?.addEventListener("change", importJson);
    document.getElementById("reset-data")?.addEventListener("click", () => {
      if (!confirm("Reset all local portfolio data to defaults?")) return;
      data = JSON.parse(JSON.stringify(window.PORTFOLIO_DEFAULT));
      data.settings.adminPasscode = DEFAULT_PASS;
      persistAndRender("Demo data restored.");
    });
  }

  function handleAction(action, id, dir) {
    if (action === "edit-project") {
      editingId = id;
      currentView = "projects";
      syncNav();
      renderAdmin();
      document.getElementById("project-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (action === "delete-project") {
      if (!confirm("Delete this project?")) return;
      data.projects = data.projects.filter((p) => p.id !== id);
      if (editingId === id) editingId = null;
      persistAndRender("Project deleted.");
    } else if (action === "move-project") {
      moveItem(data.projects, id, Number(dir));
    } else if (action === "edit-skill") {
      editingId = id;
      currentView = "skills";
      syncNav();
      renderAdmin();
    } else if (action === "delete-skill") {
      if (!confirm("Delete this skill?")) return;
      data.skills = data.skills.filter((s) => s.id !== id);
      if (editingId === id) editingId = null;
      persistAndRender("Skill deleted.");
    } else if (action === "edit-experience") {
      editingId = id;
      currentView = "experience";
      syncNav();
      renderAdmin();
    } else if (action === "delete-experience") {
      if (!confirm("Delete this experience entry?")) return;
      data.experience = data.experience.filter((e) => e.id !== id);
      if (editingId === id) editingId = null;
      persistAndRender("Experience entry deleted.");
    } else if (action === "move-experience") {
      moveItem(data.experience, id, Number(dir));
    } else if (action === "edit-learning") {
      editingId = id;
      currentView = "learning";
      syncNav();
      renderAdmin();
    } else if (action === "delete-learning") {
      if (!confirm("Delete this learning entry?")) return;
      data.learning = data.learning.filter((l) => l.id !== id);
      if (editingId === id) editingId = null;
      persistAndRender("Learning entry deleted.");
    } else if (action === "move-learning") {
      moveItem(data.learning, id, Number(dir));
    }
  }

  function moveItem(items, id, dir) {
    const sortedItems = sorted(items);
    const index = sortedItems.findIndex((item) => item.id === id);
    const target = index + dir;
    if (index < 0 || target < 0 || target >= sortedItems.length) return;
    [sortedItems[index].order, sortedItems[target].order] = [sortedItems[target].order, sortedItems[index].order];
    persistAndRender("Order updated.");
  }

  function syncNav() {
    document.querySelectorAll("#admin-nav button").forEach((b) => b.classList.toggle("active", b.dataset.view === currentView));
  }

  function saveProject(fd) {
    const payload = {
      id: editingId || uid("p"),
      title: fd.title,
      org: fd.org || "",
      role: fd.role || "",
      period: fd.period || "",
      summary: fd.summary,
      stack: fd.stack || "",
      image: fd.image || "",
      url: fd.url || "",
      order: Number(fd.order) || 0,
      visibility: fd.visibility || "public",
      featured: fd.featured === "on"
    };
    if (editingId) {
      const index = data.projects.findIndex((p) => p.id === editingId);
      if (index >= 0) data.projects[index] = payload;
    } else {
      data.projects.push(payload);
    }
    editingId = null;
    persistAndRender("Project saved.");
  }

  function saveSkill(fd) {
    const payload = {
      id: editingId || uid("s"),
      name: fd.name,
      level: Number(fd.level) || 0,
      category: fd.category || "Backend",
      icon: fd.icon || ""
    };
    if (editingId) {
      const index = data.skills.findIndex((s) => s.id === editingId);
      if (index >= 0) data.skills[index] = payload;
    } else {
      data.skills.push(payload);
    }
    editingId = null;
    persistAndRender("Skill saved.");
  }

  function saveExperience(fd) {
    const payload = {
      id: editingId || uid("e"),
      company: fd.company,
      role: fd.role || "",
      period: fd.period || "",
      description: fd.description,
      order: Number(fd.order) || 0
    };
    if (editingId) {
      const index = data.experience.findIndex((e) => e.id === editingId);
      if (index >= 0) data.experience[index] = payload;
    } else {
      data.experience.push(payload);
    }
    editingId = null;
    persistAndRender("Experience saved.");
  }

  function saveLearning(fd) {
    const payload = {
      id: editingId || uid("l"),
      code: fd.code,
      title: fd.title,
      topic: fd.topic || "",
      status: fd.status || "private",
      notes: fd.notes || "",
      order: Number(fd.order) || 0
    };
    if (editingId) {
      const index = data.learning.findIndex((l) => l.id === editingId);
      if (index >= 0) data.learning[index] = payload;
    } else {
      data.learning.push(payload);
    }
    editingId = null;
    persistAndRender("Learning entry saved.");
  }

  function saveSettings(fd) {
    data.profile.name = fd.name;
    data.profile.role = fd.role;
    data.profile.headline = fd.headline;
    data.profile.location = fd.location;
    data.profile.email = fd.email;
    data.profile.phone = fd.phone;
    data.profile.linkedin = fd.linkedin;
    data.profile.youtube = fd.youtube;
    data.profile.github = fd.github || "";
    data.profile.resume = fd.resume;
    data.profile.about = fd.about;
    data.profile.focusAreas = String(fd.focus || "").split("\n").map((s) => s.trim()).filter(Boolean);
    data.settings.siteTitle = fd.siteTitle;
    data.settings.heroBadge = fd.heroBadge;
    data.settings.adminPasscode = fd.adminPasscode || DEFAULT_PASS;
    persistAndRender("Settings saved. Log in again if the passcode changed.");
  }

  function persistAndRender(message) {
    saveData();
    renderAdmin();
    toast(message);
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    toast("JSON exported.");
  }

  function importJson(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || !parsed.profile || !Array.isArray(parsed.projects)) throw new Error("Invalid portfolio JSON");
        data = parsed;
        data.settings = data.settings || {};
        data.settings.adminPasscode = data.settings.adminPasscode || DEFAULT_PASS;
        persistAndRender("JSON imported.");
      } catch (err) {
        alert("Could not import: " + err.message);
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  }
})();