(() => {
  const esc = (value = "") => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const safeImage = value => {
    if (typeof value !== "string") return "";
    if (/^https:\/\//i.test(value)) return value;
    const path = value.replace(/^\/(?!\/)/, "");
    return /^[\w.-]+(?:\/[\w.%?&=#-]+)*$/.test(path) && !path.split("/").includes("..") ? path : "";
  };
  const loadProjects = async () => {
    const response = await fetch("content/projects.json", { cache: "no-cache" });
    if (!response.ok) throw new Error("Portfolio projects could not be loaded.");
    const projects = await response.json();
    return projects.filter(project => project && project.published !== false && project.slug && project.title).sort((a,b) => Number(a.featuredOrder || 999) - Number(b.featuredOrder || 999));
  };
  const grid = document.getElementById("project-grid");
  if (grid) {
    loadProjects().then(projects => {
      grid.innerHTML = projects.map((project, index) => {
        const image = safeImage(project.banner);
        const link = `project.html?slug=${encodeURIComponent(project.slug)}`;
        return `<a class="project-card cms-project-card" href="${link}" aria-label="Explore ${esc(project.title)} project">
          <div class="project-visual cms-project-visual"${image ? ` style="--project-image:url('${esc(image)}')"` : ""}><span class="visual-index">${String(index + 1).padStart(2,"0")}</span><span class="cms-project-stamp">${esc(project.title)}</span><span class="cms-project-view">View case study ↗</span></div>
          <div class="project-meta"><div><p class="eyebrow">${esc(project.category || "Selected work")}</p><h3>${esc(project.title)}</h3></div><span class="round-arrow" aria-hidden="true">↗</span></div>
          <p class="project-note">${esc(project.summary || "")}</p><span class="project-cta">Explore project <span aria-hidden="true">↗</span></span>
        </a>`;
      }).join("");
    }).catch(() => { grid.innerHTML = "<p>Selected work is temporarily unavailable. Please check back soon.</p>"; });
  }
})();
