/*
  Site-wide page registry.

  This is the ONE place that knows what pages exist. The top nav bar on
  every page, and the cards on index.html, are both generated from this
  list — so adding a new page to the site means adding one entry here,
  nothing else.

  To add a new page:
    1. Build the page. If it's a product video/post catalog like NX or CAM,
       copy nx.html as a template — it's already wired to assets/catalog.js
       and assets/catalog-data.js, you just change PAGE_CONFIG.productFilter
       and the header text.
    2. Add an entry to SITE_PAGES below with a matching "sheet" number
       (just the next one in sequence).
    3. Done — it now shows up in the nav on every page and as a card on
       the homepage.

  Fields:
    href        - the page's filename (relative, no leading slash)
    label       - short name shown in the nav bar
    sheet       - drafting-sheet number shown on the homepage card (cosmetic)
    description - one or two sentences shown on the homepage card
    tags        - a few creator/provider names shown as chips on the card
*/

const SITE_PAGES = [
  {
    href: "nx.html",
    label: "NX",
    sheet: "01",
    description: "CAD modeling, sketching, drafting, part families, and product templates.",
    tags: ["Siemens", "Taylor Anderson", "LearnNX", "PROLIM"]
  },
  {
    href: "cam.html",
    label: "CAM",
    sheet: "02",
    description: "NX CAM programming — toolpaths, turn-milling, stock setup, postprocessors.",
    tags: ["Siemens", "JANUS Engineering", "Saratech"]
  },
  {
    href: "teamcenter.html",
    label: "Teamcenter / AWC",
    sheet: "03",
    description: "PLM data management and Active Workspace — items, revisions, workflow, integration.",
    tags: ["Siemens", "Saratech", "TcToolbox"]
  },
  {
    href: "nx_teamcenter_cam_training_catalog.html",
    label: "Courses & Platforms",
    sheet: "04",
    description: "Whole training portals, webinar series, YouTube channels, and community forums.",
    tags: ["Xcelerator Academy", "Coursera", "Forums"]
  }
];

// Renders the small top nav bar. Call from a page as renderTopNav("siteNav")
// where "siteNav" is the id of an empty container element.
function renderTopNav(containerId){
  const el = document.getElementById(containerId);
  if(!el) return;
  const current = (location.pathname.split("/").pop() || "index.html");
  const links = [{ href: "index.html", label: "Home" }, ...SITE_PAGES.map(p => ({ href: p.href, label: p.label }))];
  el.innerHTML = links.map(p => {
    const isActive = p.href === current;
    return `<a class="topnav-link${isActive ? " active" : ""}" href="${p.href}">${p.label}</a>`;
  }).join("");
}
