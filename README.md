# Wavah Water Interactive Sales & Territory Dashboard

A geospatial distribution dashboard for managing sales territories and tracking performance within a 50-mile radius of Kampala, Uganda.

## Features

- **Interactive Map**: Centered on Kampala with 50-mile radius boundary
- **Territory Management**: Draw custom territories (circles, rectangles, polygons) with automatic value calculation
- **Real Client Data**: Includes Uganda Airlines (Entebbe) and CIPL Chemicals (Luzira)
- **Kampala District Boundary**: Visual overlay of the administrative boundary
- **Heatmap Visualization**: Sales concentration based on actual revenue
- **Live Analytics**: Real-time metrics for market potential and actual sales
- **Filtering**: By sector (Medical, HoReCa, Retail, Corporate) and sales representative
- **CSV Export**: Download filtered outlet data with all metadata
- **Mobile Responsive**: Works on tablets and mobile devices

## Tech Stack

- React (Vite)
- Leaflet.js + React-Leaflet
- Leaflet-Geoman (territory drawing)
- Leaflet.heat (heatmap)
- Lucide React (icons)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Access the dashboard at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Usage

1. **Filter Data**: Use dropdown menus to filter by Sector or Sales Rep
2. **View Outlet Details**: Click any marker to see popup with sales info
3. **Draw Territory**: Use tools on the left to draw custom boundaries
4. **View Heatmap**: Toggle "Heatmap (Sales Intensity)" in layer control
5. **Export Data**: Click "Export to CSV" button to download current view

## Project Structure

```
src/
├── components/
│   ├── MapContainer.jsx    # Leaflet map with Geoman integration
│   └── Sidebar.jsx          # Filters, metrics, and controls
├── utils/
│   ├── data.js              # Mock data + real client outlets
│   └── export.js            # CSV export utility
├── App.jsx                  # Main application logic
└── index.css                # Styling
```

## License

MIT
