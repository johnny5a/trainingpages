/*
  Shared rendering engine for the "Courses & Platforms" section that appears
  on every product page (nx.html, cam.html, teamcenter.html). Filters
  resource-data.js down by product, same convention as catalog.js does for
  videos/posts — just a different data file and a different set of DOM ids
  (prefixed "res") so both engines can run on the same page without clashing.

  Each page needs, before this script loads:
    <script src="assets/resource-data.js"></script>
    <script>window.RESOURCE_CONFIG = { productFilter: ["NX"] };</script>
    <script src="assets/resource-catalog.js"></script>

  and this markup: #resLoadError, #resSearchBox, #resTypeSelect,
  #resCostSelect, #resClearFiltersBtn, #resActiveFilters, #resCountBar,
  #resGrid, #resEmptyState. See nx.html for the full markup.
*/

(function(){

if(typeof RESOURCES === "undefined"){
  const err = document.getElementById("resLoadError");
  if(err) err.style.display = "block";
  return;
}

const productFilter = (window.RESOURCE_CONFIG && window.RESOURCE_CONFIG.productFilter) || null;
const DATA = productFilter
  ? RESOURCES.filter(d => d.product.some(p => productFilter.includes(p)))
  : RESOURCES;

const state = { search:"", type:"All", cost:"All", showHidden:false, view:"grid", size:"medium" };

function unique(arr){ return [...new Set(arr)]; }

const typeOptions = ["All", ...unique(DATA.map(d=>d.type)).sort()];
const costOptions = ["All", ...unique(DATA.map(d=>d.cost)).sort()];

const filterFields = [
  { key:"type", selectId:"resTypeSelect", options:typeOptions, label:"Resource Type" },
  { key:"cost", selectId:"resCostSelect", options:costOptions, label:"Cost" },
];

function populateSelects(){
  filterFields.forEach(f=>{
    const el = document.getElementById(f.selectId);
    if(!el) return;
    el.innerHTML = "";
    f.options.forEach(opt=>{
      const o = document.createElement("option");
      o.value = opt;
      o.textContent = (opt==="All" ? "All " + f.label : opt);
      el.appendChild(o);
    });
    el.value = state[f.key];
    el.onchange = ()=>{ state[f.key] = el.value; renderAll(); };
  });
}

function renderActiveFilters(){
  const wrap = document.getElementById("resActiveFilters");
  if(!wrap) return;
  wrap.innerHTML = "";
  filterFields.forEach(f=>{
    if(state[f.key] !== "All"){
      const chip = document.createElement("div");
      chip.className = "active-chip";
      chip.innerHTML = `<span>${f.label}: ${state[f.key]}</span>`;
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
    x.onclick = ()=>{ state.search=""; document.getElementById("resSearchBox").value=""; renderAll(); };
    chip.appendChild(x);
    wrap.appendChild(chip);
  }
}

function costTagClass(cost){ return cost === "Free" ? "cost-free" : "cost-mixed"; }

function matchesFilters(d, q){
  if(NotesStore.isHidden(d.link) && !state.showHidden) return false;
  if(state.type!=="All" && d.type!==state.type) return false;
  if(state.cost!=="All" && d.cost!==state.cost) return false;
  if(q){
    const hay = (d.name+" "+d.provider+" "+d.desc+" "+d.product.join(" ")+" "+d.type).toLowerCase();
    if(!hay.includes(q)) return false;
  }
  return true;
}

function renderGrid(){
  const grid = document.getElementById("resGrid");
  const empty = document.getElementById("resEmptyState");
  const q = state.search.trim().toLowerCase();

  grid.className = "grid" + (state.view === "list" ? " view-list" : ` size-${state.size}`);

  const filtered = DATA.filter(d=>matchesFilters(d,q)).sort((a,b)=>a.name.localeCompare(b.name));

  const hiddenCount = DATA.filter(d => NotesStore.isHidden(d.link)).length;
  document.getElementById("resCountBar").textContent = "Showing " + filtered.length + " of " + DATA.length + " resources"
    + (hiddenCount ? ` (${hiddenCount} hidden)` : "");

  grid.innerHTML = "";
  empty.style.display = filtered.length ? "none" : "block";

  filtered.forEach(d=>{
    const card = document.createElement("div");
    const key = d.link;
    const hidden = NotesStore.isHidden(key);
    const note = NotesStore.getNote(key);
    card.className = "card post-card" + (hidden ? " card-hidden" : "");
    card.innerHTML = `
      <div class="card-body">
        <h3><a href="${d.link}" target="_blank" rel="noopener">${d.name}</a></h3>
        <div class="meta-row"><span class="creator">${d.provider}</span></div>
        <p class="desc">${d.desc}</p>
        <a class="readlink" href="${d.link}" target="_blank" rel="noopener">Visit &rarr;</a>
        <div class="tags">
          ${d.product.map(p=>`<span class="tag product">${p}</span>`).join("")}
          <span class="tag type">${d.type}</span>
          <span class="tag ${costTagClass(d.cost)}">${d.cost}</span>
          ${hidden ? `<span class="tag hidden-flag">Hidden</span>` : ""}
        </div>
        <div class="item-tools">
          <button type="button" class="tool-btn hide-btn${hidden ? " is-hidden" : ""}">${hidden ? "Unhide" : "Hide"}</button>
          <details class="note-block"${note ? " open" : ""}>
            <summary>${note ? `<span class="has-note-dot"></span> Note` : "Add note"}</summary>
            <textarea class="note-input" placeholder="Private note, saved in this browser...">${escapeHtml(note)}</textarea>
          </details>
        </div>
      </div>
    `;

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
  renderActiveFilters();
  renderGrid();
}

document.getElementById("resSearchBox").addEventListener("input", e=>{
  state.search = e.target.value;
  renderActiveFilters();
  renderGrid();
});

document.getElementById("resClearFiltersBtn").addEventListener("click", ()=>{
  state.type="All"; state.cost="All"; state.search="";
  document.getElementById("resSearchBox").value="";
  renderAll();
});

const resShowHiddenEl = document.getElementById("resShowHiddenToggle");
if(resShowHiddenEl){
  resShowHiddenEl.addEventListener("change", e=>{
    state.showHidden = e.target.checked;
    renderGrid();
  });
}

const resViewPrefs = initViewControls("resources", "resViewToggle", "resSizeToggle", (prefs)=>{
  state.view = prefs.view;
  state.size = prefs.size;
  renderGrid();
});
state.view = resViewPrefs.view;
state.size = resViewPrefs.size;

renderAll();

})();
