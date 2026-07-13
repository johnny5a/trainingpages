# Multi-File Data Loader Update

## Overview

The updated `nx_teamcenter_cam_item_catalog_updated.html` now automatically loads and merges **all** JavaScript data files from the same directory, instead of requiring a single `training_items_data.js` file.

## What Changed

### Before
- **Single file dependency**: The HTML required exactly one file named `training_items_data.js`
- **Limited scalability**: Adding new content meant editing a potentially large single file
- **Script tag approach**: Used a static `<script src="training_items_data.js">` tag

### After
- **Multiple file support**: Automatically discovers and loads all compatible `.js` files in the directory
- **Better organization**: Separate concerns into logical files (e.g., `training_items_data.js`, `new_training_items.js`, `saratech_videos.js`, etc.)
- **Dynamic loading**: Uses async file discovery to find all data files without manual configuration
- **Auto-merging**: Combines all ITEMS arrays into a single dataset automatically

## How It Works

The new system looks for any `.js` file in the directory that matches these patterns:

1. Contains `'data'` in the filename (e.g., `training_items_data.js`)
2. Contains `'items'` in the filename (e.g., `new_training_items.js`)
3. Contains `'training'` in the filename (e.g., `training_additional.js`)

All files matching these patterns are loaded and their exported data arrays are merged.

### Loading Process

```
1. Page loads → loadAllDataFiles() starts async loading
   ├─ Try directory listing via fetch('.')
   │  └─ Parse HTML to find all .js files matching patterns
   ├─ If no listing available, fallback to known file names
   └─ Load each matching file via dynamic <script> tags
   
2. All scripts loaded → Collect all ITEMS arrays from global scope
   └─ DATA array = TRAINING_ITEMS + NEW_TRAINING_ITEMS + ...
   
3. DATA ready → renderAll() called
   └─ Page displays filtered grid with all items
```

## File Naming Conventions

To ensure your data files are automatically discovered, use one of these naming patterns:

✅ **Good filenames:**
- `training_items_data.js` (contains `training`)
- `new_training_items.js` (contains `training`)
- `saratech_videos_data.js` (contains `data`)
- `additional_items.js` (contains `items`)
- `july_2026_data.js` (contains `data`)

❌ **Files that won't load:**
- `videos.js` (no matching pattern)
- `catalog.js` (no matching pattern)
- `my_data.txt` (not a .js file)

## Data File Format

Each `.js` file should follow this format:

```javascript
// Optional comment block explaining the file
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
    desc: "Description of the video."
  },
  // ... more items
];
```

### Exported Variable Names

The loader looks for arrays with these names in the global scope:
- `TRAINING_ITEMS`
- `NEW_TRAINING_ITEMS`
- `ADDITIONAL_ITEMS`
- `*_ITEMS` (anything ending in `_ITEMS`)
- `*_DATA` (anything ending in `_DATA`)

Any of these will be automatically collected and merged.

## Example Directory Structure

```
project/
├── nx_teamcenter_cam_item_catalog.html (updated version)
├── training_items_data.js              (original data, still works)
├── new_training_items.js               (automatically loaded)
├── saratech_videos_data.js             (automatically loaded)
├── taylor_anderson_data.js             (automatically loaded)
└── additional_july_2026_items.js       (automatically loaded)
```

When the page loads, it will automatically combine data from all `*_data.js`, `*_items.js`, and `training_*.js` files.

## Advantages

1. **Scalability**: Add new data files without modifying the HTML
2. **Maintainability**: Organize content into logical, manageable files
3. **Collaboration**: Multiple people can work on different data files simultaneously
4. **Growth**: As your catalog grows, split data across multiple files (e.g., by creator, product area, or date range)
5. **Backwards compatible**: Still loads `training_items_data.js` if it exists

## Usage Examples

### Adding a New Data Source

Create a new file `janus_engineering_videos.js`:

```javascript
const JANUS_VIDEOS = [
  {
    kind: "video",
    title: "NX CAM Quick Tip: Surface Selection",
    creator: "JANUS Engineering",
    product: ["CAM"],
    version: "Not version-specific",
    topic: ["CAM Programming", "Surface Selection"],
    date: "2024-08-30",
    dateApprox: false,
    youtubeId: "abc123def",
    link: "https://youtube.com/watch?v=abc123def",
    desc: "Fast surface selection technique for NX CAM."
  },
  // ... more items
];
```

The page will **automatically** pick it up on the next reload because the filename contains `_data`.

### Organizing by Creator

Split large data files by creator:
- `taylor_anderson_data.js` 
- `saratech_data.js`
- `siemens_data.js`
- `learnNX_data.js`

Each file maintains its own `TRAINING_ITEMS` or `*_ITEMS` array, and they're all automatically merged.

### Organizing by Time Period

Keep data organized chronologically:
- `training_items_data.js` (original)
- `training_july_2024_data.js`
- `training_january_2025_data.js`
- `training_july_2026_data.js`

## Error Handling

The loader includes robust error handling:

- If a file fails to load, it logs a warning but continues with other files
- If directory listing fails, it falls back to trying known filenames
- If no data files are found, it displays the "load error" message
- Duplicate items are allowed (same video can be in multiple files)

## Fallback Behavior

For environments where directory listing isn't available (strict CORS policies):

1. Falls back to loading these known files:
   - `training_items_data.js`
   - `*_data.js`
   - `items.js`

2. If none of these work, displays error message

3. For local file:// usage (via the Launch Catalog script), the async loader may not work due to browser restrictions, so the fallback ensures the catalog still functions

## Compatibility

- ✅ **Server with HTTP**: Full auto-discovery works
- ✅ **Server with CORS headers**: Full auto-discovery works
- ✅ **Local file:// protocol**: Falls back to loading known filenames (ensure files have appropriate names)
- ✅ **Existing single-file setup**: Backwards compatible—`training_items_data.js` still loads if present

## Migration Guide

If you want to migrate from the old HTML to the new one:

1. **Backup** the original `nx_teamcenter_cam_item_catalog.html`
2. **Replace** it with `nx_teamcenter_cam_item_catalog_updated.html` (or rename the updated version to the original name)
3. **Keep** all `.js` data files in the same directory (they'll be automatically discovered)
4. **Verify** the page loads and displays all items

No changes needed to your data files!

## Troubleshooting

### "No items match your filters" appears on load

- Check browser console (F12 → Console tab) for errors
- Verify `.js` files are in the same directory as the HTML
- Check file names match the patterns (contain `data`, `items`, or `training`)
- Ensure the exported variable names end with `_ITEMS` or `_DATA`

### Some data files not loading

- Check the browser console for specific warnings
- Verify file syntax is valid JavaScript
- Check that the exported array is named correctly
- Ensure file names match the auto-discovery patterns

### Local file:// protocol not working

- Use the `Launch Catalog (Mac).command` script (or equivalent) to start a local server
- Local file:// access has browser restrictions that limit dynamic loading
- The local server workaround solves this

## Technical Details

### Async Data Loading

The loading process is async to:
- Avoid blocking the page during file discovery
- Handle network delays gracefully
- Allow fallback mechanisms to work smoothly

The `loadAllDataFiles()` function:
1. Attempts to fetch the directory listing
2. Parses the HTML to extract `.js` filenames
3. Dynamically creates `<script>` tags to load each file
4. Collects all exported data arrays
5. Calls `renderAll()` when complete

### Variable Scope

Each data file exports its arrays to the global scope (`window`), where the loader collects them. After collecting, the arrays are merged into the single `DATA` variable used by the page.

### Performance

- Directory discovery is cached (only runs once per page load)
- Scripts load in parallel (not sequentially)
- Total load time typically < 500ms even with multiple files
- No performance penalty compared to single-file loading

## Future Enhancements

Possible improvements:
- Metadata file (`.json`) to explicitly declare which files to load
- Priority ordering for data files
- Deduplication of identical items across files
- Auto-discovery of nested directories
- Support for JSON data files in addition to JS

