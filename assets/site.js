{
  const videos = window.HYPERDOC_VIDEOS || {};

  // Turns a YouTube or Google Drive link into its embeddable address.
  const embedUrl = (link) => {
    const youtube = link.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/);
    if (youtube) return "https://www.youtube-nocookie.com/embed/" + youtube[1];
    const drive = link.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
    if (drive) return "https://drive.google.com/file/d/" + drive[1] + "/preview";
    return null;
  };

  for (const frame of document.querySelectorAll("[data-video]")) {
    const link = (videos[frame.dataset.video] || "").trim();
    if (!link) continue;
    const embed = embedUrl(link);
    const player = document.createElement(embed ? "iframe" : "video");
    player.src = embed || link;
    player.title = frame.dataset.title;
    if (embed) {
      player.allow = "fullscreen; picture-in-picture; encrypted-media";
      player.allowFullscreen = true;
    } else {
      player.controls = true;
      player.preload = "metadata";
    }
    frame.replaceChildren(player);
    const section = frame.closest("[data-needs-video]");
    if (section) section.hidden = false;
  }

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const press = (buttons, active) => buttons.forEach((b) => b.setAttribute("aria-pressed", b === active));

  // Home page: each method button shows its result.
  const calls = [...document.querySelectorAll("[data-call]")];
  for (const button of calls) {
    button.addEventListener("click", () => {
      press(calls, button);
      for (const out of document.querySelectorAll("[data-out]")) out.hidden = out.dataset.out !== button.dataset.call;
    });
  }

  // Home page: the circles turn around the portfolio. They stop under the mouse or
  // the keyboard focus, and can be dragged round by hand.
  const orbit = document.querySelector(".orbit");
  if (orbit) {
    const pause = document.querySelector(".pause");
    const speed = 7; // degrees per second
    let angle = 0, last = 0, running = !calm, over = false, grip = null, moved = false;
    const place = () => orbit.style.setProperty("--a", angle.toFixed(2) + "deg");
    const pointerAngle = (e) => {
      const box = orbit.getBoundingClientRect();
      return Math.atan2(e.clientY - box.top - box.height / 2, e.clientX - box.left - box.width / 2) * 180 / Math.PI;
    };
    const frame = (now) => {
      const step = Math.min(now - last, 100) / 1000;
      last = now;
      if (running && !over && grip === null && !orbit.querySelector(":focus-visible")) {
        angle = (angle + speed * step) % 360;
        place();
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);

    const label = () => { pause.textContent = running ? "Pause rotation" : "Start rotation"; };
    pause.hidden = false;
    label();
    pause.addEventListener("click", () => { running = !running; label(); });

    orbit.addEventListener("pointerover", (e) => { over = e.pointerType === "mouse" && !!e.target.closest("a"); });
    orbit.addEventListener("pointerleave", () => { over = false; });
    orbit.addEventListener("pointerdown", (e) => { grip = pointerAngle(e); moved = false; });
    addEventListener("pointermove", (e) => {
      if (grip === null) return;
      const now = pointerAngle(e);
      const delta = ((now - grip + 540) % 360) - 180;
      if (!moved && Math.abs(delta) < 3) return;
      moved = true;
      orbit.classList.add("held");
      angle += delta;
      grip = now;
      place();
    });
    const release = () => { grip = null; orbit.classList.remove("held"); };
    addEventListener("pointerup", release);
    addEventListener("pointercancel", release);
    // Letting go after a drag must not open the page under the pointer.
    orbit.addEventListener("click", (e) => { if (moved) { e.preventDefault(); moved = false; } });
  }

  // Portfolio: filter the projects by technology.
  const filters = [...document.querySelectorAll("[data-filter]")];
  const projects = [...document.querySelectorAll(".project")];
  const techs = (project) => project.dataset.tech.split(/[,()]/).map((t) => t.trim());
  const filterBy = (tech) => {
    press(filters, filters.find((b) => b.dataset.filter === tech));
    let shown = 0;
    for (const project of projects) {
      project.hidden = tech !== "All" && !techs(project).includes(tech);
      if (!project.hidden) shown++;
    }
    document.querySelector(".count").textContent =
      tech === "All" ? `${shown} projects` : `${shown} ${shown === 1 ? "project uses" : "projects use"} ${tech}`;
  };
  if (filters.length) {
    for (const button of filters) button.addEventListener("click", () => filterBy(button.dataset.filter));
    filterBy("All");
    // A link to a hidden project shows every project again.
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      const target = link && document.querySelector(link.getAttribute("href"));
      if (target && target.hidden) filterBy("All");
    });
  }

  // Portfolio: light up the architecture step by step.
  for (const button of document.querySelectorAll(".run")) {
    const flow = button.nextElementSibling;
    button.addEventListener("click", async () => {
      button.disabled = true;
      flow.classList.add("running");
      for (const step of flow.children) {
        step.classList.add("on");
        await new Promise((done) => setTimeout(done, 1100));
        step.classList.remove("on");
      }
      flow.classList.remove("running");
      button.disabled = false;
    });
  }

  // Blocks rise into place as they are reached.
  if (!calm && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("seen");
        watcher.unobserve(entry.target);
      }
    });
    for (const block of document.querySelectorAll(".project, .rows > div, .sheet, main h2")) {
      block.classList.add("rise");
      watcher.observe(block);
    }
  }
}
