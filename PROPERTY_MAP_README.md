# Property Map System Documentation

## Overview

A dynamic, animated property map system that displays property transfers across South Africa with premium animations and interactive features.

## ✅ What's Been Implemented

### 1. XLSX Data Pipeline
- **Script**: `/scripts/parseRegistrations.js`
- **Functionality**:
  - Automatically reads all `.xlsx` files from project root
  - Normalizes data from various column formats
  - Removes duplicates
  - Generates JSON outputs

### 2. Generated Data Files
- **`/data/registrations.json`**: Clean property transfer records
- **`/data/stats.json`**: Aggregated statistics
  - Total transfers
  - Properties per province
  - Properties per year
  - Total cities/provinces
  - Year range

### 3. PropertyMap Component
- **Location**: `/components/PropertyMap.jsx`
- **Features**:
  - ✅ Mapbox GL integration
  - ✅ Custom animated map pins (teardrop style in brand colors)
  - ✅ Drop animation with bounce effect
  - ✅ Continuous pulse animation on pins
  - ✅ Staggered pin appearance (50ms delay between pins)
  - ✅ Interactive popups on hover
  - ✅ "View on Google Maps" links
  - ✅ Stats bar showing key metrics
  - ✅ Responsive design (600px desktop / 400px mobile)
  - ✅ Loading state with spinner
  - ✅ Empty state message
  - ✅ Light teal-tinted theme matching brand

### 4. Homepage Integration
- **File**: `/app/page.js`
- **Location**: Inserted after Stats section, before Meet Cornel section
- **Styling**: Matches existing design system with:
  - Section cream background (`bg-section-cream`)
  - Animated heading and description
  - Proper spacing and padding
  - Gradient badge "Our Reach Across South Africa"

### 5. Automated Build Hooks
- **`predev`**: Runs before `npm run dev`
- **`prebuild`**: Runs before `npm run build`
- Both automatically parse XLSX files and regenerate JSON data

## 🚀 How to Use

### Step 1: Add Your XLSX File

Place your `Registrasies.xlsx` file in the project root:

```
Cornel-Bouwer-Web/
├── Registrasies.xlsx   ← Add your file here
├── app/
├── components/
├── data/
└── scripts/
```

**Expected Columns** (script handles various naming conventions):
- `Address` / `ADRES` / `Adres`
- `City` / `STAD` / `Stad` / `Town`
- `Province` / `PROVINSIE` / `Provinsie`
- `Date` / `DATUM` / `Datum` / `Transfer Date`
- `Erf` / `ERF` / `Erf Number` (optional)

### Step 2: Get a Mapbox Token

1. Go to https://account.mapbox.com/
2. Sign up for a free account
3. Get your access token

### Step 3: Add Token to Environment

Create `.env.local` in project root:

```bash
NEXT_PUBLIC_MAPBOX_TOKEN=your_actual_mapbox_token_here
```

### Step 4: Run Development Server

```bash
npm run dev
```

The script will automatically:
1. Parse your XLSX file
2. Generate JSON data
3. Display properties on the map

## 🔄 Dynamic Updates

The system automatically updates when you:

- **Add new XLSX files**: Just drop them in the root
- **Update existing XLSX**: Modify and save
- **Run dev/build**: Parsing happens automatically via hooks

No code changes needed!

## 🎨 Design Features

### Animations
- **Pin Drop**: Pins drop from above with a soft bounce (0.6s)
- **Pulse Effect**: Continuous pulse ring emanates from each pin (2s loop)
- **Stagger**: Each pin animates 50ms after the previous one
- **Hover**: Popup appears smoothly on hover

### Brand Colors
- **Pin Color**: `#366D6A` (cb_primary)
- **Pulse Color**: `#96C0BC` (cb_accent)
- **Gradient Badges**: Teal gradient matching site design

### Responsive Behavior
- Desktop: 600px map height
- Tablet: 500px map height
- Mobile: 400px map height
- Fully responsive width (max-width: section-container)

## 📊 Statistics Display

Above the map, you'll see:
- Total number of properties transferred
- Number of provinces covered
- Number of cities
- Year range of transfers

## 🛠 Troubleshooting

### "No .xlsx files found"
- Ensure your XLSX file is in the project root
- Check filename spelling
- Ensure it's a valid `.xlsx` file (not `.xls`)

### Map not displaying
- Check your Mapbox token is set in `.env.local`
- Ensure token starts with `pk.`
- Hard refresh browser (Cmd+Shift+R / Ctrl+Shift+R)

### Pins not appearing
- Check console for errors
- Ensure your XLSX has `Address` and `City` columns
- Verify data was parsed (check `/data/registrations.json`)

### Wrong locations
- Update the `getApproximateCoords()` function in `PropertyMap.jsx`
- Add more city coordinates
- Consider using a geocoding API for precise locations

## 🔧 Customization

### Add More City Coordinates

Edit `/components/PropertyMap.jsx`:

```javascript
const cityCoords = {
  'your-city': [longitude, latitude],
  // Add more...
}
```

### Change Map Style

In `PropertyMap.jsx`, change:

```javascript
style: 'mapbox://styles/mapbox/light-v11'
```

Options:
- `light-v11` - Light theme (current)
- `dark-v11` - Dark theme
- `streets-v12` - Street map
- `satellite-v9` - Satellite view

### Adjust Animation Timing

In `PropertyMap.jsx` CSS:

```css
animation: markerDrop 0.6s /* <- Change duration */
animation-delay: ${index * 0.05}s /* <- Change stagger delay */
```

## 📁 File Structure

```
/Users/danielbouwer/Documents/Work/Github/Cornel-Bouwer-Web/
├── scripts/
│   └── parseRegistrations.js      # XLSX parser
├── data/
│   ├── registrations.json         # Generated property data
│   └── stats.json                 # Generated statistics
├── components/
│   └── PropertyMap.jsx            # Map component
├── app/
│   └── page.js                    # Homepage (includes map)
├── .env.local.example             # Environment template
└── Registrasies.xlsx              # Your data (add this)
```

## ✨ Features Summary

✅ **Fully dynamic** - Updates automatically when XLSX changes
✅ **Premium animations** - Drop, bounce, and pulse effects
✅ **Brand consistent** - Matches Cornel Bouwer design system
✅ **Responsive** - Works on all devices
✅ **Interactive** - Hover popups with Google Maps links
✅ **Statistics** - Real-time stats from your data
✅ **No manual work** - Build hooks handle everything

## 🎯 Next Steps

1. Add your `Registrasies.xlsx` file
2. Get and set your Mapbox token
3. Run `npm run dev`
4. View your map at http://localhost:3000

For production geocoding (precise lat/lng for each property), consider:
- Google Maps Geocoding API
- Mapbox Geocoding API
- Store coordinates in your XLSX

---

**Questions?** Check the inline code comments in:
- `/scripts/parseRegistrations.js`
- `/components/PropertyMap.jsx`
