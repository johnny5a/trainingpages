/*
  Per-browser storage for personal notes and hidden items. Used by both
  catalog.js (videos/posts) and resource-catalog.js (courses/platforms).

  Backed by localStorage, keyed by each item's `link` field — which is
  unique across every video, post, and resource on the site. Because it's
  one shared localStorage store under one origin, a note or hidden flag set
  on any page shows up consistently everywhere that same item appears (e.g.
  a video tagged both CAM and Teamcenter).

  IMPORTANT: this is per browser, per device. Nothing is uploaded anywhere.
  Clearing site data, switching browsers, or visiting from another device
  won't carry your notes/hidden list over — use Export/Import (rendered by
  this file into #notesToolbar) to move them between browsers manually.
*/

const NOTES_KEY = "nxSiteNotes";
const HIDDEN_KEY = "nxSiteHidden";
const VIEW_PREFS_KEY = "nxSiteViewPrefs";

function readJSON(key){
  try{
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : {};
  }catch(e){
    console.warn("Couldn't read", key, e);
    return {};
  }
}
function writeJSON(key, obj){
  try{
    localStorage.setItem(key, JSON.stringify(obj));
    return true;
  }catch(e){
    console.warn("Couldn't save", key, e);
    return false;
  }
}

function escapeHtml(str){
  return String(str || "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[ch]));
}

// Grid/List view + card-size ("zoom") preference, saved per section
// ("videos" vs "resources") so each part of a page remembers its own
// setting independently.
const ViewPrefs = {
  get(section){
    const all = readJSON(VIEW_PREFS_KEY);
    return Object.assign({ view: "grid", size: "medium" }, all[section] || {});
  },
  set(section, prefs){
    const all = readJSON(VIEW_PREFS_KEY);
    all[section] = prefs;
    writeJSON(VIEW_PREFS_KEY, all);
  }
};

// Wires a Grid/List segmented toggle and an S/M/L size segmented toggle for
// one catalog section. Reads the saved preference, sets button states, and
// calls onChange(prefs) on every click (not on initial load — read the
// returned prefs object for that, so the caller can set initial state
// before its first render without a redundant extra render pass).
function initViewControls(sectionKey, viewToggleId, sizeToggleId, onChange){
  const prefs = ViewPrefs.get(sectionKey);
  const viewEl = document.getElementById(viewToggleId);
  const sizeEl = document.getElementById(sizeToggleId);

  function applyButtonStates(){
    if(viewEl){
      viewEl.querySelectorAll(".seg-btn").forEach(b=>{
        b.classList.toggle("active", b.dataset.view === prefs.view);
      });
    }
    if(sizeEl){
      sizeEl.querySelectorAll(".seg-btn").forEach(b=>{
        b.classList.toggle("active", b.dataset.size === prefs.size);
        b.disabled = prefs.view === "list";
      });
    }
  }
  applyButtonStates();

  if(viewEl){
    viewEl.querySelectorAll(".seg-btn").forEach(b=>{
      b.addEventListener("click", ()=>{
        prefs.view = b.dataset.view;
        ViewPrefs.set(sectionKey, prefs);
        applyButtonStates();
        onChange(Object.assign({}, prefs));
      });
    });
  }
  if(sizeEl){
    sizeEl.querySelectorAll(".seg-btn").forEach(b=>{
      b.addEventListener("click", ()=>{
        if(b.disabled) return;
        prefs.size = b.dataset.size;
        ViewPrefs.set(sectionKey, prefs);
        applyButtonStates();
        onChange(Object.assign({}, prefs));
      });
    });
  }

  return prefs;
}

const NotesStore = {
  getNote(itemKey){
    return readJSON(NOTES_KEY)[itemKey] || "";
  },
  setNote(itemKey, text){
    const notes = readJSON(NOTES_KEY);
    if(text && text.trim()) notes[itemKey] = text;
    else delete notes[itemKey];
    writeJSON(NOTES_KEY, notes);
  },
  isHidden(itemKey){
    return !!readJSON(HIDDEN_KEY)[itemKey];
  },
  setHidden(itemKey, val){
    const hidden = readJSON(HIDDEN_KEY);
    if(val) hidden[itemKey] = true;
    else delete hidden[itemKey];
    writeJSON(HIDDEN_KEY, hidden);
  },
  exportAll(){
    return JSON.stringify({ notes: readJSON(NOTES_KEY), hidden: readJSON(HIDDEN_KEY) }, null, 2);
  },
  importAll(jsonText){
    const parsed = JSON.parse(jsonText); // let caller catch errors
    if(parsed.notes) writeJSON(NOTES_KEY, parsed.notes);
    if(parsed.hidden) writeJSON(HIDDEN_KEY, parsed.hidden);
  }
};

// Renders the small Export / Import toolbar. Call as
// renderNotesToolbar("notesToolbar") from a container with that id.
function renderNotesToolbar(containerId){
  const el = document.getElementById(containerId);
  if(!el) return;

  el.innerHTML = `
    <span class="toolbar-label">My notes &amp; hidden items are saved in this browser only.</span>
    <button type="button" class="tool-btn" id="notesExportBtn">Export backup</button>
    <button type="button" class="tool-btn" id="notesImportBtn">Import backup</button>
    <input type="file" id="notesImportFile" accept="application/json" style="display:none;">
  `;

  document.getElementById("notesExportBtn").addEventListener("click", () => {
    const blob = new Blob([NotesStore.exportAll()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nx-training-notes-backup.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  const fileInput = document.getElementById("notesImportFile");
  document.getElementById("notesImportBtn").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try{
        NotesStore.importAll(reader.result);
        alert("Imported. Reloading to apply.");
        location.reload();
      }catch(e){
        alert("That file couldn't be read as a valid backup.");
      }
    };
    reader.readAsText(file);
    fileInput.value = "";
  });
}
