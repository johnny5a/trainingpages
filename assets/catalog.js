/*
  Shared rendering engine for product catalog pages (nx.html, cam.html,
  teamcenter.html, and any future ones).

  Each page just needs, before this script loads:
    <script src="assets/catalog-data.js"></script>
    <script>window.PAGE_CONFIG = { productFilter: ["NX"] };</script>
    <script src="assets/catalog.js"></script>

  and this markup somewhere on the page: #loadError, #searchBox, #sortSelect,
  #kindSelect, #versionSelect, #topicSelect, #creatorSelect, #clearFiltersBtn,
  #activeFilters, #countBar, #grid, #emptyState. See nx.html for the full
  markup this expects.

  productFilter is an array of product names ("NX" / "CAM" / "Teamcenter").
  An item is included if its own `product` array has any overlap with
  productFilter — so an item tagged ["CAM","Teamcenter"] shows up on both
  the CAM page and the Teamcenter page automatically.
*/

(function(){

if(typeof TRAINING_ITEMS === "undefined"){
  const err = document.getElementById("loadError");
  if(err) err.style.display = "block";
  return;
}

const productFilter = (window.PAGE_CONFIG && window.PAGE_CONFIG.productFilter) || null;
const DATA = productFilter
  ? TRAINING_ITEMS.filter(d => d.product.some(p => productFilter.includes(p)))
  : TRAINING_ITEMS;

const state = { search:"", kind:"All", creator:"All", version:"All", topic:"All", sort:"newest", showHidden:false, view:"grid", size:"medium" };

function unique(arr){ return [...new Set(arr)]; }

function dateSortValue(dateStr){
  if(!dateStr) return null;
  const parts = dateStr.split("-");
  const y = parseInt(parts[0],10) || 0;
  const m = parts[1] ? parseInt(parts[1],10) : 1;
  const day = parts[2] ? parseInt(parts[2],10) : 1;
  return y*10000 + m*100 + day;
}

function formatDate(d){
  if(!d.date) return "Date unknown";
  const parts = d.date.split("-");
  const months = ["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  let out;
  if(parts.length === 3) out = `${months[parseInt(parts[1],10)]} ${parseInt(parts[2],10)}, ${parts[0]}`;
  else if(parts.length === 2) out = `${months[parseInt(parts[1],10)]} ${parts[0]}`;
  else out = parts[0];
  return d.dateApprox ? "~" + out : out;
}

const kindOptions = ["All", "video", "post"];
const creatorOptions = ["All", ...unique(DATA.map(d=>d.creator)).sort()];
const versionOptions = ["All", ...unique(DATA.map(d=>d.version || "Not version-specific")).sort(
  (a,b)=> (a==="Not version-specific") - (b==="Not version-specific") || a.localeCompare(b)
)];
const topicOptions = ["All", ...unique(DATA.flatMap(d=>d.topic || [])).sort()];

function kindLabel(k){ return k === "video" ? "Video" : k === "post" ? "Blog Post / Lesson" : k; }

const filterFields = [
  { key:"kind",     selectId:"kindSelect",     options:kindOptions,     label:"Type",             fmt:kindLabel },
  { key:"version",  selectId:"versionSelect",  options:versionOptions,  label:"Software Version" },
  { key:"topic",    selectId:"topicSelect",    options:topicOptions,    label:"Topic / Area" },
  { key:"creator",  selectId:"creatorSelect",  options:creatorOptions,  label:"Creator / Source" },
];

function populateSelects(){
  filterFields.forEach(f=>{
    const el = document.getElementById(f.selectId);
    if(!el) return;
    el.innerHTML = "";
    f.options.forEach(opt=>{
      const o = document.createElement("option");
      o.value = opt;
      o.textContent = (opt==="All" ? "All " + f.label : (f.fmt ? f.fmt(opt) : opt));
      el.appendChild(o);
    });
    el.value = state[f.key];
    el.onchange = ()=>{ state[f.key] = el.value; renderAll(); };
  });
}

function renderActiveFilters(){
  const wrap = document.getElementById("activeFilters");
  if(!wrap) return;
  wrap.innerHTML = "";
  filterFields.forEach(f=>{
    if(state[f.key] !== "All"){
      const chip = document.createElement("div");
      chip.className = "active-chip";
      const label = f.fmt ? f.fmt(state[f.key]) : state[f.key];
      chip.innerHTML = `<span>${f.label}: ${label}</span>`;
      const x = document.createElement("button");
      x.textContent = "×";
      x.onclick = ()=>{ state[f.key] = "All"; renderAll(); };
      chip.appendChild(x);
      wrap.appendChild(chip);
    }
  });
  if(state.search.trim()){
    const chip = document.createElement("div");
    chip.className = "active-chip";
    chip.innerHTML = `<span>Search: "${state.search.trim()}"</span>`;
    const x = document.createElement("button");
    x.textContent = "×";
    x.onclick = ()=>{ state.search=""; document.getElementById("searchBox").value=""; renderAll(); };
    chip.appendChild(x);
    wrap.appendChild(chip);
  }
}

function matchesFilters(d, q){
  if(NotesStore.isHidden(d.link) && !state.showHidden) return false;
  const dVersion = d.version || "Not version-specific";
  const dTopics = d.topic || [];
  if(state.kind!=="All" && d.kind!==state.kind) return false;
  if(state.creator!=="All" && d.creator!==state.creator) return false;
  if(state.version!=="All" && dVersion!==state.version) return false;
  if(state.topic!=="All" && !dTopics.includes(state.topic)) return false;
  if(q){
    const hay = (d.title+" "+d.creator+" "+d.desc+" "+d.product.join(" ")+" "+dVersion+" "+dTopics.join(" ")).toLowerCase();
    if(!hay.includes(q)) return false;
  }
  return true;
}

// --- YouTube embed handling -------------------------------------------------
// Uses the YouTube IFrame Player API (rather than a plain <iframe src>) so we
// can catch the "embedding disabled by owner" error (codes 101/150) and show
// a clean fallback instead of YouTube's raw error page.
let ytApiLoading = false;
const pendingPlayers = [];

function loadYouTubeApi(){
  if(window.YT && window.YT.Player) return;
  if(!ytApiLoading){
    ytApiLoading = true;
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  }
}

window.onYouTubeIframeAPIReady = function(){
  pendingPlayers.forEach(fn => fn());
  pendingPlayers.length = 0;
};

function showEmbedFallback(embedBox, id){
  embedBox.innerHTML = `
    <div class="embed-fallback">
      <p>This video's owner has disabled playback on other sites.</p>
      <a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Watch on YouTube &rarr;</a>
    </div>`;
}

function playVideo(embedBox, id, title){
  const containerId = "yt-player-" + id + "-" + Math.random().toString(36).slice(2, 8);
  embedBox.innerHTML = `<div id="${containerId}"></div>`;
  embedBox.style.cursor = "default";

  const createPlayer = () => {
    if(!document.getElementById(containerId)) return;
    new YT.Player(containerId, {
      videoId: id,
      host: "https://www.youtube-nocookie.com",
      playerVars: { autoplay: 1, title: title },
      events: {
        onError: (e) => {
          if(e.data === 101 || e.data === 150) showEmbedFallback(embedBox, id);
        }
      }
    });
  };

  if(window.YT && window.YT.Player){
    createPlayer();
  } else {
    pendingPlayers.push(createPlayer);
    loadYouTubeApi();
  }
}
// -----------------------------------------------------------------------------

function renderGrid(){
  const grid = document.getElementById("grid");
  const empty = document.getElementById("emptyState");
  const q = state.search.trim().toLowerCase();

  grid.className = "grid" + (state.view === "list" ? " view-list" : ` size-${state.size}`);

  const filtered = DATA.filter(d=>matchesFilters(d,q));

  filtered.sort((a,b)=>{
    if(state.sort === "title") return a.title.localeCompare(b.title);
    const av = dateSortValue(a.date), bv = dateSortValue(b.date);
    if(av===null && bv===null) return a.title.localeCompare(b.title);
    if(av===null) return 1;
    if(bv===null) return -1;
    return state.sort === "oldest" ? (av-bv) : (bv-av);
  });

  const hiddenCount = DATA.filter(d => NotesStore.isHidden(d.link)).length;
  document.getElementById("countBar").textContent = "Showing " + filtered.length + " of " + DATA.length + " items"
    + (hiddenCount ? ` (${hiddenCount} hidden)` : "");

  grid.innerHTML = "";
  empty.style.display = filtered.length ? "none" : "block";

  filtered.forEach(d=>{
    const card = document.createElement("div");
    const key = d.link;
    const hidden = NotesStore.isHidden(key);
    const note = NotesStore.getNote(key);
    card.className = "card" + (d.kind==="post" ? " post-card" : "") + (hidden ? " card-hidden" : "");

    const dVersion = d.version || "Not version-specific";
    const dTopics = d.topic || [];
    const dateLabel = formatDate(d);
    const dateHtml = `<span class="date-badge${d.date ? "" : " unknown"}">${dateLabel}</span>`;
    const tagsHtml = `
      ${d.product.map(p=>`<span class="tag product">${p}</span>`).join("")}
      <span class="tag kind-${d.kind}">${kindLabel(d.kind)}</span>
      <span class="tag version">${dVersion}</span>
      ${dTopics.map(t=>`<span class="tag topic">${t}</span>`).join("")}
      ${hidden ? `<span class="tag hidden-flag">Hidden</span>` : ""}
    `;
    const toolsHtml = `
      <div class="item-tools">
        <button type="button" class="tool-btn hide-btn${hidden ? " is-hidden" : ""}">${hidden ? "Unhide" : "Hide"}</button>
        <details class="note-block"${note ? " open" : ""}>
          <summary>${note ? `<span class="has-note-dot"></span> Note` : "Add note"}</summary>
          <textarea class="note-input" placeholder="Private note, saved in this browser...">${escapeHtml(note)}</textarea>
        </details>
      </div>
    `;

    if(d.kind === "video"){
      card.innerHTML = `
        <div class="video-embed" data-ytid="${d.youtubeId}" data-title="${d.title}">
          <img class="thumb" src="https://img.youtube.com/vi/${d.youtubeId}/hqdefault.jpg" alt="${d.title} thumbnail" loading="lazy">
          <div class="play-btn"></div>
        </div>
        <div class="card-body">
          <h3><a href="${d.link}" target="_blank" rel="noopener">${d.title}</a></h3>
          <div class="meta-row"><span class="creator">${d.creator}</span>${dateHtml}</div>
          <p class="desc">${d.desc}</p>
          <div class="tags">${tagsHtml}</div>
          ${toolsHtml}
        </div>
      `;
      const embedBox = card.querySelector(".video-embed");
      embedBox.addEventListener("click", ()=>{
        playVideo(embedBox, embedBox.dataset.ytid, embedBox.dataset.title);
      }, { once:true });
    } else {
      card.innerHTML = `
        <div class="card-body">
          <h3><a href="${d.link}" target="_blank" rel="noopener">${d.title}</a></h3>
          <div class="meta-row"><span class="creator">${d.creator}</span>${dateHtml}</div>
          <p class="desc">${d.desc}</p>
          <a class="readlink" href="${d.link}" target="_blank" rel="noopener">Read post &rarr;</a>
          <div class="tags">${tagsHtml}</div>
          ${toolsHtml}
        </div>
      `;
    }

    card.querySelector(".hide-btn").addEventListener("click", ()=>{
      NotesStore.setHidden(key, !NotesStore.isHidden(key));
      renderGrid();
    });
    const noteInput = card.querySelector(".note-input");
    let saveTimer;
    noteInput.addEventListener("input", ()=>{
      clearTimeout(saveTimer);
      saveTimer = setTimeout(()=> NotesStore.setNote(key, noteInput.value), 400);
    });
    noteInput.addEventListener("blur", ()=> NotesStore.setNote(key, noteInput.value));

    grid.appendChild(card);
  });
}

function renderAll(){
  populateSelects();
  const sortEl = document.getElementById("sortSelect");
  if(sortEl) sortEl.value = state.sort;
  renderActiveFilters();
  renderGrid();
}

document.getElementById("sortSelect").addEventListener("change", e=>{
  state.sort = e.target.value;
  renderGrid();
});

document.getElementById("searchBox").addEventListener("input", e=>{
  state.search = e.target.value;
  renderActiveFilters();
  renderGrid();
});

document.getElementById("clearFiltersBtn").addEventListener("click", ()=>{
  state.kind="All"; state.version="All"; state.topic="All"; state.creator="All";
  state.search="";
  document.getElementById("searchBox").value="";
  renderAll();
});

const showHiddenEl = document.getElementById("showHiddenToggle");
if(showHiddenEl){
  showHiddenEl.addEventListener("change", e=>{
    state.showHidden = e.target.checked;
    renderGrid();
  });
}

const videoViewPrefs = initViewControls("videos", "videoViewToggle", "videoSizeToggle", (prefs)=>{
  state.view = prefs.view;
  state.size = prefs.size;
  renderGrid();
});
state.view = videoViewPrefs.view;
state.size = videoViewPrefs.size;

if(typeof renderTopNav === "function") renderTopNav("siteNav");
renderAll();

})();
