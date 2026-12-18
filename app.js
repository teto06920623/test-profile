const cfg = window.PORTFOLIO_CONFIG;

const esc = (str) =>
  String(str ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

function renderStatic() {
  document.title = `${cfg.profile.name} | Cloud Portfolio`;
  document.getElementById("nav-brand").textContent = cfg.profile.name;
  document.getElementById("avatar").textContent = cfg.profile.initials;
  document.getElementById("hero-meta").textContent = `${cfg.profile.university} · ${cfg.profile.location}`;
  document.getElementById("hero-name").textContent = cfg.profile.name;
  document.getElementById("hero-role").textContent = cfg.profile.role;
  document.getElementById("hero-bio").textContent = cfg.profile.bio;

  document.getElementById("skills-list").innerHTML = cfg.skills
    .map((s) => `<span class="tag">${esc(s)}</span>`)
    .join("");

  document.getElementById("architecture-lines").innerHTML = cfg.cloudNotes.architectureLines
    .map((line) => `<li>${esc(line)}</li>`)
    .join("");
  document.getElementById("cost-note").textContent = cfg.cloudNotes.costAndCleanup;

  const links = [
    { label: "Email", href: `mailto:${cfg.contact.email}` },
    { label: "GitHub", href: cfg.contact.github },
    { label: "LinkedIn", href: cfg.contact.linkedin },
    { label: "Repository", href: cfg.contact.repoUrl }
  ];
  document.getElementById("contact-links").innerHTML = links
    .map((l) => `<a class="btn" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`)
    .join("");

  document.getElementById("footer-text").textContent =
    `© ${new Date().getFullYear()} ${cfg.profile.name} · Deployed via GitHub Actions`;
}

async function renderProjects() {
  let manifest = {};
  try {
    const res = await fetch("data/manifest.json", { cache: "no-store" });
    if (res.ok) manifest = await res.json();
  } catch {
    manifest = {};
  }

  document.getElementById("project-count").textContent = `${cfg.projects.length} items`;

  document.getElementById("projects-grid").innerHTML = cfg.projects.map((proj) => {
    const safeId = String(proj.id || proj.title).replace(/[^a-zA-Z0-9_\-\.]/g, "_").slice(0, 60);
    const meta = manifest[safeId] || {};

    let mediaHtml = `<span>Preview pending next workflow run</span>`;
    if (meta.screenshot) {
      mediaHtml = `<img src="${esc(meta.screenshot)}" alt="${esc(proj.title)} screenshot" loading="lazy" />`;
    } else if (meta.localFile) {
      mediaHtml = `<span>${esc((meta.type || "FILE").toUpperCase())} saved locally</span>`;
    }

    const localBtn = meta.localFile
      ? `<a class="btn primary" href="${esc(meta.localFile)}" target="_blank" rel="noopener">Open Local Copy</a>`
      : "";

    const tagsHtml = (proj.tags || [])
      .map((t) => `<span class="tag">${esc(t)}</span>`)
      .join("");

    return `
      <article class="card project-card">
        <div class="project-media">${mediaHtml}</div>
        <div class="project-body">
          <h3>${esc(proj.title)}</h3>
          <p>${esc(proj.description)}</p>
          <div class="project-tags">${tagsHtml}</div>
          <div class="project-actions">
            ${localBtn}
            <a class="btn" href="${esc(proj.url)}" target="_blank" rel="noopener">Source Link</a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

renderStatic();
renderProjects();
