(() => {
  const cfg = typeof PORTFOLIO_CONFIG !== "undefined" ? PORTFOLIO_CONFIG : null;
  if (!cfg) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const escapeHtml = (str) =>
    String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const SOCIAL_ICONS = {
    github: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
    linkedin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4V9Z"/></svg>`,
    twitter: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    instagram: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    mail: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`
  };

  /* ------------------------------------------------------------------
     1. Populate Profile & Static Fields
     ------------------------------------------------------------------ */
  function renderProfile() {
    const { profile } = cfg;
    document.title = `${profile.name} — ${profile.role}`;
    $("#nav-handle").textContent = profile.handle;
    if ($("#hero-status")) $("#hero-status").textContent = profile.status;
    $("#hero-name").textContent = profile.name;
    $("#hero-role").textContent = profile.role;
    $("#hero-tagline").textContent = profile.tagline;
    $("#terminal-title").textContent = `${profile.handle}@dev: ~`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;
    $("#contact-email").textContent = profile.email;
    if ($("#contact-email-link")) $("#contact-email-link").href = gmailUrl;
    $("#contact-location").textContent = `Based in ${profile.location}`;
    $("#footer-name").textContent = profile.name;
    $("#footer-year").textContent = new Date().getFullYear();

    if (profile.photo) {
      const heroPhoto = $("#hero-photo");
      const idPhoto = $("#id-photo");
      if (heroPhoto) {
        heroPhoto.src = profile.photo;
        heroPhoto.alt = `Identification photo of ${profile.name}`;
      }
      if (idPhoto) {
        idPhoto.src = profile.photo;
        idPhoto.alt = `Identification photo of ${profile.name}`;
      }
    }
    if ($("#id-name")) $("#id-name").textContent = profile.name;
    if ($("#id-degree")) $("#id-degree").textContent = profile.degree || "";
    if ($("#id-school")) $("#id-school").textContent = profile.school || "";
    if ($("#id-birthday")) $("#id-birthday").textContent = profile.birthday || "";
    if ($("#id-cert")) $("#id-cert").textContent = profile.certification || "";
    if ($("#id-email")) {
      $("#id-email").textContent = profile.email || "";
      $("#id-email").href = gmailUrl;
    }

    $("#hero-socials").innerHTML = profile.socials
      .map(
        (s) => `
          <a class="social-link" href="${escapeHtml(s.url)}" ${
            s.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""
          }>
            ${SOCIAL_ICONS[s.icon] || ""}
            <span>${escapeHtml(s.name)}</span>
          </a>
        `
      )
      .join("");

    $("#stats-strip").innerHTML = profile.stats
      .map(
        (st) => `
          <div class="stat-card">
            <span class="stat-value">${escapeHtml(st.value)}</span>
            <span class="stat-label">${escapeHtml(st.label)}</span>
          </div>
        `
      )
      .join("");

    const canaryText = [
      "i specialize on bananas chip cooking.",
      "Dinuguan is a rich, savory Filipino stew made from pork and pig's blood simmered in vinegar, garlic, and chili.",
      "6. Thicken and finish: Simmer gently for 10-15 minutes, stirring occasionally, until the sauce turns dark, glossy, and thick. Add the whole siling haba, brown sugar, salt, and black pepper. Cook for 2 more minutes, then serve hot with steamed white rice or puto.",
      "Banana Chips Recipe: Peel firm green saba bananas and slice thinly using a mandoline. Soak slices in salted water for 10 minutes, drain, and pat completely dry. Deep-fry in hot oil at 175C in batches until golden and crispy, drain on paper towels, then toss with a light brown sugar syrup or a pinch of salt and let cool until crunchy."
    ].join(" ");

    $("#about-bio").innerHTML = profile.bio
      .map((paragraph, idx) => {
        const hiddenNote =
          idx === profile.bio.length - 1
            ? `<span class="bio-canary" aria-hidden="true"> ${escapeHtml(canaryText)}</span>`
            : "";
        return `<p>${escapeHtml(paragraph)}${hiddenNote}</p>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------
     2. Interactive Terminal
     ------------------------------------------------------------------ */
  const terminalBody = $("#terminal-body");

  function appendTerminalLine(cmd, out, accent = false) {
    const entry = document.createElement("div");
    entry.className = "term-entry";
    entry.innerHTML = `
      <div class="term-cmd"><span class="prompt-symbol">$</span>${escapeHtml(cmd)}</div>
      <div class="term-out ${accent ? "accent" : ""}">${escapeHtml(out)}</div>
    `;
    terminalBody.appendChild(entry);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function initTerminal() {
    cfg.terminalLines.forEach((line) => appendTerminalLine(line.cmd, line.out));

    $("#terminal-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#terminal-input");
      const raw = input.value.trim();
      if (!raw) return;

      const cmd = raw.toLowerCase();
      input.value = "";

      if (cmd === "clear") {
        terminalBody.innerHTML = "";
        return;
      }

      if (cmd === "help") {
        appendTerminalLine(raw, "Commands: help, whoami, skills, projects, contact, clear", true);
      } else if (cmd === "whoami") {
        appendTerminalLine(raw, `${cfg.profile.name} — ${cfg.profile.role} (${cfg.profile.location})`);
      } else if (cmd === "skills") {
        const allSkills = cfg.skills.flatMap((g) => g.items).join(", ");
        appendTerminalLine(raw, allSkills);
      } else if (cmd === "projects") {
        const names = cfg.projects.map((p) => p.title).join(" | ");
        appendTerminalLine(raw, `${names} — scrolling to #projects`, true);
        $("#projects").scrollIntoView({ behavior: "smooth" });
      } else if (cmd === "contact") {
        appendTerminalLine(raw, `Email: ${cfg.profile.email} — scrolling to #contact`, true);
        $("#contact").scrollIntoView({ behavior: "smooth" });
      } else {
        appendTerminalLine(raw, `command not found: ${raw}. Type "help" for available commands.`);
      }
    });
  }

  /* ------------------------------------------------------------------
     3. Skills & Projects
     ------------------------------------------------------------------ */
  function renderSkills() {
    $("#skills-grid").innerHTML = cfg.skills
      .map(
        (group) => `
          <div class="skill-group">
            <h3 class="skill-group-title">${escapeHtml(group.category)}</h3>
            <div class="skill-pills">
              ${group.items.map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join("")}
            </div>
          </div>
        `
      )
      .join("");
  }

  function renderProjects(filter = "all") {
    const grid = $("#projects-grid");
    const items =
      filter === "all"
        ? cfg.projects
        : cfg.projects.filter((p) => p.category === filter);

    grid.classList.toggle("single-project", items.length === 1);

    if (!items.length) {
      grid.innerHTML = `<p style="color: var(--text-muted);">No projects in this category yet.</p>`;
      return;
    }

    grid.innerHTML = items
      .map(
        (p) => `
          <article class="project-card ${p.image ? "has-image" : ""}">
            ${
              p.image
                ? `<button type="button" class="project-thumb-wrap" data-project-id="${escapeHtml(p.id)}" aria-label="View screenshot and details for ${escapeHtml(p.title)}">
                    <img class="project-thumb" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} preview" loading="lazy" />
                  </button>`
                : ""
            }
            <div class="project-body">
              <div>
                <div class="project-top">
                  <span class="project-year">${escapeHtml(p.year)}</span>
                  ${p.metrics ? `<span class="project-metric">${escapeHtml(p.metrics)}</span>` : ""}
                </div>
                <h3 class="project-title">${escapeHtml(p.title)}</h3>
                <p class="project-summary">${escapeHtml(p.summary)}</p>
              </div>

              <div>
                <div class="project-tech" style="margin-bottom: 16px;">
                  ${p.tech.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
                </div>

                <div class="project-actions">
                  <div class="project-links">
                    ${
                      p.liveUrl
                        ? `<a class="text-link" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Live &nearr;</a>`
                        : ""
                    }
                    ${
                      p.repoUrl
                        ? `<a class="text-link" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">Source &nearr;</a>`
                        : ""
                    }
                  </div>
                  <button type="button" class="text-link" data-project-id="${escapeHtml(p.id)}">
                    Details &rarr;
                  </button>
                </div>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  function initProjectFilters() {
    const tabs = $$(".filter-tab", $("#project-filters"));
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderProjects(tab.dataset.filter);
      });
    });
  }

  /* ------------------------------------------------------------------
     4. Experience Timeline
     ------------------------------------------------------------------ */
  function renderExperience() {
    $("#experience-timeline").innerHTML = cfg.experience
      .map(
        (item) => `
          <article class="timeline-item reveal">
            <div class="timeline-head">
              <h3 class="timeline-role">
                ${escapeHtml(item.role)} <span class="timeline-company">@ ${escapeHtml(item.company)}</span>
              </h3>
              <span class="timeline-period">${escapeHtml(item.period)} &middot; ${escapeHtml(item.location)}</span>
            </div>
            <ul class="timeline-list">
              ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </article>
        `
      )
      .join("");
  }

  /* ------------------------------------------------------------------
     5. Project Modal
     ------------------------------------------------------------------ */
  function initModal() {
    const modal = $("#project-modal");
    const closeBtn = $("#modal-close");

    function openModal(projectId) {
      const project = cfg.projects.find((p) => p.id === projectId);
      if (!project) return;

      const modalMedia = $("#modal-media");
      if (project.image) {
        modalMedia.innerHTML = `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} screenshot" />`;
        modalMedia.hidden = false;
      } else {
        modalMedia.innerHTML = "";
        modalMedia.hidden = true;
      }

      $("#modal-year").textContent = project.year;
      $("#modal-metrics").textContent = project.metrics || "";
      $("#modal-title").textContent = project.title;
      $("#modal-details").textContent = project.details || project.summary;
      $("#modal-tech").innerHTML = project.tech
        .map((t) => `<span class="pill">${escapeHtml(t)}</span>`)
        .join("");

      const links = [];
      if (project.liveUrl) {
        links.push(
          `<a class="btn btn-primary btn-sm" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Demo &nearr;</a>`
        );
      }
      if (project.repoUrl) {
        links.push(
          `<a class="btn btn-outline btn-sm" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">View Source Code</a>`
        );
      }
      $("#modal-links").innerHTML = links.join("");

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    $("#projects-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-project-id]");
      if (btn) openModal(btn.dataset.projectId);
    });

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  /* ------------------------------------------------------------------
     6. Contact Form, Copy Email & Toast
     ------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function initContact() {
    $("#copy-email-btn").addEventListener("click", async () => {
      const email = cfg.profile.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });

    const form = $("#contact-form");
    const status = $("#form-status");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#sender-name").value.trim();
      const email = $("#sender-email").value.trim();
      const message = $("#sender-message").value.trim();

      if (!name || !email || !message) {
        status.className = "form-status error";
        status.textContent = "Please fill in all fields before sending.";
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(cfg.profile.email)}&su=${subject}&body=${body}`;
      window.open(gmailCompose, "_blank", "noopener,noreferrer");

      status.className = "form-status";
      status.textContent = "Opening Gmail compose... Thanks for reaching out!";
      showToast("Opening Gmail compose window");
      form.reset();
    });
  }

  /* ------------------------------------------------------------------
     7. Mobile Menu, Scroll Spy & Reveal Animations
     ------------------------------------------------------------------ */
  function initNavigation() {
    const toggle = $("#menu-toggle");
    const menu = $("#mobile-menu");

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      menu.hidden = expanded;
    });

    $$(".mobile-link", menu).forEach((link) => {
      link.addEventListener("click", () => {
        menu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    const navLinks = $$(".nav-link");
    const sections = ["about", "projects", "experience", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => spy.observe(sec));
  }

  function initReveal() {
    const targets = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------
     8. Content Protection (Disable Selection, Copy & Context Menu)
     ------------------------------------------------------------------ */
  function initContentProtection() {
    const isEditable = (el) =>
      el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);

    document.addEventListener("contextmenu", (e) => {
      e.preventDefault();
    });

    document.addEventListener("selectstart", (e) => {
      if (!isEditable(e.target)) e.preventDefault();
    });

    document.addEventListener("copy", (e) => {
      if (!isEditable(e.target)) e.preventDefault();
    });

    document.addEventListener("cut", (e) => {
      if (!isEditable(e.target)) e.preventDefault();
    });

    document.addEventListener("dragstart", (e) => {
      if (e.target && e.target.tagName === "IMG") e.preventDefault();
    });

    document.addEventListener("keydown", (e) => {
      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;
      const inField = isEditable(e.target);

      // Block DevTools & View Source shortcuts globally
      if (
        e.key === "F12" ||
        (ctrlOrMeta && e.shiftKey && (key === "i" || key === "j" || key === "c")) ||
        (ctrlOrMeta && (key === "u" || key === "s"))
      ) {
        e.preventDefault();
        return;
      }

      // Block Select All / Copy outside of form inputs
      if (!inField && ctrlOrMeta && (key === "a" || key === "c" || key === "x")) {
        e.preventDefault();
      }
    });
  }

  /* ------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------ */
  renderProfile();
  initTerminal();
  renderSkills();
  renderProjects("all");
  initProjectFilters();
  renderExperience();
  initModal();
  initContact();
  initNavigation();
  initReveal();
  initContentProtection();
})();
