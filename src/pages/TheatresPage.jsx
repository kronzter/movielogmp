import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './TheatresPage.css';

// Fix Leaflet default icon URLs broken by Vite's asset bundling
import markerIcon2x   from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon     from 'leaflet/dist/images/marker-icon.png';
import markerShadow   from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl:       markerIcon,
  shadowUrl:     markerShadow,
});

const FALLBACK_LAT = 20.5937;
const FALLBACK_LNG = 78.9629;

export default function TheatresPage() {
  const mapRef    = useRef(null);
  const mapInstance = useRef(null);
  const [status, setStatus] = useState('Detecting your location…');

  useEffect(() => {
    let searchMarker, radiusCircle;
    const cinemaMarkers = [];

    const cinemaIcon = L.divIcon({
      html: `<svg width="40" height="50" viewBox="0 0 100 120">
        <path d="M50 5 C25 5 10 25 10 45 C10 75 50 115 50 115 C50 115 90 75 90 45 C90 25 75 5 50 5 Z" fill="#FF3B3B"/>
        <text x="50" y="55" text-anchor="middle" fill="white" font-size="26">🎬</text>
      </svg>`,
      iconSize: [40, 50],
      iconAnchor: [20, 50],
    });

    function fetchCinemas(lat, lon) {
      setStatus('Searching cinemas within 50 km…');
      cinemaMarkers.forEach((m) => mapInstance.current.removeLayer(m));
      cinemaMarkers.length = 0;

      const query = `[out:json];(
        node["amenity"="cinema"](around:50000,${lat},${lon});
        way["amenity"="cinema"](around:50000,${lat},${lon});
        relation["amenity"="cinema"](around:50000,${lat},${lon});
      );out center;`;

      fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: query })
        .then((r) => r.json())
        .then((data) => {
          if (!data.elements.length) {
            setStatus('No cinemas found within 50 km.'); return;
          }
          data.elements.forEach((place) => {
            const latVal = place.lat ?? place.center?.lat;
            const lonVal = place.lon ?? place.center?.lon;
            if (!latVal || !lonVal) return;

            const gmapsLink = `https://www.google.com/maps/dir/?api=1&destination=${latVal},${lonVal}`;
            const marker = L.marker([latVal, lonVal], { icon: cinemaIcon })
              .addTo(mapInstance.current)
              .bindPopup(`
                <strong>🎬 ${place.tags?.name || 'Cinema'}</strong><br><br>
                <a href="${gmapsLink}" target="_blank" style="color:#00E054;">📍 Open in Google Maps</a>
              `);
            cinemaMarkers.push(marker);
          });
          setStatus(`${cinemaMarkers.length} cinemas found within 50 km.`);
        })
        .catch(() => setStatus('Error fetching cinema data.'));
    }

    function initMap(lat, lon) {
      if (mapInstance.current) return; // already initialised

      const map = L.map(mapRef.current).setView([lat, lon], 13);
      mapInstance.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
      }).addTo(map);

      searchMarker = L.marker([lat, lon], { draggable: true })
        .addTo(map)
        .bindPopup('📍 Search Centre')
        .openPopup();

      radiusCircle = L.circle([lat, lon], {
        radius: 50000,
        color: '#00E054',
        fillOpacity: 0.06,
        weight: 1,
      }).addTo(map);

      searchMarker.on('dragend', (e) => {
        const pos = e.target.getLatLng();
        radiusCircle.setLatLng(pos);
        fetchCinemas(pos.lat, pos.lng);
      });

      fetchCinemas(lat, lon);
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setStatus('Location detected. Loading cinemas…');
          initMap(pos.coords.latitude, pos.coords.longitude);
        },
        () => initMap(FALLBACK_LAT, FALLBACK_LNG)
      );
    } else {
      initMap(FALLBACK_LAT, FALLBACK_LNG);
    }

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  return (
    <main className="page-content theatres-page">
      <div className="theatres-page__header container">
        <h1>🎬 Cinemas Near You</h1>
        <p>Showing cinemas within 50 km of your location. Drag the pin to search a different area.</p>
      </div>

      <div className="theatres-page__status-bar">
        <span className="theatres-page__status-dot" aria-hidden="true" />
        <p id="map-status" role="status" aria-live="polite">{status}</p>
      </div>

      <div id="theatre-map" ref={mapRef} className="theatres-page__map" aria-label="Cinema map" />
    </main>
  );
}
