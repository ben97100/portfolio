import React, { useContext, useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { LanguageContext } from '../../main.jsx';
import FadeIn from '../Animations/FadeIn';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './Map.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const texts = {
  fr: { title: 'Ma localisation', desc: 'Basé à Saint-André, La Réunion 🇷🇪' },
  en: { title: 'My Location', desc: 'Based in Saint-André, Reunion Island 🇷🇪' },
  es: { title: 'Mi Ubicación', desc: 'Basado en Saint-André, Isla de la Reunión 🇷🇪' },
};

// Coordonnées de Saint-André
const position = [-20.9500, 55.6500];

export default function Map() {
  const { language } = useContext(LanguageContext);
  const t = texts[language] || texts.fr;
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  return (
    <section id="map" className="py-16 bg-gradient-to-br from-blue-700 to-blue-600">
      <div className="max-w-4xl mx-auto px-6">
        <FadeIn>
          <h2 className="text-3xl font-extrabold text-white mb-2">{t.title}</h2>
          <p className="text-white/90 mb-4">{t.desc}</p>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="map-frame rounded-2xl overflow-hidden shadow-lg border border-white/10">
            <MapContainer center={position} zoom={11} scrollWheelZoom={false} className="leaflet-map h-64 md:h-96" aria-label={t.title}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />
              <Marker position={position}>
                <Popup>Saint-André, La Réunion</Popup>
              </Marker>
            </MapContainer>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}