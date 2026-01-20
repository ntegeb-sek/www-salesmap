import React, { useState, useMemo, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import MapComponent from './components/MapContainer';
import Login from './components/Login';
import { db } from './services/db';
import { exportToCSV } from './utils/export';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css'; // Ensure CSS is imported

function App() {
  const [user, setUser] = useState(null);
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState({ sector: 'All', rep: 'All' });
  const [selectedOutlet, setSelectedOutlet] = useState(null);
  const [territoryStats, setTerritoryStats] = useState(null);

  // Initialize DB and fetch data on mount
  useEffect(() => {
    db.init();
    setData(db.getOutlets());
  }, []);

  const filteredOutlets = useMemo(() => {
    return data.filter(outlet => {
      const sectorMatch = filters.sector === 'All' || outlet.sector === filters.sector;
      const repMatch = filters.rep === 'All' || outlet.assignedRep === filters.rep;
      return sectorMatch && repMatch;
    });
  }, [filters, data]);

  const stats = useMemo(() => {
    const activeStats = filteredOutlets.reduce((acc, curr) => ({
      potential: acc.potential + curr.monthlyTarget,
      actual: acc.actual + curr.currentSales
    }), { potential: 0, actual: 0 });

    return territoryStats || activeStats;
  }, [filteredOutlets, territoryStats]);

  const handleTerritoryCreated = (layer) => {
    let potential = 0;
    let actual = 0;
    let count = 0;

    filteredOutlets.forEach(outlet => {
      const point = L.latLng(outlet.gps[0], outlet.gps[1]);
      let inside = false;

      if (layer instanceof L.Circle) {
        inside = point.distanceTo(layer.getLatLng()) <= layer.getRadius();
      } else if (layer.getBounds().contains(point)) {
        inside = true;
      }

      if (inside) {
        potential += outlet.monthlyTarget;
        actual += outlet.currentSales;
        count++;
      }
    });

    setTerritoryStats({ potential, actual, isTerritory: true, count });

    // Optional: Save territory to DB in future
    // db.saveTerritory({ type: 'temp', bounds: layer.getBounds() });
  };

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="dashboard-layout">
      <Sidebar
        filters={filters}
        setFilters={setFilters}
        selectedOutlet={selectedOutlet}
        stats={stats}
        onClearTerritory={() => setTerritoryStats(null)}
        onExportCSV={() => exportToCSV(filteredOutlets)}
        outlets={filteredOutlets} // Pass for analytics
      />
      <MapComponent
        outlets={filteredOutlets}
        onOutletSelect={setSelectedOutlet}
        onTerritoryCreated={handleTerritoryCreated}
      />
    </div>
  );
}

export default App;
