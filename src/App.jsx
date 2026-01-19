import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import MapComponent from './components/MapContainer';
import { MOCK_OUTLETS } from './utils/data';
import { exportToCSV } from './utils/export';
import L from 'leaflet';

function App() {
  const [filters, setFilters] = useState({ sector: 'All', rep: 'All' });
  const [selectedOutlet, setSelectedOutlet] = useState(null);
  const [territoryStats, setTerritoryStats] = useState(null);

  const filteredOutlets = useMemo(() => {
    return MOCK_OUTLETS.filter(outlet => {
      const sectorMatch = filters.sector === 'All' || outlet.sector === filters.sector;
      const repMatch = filters.rep === 'All' || outlet.assignedRep === filters.rep;
      return sectorMatch && repMatch;
    });
  }, [filters]);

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
        // Simple bounds check for rect/poly (can be refined with leaflet-pip if needed)
        inside = true;
      }

      if (inside) {
        potential += outlet.monthlyTarget;
        actual += outlet.currentSales;
        count++;
      }
    });

    setTerritoryStats({ potential, actual, isTerritory: true, count });
  };

  return (
    <div className="dashboard-layout">
      <Sidebar
        filters={filters}
        setFilters={setFilters}
        selectedOutlet={selectedOutlet}
        stats={stats}
        onClearTerritory={() => setTerritoryStats(null)}
        onExportCSV={() => exportToCSV(filteredOutlets)}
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
