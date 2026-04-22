import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { LatLngTuple } from 'leaflet';
import { useEffect } from 'react';
import L from 'leaflet';

// Fix for default marker icons in Leaflet
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface WeatherMapProps {
  center: LatLngTuple;
  zoom?: number;
  cityName: string;
}

function ChangeView({ center, zoom }: { center: LatLngTuple, zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export const WeatherMap = ({ center, zoom = 10, cityName }: WeatherMapProps) => {
  const API_KEY = process.env.OPENWEATHER_API_KEY;

  return (
    <div className="w-full h-[400px] rounded-3xl overflow-hidden border border-white/20 shadow-xl mt-8">
      <MapContainer center={center} zoom={zoom} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {/* OpenWeatherMap Weather Layers (if API key exists) */}
        {API_KEY && (
          <>
            <TileLayer
              url={`https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${API_KEY}`}
              opacity={0.4}
            />
            <TileLayer
              url={`https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${API_KEY}`}
              opacity={0.6}
            />
          </>
        )}
        <ChangeView center={center} zoom={zoom} />
        <Marker position={center}>
          <Popup>
            {cityName}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};
