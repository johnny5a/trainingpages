/*
  NX / Teamcenter / CAM free training items — canonical data file.
  This is the SINGLE source of truth for every video/post item, shared by
  nx.html, cam.html, and teamcenter.html (each just filters this array down
  by "product" — see assets/catalog.js). Loaded via a plain <script> tag
  rather than fetch()'d as JSON so pages still work when opened directly
  from disk, and so the site keeps working with zero build step.

  To add a new item: copy an existing object below, edit the fields, add a
  comma. kind must be "video" or "post". For videos, youtubeId is the part
  after "v=" (or after youtu.be/) in the URL.

  product: array of one or more of "NX", "CAM", "Teamcenter". An item shows
    up on every product page it lists — e.g. ["CAM","Teamcenter"] appears on
    both the CAM page and the Teamcenter/AWC page. This is also how new
    product pages plug in (see assets/site-nav.js): give a page a product
    name, and any item tagged with it will appear there automatically.
  version: the specific software release the item covers, e.g. "NX 1926",
    "NX 2212", "Teamcenter 2506". Use "Not version-specific" if it applies
    broadly / the version isn't called out.
  topic: array of specific functional areas covered, used for filtering.
    Keep topic names consistent with existing entries so the filter list
    doesn't fragment into near-duplicates.

  Merged from training_items_data.js + new_training_items.js, July 2026.
*/

const TRAINING_ITEMS = [

// ================= VIDEOS =================
  {
    kind: "video", title: "NX1926 Part Families Review",
    creator: "Taylor Anderson", product: ["NX"],
    version: "NX 1926", topic: ["Part Families", "Product Templates"],
    date: null, dateApprox: false,
    youtubeId: "A-0Toq99B5g",
    link: "https://www.youtube.com/watch?v=A-0Toq99B5g",
    desc: "Walkthrough of part family / product template capabilities added in NX 1926."
  },
  {
    kind: "video", title: "Review: NX 1926 Product Template Studio",
    creator: "Taylor Anderson", product: ["NX"],
    version: "NX 1926", topic: ["Product Templates", "Part Families"],
    date: null, dateApprox: false,
    youtubeId: "37EVfTXsAIE",
    link: "https://www.youtube.com/watch?v=37EVfTXsAIE",
    desc: "Overview of Product Template Studio enhancements introduced in NX 1926."
  },
  {
    kind: "video", title: "NX | How To Series | Modeling a Part for the First Time",
    creator: "Siemens (NX Design)", product: ["NX"],
    version: "Not version-specific", topic: ["Modeling Basics", "Getting Started"],
    date: null, dateApprox: false,
    youtubeId: "qMIBGkuBdBE",
    link: "https://www.youtube.com/watch?v=qMIBGkuBdBE",
    desc: "Beginner-friendly walkthrough of creating your first model in NX."
  },
  {
    kind: "video", title: "NX | Tips and Tricks | Algorithmic Modeling",
    creator: "Siemens (NX Design)", product: ["NX"],
    version: "Not version-specific", topic: ["Algorithmic Modeling", "Automation"],
    date: null, dateApprox: false,
    youtubeId: "ufarBiTIVMw",
    link: "https://www.youtube.com/watch?v=ufarBiTIVMw",
    desc: "Intro to rule-based / algorithmic modeling techniques in NX."
  },
  {
    kind: "video", title: "NX: Expressions and Part Families",
    creator: "Siemens NX", product: ["NX"],
    version: "Not version-specific", topic: ["Expressions", "Part Families"],
    date: "2025-10-10", dateApprox: false,
    youtubeId: "8ax8ojR7zTk",
    link: "https://www.youtube.com/watch?v=8ax8ojR7zTk",
    desc: "How expressions drive variation across a part family."
  },
  {
    kind: "video", title: "NX Product Templates: How Does \"Part Family Refinement\" Work? (NX 2212)",
    creator: "Siemens NX", product: ["NX"],
    version: "NX 2212", topic: ["Part Families", "Product Templates"],
    date: null, dateApprox: false,
    youtubeId: "Jt4NEkReeFM",
    link: "https://www.youtube.com/watch?v=Jt4NEkReeFM",
    desc: "Deep dive on the Part Family Refinement control introduced around NX 2212."
  },
  {
    kind: "video", title: "NX 12 Pro Tip: Working with Assemblies Using WAVE Geometry",
    creator: "NX Community", product: ["NX"],
    version: "NX 12", topic: ["Assemblies", "WAVE Geometry"],
    date: null, dateApprox: false,
    youtubeId: "8Q-o7E7ridQ",
    link: "https://www.youtube.com/watch?v=8Q-o7E7ridQ",
    desc: "Linking geometry across assembly components using WAVE."
  },
  {
    kind: "video", title: "Siemens NX Quick Tips 1 — Measure Volume, Surface Area",
    creator: "NX Quick Tips", product: ["NX"],
    version: "Not version-specific", topic: ["Measurement Tools"],
    date: null, dateApprox: false,
    youtubeId: "HR_8Bh81GNk",
    link: "https://www.youtube.com/watch?v=HR_8Bh81GNk",
    desc: "Fast walkthrough of NX's measurement tools for volume and surface area."
  },
  {
    kind: "video", title: "NX Quick Tips — Blend Pocket",
    creator: "Siemens PLM", product: ["NX"],
    version: "Not version-specific", topic: ["Modeling Basics", "Feature Modeling"],
    date: null, dateApprox: false,
    youtubeId: "xUTB9Xt-SrE",
    link: "https://www.youtube.com/watch?v=xUTB9Xt-SrE",
    desc: "Short official quick-tip on the Blend Pocket modeling feature."
  },
  {
    kind: "video", title: "Quick NX Tips and Tricks",
    creator: "NX Quick Tips", product: ["NX"],
    version: "Not version-specific", topic: ["Productivity Tips"],
    date: null, dateApprox: false,
    youtubeId: "H6F42awZEao",
    link: "https://www.youtube.com/watch?v=H6F42awZEao",
    desc: "General grab-bag of NX productivity tips."
  },
  {
    kind: "video", title: "Master NX CAM with This Crash Course!",
    creator: "YouTube / Community", product: ["CAM"],
    version: "Not version-specific", topic: ["CAM Programming", "Getting Started"],
    date: "2026-03-22", dateApprox: true,
    youtubeId: "XiSCDtbowXo",
    link: "https://www.youtube.com/watch?v=XiSCDtbowXo",
    desc: "Full beginner-to-advanced crash course covering core NX CAM concepts."
  },
  {
    kind: "video", title: "NX CAM Crash Course in 1 Hour",
    creator: "YouTube / Community", product: ["CAM"],
    version: "Not version-specific", topic: ["CAM Programming", "Getting Started"],
    date: "2026-03-22", dateApprox: true,
    youtubeId: "o8V_ANUIeLU",
    link: "https://www.youtube.com/watch?v=o8V_ANUIeLU",
    desc: "One-hour beginner-to-advanced tour of NX CAM programming."
  },
  {
    kind: "video", title: "NX and Teamcenter Integration",
    creator: "Saratech", product: ["NX", "Teamcenter"],
    version: "Not version-specific", topic: ["NX–Teamcenter Integration"],
    date: "2023-04", dateApprox: true,
    youtubeId: "9RXDLDOSJzA",
    link: "https://www.youtube.com/watch?v=9RXDLDOSJzA",
    desc: "How NX and Teamcenter connect in a typical PDM/PLM workflow."
  },
  {
    kind: "video", title: "Basic Demonstration of Teamcenter Active Workspace",
    creator: "Saratech", product: ["Teamcenter"],
    version: "Not version-specific", topic: ["Active Workspace"],
    date: null, dateApprox: false,
    youtubeId: "CbN2NWHJKCo",
    link: "https://www.youtube.com/watch?v=CbN2NWHJKCo",
    desc: "Introductory tour of the Teamcenter Active Workspace interface."
  },
  {
    kind: "video", title: "MRL Demonstration — NX CAM & Teamcenter",
    creator: "Saratech", product: ["CAM", "Teamcenter"],
    version: "Not version-specific", topic: ["Manufacturing Resource Library (MRL)", "CAM Programming"],
    date: "2018-08", dateApprox: true,
    youtubeId: "qhOE6zwwbmU",
    link: "https://www.youtube.com/watch?v=qhOE6zwwbmU",
    desc: "Manufacturing Resource Library demo showing tool/resource management tied to NX CAM."
  },
  {
    kind: "video", title: "How to Integrate Teamcenter to NX? — Tutorial",
    creator: "PROLIM Tech Talk", product: ["NX", "Teamcenter"],
    version: "Not version-specific", topic: ["NX–Teamcenter Integration"],
    date: "2024-07", dateApprox: true,
    youtubeId: "mk0RRWRfCT8",
    link: "https://www.youtube.com/watch?v=mk0RRWRfCT8",
    desc: "PROLIM walkthrough of connecting Teamcenter to NX."
  },
  {
    kind: "video", title: "Teamcenter Siemens NX CAM Integration",
    creator: "Siemens / Partner", product: ["CAM", "Teamcenter"],
    version: "Not version-specific", topic: ["NX–Teamcenter Integration", "CAM Programming"],
    date: null, dateApprox: false,
    youtubeId: "-TNHuiiieEk",
    link: "https://www.youtube.com/watch?v=-TNHuiiieEk",
    desc: "Overview of how NX CAM data is managed inside Teamcenter."
  },
  {
    kind: "video", title: "Teamcenter Manufacturing Resource Library — Integrated Tool Management for NX CAM",
    creator: "Siemens Teamcenter", product: ["CAM", "Teamcenter"],
    version: "Not version-specific", topic: ["Manufacturing Resource Library (MRL)", "CAM Programming"],
    date: null, dateApprox: false,
    youtubeId: "Y9J7-5GyBpI",
    link: "https://www.youtube.com/watch?v=Y9J7-5GyBpI",
    desc: "Demo of MRL's integrated tool/resource management for NX CAM."
  },
  {
    kind: "video", title: "Freeform Technology — Siemens NX CAD | CAM & Teamcenter",
    creator: "Siemens", product: ["NX", "CAM", "Teamcenter"],
    version: "Not version-specific", topic: ["Freeform / Surfacing", "Case Study"],
    date: null, dateApprox: false,
    youtubeId: "7eOOnTro0es",
    link: "https://www.youtube.com/watch?v=7eOOnTro0es",
    desc: "Case study on freeform surfacing spanning CAD, CAM, and PLM."
  },
  {
    kind: "video", title: "Nissan Qashqai — Siemens NX CAD | CAM | CAE & Teamcenter PLM Case Study",
    creator: "Siemens", product: ["NX", "CAM", "Teamcenter"],
    version: "Not version-specific", topic: ["Case Study"],
    date: null, dateApprox: false,
    youtubeId: "x3WKffEJqQI",
    link: "https://www.youtube.com/watch?v=x3WKffEJqQI",
    desc: "Customer case study on the Nissan Qashqai program using the full NX + Teamcenter stack."
  },
  {
    kind: "video", title: "Teamcenter 2512: Explore the Active Workspace Home Page",
    creator: "Siemens Teamcenter", product: ["Teamcenter"],
    version: "Teamcenter 2512", topic: ["Active Workspace"],
    date: "2025-12", dateApprox: true,
    youtubeId: "g6bzlA8_Tvo",
    link: "https://www.youtube.com/watch?v=g6bzlA8_Tvo",
    desc: "Tour of the Active Workspace home page in Teamcenter 2512."
  },
  {
    kind: "video", title: "Introduction to Teamcenter Active Workspace",
    creator: "Siemens Teamcenter", product: ["Teamcenter"],
    version: "Not version-specific", topic: ["Active Workspace"],
    date: null, dateApprox: false,
    youtubeId: "a62A4o6TsNE",
    link: "https://www.youtube.com/watch?v=a62A4o6TsNE",
    desc: "General introduction to the Active Workspace client."
  },
  {
    kind: "video", title: "Teamcenter 2506: Introduction to Active Workspace",
    creator: "Siemens Teamcenter", product: ["Teamcenter"],
    version: "Teamcenter 2506", topic: ["Active Workspace"],
    date: "2025-06", dateApprox: true,
    youtubeId: "DG8N80K9SF0",
    link: "https://www.youtube.com/watch?v=DG8N80K9SF0",
    desc: "Version-specific introduction to Active Workspace in Teamcenter 2506."
  },
  {
    kind: "video", title: "Teamcenter 2506: Introduction to Active Workspace Administration",
    creator: "Siemens Teamcenter", product: ["Teamcenter"],
    version: "Teamcenter 2506", topic: ["Active Workspace Administration"],
    date: "2025-06", dateApprox: true,
    youtubeId: "R0q4xeNOny0",
    link: "https://www.youtube.com/watch?v=R0q4xeNOny0",
    desc: "Admin-focused walkthrough of Active Workspace configuration."
  },
  {
    kind: "video", title: "Teamcenter 2506: Welcome to Active Workspace",
    creator: "Siemens Teamcenter", product: ["Teamcenter"],
    version: "Teamcenter 2506", topic: ["Active Workspace"],
    date: "2025-06", dateApprox: true,
    youtubeId: "crSQVP_lBG8",
    link: "https://www.youtube.com/watch?v=crSQVP_lBG8",
    desc: "Orientation video for new Active Workspace users."
  },
  {
    kind: "video", title: "Online NX Trainings der Osewald GmbH",
    creator: "Osewald GmbH", product: ["NX"],
    version: "Not version-specific", topic: ["Training Overview"],
    date: "2021-03-05", dateApprox: false,
    youtubeId: "LYV4LFb0llg",
    link: "https://www.youtube.com/watch?v=LYV4LFb0llg",
    desc: "Overview of Osewald's online NX training offering (German-language)."
  },
  {
    kind: "video", title: "NX CAD Tips and Tricks — Customize Shortcuts",
    creator: "NX Tips & Tricks", product: ["NX"],
    version: "Not version-specific", topic: ["Productivity Tips", "Shortcuts"],
    date: null, dateApprox: false,
    youtubeId: "N6sdHgkkDZI",
    link: "https://www.youtube.com/watch?v=N6sdHgkkDZI",
    desc: "How to customize keyboard shortcuts in NX for a faster workflow."
  },
  {
    kind: "video", title: "GTAC NX CAD: Part Family of Assemblies",
    creator: "Siemens GTAC", product: ["NX"],
    version: "Not version-specific", topic: ["Part Families", "Assemblies"],
    date: "2021-07-27", dateApprox: false,
    youtubeId: "9Dpa5akIx6k",
    link: "https://www.youtube.com/watch?v=9Dpa5akIx6k",
    desc: "Siemens support (GTAC) demo of building a part family for an assembly."
  },

  // ================= BLOG POSTS =================
  {
    kind: "post", title: "From CAD to PLM: A Curated NX & Teamcenter Video Guide for Engineers",
    creator: "Saratech", product: ["NX", "Teamcenter"],
    version: "Not version-specific", topic: ["Curated Roundup"],
    date: "2026-04", dateApprox: true,
    link: "https://saratech.com/2026/04/nx-teamcenter-video-guide-for-engineers/",
    desc: "Saratech's curated roundup of workflow videos spanning NX CAD fundamentals through Teamcenter basics."
  },
  {
    kind: "post", title: "NX Tips and Tricks | Creating a Sketch",
    creator: "Siemens (NX Design)", product: ["NX"],
    version: "Not version-specific", topic: ["Sketching"],
    date: "2024-08-15", dateApprox: false,
    link: "https://blogs.sw.siemens.com/nx-design/nx-tips-and-tricks-creating-sketch/",
    desc: "How to build a clean, fully-defined sketch in NX."
  },
  {
    kind: "post", title: "Learn NX Sketch with These New Tutorial Videos",
    creator: "Siemens (NX Design)", product: ["NX"],
    version: "Not version-specific", topic: ["Sketching", "Curated Roundup"],
    date: "2021-12-27", dateApprox: false,
    link: "https://blogs.sw.siemens.com/nx-design/learn-nx-sketch-with-these-new-tutorial-videos",
    desc: "Roundup post linking to a set of NX sketch tutorial videos."
  },
  {
    kind: "post", title: "NX CAM Software Self-Study Tutorials",
    creator: "Siemens (NX Manufacturing)", product: ["CAM"],
    version: "Not version-specific", topic: ["CAM Programming", "Getting Started"],
    date: "2013-03-13", dateApprox: false,
    link: "https://blogs.sw.siemens.com/nx-manufacturing/nx-cam-software-self-study-tutorials/",
    desc: "Guide to the eleven in-software Manufacturing Tutorials built into NX CAM."
  },
  {
    kind: "post", title: "Try Our NX CAM Self-Study Tutorials",
    creator: "Siemens (NX Manufacturing)", product: ["CAM"],
    version: "Not version-specific", topic: ["CAM Programming", "Getting Started"],
    date: "2015-05-06", dateApprox: false,
    link: "https://blogs.sw.siemens.com/nx-manufacturing/try-our-nx-cam-self-study-tutorials/",
    desc: "How to find and launch the built-in CAM self-study tutorials from the Help menu."
  },
  {
    kind: "post", title: "Stay Productive — Explore Our Free NX for Manufacturing Learning Resources",
    creator: "Siemens (NX Manufacturing)", product: ["CAM"],
    version: "Not version-specific", topic: ["Curated Roundup", "CAM Programming"],
    date: "2020-03-24", dateApprox: false,
    link: "https://blogs.sw.siemens.com/nx-manufacturing/stay-productive-explore-our-free-nx-for-manufacturing-learning-resources/",
    desc: "Roundup of free video-based learning resources for NX CAM."
  },
  {
    kind: "post", title: "What's New in NX for Manufacturing (June 2506)",
    creator: "Siemens (NX Manufacturing)", product: ["CAM"],
    version: "NX 2506", topic: ["Release Notes", "CAM Programming"],
    date: "2025-06-23", dateApprox: false,
    link: "https://blogs.sw.siemens.com/nx-manufacturing/whats-new-in-nx-for-manufacturing-june-2506/",
    desc: "Release-notes style walkthrough of new NX CAM capabilities."
  },
  {
    kind: "post", title: "NX 10 for Manufacturing — A Quick Overview",
    creator: "Siemens (NX Manufacturing)", product: ["CAM"],
    version: "NX 10", topic: ["Release Notes", "CAM Programming"],
    date: "2015-01-14", dateApprox: false,
    link: "https://blogs.sw.siemens.com/nx-manufacturing/nx-10-for-manufacturing-a-quick-overview/",
    desc: "Overview post with embedded video tour of NX 10's manufacturing features."
  },
  {
    kind: "post", title: "Take a Tour of the NX Manufacturing Forum",
    creator: "Siemens (NX Manufacturing)", product: ["CAM"],
    version: "Not version-specific", topic: ["Community / Forum"],
    date: "2013-12-06", dateApprox: false,
    link: "https://blogs.sw.siemens.com/nx-manufacturing/Take-a-tour-of-the-NX-Manufacturing-Forum/",
    desc: "Guide to using the community forum for NX CAM questions and discussion."
  },
  {
    kind: "post", title: "Check Out These Free NX Video Tutorials",
    creator: "Siemens Academic", product: ["NX"],
    version: "Not version-specific", topic: ["Curated Roundup"],
    date: "2015-09-30", dateApprox: false,
    link: "https://blogs.sw.siemens.com/academic/check-out-these-free-nx-video-tutorials/",
    desc: "Roundup of free tutorial videos aimed at students and educators."
  },
  {
    kind: "post", title: "Access the Free NX 10 Online Tutorial",
    creator: "Siemens Academic", product: ["NX"],
    version: "NX 10", topic: ["Getting Started"],
    date: "2016-12-02", dateApprox: false,
    link: "https://blogs.sw.siemens.com/academic/access-the-free-nx-10-online-tutorial/",
    desc: "Direct pointer to the full free NX 10 online tutorial."
  },
  {
    kind: "post", title: "Get to Know Our Free NX Tutorials and Resources in This Webinar",
    creator: "Siemens Academic", product: ["NX"],
    version: "Not version-specific", topic: ["Curated Roundup"],
    date: "2019-06-18", dateApprox: false,
    link: "https://blogs.sw.siemens.com/academic/get-to-know-our-free-nx-tutorials-and-resources-in-this-webinar/",
    desc: "Recap/registration post for a webinar tour of free NX learning resources."
  },
  {
    kind: "post", title: "NX CAD Feature Templates | NX Tips and Tricks",
    creator: "PROLIM", product: ["NX"],
    version: "Not version-specific", topic: ["Feature Templates"],
    date: "2023-02-15", dateApprox: false,
    link: "https://www.prolim.com/feature-templates-nx-tips-and-tricks/",
    desc: "How to build and reuse feature templates in NX."
  },
  {
    kind: "post", title: "Quality Dashboard | NX Tips and Tricks",
    creator: "PROLIM", product: ["NX"],
    version: "Not version-specific", topic: ["Quality Dashboard"],
    date: "2023-09-27", dateApprox: false,
    link: "https://www.prolim.com/quality-dashboard-nx-tips-and-tricks/",
    desc: "Walkthrough of NX's Quality Dashboard application."
  },
  {
    kind: "post", title: "PMI Region | NX Tips and Tricks",
    creator: "PROLIM", product: ["NX"],
    version: "Not version-specific", topic: ["PMI"],
    date: "2023-10-23", dateApprox: false,
    link: "https://www.prolim.com/pmi-region-nx-tips-and-tricks/",
    desc: "How to define and use PMI regions in NX."
  },
  {
    kind: "post", title: "NX Tips and Tricks | Applying Surface Treatments to Your Parts",
    creator: "PROLIM", product: ["NX"],
    version: "Not version-specific", topic: ["Surface Treatments"],
    date: "2024-02-20", dateApprox: false,
    link: "https://www.prolim.com/nx-tips-and-tricks-applying-surface-treatments-to-your-parts/",
    desc: "Workflow for applying coatings/surface treatments to parts in NX."
  },
  {
    kind: "post", title: "Performance Predictor Setup | NX Tips and Tricks",
    creator: "PROLIM", product: ["NX"],
    version: "Not version-specific", topic: ["Performance Predictor"],
    date: "2023-09-20", dateApprox: false,
    link: "https://www.prolim.com/performance-predictor-setup-nx-tips-and-tricks/",
    desc: "How to set up NX's Performance Predictor tool."
  },
  {
    kind: "post", title: "NX CAM QuickTip: How to Select Surfaces Smart",
    creator: "JANUS Engineering", product: ["CAM"],
    version: "Not version-specific", topic: ["CAM Programming", "Surface Selection"],
    date: "2022-07-26", dateApprox: false,
    link: "https://www.janus-engineering.com/us_en/news/blog/blog-detail/news/nx-cam-quicktip-how-to-select-surfaces-smart/",
    desc: "Faster, smarter surface-selection technique for NX CAM programming."
  },
  {
    kind: "post", title: "NX CAM QuickTip: Setting Different Stocks",
    creator: "JANUS Engineering", product: ["CAM"],
    version: "Not version-specific", topic: ["CAM Programming", "Stock Setup"],
    date: "2022-08-30", dateApprox: false,
    link: "https://www.janus-engineering.com/us_en/news/blog/blog-detail/news/nx-cam-quicktip-setting-different-stocks/",
    desc: "How to configure multiple stock definitions within a single NX CAM setup."
  },
  {
    kind: "post", title: "NX CAM QuickTip — We Tested Turn Milling Live",
    creator: "JANUS Engineering", product: ["CAM"],
    version: "NX 2212", topic: ["CAM Programming", "Turn-Milling"],
    date: "2023-01-17", dateApprox: false,
    link: "https://blog.janus-engineering.com/en_en/details/article/nx-cam-quicktip-turn-milling-nx2212/",
    desc: "Hands-on look at turn-milling operations in NX 2212."
  },
  {
    kind: "post", title: "Siemens NX Face Mill Zig, ZigZag",
    creator: "JANUS Engineering", product: ["CAM"],
    version: "Not version-specific", topic: ["CAM Programming", "Face Milling"],
    date: "2026-05-06", dateApprox: false,
    link: "https://blog.janus-engineering.com/en_en/details/article/face-mill-zigzag/",
    desc: "Comparison of Zig vs. ZigZag face milling cut patterns."
  },
  {
    kind: "post", title: "Siemens NX Tutorial: How to Use PMI",
    creator: "JANUS Engineering", product: ["NX"],
    version: "Not version-specific", topic: ["PMI"],
    date: "2023-03-28", dateApprox: false,
    link: "https://blog.janus-engineering.com/en_en/details/article/quicktip-how-to-use-pmi/",
    desc: "Basics of adding Product and Manufacturing Information (PMI) annotations."
  },
  {
    kind: "post", title: "How to Extrude in NX: Create Profiles, Extrude, Add Threads",
    creator: "LearnNX", product: ["NX"],
    version: "Not version-specific", topic: ["Modeling Basics", "Extrude"],
    date: null, dateApprox: false,
    link: "https://learnnx.com/lesson/siemens-nx-modeling-extrude-profile/",
    desc: "Lesson covering the Extrude command, profile creation, and adding threads."
  },
  {
    kind: "post", title: "Siemens NX Drafting: Create and Change Drawings",
    creator: "LearnNX", product: ["NX"],
    version: "Not version-specific", topic: ["Drafting"],
    date: null, dateApprox: false,
    link: "https://learnnx.com/lesson/siemens-nx-drafting-create-and-change-drawings/",
    desc: "Drafting lesson on generating and editing drawing views."
  },
  {
    kind: "post", title: "Siemens NX Drafting: Basics Before We Start",
    creator: "LearnNX", product: ["NX"],
    version: "Not version-specific", topic: ["Drafting"],
    date: null, dateApprox: false,
    link: "https://learnnx.com/lesson/siemens-nx-drafting-basics-before-we-start/",
    desc: "Foundational setup concepts before diving into NX drafting."
  },
  {
    kind: "post", title: "Siemens NX Modeling: Sketch, Revolve, Chamfer and Edge Blend",
    creator: "LearnNX", product: ["NX"],
    version: "Not version-specific", topic: ["Modeling Basics", "Sketching"],
    date: null, dateApprox: false,
    link: "https://learnnx.com/lesson/siemens-nx-modeling-first-test-yourself/",
    desc: "Combined practice lesson covering sketch, revolve, chamfer, and edge blend."
  },
  {
    kind: "post", title: "Siemens NX Modeling: Feature Groups, Positioning Coordinate Systems",
    creator: "LearnNX", product: ["NX"],
    version: "Not version-specific", topic: ["Modeling Basics", "Datum / Coordinate Systems"],
    date: null, dateApprox: false,
    link: "https://learnnx.com/lesson/siemens-nx-modeling-group-your-features/",
    desc: "Lesson on organizing features into groups and positioning datum coordinate systems."
  },
  {
    kind: "post", title: "Siemens NX Modeling: Correct and Complete an Imprecise Sketch",
    creator: "LearnNX", product: ["NX"],
    version: "Not version-specific", topic: ["Sketching", "Troubleshooting"],
    date: null, dateApprox: false,
    link: "https://learnnx.com/lesson/siemens-nx-modeling-correct-your-sketch/",
    desc: "Troubleshooting lesson for fixing under-defined or imprecise sketches."
  },

  // ================= ADDITIONAL ITEMS (Taylor Anderson / Saratech) =================

// ================= TAYLOR ANDERSON VIDEOS =================
  {
    kind: "video", title: "NX Template Authoring: Swapping Dialog Images [NX2212]",
    creator: "Taylor Anderson", product: ["NX"],
    version: "NX 2212", topic: ["Product Templates", "Feature Templates", "Automation"],
    date: "2023-06-30", dateApprox: false,
    youtubeId: "olMebCktZHM",
    link: "https://www.youtube.com/watch?v=olMebCktZHM",
    desc: "Advanced template authoring technique demonstrating how to dynamically swap images in Feature Template dialogs during instantiation."
  },
  {
    kind: "video", title: "Review NX 1926 Mass Properties (2 of 2)",
    creator: "Taylor Anderson", product: ["NX"],
    version: "NX 1926", topic: ["Mass Properties", "Part Properties"],
    date: "2020-07-30", dateApprox: false,
    youtubeId: "1n4Vk9dvtHg",
    link: "https://www.youtube.com/watch?v=1n4Vk9dvtHg",
    desc: "Quick review of Siemens NX Mass Properties capabilities in NX 1926, part 2 of 2."
  },

  // ================= SARATECH VIDEOS =================
  {
    kind: "video", title: "How to Leverage NX, Teamcenter, and Active Workspace Integration to Manage Your Workflow",
    creator: "Saratech", product: ["NX", "Teamcenter"],
    version: "Not version-specific", topic: ["NX–Teamcenter Integration", "Active Workspace", "Workflow Management"],
    date: "2023-09-08", dateApprox: false,
    youtubeId: "YMYiZp4Tb-Q",
    link: "https://www.youtube.com/watch?v=YMYiZp4Tb-Q",
    desc: "Comprehensive walkthrough of integrating NX, Teamcenter, and Active Workspace to streamline product development workflows."
  },
  {
    kind: "video", title: "CES: Utilizing Part Family Functionality in NX",
    creator: "Saratech", product: ["NX"],
    version: "Not version-specific", topic: ["Part Families", "Parametric Design"],
    date: "2022-01-20", dateApprox: false,
    youtubeId: "s1RoiZwYGpg",
    link: "https://www.youtube.com/watch?v=s1RoiZwYGpg",
    desc: "Saratech CES session exploring the benefits and practical workflows of using part families for design automation and reusability."
  },
  {
    kind: "video", title: "Active Workspace Overview",
    creator: "Saratech", product: ["Teamcenter"],
    version: "Not version-specific", topic: ["Active Workspace"],
    date: "2023-03-01", dateApprox: false,
    youtubeId: "Ps_tnPpGRm4",
    link: "https://www.youtube.com/watch?v=Ps_tnPpGRm4",
    desc: "Saratech overview of Teamcenter's Active Workspace web-based interface and its core capabilities."
  },
  {
    kind: "video", title: "How to Create an Item and Attach Dataset in Teamcenter",
    creator: "Saratech", product: ["Teamcenter"],
    version: "Not version-specific", topic: ["Active Workspace", "Item Management", "Data Organization"],
    date: "2018-05-10", dateApprox: false,
    youtubeId: "JfwktvRR87E",
    link: "https://www.youtube.com/watch?v=JfwktvRR87E",
    desc: "Step-by-step guide to creating Teamcenter items and attaching datasets for file management and traceability."
  },
  {
    kind: "video", title: "Change Item Revision Display in Teamcenter",
    creator: "Saratech", product: ["Teamcenter"],
    version: "Not version-specific", topic: ["Active Workspace", "Item Management", "Revision Control"],
    date: "2023-04-08", dateApprox: false,
    youtubeId: "d7VfNxiEb2M",
    link: "https://www.youtube.com/watch?v=d7VfNxiEb2M",
    desc: "Quick tip on managing and displaying item revision information in Teamcenter Active Workspace."
  },
  {
    kind: "video", title: "Simplify Your Teamcenter Deployment",
    creator: "Saratech", product: ["Teamcenter"],
    version: "Not version-specific", topic: ["Teamcenter Deployment", "Implementation"],
    date: "2022-10-11", dateApprox: false,
    youtubeId: "-oe5cLN7foU",
    link: "https://www.youtube.com/watch?v=-oe5cLN7foU",
    desc: "Saratech approach to streamlining Teamcenter deployment with focus on NX integration and practical setup."
  },
  {
    kind: "video", title: "CES: What's New in Active Workspace 5.0",
    creator: "Saratech", product: ["Teamcenter"],
    version: "Teamcenter 2512", topic: ["Active Workspace"],
    date: "2021-01-08", dateApprox: false,
    youtubeId: "pbiTxuBSTAk",
    link: "https://www.youtube.com/watch?v=pbiTxuBSTAk",
    desc: "Saratech CES presentation covering new features and enhancements in Teamcenter Active Workspace 5.0."
  },
  {
    kind: "video", title: "CES: Work Smarter, Not Harder – Advanced NX Drafting for Efficiency",
    creator: "Saratech", product: ["NX"],
    version: "Not version-specific", topic: ["Drafting", "Productivity Tips"],
    date: "2024-07-18", dateApprox: false,
    youtubeId: "Fkgq33JZpYY",
    link: "https://www.youtube.com/watch?v=Fkgq33JZpYY",
    desc: "Saratech CES session on advanced NX drafting techniques and best practices for faster, more efficient drawing creation."
  },
  {
    kind: "video", title: "CES: Introduction to Simcenter 3D",
    creator: "Saratech", product: ["NX"],
    version: "Not version-specific", topic: ["Simulation", "Simcenter"],
    date: "2020-09-04", dateApprox: false,
    youtubeId: "j9RUq6obgDM",
    link: "https://www.youtube.com/watch?v=j9RUq6obgDM",
    desc: "Saratech overview of Simcenter 3D integration within the NX ecosystem for structural and thermal analysis."
  },
  {
    kind: "video", title: "CES: How to Access Saratech Support & Engineering Services Options",
    creator: "Saratech", product: ["NX", "Teamcenter"],
    version: "Not version-specific", topic: ["Support & Training", "Community / Forum"],
    date: "2022-03-03", dateApprox: false,
    youtubeId: "6Uo8ySgOBJk",
    link: "https://www.youtube.com/watch?v=6Uo8ySgOBJk",
    desc: "Information on accessing Saratech technical support and available engineering services for NX and Teamcenter users."
  },
  {
    kind: "video", title: "CES: Introduction to Saratech – Engineering Resources for Apex Customers",
    creator: "Saratech", product: ["NX", "Teamcenter"],
    version: "Not version-specific", topic: ["Support & Training", "Customer Resources"],
    date: "2020-06-13", dateApprox: false,
    youtubeId: "iYqQWnBH5Is",
    link: "https://www.youtube.com/watch?v=iYqQWnBH5Is",
    desc: "Overview of technical and operational support resources available to Saratech customers including software support and training."
  },
  {
    kind: "video", title: "NX Routing Harness: A Smart Way to Create 3D Wiring Design",
    creator: "Saratech", product: ["NX"],
    version: "Not version-specific", topic: ["Routing / Harness", "Electrical Design"],
    date: "2024-06-03", dateApprox: false,
    youtubeId: "RQDcgsYyDP0",
    link: "https://www.youtube.com/watch?v=RQDcgsYyDP0",
    desc: "Webinar demonstrating NX's electrical routing and harness tools for expediting 3D wiring and cable design processes."
  },
  {
    kind: "video", title: "CES: From Complexity to Clarity – How Teamcenter AI & Copilot Transform Product Development",
    creator: "Saratech", product: ["Teamcenter"],
    version: "Teamcenter 2506", topic: ["AI/Copilot", "PLM Innovation"],
    date: "2025-07-03", dateApprox: false,
    youtubeId: "9ma9DU_7R38",
    link: "https://www.youtube.com/watch?v=9ma9DU_7R38",
    desc: "In-depth look at how Siemens Teamcenter AI and Copilot capabilities are reshaping modern product development workflows."
  },
  {
    kind: "video", title: "How to Assign Surrogates and Perform Surrogate Tasks in Teamcenter Active Workspace",
    creator: "Saratech", product: ["Teamcenter"],
    version: "Teamcenter 2506", topic: ["Active Workspace", "Task Management", "Workflow"],
    date: "2025-01-29", dateApprox: false,
    youtubeId: "1zz3RJbAeFM",
    link: "https://www.youtube.com/watch?v=1zz3RJbAeFM",
    desc: "Tutorial on delegating tasks efficiently in Teamcenter by assigning surrogates to handle work during your absence."
  },
  {
    kind: "video", title: "EnerVenue Disrupts the Battery Industry Using Teamcenter X",
    creator: "Saratech", product: ["Teamcenter"],
    version: "Teamcenter X", topic: ["Case Study", "Teamcenter Cloud"],
    date: "2024-11-07", dateApprox: false,
    youtubeId: "Ftxak7dmgfA",
    link: "https://www.youtube.com/watch?v=Ftxak7dmgfA",
    desc: "Customer case study showcasing how EnerVenue implemented Teamcenter X with Saratech's support to manage battery product development at scale."
  }

];
