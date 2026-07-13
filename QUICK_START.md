# Quick Start: Multi-File Data Loader for NX Catalog

## TL;DR - Choose Your Version

### 🚀 For Web Servers (Recommended for Production)
Use: **`nx_teamcenter_cam_item_catalog_updated.html`**

**What it does:**
- Automatically discovers all `*_data.js`, `*_items.js`, and `training*.js` files
- No HTML changes needed when adding new files
- Just add a new `.js` file and it loads automatically

**Setup:**
1. Replace your HTML with this file
2. Keep existing `.js` data files in the same folder
3. Add new data files anytime (they auto-load!)

---

### 📁 For Local Files (Recommended for Local Usage)
Use: **`nx_teamcenter_cam_item_catalog_simple_loader.html`**

**What it does:**
- Works reliably with `file://` protocol
- Loads files you explicitly list in the HTML
- Maximum compatibility and reliability

**Setup:**
1. Replace your HTML with this file
2. In the HTML, find and update this section:
   ```javascript
   let allDataFiles = [
     'training_items_data.js',
     'new_training_items.js',  // ← Add your files here
     'additional_training_items.js',
   ];
   ```
3. Add your data filenames to the array
4. Reload the page

---

## Step-by-Step Setup

### Option A: Web Server (Auto-Discovery)

1. **Backup** your current HTML
2. **Copy** `nx_teamcenter_cam_item_catalog_updated.html` to your project folder
3. **Rename** it to your original filename (e.g., `nx_teamcenter_cam_item_catalog.html`)
4. **Keep** all existing `.js` files in the same folder
5. **Test** the page loads and shows all data
6. **Add** new data files anytime (with `_data.js`, `_items.js`, or `training*.js` in the name)
7. **Done!** No more changes needed to HTML

### Option B: Local Files (Explicit Loading)

1. **Backup** your current HTML
2. **Copy** `nx_teamcenter_cam_item_catalog_simple_loader.html` to your project folder
3. **Rename** it to your original filename (e.g., `nx_teamcenter_cam_item_catalog.html`)
4. **Open** the HTML file in a text editor
5. **Find** this line (~line 156):
   ```javascript
   let allDataFiles = [
     'training_items_data.js',
   ];
   ```
6. **Add** your data filenames:
   ```javascript
   let allDataFiles = [
     'training_items_data.js',
     'new_training_items.js',
     'saratech_videos_data.js',
   ];
   ```
7. **Save** the HTML file
8. **Test** the page loads all data
9. **Repeat step 6** whenever you add a new data file

---

## Data File Format (No Changes Needed!)

Your existing `.js` files work as-is. Format:

```javascript
const TRAINING_ITEMS = [
  {
    kind: "video",
    title: "Video Title",
    creator: "Creator Name",
    product: ["NX"],
    version: "NX 1926",
    topic: ["Topic 1"],
    date: "2024-01-15",
    dateApprox: false,
    youtubeId: "xyz123",
    link: "https://youtube.com/watch?v=xyz123",
    desc: "Video description."
  },
  // More items...
];
```

---

## Which Option Should I Choose?

| Situation | Choose |
|-----------|--------|
| Using a web server (production) | **Option A** (Updated) |
| Using local file:// protocol | **Option B** (Simple) |
| Using `Launch Catalog.command` script | **Option B** (Simple) |
| Want automatic file discovery | **Option A** (Updated) |
| Want maximum reliability | **Option B** (Simple) |
| Unsure | **Option B** (Simple) — more reliable |

---

## Already Have Multiple Data Files?

### Current File Structure
```
project/
├── nx_teamcenter_cam_item_catalog.html
├── training_items_data.js
├── new_training_items.js
└── additional_training_items.js
```

### Option A (Web Server)
Just replace the HTML file. The page automatically finds all three `.js` files.

### Option B (Local Files)
Replace the HTML, then edit it:
```javascript
let allDataFiles = [
  'training_items_data.js',
  'new_training_items.js',
  'additional_training_items.js',
];
```

---

## Adding New Content

### Option A (Web Server)

**To add new videos:**
1. Create a new file: `my_new_videos_data.js`
2. Add items using the standard format
3. Save the file in the same folder as the HTML
4. The page automatically loads it on next reload!

**Example filename ideas:**
- `july_2026_videos_data.js`
- `taylor_anderson_data.js`
- `saratech_cte_sessions_items.js`
- `new_creators_training_data.js`

### Option B (Local Files)

**To add new videos:**
1. Create a new file: `my_new_videos_data.js`
2. Add items using the standard format
3. Save the file in the same folder
4. **Edit the HTML** and add to the list:
   ```javascript
   let allDataFiles = [
     'training_items_data.js',
     'my_new_videos_data.js',  // ← Add this line
   ];
   ```
5. Reload the page

---

## Files Included

1. **`nx_teamcenter_cam_item_catalog_updated.html`** — Auto-discovery version
2. **`nx_teamcenter_cam_item_catalog_simple_loader.html`** — Explicit loading version
3. **`training_items_data.js`** — Your updated data file (17 new videos added)
4. **`IMPLEMENTATION_GUIDE.md`** — Detailed comparison of both options
5. **`MULTI_FILE_LOADER_README.md`** — Technical documentation
6. **`QUICK_START.md`** — This file

---

## Troubleshooting

### "No items match your filters" after replacing HTML

**Solution:**
1. Check browser console (F12 → Console tab)
2. Look for error messages
3. Verify `.js` data files are in the same folder as HTML
4. If using Option B, verify filenames are listed in HTML

### Files not loading in local file:// mode

**Solution:**
- Use **Option B** (Simple Loader) for local file:// protocol
- Or use the Launch Catalog script to start a local server
- Option A is designed for web servers

### Page works but missing some data

**Checking what loaded:**
1. Open browser console (F12 → Console)
2. Type: `console.log(DATA.length)`
3. This shows how many items loaded
4. If less than expected, check that files exist and are named correctly

---

## Next Steps

1. **Choose** Option A (web) or Option B (local files)
2. **Replace** your HTML file
3. **Test** the page loads correctly
4. **Verify** all data appears
5. **Start adding** new data files as needed

---

## Support

**For detailed information:**
- `IMPLEMENTATION_GUIDE.md` — Compare both options in depth
- `MULTI_FILE_LOADER_README.md` — Technical deep-dive

**For standard issues:**
- Check file names match expected patterns
- Verify JavaScript syntax in data files
- Ensure data files are in the same folder as HTML
- Clear browser cache if needed (Ctrl+Shift+R or Cmd+Shift+R)

---

## Key Benefits

✅ **Organize content** across multiple files  
✅ **Add new data** without editing HTML (Option A)  
✅ **Better collaboration** when multiple people add content  
✅ **Faster page loads** from parallel file loading  
✅ **Scales to thousands** of videos  
✅ **No code changes** — same data format  
✅ **Backwards compatible** with existing files  

---

**Ready to upgrade? Choose your version above and follow the setup steps!**
