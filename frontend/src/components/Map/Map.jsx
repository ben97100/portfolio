import React, { useContext, useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { LanguageContext } from '../../main.jsx';
import { FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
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
  fr: {
    badge: 'Où je suis',
    title: 'Ma localisation',
    desc: 'Basé à Saint-André, La Réunion',
    location: 'Saint-André, Réunion 🇷🇪',
    contact: 'Disponible pour des missions en présentiel ou à distance sur l\'Île'
  },
  en: {
    badge: 'Where I am',
    title: 'My Location',
    desc: 'Based in Saint-André, Reunion Island',
    location: 'Saint-André, Reunion 🇷🇪',
    contact: 'Available for on-site or remote work across the island'
  },
  es: {
    badge: 'Dónde estoy',
    title: 'Mi Ubicación',
    desc: 'Basado en Saint-André, Isla de la Reunión',
    location: 'Saint-André, Reunión 🇷🇪',
    contact: 'Disponible para misiones presenciales o remotas en la isla'
  },
};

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
    <section id="map" className="py-20 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15),_transparent_35%),linear-gradient(180deg,_#07111f_0%,_#0f2747_100%)]">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              <FaMapMarkerAlt />
              {t.badge}
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-white">{t.title}</h2>
            <p className="mt-4 text-base md:text-lg text-white/75">{t.desc}</p>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-xl backdrop-blur-xl">
              <MapContainer center={position} zoom={11} scrollWheelZoom={false} className="leaflet-map h-72 md:h-80" aria-label={t.title}>
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
                  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />
                <Marker position={position}>
                  <Popup className="custom-popup">
                    <div className="text-center p-1">
                      <strong>{t.location}</strong>
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl flex flex-col justify-center items-center text-center hover:bg-white/10 hover:border-cyan-300/30 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-cyan-400/30">
                <FaMapMarkerAlt className="text-blue-950 text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-white">{t.location}</h3>
              <p className="text-white/70 mt-2 flex items-center gap-2">
                <FaPaperPlane className="text-cyan-400" />
                {t.contact}
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}