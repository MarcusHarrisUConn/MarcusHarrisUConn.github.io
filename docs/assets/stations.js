document.addEventListener("DOMContentLoaded", () => {
  const current = document.documentElement.dataset.station;
  const directory = document.createElement("dialog");
  directory.className = "station-picker";
  directory.setAttribute("aria-labelledby", "station-title");
  directory.innerHTML = `
    <header><strong id="station-title">Station directory</strong>
      <button title="Close" aria-label="Close"><i class="bi bi-x-lg"></i></button>
    </header>
    <div class="channels">
      <button value="lab"><span class="terminal-art">01 / PERSONNEL<br>&gt; MH_</span><small>MH-01</small>Methods Lab</button>
      <button value="peaks"><img src="assets/valley.jpg" alt=""><small>MH-02</small>Field Notes</button>
      <button value="relay"><img src="assets/island.jpg" alt=""><small>MH-03</small>Island Relay</button>
      <button value="voyage"><img src="assets/voyage.jpg" alt=""><small>MH-04</small>Star Atlas</button>
    </div>
    <p role="status" hidden>Enable site storage to remember a station.</p>`;
  document.body.append(directory);
  directory.querySelector("header button").onclick = () => directory.close();
  for (const channel of directory.querySelectorAll(".channels button")) {
    channel.setAttribute("aria-pressed", channel.value === current);
    channel.onclick = () => {
      if (channel.value === current) return directory.close();
      try { localStorage.setItem("mh-station", channel.value); }
      catch { directory.querySelector("p").hidden = false; return; }
      location.reload();
    };
  }
  const brand = document.querySelector(".navbar-brand");
  const mark = document.createElement("button");
  mark.className = "station-mark";
  brand.before(mark);
  const home = document.createElement("li");
  home.className = "nav-item station-home";
  home.innerHTML = '<a class="nav-link" href="index.html">Home</a>';
  document.querySelector(".navbar-nav").prepend(home);
  brand.setAttribute("aria-label", "Marcus Harris home");
  const badge = document.querySelector(".machine-id");
  for (const trigger of [mark,badge]) {
    trigger.title = "Switch station";
    trigger.setAttribute("aria-label", trigger.title);
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.onclick = () => directory.showModal();
  }
  badge.removeAttribute("aria-hidden");
  badge.setAttribute("role","button");
  badge.tabIndex = 0;
  badge.onkeydown = event => {
    if (["Enter"," "].includes(event.key)) {event.preventDefault(); badge.click();}
  };
});
