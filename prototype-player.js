(() => {
  const config = window.prototypeConfig;
  if (!config) return;
  if (new URLSearchParams(location.search).has("embed")) document.documentElement.classList.add("is-embed");
  const stage = document.querySelector("#prototype-stage");
  const contextTitle = document.querySelector("#prototype-title");
  const contextCopy = document.querySelector("#prototype-copy");
  const stepCount = document.querySelector("#prototype-step-count");
  const dots = document.querySelector("#prototype-progress");
  const back = document.querySelector("#prototype-back");
  const restart = document.querySelector("#prototype-restart");
  const history = [0];
  let current = 0;

  function goTo(index) {
    current = index;
    history.push(index);
    render();
  }

  function render() {
    const item = config.steps[current];
    contextTitle.textContent = item.title;
    contextCopy.textContent = item.copy;
    stepCount.textContent = `${String(current + 1).padStart(2, "0")} / ${String(config.steps.length).padStart(2, "0")}`;
    dots.replaceChildren(...config.steps.map((step, index) => {
      const dot = document.createElement("button");
      dot.className = "prototype-step-dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to ${step.title}`);
      dot.setAttribute("aria-current", index === current ? "true" : "false");
      dot.addEventListener("click", () => goTo(index));
      return dot;
    }));

    const screen = document.createElement("div");
    screen.className = "prototype-screen";
    if (item.success) {
      screen.innerHTML = `<div class="prototype-success"><div class="success-brand"><span class="success-brand-mark">P</span><span>PANACEA</span></div><div class="success-icon" aria-hidden="true">✓</div><h2>Thanks for sharing.</h2><p>Your visit report is saved and will be reviewed before it appears to the community.</p><div class="success-note"><strong>What happens next?</strong>A moderator checks the report for useful context and respectful language. Community reports remain distinct from official inspections.</div><button class="success-action" type="button">Back to exploring</button></div>`;
      screen.querySelector(".success-action").addEventListener("click", () => goTo(0));
    } else {
      screen.style.aspectRatio = `${item.width} / ${item.height}`;
      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.alt;
      image.width = item.width;
      image.height = item.height;
      screen.append(image);
      for (const hotspot of item.hotspots || []) {
        const button = document.createElement("button");
        button.className = "prototype-hotspot";
        button.type = "button";
        button.setAttribute("aria-label", hotspot.label);
        button.title = hotspot.label;
        button.style.left = `${hotspot.x / item.width * 100}%`;
        button.style.top = `${hotspot.y / item.height * 100}%`;
        button.style.width = `${hotspot.w / item.width * 100}%`;
        button.style.height = `${hotspot.h / item.height * 100}%`;
        button.addEventListener("click", () => goTo(hotspot.to));
        screen.append(button);
      }
    }
    stage.replaceChildren(screen);
    if (!item.success && (item.hotspots || []).length) {
      const hint = document.createElement("div");
      hint.className = "prototype-tap-hint";
      hint.setAttribute("aria-hidden", "true");
      hint.textContent = "Tap a glowing target";
      stage.append(hint);
    }
    back.disabled = history.length < 2;
    back.style.opacity = back.disabled ? ".45" : "1";
  }

  back.addEventListener("click", () => {
    if (history.length > 1) history.pop();
    current = history[history.length - 1];
    render();
  });
  restart.addEventListener("click", () => { history.splice(0, history.length, 0); current = 0; render(); });
  render();
})();

