import React, { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { EmergencyFacility } from '../../utils/bundledFacilities';
import { useTheme } from '../../context/ThemeContext';

const USER_ICON = L.divIcon({
  className: '',
  html: `<div style="width:18px;height:18px;border-radius:9999px;background:#1D4ED8;border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(15,23,42,0.45);"></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

function categoryPin(category: string) {
  const bg =
    category === 'hospital' || category === 'ambulance'
      ? '#B91C1C'
      : category === 'fire'
      ? '#C2410C'
      : category === 'shelter'
      ? '#15803D'
      : '#1D4ED8';
  return L.divIcon({
    className: '',
    html: `<div style="width:14px;height:14px;border-radius:9999px;background:${bg};border:2px solid #FFFFFF;box-shadow:0 1px 4px rgba(15,23,42,0.4);"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}

function Recenter({ lat, lon }: { lat: number; lon: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lon], map.getZoom(), { animate: false });
  }, [lat, lon, map]);
  return null;
}

function MapTapHandler({ onTap }: { onTap?: (lat: number, lon: number) => void }) {
  useMapEvents({
    click(e) {
      onTap?.(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

interface RealMapProps {
  lat: number;
  lon: number;
  contacts: EmergencyFacility[];
  onMapTap?: (lat: number, lon: number) => void;
}

/**
 * Leaflet + OpenStreetMap / CartoDB map (adapted from RoadSOS, MIT License).
 */
export function RealMap({ lat, lon, contacts, onMapTap }: RealMapProps) {
  const { theme } = useTheme();
  const tileUrl =
    theme === 'dark'
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

  const icons = useMemo(
    () => ({
      hospital: categoryPin('hospital'),
      ambulance: categoryPin('ambulance'),
      fire: categoryPin('fire'),
      shelter: categoryPin('shelter'),
      police: categoryPin('police'),
    }),
    []
  );

  return (
    <MapContainer
      center={[lat, lon]}
      zoom={13}
      scrollWheelZoom={false}
      className="w-full h-full z-0"
      aria-label="Interactive nearby help map"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url={tileUrl}
      />
      <Recenter lat={lat} lon={lon} />
      <MapTapHandler onTap={onMapTap} />
      <Marker position={[lat, lon]} icon={USER_ICON}>
        <Popup>Your area</Popup>
      </Marker>
      {contacts.slice(0, 30).map((c) => (
        <Marker
          key={c.id}
          position={[c.lat, c.lon]}
          icon={icons[c.category as keyof typeof icons] || icons.police}
        >
          <Popup>
            <div className="font-body text-sm">
              <strong>{c.name}</strong>
              <br />
              <span className="capitalize">{c.category}</span>
              {c.phone ? (
                <>
                  <br />
                  <a href={`tel:${c.phone.replace(/\s+/g, '')}`} className="text-blue-700 underline">
                    Call {c.phone}
                  </a>
                </>
              ) : (
                <>
                  <br />
                  <span>Unverified • No phone listed</span>
                </>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
