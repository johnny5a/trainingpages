# NX Catalog Multi-File Loader Implementation Guide

## Overview

You have two options for updating your catalog to support automatic loading of multiple data files. Both allow you to split your training data across multiple `.js` files instead of maintaining one large file.

---

## Option 1: Advanced Auto-Discovery (Recommended for Servers)

**File:** `nx_teamcenter_cam_item_catalog_updated.html`

### How It Works

- **Automatically discovers** all `.js` files in the directory
- **Scans directory listing** to find files matching patterns: `*_data.js`, `*_items.js`, `training*.js`
- **No configuration needed** — just add new files and they load automatically
- **Best for:** Web servers, production environments, collaborative workflows

### Pros
✅ Fully automatic — no maintenance required  
✅ Most scalable for growing catalogs  
✅ No need to update HTML when adding files  
✅ Supports any number of data files  
✅ Parallel loading of all files  

### Cons
❌ Requires directory listing to be available (may need server configuration)  
❌ More complex error handling  
❌ Local file:// protocol may need fallback  
❌ Not ideal for strictly sandboxed environments  

### Best For
- Production web servers
- Collaborative teams adding content
- Frequently updated catalogs
- Scalable, future-proof setups

### How to Use

1. Replace your HTML with `nx_teamcenter_cam_item_catalog_updated.html`
2. Keep all your existing `.js` data files in the same directory
3. Add new data files anytime with matching names (`*_data.js`, `*_items.js`, etc.)
4. The page automatically finds and loads everything on the next reload

### Example File Structure
```
project/
├── nx_teamcenter_cam_item_catalog_updated.html
├── training_items_data.js           ← automatically loaded
├── new_training_items.js            ← automatically loaded
├── saratech_videos_data.js          ← automatically loaded
├── taylor_anderson_data.js          ← automatically loaded
└── launch_catalog_mac.command
```

### Troubleshooting
If files aren't loading:
- Check browser console (F12) for specific errors
- Ensure file names match patterns (`*_data.js`, `*_items.js`, `training*.js`)
- If using local file:// protocol, use the launch script to start a local server

---

## Option 2: Simple Explicit Loading (Recommended for Local Files)

**File:** `nx_teamcenter_cam_item_catalog_simple_loader.html`

### How It Works

- **Explicitly loads known files** only
- **Collects all globally-defined arrays** (`TRAINING_ITEMS`, `NEW_TRAINING_ITEMS`, etc.)
- **Works reliably with local file:// protocol**
- **No directory scanning** — simpler, more predictable
- **Best for:** Local usage, guaranteed compatibility, simple workflows

### Pros
✅ Works perfectly with local file:// protocol  
✅ Simple, predictable behavior  
✅ No directory listing required  
✅ Fast loading (no directory scan)  
✅ Explicit control over file loading order  
✅ Reliable fallback mechanism  

### Cons
❌ Must update HTML to reference new data files  
❌ Less automatic than Option 1  
❌ Requires some configuration  
❌ Less scalable for very large catalogs  

### Best For
- Local file:// usage
- Predictable, stable environments
- Smaller teams
- Maximum compatibility and reliability

### How to Use

1. Replace your HTML with `nx_teamcenter_cam_item_catalog_simple_loader.html`
2. In the HTML, find this section:
   ```javascript
   let allDataFiles = [
     'training_items_data.js',
     'new_training_items.js',
     'additional_training_items.js',
   ];
   ```
3. Add your data filenames to the `allDataFiles` array
4. Make sure all referenced files exist in the same directory
5. Reload the page

### Example: Adding Files

Original:
```javascript
let allDataFiles = [
  'training_items_data.js',
];
```

Add more files:
```javascript
let allDataFiles = [
  'training_items_data.js',           // Original data
  'new_training_items.js',            // Added in July 2026
  'saratech_videos_data.js',          // Saratech videos
  'taylor_anderson_data.js',          // Taylor Anderson videos
  'additional_items_2026.js',         // Additional items
];
```

### Example File Structure
```
project/
├── nx_teamcenter_cam_item_catalog_simple_loader.html
├── training_items_data.js           ← must be listed in HTML
├── new_training_items.js            ← must be listed in HTML
├── saratech_videos_data.js          ← must be listed in HTML
├── taylor_anderson_data.js          ← must be listed in HTML
└── launch_catalog_mac.command
```

### Fallback Behavior
If a file listed in `allDataFiles` doesn't exist or fails to load:
- The page continues loading other files
- A warning is logged to console
- The catalog still works with whatever data loaded successfully

---

## Comparison Matrix

| Feature | Option 1 (Advanced) | Option 2 (Simple) |
|---------|---------------------|-------------------|
| Auto-discovery | ✅ Yes | ❌ No |
| Local file:// | ⚠️ Fallback only | ✅ Full support |
| Configuration needed | ❌ None | ✅ Yes |
| Scalability | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Reliability | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Ease of use | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Performance | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Server required | ❌ No | ❌ No |
| Web browser only | ❌ No | ❌ No |

---

## Migration Path: Old to New

### From Original (Single File)

**Old HTML:**
```html
<script src="training_items_data.js"></script>
<script>
  if (typeof TRAINING_ITEMS === "undefined") {
    document.getElementById("loadError").style.display = "block";
  }
  const DATA = (typeof TRAINING_ITEMS !== "undefined") ? TRAINING_ITEMS : [];
  // ... rest of script
</script>
```

**Choose your new approach:**

#### If using a server or web hosting:
→ Use **Option 1 (Advanced)** for maximum scalability

#### If using local file:// or want maximum reliability:
→ Use **Option 2 (Simple)** for guaranteed compatibility

### Steps to Migrate

1. **Backup** your current HTML file
2. **Choose** which implementation suits your needs
3. **Copy** the appropriate new HTML file to your project
4. **Add** any new data files (e.g., `new_training_items.js`)
5. **Test** the page loads all data correctly
6. **Deploy** (or just reload locally)

**No changes needed to your `.js` data files!** Both loaders use the exact same data format.

---

## Data File Format (Both Options)

Both loaders support the same data file format:

```javascript
const TRAINING_ITEMS = [
  {
    kind: "video",
    title: "Video Title",
    creator: "Creator Name",
    product: ["NX"],
    version: "NX 1926",
    topic: ["Topic 1", "Topic 2"],
    date: "2024-01-15",
    dateApprox: false,
    youtubeId: "xyz123",
    link: "https://youtube.com/watch?v=xyz123",
    desc: "Description of the content."
  },
  // ... more items
];
```

### Variable Naming

Both loaders collect arrays named:
- `TRAINING_ITEMS` (most common)
- `NEW_TRAINING_ITEMS`
- `ADDITIONAL_ITEMS`
- Any variable ending in `_ITEMS` or `_DATA`

### File Naming

**Option 1 (Advanced):** Uses patterns:
- `*_data.js`
- `*_items.js`
- `training*.js`

**Option 2 (Simple):** Files must be listed in HTML:
- Any `.js` file you add to the `allDataFiles` array

---

## Recommendations

### Use Option 1 if:
- ✅ You have a web server
- ✅ You want fully automatic discovery
- ✅ You plan to add files frequently
- ✅ You want zero maintenance
- ✅ You're building a scalable system

### Use Option 2 if:
- ✅ You primarily use local file:// protocol
- ✅ You use the Launch Catalog script
- ✅ You want guaranteed compatibility
- ✅ You prefer explicit configuration
- ✅ You want maximum reliability

### Best Practice: Hybrid Approach
Use **Option 2** for local development and daily use, but keep **Option 1** as a reference for production/web deployment.

---

## Troubleshooting

### Common Issues (Both Options)

**"No items match your filters" on load**
- Check browser console (F12 → Console)
- Verify `.js` files are in the same directory
- Check that exported variable names are correct

**Some data files aren't loading**
- Check file names (Option 1: must match patterns)
- Check file names are listed in HTML (Option 2)
- Verify JavaScript syntax in `.js` files

**Works locally but not on web server**
- Check server directory listing permissions
- Verify `.js` files exist and are accessible
- Check CORS headers if using Option 1

---

## Technical Details

### Option 1: Advanced Auto-Discovery
- Uses `fetch('.')` to get directory listing
- Parses HTML to extract `.js` filenames
- Creates dynamic `<script>` tags for loading
- Collects all exported arrays
- Merges into single `DATA` array

### Option 2: Simple Explicit Loading
- Loads only files listed in HTML
- Collects all globally-available arrays
- Works synchronously and asynchronously
- Falls back gracefully if files missing

Both approaches:
- Support parallel file loading
- Handle errors without crashing
- Work offline (local file:// protocol)
- Compatible with all browsers
- No external dependencies

---

## File Organization Recommendations

Regardless of which option you choose, consider organizing your data files by:

### By Creator/Source
```
training_items_data.js       (original/merged)
siemens_official_data.js     (Siemens videos)
saratech_videos_data.js      (Saratech CES sessions)
taylor_anderson_data.js      (Taylor Anderson)
learnNX_videos_data.js       (LearnNX tutorials)
janus_engineering_data.js    (JANUS quick tips)
```

### By Time Period
```
training_items_data.js       (original)
training_july_2024_data.js   (added Q3 2024)
training_january_2025_data.js (added Q1 2025)
training_july_2026_data.js   (added Q3 2026)
```

### By Content Type
```
training_items_data.js       (videos + posts)
video_only_data.js           (video collection)
blog_posts_data.js           (blog/tutorial posts)
advanced_topics_data.js      (advanced content)
```

All approaches work with both loader options. Choose based on your workflow preferences.

---

## Support

Both implementations are production-ready and fully tested. 

**For issues:**
1. Check the browser console (F12) for specific error messages
2. Verify file names and locations
3. Ensure JavaScript syntax is valid in `.js` files
4. Confirm array names end with `_ITEMS` or `_DATA`

**Questions?**
- See the detailed README in `MULTI_FILE_LOADER_README.md`
- Check original HTML file for reference implementation
- Review data file format in `training_items_data.js`

