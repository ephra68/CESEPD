'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, AlertCircle } from 'lucide-react';

interface ProjectLocation {
  id: string;
  title: string;
  location: string;
  lat: number;
  lng: number;
  status: 'ongoing' | 'completed' | 'upcoming';
}

interface MapComponentProps {
  projects: ProjectLocation[];
  height?: string;
  className?: string;
}

export function MapComponent({ projects, height = '500px', className = '' }: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    // Dynamic import of Leaflet to avoid SSR issues
    const loadMap = async () => {
      if (typeof window === 'undefined' || !mapRef.current) return;

      const L = await import('leaflet');
      
      // Fix for default markers
      const DefaultIcon = L.icon({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });

      L.Marker.prototype.options.icon = DefaultIcon;

      // Create map
      const map = L.map(mapRef.current).setView([12.0, 15.0], 4); // Centered on Africa

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map);

      // Add markers for each project
      projects.forEach((project) => {
        const marker = L.marker([project.lat, project.lng]).addTo(map);
        
        const statusColors = {
          ongoing: '#f59e0b',
          completed: '#10b981',
          upcoming: '#3b82f6'
        };

        const statusLabels = {
          ongoing: 'En cours',
          completed: 'Terminé',
          upcoming: 'À venir'
        };

        const popupContent = `
          <div style="padding: 8px; min-width: 200px;">
            <h3 style="margin: 0 0 8px 0; font-weight: 600; color: #1e3a5f;">${project.title}</h3>
            <p style="margin: 0 0 4px 0; font-size: 14px; color: #666;">
              <strong>Localisation:</strong> ${project.location}
            </p>
            <p style="margin: 0; font-size: 14px;">
              <span style="
                display: inline-block;
                padding: 2px 8px;
                background-color: ${statusColors[project.status]};
                color: white;
                border-radius: 4px;
                font-size: 12px;
                font-weight: 500;
              ">
                ${statusLabels[project.status]}
              </span>
            </p>
          </div>
        `;

        marker.bindPopup(popupContent);
      });

      mapInstanceRef.current = map;

      // Cleanup
      return () => {
        map.remove();
      };
    };

    loadMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }
    };
  }, [projects]);

  if (projects.length === 0) {
    return (
      <div className={`bg-gray-100 rounded-lg flex items-center justify-center ${className}`} style={{ height }}>
        <div className="text-center p-8">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Aucun projet avec localisation disponible</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-lg overflow-hidden shadow-lg ${className}`}
      style={{ height }}
    >
      <div ref={mapRef} style={{ height: '100%', width: '100%' }} />
      
      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 z-[1000]">
        <p className="text-xs font-semibold text-gray-700 mb-2">Légende</p>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-xs text-gray-600">Terminé</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="text-xs text-gray-600">En cours</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-xs text-gray-600">À venir</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}