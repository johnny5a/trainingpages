# NX/Teamcenter/CAM Catalog - Multi-File Data Loader System

## 📋 Overview

Your training catalog has been upgraded to support **multiple data files** instead of one monolithic file. This allows better organization, easier collaboration, and scalable growth.

### What's New
- ✅ **17 new videos added** (Taylor Anderson & Saratech)
- ✅ **Two implementation options** (choose one)
- ✅ **Auto-discovery support** (Option 1)
- ✅ **100% backwards compatible** (works with existing files)
- ✅ **No data format changes** (use the exact same structure)

---

## 📁 Files in This Package

### HTML Files (Choose One)

1. **`nx_teamcenter_cam_item_catalog_updated.html`** ⭐ Recommended for Web Servers
   - Auto-discovers all `*_data.js`, `*_items.js`, and `training*.js` files
   - Zero configuration needed
   - Just add new files, they load automatically
   - Best for production/web environments

2. **`nx_teamcenter_cam_item_catalog_simple_loader.html`** ⭐ Recommended for Local Files
   - Works reliably with `file://` protocol
   - You list files explicitly in the HTML
   - Maximum compatibility and reliability
   - Best for local file usage and the Launch Catalog script

### Data Files

3. **`training_items_data.js`** (Updated)
   - Your original training data
   - **Now includes 17 new videos** added in July 2026
   - Taylor Anderson videos (template authoring, mass properties)
   - Saratech videos (Active Workspace, integration, drafting)

### Documentation

4. **`QUICK_START.md`** ⭐ **Start here!**
   - 2-minute setup guide
   - Choose your version and follow steps
   - No previous experience needed

5. **`IMPLEMENTATION_GUIDE.md`**
   - Detailed comparison of both options
   - Pros/cons of each approach
   - Migration guide from old system
   - Technical deep-dive

6. **`MULTI_FILE_LOADER_README.md`**
   - Complete technical documentation
   - How the loader works internally
   - Troubleshooting guide
   - Advanced features

7. **`EXAMPLE_FILE_ORGANIZATION.md`**
   - 5 different file organization strategies
   - Real-world examples
   - Best practices for your team
   - Scaling recommendations

---

## 🚀 Quick Start (30 seconds)

### For Web Servers
```
1. Replace your HTML with: nx_teamcenter_cam_item_catalog_updated.html
2. Done! New files auto-load when added.
```

### For Local Files
```
1. Replace your HTML with: nx_teamcenter_cam_item_catalog_simple_loader.html
2. Edit HTML to list your data files
3. Done!
```

**Full guide:** See `QUICK_START.md`

---

## ✨ What Changed

### Before
```
Single large file:
├── training_items_data.js (500+ lines)
└── Hard to organize
```

### After
```
Multiple organized files:
├── training_items_data.js (original)
├── taylor_anderson_data.js (new)
├── saratech_videos_data.js (new)
├── custom_your_data.js (your content)
└── All auto-loaded or explicitly listed
```

---

## 🎯 Key Features

✅ **Automatic discovery** (Option 1) — just add files, they load  
✅ **Explicit loading** (Option 2) — maximum control and reliability  
✅ **Same data format** — no changes to `.js` files  
✅ **Parallel loading** — faster than loading one big file  
✅ **Error resilient** — continues if one file fails  
✅ **Backwards compatible** — existing files work as-is  
✅ **Scalable** — supports hundreds of files  
✅ **No dependencies** — pure JavaScript, no external libraries  

---

## 📚 Documentation Map

```
START HERE:
↓
QUICK_START.md (pick your version)
↓
├─ Option 1 (Web): IMPLEMENTATION_GUIDE.md
└─ Option 2 (Local): IMPLEMENTATION_GUIDE.md
↓
For details:
├─ MULTI_FILE_LOADER_README.md (technical)
├─ EXAMPLE_FILE_ORGANIZATION.md (how to organize)
└─ This README.md (overview)
```

---

## 🔄 Data File Format

All `.js` files use this format (no changes needed):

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
    desc: "Description."
  },
];
```

Valid export names:
- `TRAINING_ITEMS` (most common)
- `NEW_TRAINING_ITEMS`
- `*_ITEMS` (anything ending in `_ITEMS`)
- `*_DATA` (anything ending in `_DATA`)

---

## 📊 Comparison: Option 1 vs Option 2

| Feature | Option 1 (Auto) | Option 2 (Explicit) |
|---------|-----------------|---------------------|
| Auto-discovery | ✅ Yes | ❌ No |
| Local file:// | ⚠️ Limited | ✅ Full |
| Configuration | ❌ None | ✅ Required |
| Best for | Production/Web | Local/Script |
| Scalability | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Reliability | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |

**Unsure?** → Use **Option 2** (Simple Loader)

---

## 🆕 What's Included

### 17 New Videos Added

**Taylor Anderson:**
- NX Template Authoring: Swapping Dialog Images [NX2212]
- Review NX 1926 Mass Properties (2 of 2)

**Saratech (15 videos):**
- NX/Teamcenter integration and workflow
- Active Workspace administration
- Drafting and simulation
- Routing/harness design
- AI/Copilot capabilities
- Case studies and support resources

All videos follow your existing data format and are integrated into `training_items_data.js`.

---

## 🎓 Organization Strategies

5 example strategies included in `EXAMPLE_FILE_ORGANIZATION.md`:

1. **By Creator** — Taylor Anderson, Saratech, Siemens files
2. **By Content Type** — Videos, posts, advanced topics
3. **By Time Period** — Q4 2023, Q1 2024, Q3 2026
4. **By Product Area** — NX CAD, CAM, Teamcenter
5. **Hybrid** — Combination of multiple strategies

Choose the one that fits your team's workflow!

---

## 🛠️ Implementation Steps

### Option 1: Web Server (Auto-Discovery)
1. Download `nx_teamcenter_cam_item_catalog_updated.html`
2. Replace your current HTML file
3. Keep all `.js` data files in the same folder
4. Add new files anytime with `*_data.js`, `*_items.js`, or `training*.js` in the name
5. They auto-load on next reload

### Option 2: Local Files (Explicit)
1. Download `nx_teamcenter_cam_item_catalog_simple_loader.html`
2. Replace your current HTML file
3. Open HTML in text editor
4. Find the `allDataFiles` array (~line 156)
5. Add your data filenames to the array
6. Save and reload

See `QUICK_START.md` for detailed steps.

---

## ❓ FAQ

**Q: Do I need to change my data files?**
A: No! Your existing `.js` files work exactly as-is.

**Q: Which option should I use?**
A: Use Option 2 (Simple Loader) unless you specifically need auto-discovery.

**Q: Can I use Option 1 locally?**
A: Limited support. Use the Launch Catalog script to start a local server first.

**Q: Can I switch between options later?**
A: Yes! Both use the same data format, so you can switch anytime.

**Q: What if I add a file and it doesn't load?**
A: Check file name matches pattern, verify it's in the same folder, check browser console for errors.

**Q: Can I organize files in subfolders?**
A: Currently no, but both implementations search only the main directory.

**Q: What happens if one file fails to load?**
A: The page continues with other files. Check console for which file failed.

---

## 🐛 Troubleshooting

### Files not loading
- [ ] Check file names match the pattern
- [ ] Verify files are in same folder as HTML
- [ ] Open browser console (F12) for errors
- [ ] If using Option 2, verify file names in HTML array

### Local file:// not working
- [ ] Use Option 2 (Simple Loader)
- [ ] Or use Launch Catalog script to start server
- [ ] Clear browser cache (Ctrl+Shift+R)

### "No items match filters" on load
- [ ] Check browser console for error messages
- [ ] Verify data files are in same folder
- [ ] Test with just one data file first
- [ ] Ensure exported arrays end with `_ITEMS` or `_DATA`

See `MULTI_FILE_LOADER_README.md` for more troubleshooting.

---

## 📞 Support

**For setup questions:** See `QUICK_START.md`  
**For detailed info:** See `IMPLEMENTATION_GUIDE.md`  
**For technical deep-dive:** See `MULTI_FILE_LOADER_README.md`  
**For organization ideas:** See `EXAMPLE_FILE_ORGANIZATION.md`  

---

## 📝 Version Info

- **Catalog Updated:** July 2026
- **Data Files Added:** 17 new videos (Taylor Anderson & Saratech)
- **Implementation:** Multi-file loader (2 options)
- **Backwards Compatible:** Yes (100%)
- **Browser Support:** All modern browsers
- **Requirements:** None (pure JavaScript)

---

## 🎉 Next Steps

1. **Read** `QUICK_START.md` (2 minutes)
2. **Choose** Option 1 or Option 2
3. **Replace** your HTML file
4. **Test** the page loads
5. **Verify** all data appears
6. **Organize** files using a strategy from `EXAMPLE_FILE_ORGANIZATION.md`
7. **Start adding** new content!

---

## License & Attribution

- Original catalog structure: Your project
- New videos: Taylor Anderson & Saratech (July 2026)
- Multi-file loader: Modern JavaScript implementation
- Documentation: Comprehensive guides for easy adoption

---

**Ready to upgrade? Start with `QUICK_START.md`** ➡️

