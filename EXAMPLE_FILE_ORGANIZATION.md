# Example: File Organization Strategies

Here are practical ways to organize your training data across multiple `.js` files.

---

## Strategy 1: Organize by Creator/Source

Keep each content creator's videos in a separate file.

### File Structure
```
project/
├── nx_teamcenter_cam_item_catalog.html
├── training_items_data.js              (original/starter content)
├── siemens_official_videos_data.js     (Siemens official channel)
├── saratech_cte_sessions_data.js       (Saratech CES videos)
├── taylor_anderson_videos_data.js      (Taylor Anderson videos)
├── learnNX_tutorials_data.js           (LearnNX.com content)
├── janus_engineering_tips_data.js      (JANUS Engineering)
├── prolim_tutorials_data.js            (PROLIM)
└── launch_catalog_mac.command
```

### Advantages
- **Easy to maintain** — each creator's content in one place
- **Clear responsibility** — each person/team owns their file
- **Collaboration friendly** — multiple people can edit different files
- **Selective loading** — easy to enable/disable by creator (Option B only)

### Example: Create `taylor_anderson_videos_data.js`
```javascript
/*
  Taylor Anderson NX Videos
  Videos from Taylor Anderson, Product Manager at Siemens NX
  
  Update: Added July 2026
*/

const TAYLOR_ANDERSON_VIDEOS = [
  {
    kind: "video",
    title: "NX Template Authoring: Swapping Dialog Images [NX2212]",
    creator: "Taylor Anderson",
    product: ["NX"],
    version: "NX 2212",
    topic: ["Product Templates", "Feature Templates", "Automation"],
    date: "2023-06-30",
    dateApprox: false,
    youtubeId: "olMebCktZHM",
    link: "https://www.youtube.com/watch?v=olMebCktZHM",
    desc: "Advanced template authoring technique..."
  },
  {
    kind: "video",
    title: "Review NX 1926 Mass Properties (2 of 2)",
    creator: "Taylor Anderson",
    product: ["NX"],
    version: "NX 1926",
    topic: ["Mass Properties", "Part Properties"],
    date: "2020-07-30",
    dateApprox: false,
    youtubeId: "1n4Vk9dvtHg",
    link: "https://www.youtube.com/watch?v=1n4Vk9dvtHg",
    desc: "Quick review of Siemens NX Mass Properties..."
  },
  // ... more Taylor Anderson videos
];
```

### Using with Options

**Option A (Auto-Discovery):** Just name it `*_data.js` and it loads automatically
- `taylor_anderson_videos_data.js` ✅ Loads automatically
- `taylor_anderson_items.js` ✅ Loads automatically
- `training_taylor_anderson.js` ✅ Loads automatically

**Option B (Explicit):** Add to HTML array:
```javascript
let allDataFiles = [
  'training_items_data.js',
  'taylor_anderson_videos_data.js',
  // other files...
];
```

---

## Strategy 2: Organize by Content Type

Separate videos from blog posts, or by skill level.

### File Structure
```
project/
├── nx_teamcenter_cam_item_catalog.html
├── training_items_data.js              (mixed/original)
├── video_tutorials_data.js             (all videos)
├── blog_posts_data.js                  (all blog posts)
├── beginner_content_data.js            (Getting started)
├── advanced_topics_data.js             (Advanced techniques)
└── launch_catalog_mac.command
```

### Advantages
- **Content specialists** — separate teams for videos vs. posts
- **Easy filtering** — users can understand file purpose
- **Progressive learning** — organize by skill level

### Example: Create `beginner_content_data.js`
```javascript
/*
  Beginner Content
  Getting started with NX - basics for newcomers
  
  Update: Added July 2026
*/

const BEGINNER_TRAINING_ITEMS = [
  {
    kind: "video",
    title: "NX | How To Series | Modeling a Part for the First Time",
    creator: "Siemens (NX Design)",
    product: ["NX"],
    version: "Not version-specific",
    topic: ["Modeling Basics", "Getting Started"],
    date: null,
    dateApprox: false,
    youtubeId: "qMIBGkuBdBE",
    link: "https://www.youtube.com/watch?v=qMIBGkuBdBE",
    desc: "Beginner-friendly walkthrough of creating your first model in NX."
  },
  // ... more beginner content
];
```

---

## Strategy 3: Organize by Time Period

Keep track of content additions over time.

### File Structure
```
project/
├── nx_teamcenter_cam_item_catalog.html
├── training_items_data.js              (original content)
├── training_2023_q4_data.js            (Q4 2023 additions)
├── training_2024_q1_data.js            (Q1 2024 additions)
├── training_2024_q3_data.js            (Q3 2024 additions)
├── training_2025_q1_data.js            (Q1 2025 additions)
├── training_2026_q3_data.js            (Q3 2026 additions)
└── launch_catalog_mac.command
```

### Advantages
- **Version history** — know when content was added
- **Easy archival** — can disable old periods if needed
- **Growth tracking** — see how catalog evolves
- **Audit trail** — when/what was added

### Example: Create `training_2026_q3_data.js`
```javascript
/*
  Q3 2026 Training Content
  New videos from Taylor Anderson and Saratech
  Added: July 2026
*/

const TRAINING_2026_Q3 = [
  {
    kind: "video",
    title: "How to Leverage NX, Teamcenter, and Active Workspace Integration...",
    creator: "Saratech",
    product: ["NX", "Teamcenter"],
    version: "Not version-specific",
    topic: ["NX–Teamcenter Integration", "Active Workspace"],
    date: "2023-09-08",
    dateApprox: false,
    youtubeId: "YMYiZp4Tb-Q",
    link: "https://www.youtube.com/watch?v=YMYiZp4Tb-Q",
    desc: "Comprehensive walkthrough of integrating NX..."
  },
  // ... more Q3 2026 content
];
```

---

## Strategy 4: Organize by Product Area

Separate NX CAD, CAM, and Teamcenter content.

### File Structure
```
project/
├── nx_teamcenter_cam_item_catalog.html
├── nx_cad_training_data.js             (NX modeling, design)
├── nx_cam_training_data.js             (NX manufacturing, toolpaths)
├── teamcenter_training_data.js         (Teamcenter PLM)
├── integration_training_data.js        (NX + Teamcenter integration)
├── advanced_training_data.js           (Advanced topics)
└── launch_catalog_mac.command
```

### Advantages
- **Product-focused teams** — each team owns their product area
- **User needs** — users can focus on what they need
- **Scalability** — easier to manage large catalogs

### Example: Create `nx_cam_training_data.js`
```javascript
/*
  NX CAM Training Content
  Manufacturing programming, CAM workflows, toolpath strategies
*/

const NX_CAM_ITEMS = [
  {
    kind: "video",
    title: "Master NX CAM with This Crash Course!",
    creator: "YouTube / Community",
    product: ["CAM"],
    version: "Not version-specific",
    topic: ["CAM Programming", "Getting Started"],
    date: "2026-03-22",
    dateApprox: true,
    youtubeId: "XiSCDtbowXo",
    link: "https://www.youtube.com/watch?v=XiSCDtbowXo",
    desc: "Full beginner-to-advanced crash course covering core NX CAM concepts."
  },
  // ... more CAM content
];
```

---

## Strategy 5: Hybrid Approach (Recommended)

Combine multiple organization strategies.

### File Structure
```
project/
├── nx_teamcenter_cam_item_catalog.html
├── training_items_data.js              (original/baseline)
│
├── 📁 Core Content by Product
├── nx_cad_core_data.js                 (NX design fundamentals)
├── nx_cam_core_data.js                 (CAM fundamentals)
├── teamcenter_core_data.js             (Teamcenter basics)
│
├── 📁 Expert Videos by Creator
├── saratech_videos_data.js             (All Saratech CES sessions)
├── taylor_anderson_videos_data.js      (All Taylor Anderson videos)
├── siemens_official_data.js            (Siemens official channel)
│
├── 📁 Specialty Content
├── advanced_topics_data.js             (Expert-level techniques)
├── integration_workflows_data.js       (NX + Teamcenter combined)
├── case_studies_data.js                (Real-world examples)
│
└── launch_catalog_mac.command
```

### Advantages
✅ **Best of all worlds** — organized by product AND creator  
✅ **Flexible** — can update by product or creator  
✅ **Scalable** — grows with your catalog  
✅ **Findable** — easy to know which file to edit  
✅ **Professional** — logical, maintainable structure  

### How to Use

**Option A (Auto-Discovery):**
- All files with `*_data.js` in the name load automatically
- No HTML changes ever needed
- Just save a new file and it works!

**Option B (Explicit Loading):**
```javascript
let allDataFiles = [
  // Core content
  'training_items_data.js',
  'nx_cad_core_data.js',
  'nx_cam_core_data.js',
  'teamcenter_core_data.js',
  
  // Expert videos
  'saratech_videos_data.js',
  'taylor_anderson_videos_data.js',
  'siemens_official_data.js',
  
  // Specialty
  'advanced_topics_data.js',
  'integration_workflows_data.js',
  'case_studies_data.js',
];
```

---

## Real-World Example: Saratech Setup

Suppose you're Saratech, managing training content across multiple teams.

### File Structure
```
project/
├── nx_teamcenter_cam_item_catalog.html
├── training_items_data.js              (Starter content from all sources)
│
├── saratech_nxa_team_data.js           (NX CAD team - Saratech)
├── saratech_nxcam_team_data.js         (NX CAM team - Saratech)
├── saratech_teamcenter_team_data.js    (Teamcenter team - Saratech)
├── saratech_integration_data.js        (Integration specialists)
│
├── customer_case_studies_data.js       (Customer success stories)
├── webinar_recordings_data.js          (On-demand webinars)
├── advanced_training_data.js           (Advanced workshops)
│
└── launch_catalog_mac.command
```

### Workflow
1. **NX CAD Team** updates `saratech_nxa_team_data.js` with new tutorials
2. **NX CAM Team** updates `saratech_nxcam_team_data.js` with programming tips
3. **Marketing** adds customer stories to `customer_case_studies_data.js`
4. **Each change** is immediately visible on reload
5. **No merge conflicts** — everyone works on their own file
6. **One source of truth** — the centralized catalog

---

## Maintenance Tips

### File Naming Best Practices

✅ **Good names:**
- `taylor_anderson_videos_data.js` (who + type)
- `nx_cam_training_data.js` (product + type)
- `q3_2026_additions_data.js` (time + status)
- `saratech_cte_sessions_data.js` (creator + event)

❌ **Names to avoid:**
- `videos.js` (too vague, won't auto-load)
- `data.js` (not specific enough)
- `temp.js` (suggests temporary status)
- `stuff_data.js` (unprofessional)

### Documentation

Add comments in each file:
```javascript
/*
  Saratech NX CAM Training Videos
  
  Scope: NX CAM programming techniques, toolpath strategies, 
         machine simulation, and CES session recordings
  
  Maintained by: Saratech CAM Team
  Last updated: July 2026
  
  Contact: CAM-training@saratech.com
  
  File pattern: saratech_nxcam_*
*/

const SARATECH_NXCAM_ITEMS = [
  // ... content
];
```

### Collaborative Development

**With Option A (Auto-Discovery):**
1. Assign each team a file (e.g., `taylor_anderson_data.js`)
2. They edit only their file
3. All changes auto-load
4. No conflicts, no coordination needed

**With Option B (Explicit):**
1. Same approach but someone maintains the file list
2. Can selectively enable/disable creators
3. More control but requires coordination

---

## Scaling Your Catalog

### Small Catalog (0-50 items)
Use Strategy 1 (By Creator) — simple and clear

### Medium Catalog (50-200 items)
Use Hybrid Approach — organized by both creator and product

### Large Catalog (200+ items)
Use Hybrid Approach with subdirectories (if your system supports it):
```
project/
├── nx_teamcenter_cam_item_catalog.html
├── videos/
│   ├── taylor_anderson_data.js
│   ├── saratech_data.js
│   └── siemens_data.js
├── posts/
│   ├── blog_posts_data.js
│   └── tutorials_data.js
└── launch_catalog_mac.command
```
(Note: Currently loader scans only the main directory, but this could be enhanced)

---

## Next Steps

1. **Choose a strategy** based on your needs
2. **Organize your files** accordingly
3. **Add descriptive comments** to each file
4. **Document ownership** (who maintains which file)
5. **Set up a workflow** for adding new content
6. **Review quarterly** and reorganize if needed

Your choice of organization doesn't affect how the catalog functions — both Option A and Option B work with any file structure. The key is choosing what makes sense for your team and workflow!

