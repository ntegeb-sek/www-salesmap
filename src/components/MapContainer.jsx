import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Circle, Marker, Popup, useMap, LayersControl, LayerGroup, Polygon } from 'react-leaflet';
import L from 'leaflet';
import '@geoman-io/leaflet-geoman-free';
import 'leaflet.heat';
import { MOCK_OUTLETS, COLOR_MAP, KAMPALA_BOUNDARY } from '../utils/data';

// Component to handle Geoman initialization
const GeomanControls = ({ onTerritoryCreated }) => {
    const map = useMap();

    useEffect(() => {
        map.pm.addControls({
            position: 'topleft',
            drawCircleMarker: false,
            drawPolyline: false,
            drawRectangle: true,
            drawPolygon: true,
            drawCircle: true,
            editMode: true,
            dragMode: true,
            cutPolygon: false,
            removalMode: true,
        });

        map.on('pm:create', (e) => {
            const layer = e.layer;
            onTerritoryCreated(layer);
        });

        return () => {
            map.pm.removeControls();
        };
    }, [map, onTerritoryCreated]);

    return null;
};

const HeatmapLayer = ({ outlets }) => {
    const map = useMap();
    useEffect(() => {
        const heatData = outlets.map(o => [...o.gps, o.currentSales / 1000000]); // Intensity by sales value
        const heatLayer = L.heatLayer(heatData, { radius: 25, blur: 15, max: 5 }).addTo(map);
        return () => map.removeLayer(heatLayer);
    }, [map, outlets]);
    return null;
};

const MapComponent = ({ outlets = [], onOutletSelect, onTerritoryCreated }) => {
    const kampalaCoords = [0.3136, 32.5811];
    const fiftyMilesInMeters = 80467.2;

    const createCustomIcon = (color) => {
        return new L.DivIcon({
            className: 'custom-div-icon',
            html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>`,
            iconSize: [12, 12],
            iconAnchor: [6, 6]
        });
    };

    return (
        <div className="map-container">
            <MapContainer
                center={kampalaCoords}
                zoom={10}
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/voyager_all/{z}/{x}/{y}{r}.png"
                />

                <LayersControl position="topright">
                    <LayersControl.BaseLayer checked name="Base Map">
                        <LayerGroup>
                            <Circle
                                center={kampalaCoords}
                                pathOptions={{ color: '#0ea5e9', fillColor: '#0ea5e9', fillOpacity: 0.03, dashArray: '8, 12', weight: 1.5 }}
                                radius={fiftyMilesInMeters}
                            />
                        </LayerGroup>
                    </LayersControl.BaseLayer>

                    <LayersControl.Overlay checked name="Outlets (POIs)">
                        <LayerGroup>
                            {outlets.map((outlet) => (
                                <Marker
                                    key={outlet.id}
                                    position={outlet.gps}
                                    icon={createCustomIcon(COLOR_MAP[outlet.sector])}
                                    eventHandlers={{
                                        click: () => onOutletSelect(outlet)
                                    }}
                                >
                                    <Popup>
                                        <div className="popup-content">
                                            <h3 style={{ margin: '0 0 5px 0' }}>{outlet.name}</h3>
                                            <p><strong>Sector:</strong> {outlet.sector}</p>
                                            <p><strong>Rep:</strong> {outlet.assignedRep}</p>
                                            <p><strong>Sales:</strong> UGX {outlet.currentSales.toLocaleString()}</p>
                                        </div>
                                    </Popup>
                                </Marker>
                            ))}
                        </LayerGroup>
                    </LayersControl.Overlay>

                    <LayersControl.Overlay name="Heatmap (Sales Intensity)">
                        <HeatmapLayer outlets={outlets} />
                    </LayersControl.Overlay>

                    <LayersControl.Overlay checked name="Kampala District">
                        <Polygon
                            positions={KAMPALA_BOUNDARY}
                            pathOptions={{
                                color: '#f59e0b',
                                fillColor: '#f59e0b',
                                fillOpacity: 0.05,
                                weight: 2,
                                dashArray: '5, 5'
                            }}
                        />
                    </LayersControl.Overlay>
                </LayersControl>

                <GeomanControls onTerritoryCreated={onTerritoryCreated} />
            </MapContainer>
        </div>
    );
};

export default MapComponent;
