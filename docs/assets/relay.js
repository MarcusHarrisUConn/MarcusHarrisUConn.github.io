document.addEventListener("DOMContentLoaded", () => {
  if (document.documentElement.dataset.station !== "relay") return;
  const home = document.querySelector(".home-hero");
  if (home) {
    home.insertAdjacentHTML("beforebegin", `<section class="scene">
<div class="opening">
<div class="affiliation">Station 03 &nbsp; / &nbsp; University of Connecticut</div>
<h1>Marcus<br>Harris</h1>
<p>Computational Credibility<br>Psychometrics &amp; Meta-Research</p>
<a href="research.html">Explore research <i class="bi bi-arrow-right"></i></a>
</div>
<button class="station-clock" data-open="terminal" title="Open station terminal" aria-label="Open station terminal"><span class="countdown"></span><span>4 &nbsp; 8 &nbsp; 15 &nbsp; 16 &nbsp; 23 &nbsp; 42</span></button>
</section>`);
    home.querySelector(".home-hero-copy").insertAdjacentHTML("afterbegin","<h2>About Marcus</h2>");
  }
  document.body.insertAdjacentHTML("beforeend", `<div class="workstation">
  <div class="console-strip">
    <span class="machine-id">MH-03</span>
    <span class="vents"></span>
    <button type="button" title="Radio contact" aria-label="Radio contact" data-open="desk"><i class="bi bi-broadcast"></i></button>
    <button type="button" title="Station terminal" aria-label="Station terminal" data-open="terminal"><i class="bi bi-terminal"></i></button>
    <span class="lamp"></span>
    <button type="button" title="Sleep monitor" aria-label="Sleep monitor" class="power" data-open="sleep"><i class="bi bi-power"></i></button>
  </div>
</div>
<dialog class="lodge" aria-label="Station console">
  <button class="dismiss" type="button" aria-label="Close" title="Close"><i class="bi bi-x-lg"></i></button>
  <section id="desk" hidden>
    <i class="bi bi-broadcast"></i>
    <h2>Radio contact</h2>
    <p>Marcus Harris · University of Connecticut</p>
    <a href="mailto:marcus.harris@uconn.edu">marcus.harris@uconn.edu</a>
    <button type="button" class="copy-address" title="Copy email" aria-label="Copy email"><i class="bi bi-clipboard"></i></button>
    <nav><a href="https://github.com/MarcusHarrisUConn">GitHub</a> · <a href="https://scholar.google.com/citations?hl=en&amp;user=sH_6JfsAAAAJ">Scholar</a> · <a href="https://orcid.org/0009-0002-7001-1584">ORCID</a></nav>
  </section>
  <section id="terminal" hidden>
    <div>STATION 03 / SYSTEM CLOCK</div>
    <output class="countdown"></output>
    <form>
      <label for="sequence">Enter sequence</label>
      <div><input id="sequence" autocomplete="off" maxlength="30" placeholder=">:" required>
      <button type="submit" aria-label="Submit sequence" title="Submit sequence"><i class="bi bi-arrow-return-left"></i></button></div>
    </form>
    <p role="status">Awaiting input.</p>
    <details><summary>Signal log</summary>04 · 08 · 15 · 16 · 23 · 42</details>
  </section>
  <section id="sleep" hidden>
    <button type="button" aria-label="Wake monitor"><time></time><span>4   8   15   16   23   42</span></button>
  </section>
</dialog>
`);

  const shell = document.querySelector(".workstation");
  const lodge = document.querySelector(".lodge");
  document.body.append(shell, lodge);
  let timer, deadline;
  const interval = 108 * 60000;
  try { deadline = Number(localStorage.getItem("station-deadline")); } catch {}
  function resetClock() {
    deadline = Date.now() + interval;
    try { localStorage.setItem("station-deadline", deadline); } catch {}
  }
  if (!deadline) resetClock();
  function updateClock() {
    const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    const digits = String(Math.floor(remaining / 60)).padStart(3,"0") + ":" + String(remaining % 60).padStart(2,"0");
    document.querySelectorAll(".countdown").forEach(el => el.textContent = remaining ? digits : "SYSTEM FAILURE");
  }
  updateClock();
  setInterval(updateClock,1000);
  const input = lodge.querySelector("input");
  const status = lodge.querySelector("[role=status]");
  lodge.querySelector("form").onsubmit = event => {
    event.preventDefault();
    if (input.value.trim().split(/[ ,·]+/).map(Number).join(" ") === "4 8 15 16 23 42") {
      resetClock();
      updateClock();
      status.textContent = "Sequence accepted. See you in another life.";
      input.value = "";
    } else {
      status.textContent = "Invalid sequence. Check the signal log.";
      input.select();
    }
    input.focus();
  };
  const copy = lodge.querySelector(".copy-address");
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText("marcus.harris@uconn.edu");
      copy.firstChild.className = "bi bi-check-lg";
      setTimeout(()=>copy.firstChild.className="bi bi-clipboard",1600);
    } catch { window.getSelection().selectAllChildren(copy.previousElementSibling); }
  };
  function tick() {
    lodge.querySelector("time").textContent = new Date().toLocaleTimeString("en-US",{hour12:true});
  }
  for (const key of document.querySelectorAll("[data-open]")) key.onclick = () => {
    const name = key.dataset.open;
    for (const section of lodge.querySelectorAll("section")) section.hidden = section.id !== name;

    if (name === "sleep") {
      tick();
      timer = setInterval(tick,1000);
    }
    lodge.showModal();
    if (name === "terminal") input.focus();
  };
  lodge.querySelector(".dismiss").onclick = () => lodge.close();
  lodge.onclick = e => {
    if (e.target === lodge || e.target.closest("#sleep")) lodge.close();
  };
  lodge.onkeydown = e => {
    if (!lodge.querySelector("#sleep").hidden) { e.preventDefault(); lodge.close(); }
  };
  lodge.onclose = () => clearInterval(timer);
  window.addEventListener("resize",()=>{if(lodge.open && !shell.offsetWidth && lodge.querySelector("#terminal").hidden) lodge.close()});
  const root = document.documentElement;
  const switcher = document.createElement("button");
  switcher.className = "room-switch";
  document.querySelector(".navbar-container").append(switcher);
  function sync() {
    const red = root.dataset.room === "hatch";
    switcher.innerHTML = red ? '<i class="bi bi-water"></i> The Island' : '<i class="bi bi-box-arrow-in-down"></i> The Hatch';
    switcher.title = red ? "Return to the island" : "Enter the The Hatch";
  }
  sync();
  switcher.onclick = async () => {
    const next = root.dataset.room === "hatch" ? "island" : "hatch";
    switcher.disabled = true;
    const curtain = document.createElement("div");
    curtain.className = "curtain";
    document.body.append(curtain);
    const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(motion) await curtain.animate([{clipPath:"inset(50% 0)"},{clipPath:"inset(0)"}],{duration:470,easing:"ease-in-out"}).finished;
    root.dataset.room = next;
    try { localStorage.setItem("island-view",next); } catch {}
    sync();
    if(motion) await curtain.animate([{clipPath:"inset(0)"},{clipPath:"inset(50% 0)"}],{duration:590,easing:"ease-in-out"}).finished;
    curtain.remove();
    switcher.disabled = false;
    switcher.focus({preventScroll:true});
  };
});

