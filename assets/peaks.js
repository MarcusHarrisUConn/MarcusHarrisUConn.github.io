document.addEventListener("DOMContentLoaded", () => {
  const voyage = document.documentElement.dataset.station === "voyage";
  if (!voyage && document.documentElement.dataset.station !== "peaks") return;
  const home = document.querySelector(".home-hero");
  if (home) {
    home.insertAdjacentHTML("beforebegin", `<section class="scene">
<div class="opening">
<div class="affiliation">University of Connecticut</div>
<h1>Marcus<br>Harris</h1>
<p>Computational Credibility<br>Psychometrics &amp; Meta-Research</p>
<a href="research.html">Explore research <i class="bi bi-arrow-right"></i></a>
</div>
</section>`);
    home.querySelector(".home-hero-copy").insertAdjacentHTML("afterbegin","<h2>About Marcus</h2>");
    const scene = home.previousElementSibling;
    const art = document.createElement("div");
    art.className = "scene-effects";
    art.setAttribute("aria-hidden","true");
    scene.prepend(art);
    // Match the photograph's cover crop, including the shorter mobile sky.
    const compact = matchMedia("(max-width:760px), (max-height:599px)");
    function alignArt() {
      const w = scene.clientWidth, h = scene.clientHeight;
      const mobileSky = voyage && compact.matches;
      const scale = voyage ? 1672 / 941 : 1.5;
      const mobileRoom = !voyage && innerWidth <= 700;
      const height = mobileSky ? h * .64 : mobileRoom ? h * .68 : Math.max(h, w / scale);
      const width = height * scale;
      const x = mobileSky ? .87 : !voyage && innerWidth <= 700 ? .8 : .5;
      const y = mobileSky || mobileRoom ? 0 : .54;
      Object.assign(art.style, {
        width: width + "px", height: height + "px",
        left: (w - width) * x + "px", top: (h - height) * y + "px"
      });
    }
    new ResizeObserver(alignArt).observe(scene);
    compact.addEventListener("change",alignArt);
    alignArt();
    if (voyage) {
      // Follow existing points of light in the painted sky.
      const stars = [[141,25],[213,59],[308,52],[394,11],[193,183],[57,138],
        [367,211],[452,69],[561,150],[640,54],[731,85],[879,51],[457,386],
        [577,431],[286,537],[119,383],[502,308],[754,275],[540,236],[402,411]];
      stars.forEach(([x,y],i) => {
        const star = document.createElement("i");
        star.style.left = x/1672*100 + "%";
        star.style.top = y/941*100 + "%";
        star.style.animationDuration = 3.3 + i%7 * .71 + "s";
        star.style.animationDelay = -i * 1.73 + "s";
        art.append(star);
      });
    } else {
      art.innerHTML = `<svg viewBox="0 0 56 90" class="steam" fill="none" stroke="#fff6de" stroke-linecap="round">
        <path d="M25 88 C6 70 52 60 25 42 S20 15 30 5"/>
        <path d="M33 88 C50 64 7 63 31 39 S34 18 24 4"/>
        <path d="M20 87 C27 70 12 66 23 54 S47 25 30 8"/>
      </svg>`;
    }
  }
  document.body.insertAdjacentHTML("beforeend", `<div class="workstation">
  <div class="console-strip">
    <span class="machine-id">MH-02</span>
    <span class="vents"></span>
    <button type="button" title="Front desk" aria-label="Front desk" data-open="desk"><i class="bi bi-telephone-fill"></i></button>
    <button type="button" title="Coffee break" aria-label="Coffee break" data-open="coffee"><i class="bi bi-cup-hot-fill"></i></button>
    <span class="lamp"></span>
    <button type="button" title="Sleep monitor" aria-label="Sleep monitor" class="power" data-open="sleep"><i class="bi bi-power"></i></button>
  </div>
</div>
<dialog class="lodge" aria-label="Lodge services">
  <button class="dismiss" type="button" aria-label="Close" title="Close"><i class="bi bi-x-lg"></i></button>
  <section id="desk" hidden>
    <i class="bi bi-telephone-fill"></i>
    <h2>Front desk</h2>
    <p>Marcus Harris · University of Connecticut</p>
    <a href="mailto:marcus.harris@uconn.edu">marcus.harris@uconn.edu</a>
    <button type="button" class="copy-address" title="Copy email" aria-label="Copy email"><i class="bi bi-clipboard"></i></button>
    <nav><a href="https://github.com/MarcusHarrisUConn">GitHub</a> · <a href="https://scholar.google.com/citations?hl=en&amp;user=sH_6JfsAAAAJ">Scholar</a> · <a href="https://orcid.org/0009-0002-7001-1584">ORCID</a></nav>
  </section>
  <section id="coffee" hidden>
    <i class="bi bi-cup-hot-fill"></i>
    <h2>Double R · Coffee break</h2>
    <p role="status"></p>
    <button type="button" class="refill">Another cup</button>
  </section>
  <section id="sleep" hidden>
    <button type="button" aria-label="Wake monitor"><time></time><span>Population 51,201</span></button>
  </section>
</dialog>
`);

  const shell = document.querySelector(".workstation");
  const lodge = document.querySelector(".lodge");
  document.body.append(shell, lodge);
  const notes = voyage ? [
    "Day 01. We marked our destination before we set sail. The crew calls it preregistration.",
    "Day 09. Two navigators agree to the last decimal. Both used the same faulty compass.",
    "Day 17. Our chart shows only the ships that made it home. We have begun looking for the others.",
    "Day 31. The new route was a discovery. The old logbook confirms it was never the plan.",
    "Day 46. A second crew followed our log and found the same star. Tomorrow they try a different telescope.",
    "Day 70. The map is exquisite. The island is three miles to the east."
  ] : [
    "Diane, the coffee is excellent. The confidence interval is wider than we anticipated.",
    "The two datasets are identical. One has three more rows. I intend to look into this.",
    "A log can tell you a great deal. Especially the one your script wrote at 2:17 AM.",
    "The pie is missing. Whether it is missing at random remains an open question.",
    "Diane, we have replicated the result. Now we need to find out what it means.",
    "The third cup was exploratory. The first two were preregistered.",
    "Every observation has a story. Some have been entered twice.",
    "A significant difference in coffee temperature is not necessarily a difference you can taste.",
    "The model converged just before dawn. Nobody has heard from the residuals.",
    "Diane, the file marked final is dated three weeks before the file marked draft."
  ];
  let cup = 0, timer;
  function pour() {
    lodge.querySelector("#coffee p").textContent = notes[cup++ % notes.length];
  }
  lodge.querySelector(".refill").onclick = pour;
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
  for (const key of shell.querySelectorAll("button")) key.onclick = () => {
    const name = key.dataset.open;
    for (const section of lodge.querySelectorAll("section")) section.hidden = section.id !== name;
    if (name === "coffee") pour();
    if (name === "sleep") {
      tick();
      timer = setInterval(tick,1000);
    }
    lodge.showModal();
  };
  lodge.querySelector(".dismiss").onclick = () => lodge.close();
  lodge.onclick = e => {
    if (e.target === lodge || e.target.closest("#sleep")) lodge.close();
  };
  lodge.onkeydown = e => {
    if (!lodge.querySelector("#sleep").hidden) { e.preventDefault(); lodge.close(); }
  };
  lodge.onclose = () => clearInterval(timer);
  window.addEventListener("resize",()=>{if(lodge.open && !shell.offsetWidth) lodge.close()});
  const root = document.documentElement;
  const switcher = document.createElement("button");
  switcher.className = "room-switch";
  document.querySelector(".navbar-container").append(switcher);
  if (voyage) {
    shell.querySelector(".machine-id").textContent = "MH-04";
    lodge.setAttribute("aria-label","Shipboard services");
    for (const [id,label,icon] of [["desk","Correspondence","envelope"],["coffee","Captain’s log","journal-bookmark"]]) {
      const key = shell.querySelector('[data-open="'+id+'"]');
      key.title = label;
      key.setAttribute("aria-label",label);
      key.firstChild.className = lodge.querySelector("#"+id+" i").className = "bi bi-"+icon;
      lodge.querySelector("#"+id+" h2").textContent = label;
    }
    lodge.querySelector(".refill").textContent = "Next entry";
    lodge.querySelector("#sleep span").textContent = "MH-04 / Night watch";
    const chart = document.createElement("dialog");
    chart.className = "star-chart";
    chart.setAttribute("aria-label","Star chart");
    chart.innerHTML = `<button title="Return to ship" aria-label="Return to ship"><i class="bi bi-x-lg"></i></button>
      <nav><a href="research.html">Research</a><a href="projects.html">Projects</a>
      <a href="software.html">Software</a><a href="cv.html">CV</a></nav>`;
    document.body.append(chart);
    chart.querySelector("button").onclick = () => chart.close();
    switcher.innerHTML = '<i class="bi bi-compass"></i> Star Chart';
    switcher.onclick = () => chart.showModal();
    return;
  }
  function sync() {
    const red = root.dataset.room === "red";
    switcher.innerHTML = red ? '<i class="bi bi-tree"></i> The Valley' : '<i class="bi bi-door-open"></i> Red Room';
    switcher.title = red ? "Return to the valley" : "Enter the Red Room";
  }
  sync();
  switcher.onclick = async () => {
    const next = root.dataset.room === "red" ? "valley" : "red";
    switcher.disabled = true;
    const photo = new Image();
    photo.src = "assets/" + (next === "red" ? "room" : "valley") + ".jpg";
    await photo.decode().catch(()=>{});
    const curtain = document.createElement("div");
    curtain.className = "curtain";
    document.body.append(curtain);
    const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(motion) await curtain.animate([{clipPath:"inset(0 50%)"},{clipPath:"inset(0)"}],{duration:470,easing:"ease-in-out"}).finished;
    root.dataset.room = next;
    try { localStorage.setItem("northwest-room",next); } catch {}
    sync();
    if(motion) await curtain.animate([{clipPath:"inset(0)"},{clipPath:"inset(0 50%)"}],{duration:590,easing:"ease-in-out"}).finished;
    curtain.remove();
    switcher.disabled = false;
    switcher.focus({preventScroll:true});
  };
});

