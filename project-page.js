(() => {
  const esc = value => String(value || "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const safeAsset = value => {
    if (typeof value !== "string") return "";
    if (/^https:\/\//i.test(value)) return value;
    const path = value.replace(/^\/(?!\/)/, "");
    return /^[\w.-]+(?:\/[\w.%?&=#-]+)*$/.test(path) && !path.split("/").includes("..") ? path : "";
  };
  const paragraphs = value => String(value || "").split(/\n\s*\n/).filter(Boolean).map(part => {
    const colon = part.indexOf(":");
    if (colon > 0 && colon < 55) return `<p><strong>${esc(part.slice(0,colon))}:</strong>${esc(part.slice(colon + 1))}</p>`;
    return `<p>${esc(part).replace(/\n/g,"<br>")}</p>`;
  }).join("");
  const facts = project => [
    ["ROLE",project.role],["RESPONSIBILITIES",project.responsibilities],["SCOPE",project.scope],["PLATFORM",project.platform],["STATUS",project.status]
  ].filter(([,value]) => value).map(([label,value]) => `<div><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`).join("");
  const section = (heading, body) => body ? `<section class="case-section"><h2>${esc(heading)}</h2><div class="case-section-copy">${paragraphs(body)}</div></section>` : "";
  const load = async () => {
    const response = await fetch("content/projects.json", { cache: "no-cache" });
    if (!response.ok) throw new Error("Projects could not be loaded.");
    const items = await response.json();
    const slug = new URLSearchParams(location.search).get("slug");
    const projects = items.filter(item => item && item.published !== false && item.slug);
    const project = projects.find(item => item.slug === slug);
    if (!project) throw new Error("This project is not available.");
    projects.sort((a,b) => Number(a.featuredOrder || 999) - Number(b.featuredOrder || 999));
    const next = projects[(projects.findIndex(item => item.slug === slug) + 1) % projects.length];
    const banner = safeAsset(project.banner);
    const screens = (Array.isArray(project.screens) ? project.screens : []).filter(screen => safeAsset(screen.image)).map(screen => `<figure><img src="${esc(safeAsset(screen.image))}" alt="${esc(screen.alt || screen.caption || project.title)}" loading="lazy"><figcaption>${esc(screen.caption || "Selected screen")}</figcaption></figure>`).join("");
    const prototype = project.prototypePath && (/^https:\/\//i.test(project.prototypePath) || /^[\w./-]+\.html(?:\?.*)?$/.test(project.prototypePath)) ? project.prototypePath : "";
    const frameSrc = prototype ? (prototype.startsWith("https://") ? prototype : `${prototype}${prototype.includes("?") ? "&" : "?"}embed=1`) : "";
    document.title = `${project.title} — Evie Odengle, Product Designer`;
    document.querySelector('meta[name="description"]').content = project.summary || project.intro || "Selected product design work by Evie Odengle.";
    document.getElementById("project-content").innerHTML = `
      <section class="case-intro"><p class="case-eyebrow">Selected work · ${esc(project.category || "Product design")}</p><h1>${esc(project.title)}:<br><em>${esc(project.heroHeadline || "Designed around people.")}</em></h1><p>${esc(project.intro || project.summary || "")}</p><div class="case-facts">${facts(project)}</div></section>
      ${banner ? `<img class="case-banner" src="${esc(banner)}" alt="${esc(project.title)} project banner" fetchpriority="high">` : ""}
      ${section("The challenge", project.challenge)}
      ${section("My approach", project.approach)}
      ${section("Design priorities", project.priorities)}
      ${screens ? `<section class="case-section"><h2>Selected screens</h2><div class="case-section-copy"><div class="case-screen-grid">${screens}</div></div></section>` : ""}
      ${prototype ? `<section class="prototype-section" id="prototype"><div class="prototype-heading"><h2>${esc(project.prototypeTitle || "Explore the prototype")}</h2><p>${esc(project.prototypeIntro || "Explore the interactive product prototype.")}</p></div><iframe class="prototype-embed" title="${esc(project.title)} interactive prototype" src="${esc(frameSrc)}" loading="lazy" allow="fullscreen"></iframe><a class="prototype-open" href="${esc(prototype)}" target="_blank" rel="noreferrer">Open the prototype in a new tab ↗</a></section>` : ""}
      ${section("Evidence and scope", project.evidence)}
      ${project.safetyNote ? `<div class="case-note">${esc(project.safetyNote)}</div>` : ""}
      <footer class="case-footer"><span>${esc(project.title)} · Product experience</span><a href="mailto:evieodengle@outlook.com">Discuss this project ↗</a>${next && next.slug !== project.slug ? `<a href="project.html?slug=${encodeURIComponent(next.slug)}">Next: ${esc(next.title)} →</a>` : ""}</footer>`;
  };
  load().catch(error => { document.getElementById("project-content").innerHTML = `<section class="case-intro"><p class="case-eyebrow">Portfolio project</p><h1>Project unavailable</h1><p>${esc(error.message)} Please return to <a href="index.html#work"><u>selected work</u></a>.</p></section>`; });
})();
