import React, { useState, useCallback } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { MapPin, User, Globe, ExternalLink } from 'lucide-react';

const containerStyle = {
  width: '100%',
  height: '500px'
};

const center = {
  lat: 37.5665,
  lng: 126.9780 // Seoul
};

const creators = [
  { id: 1, name: 'Alex the Creator', location: { lat: 37.5665, lng: 126.9780 }, niche: 'Notion Productivity', country: 'South Korea' },
  { id: 2, name: 'Sarah Design', location: { lat: 34.0522, lng: -118.2437 }, niche: 'UI/UX Templates', country: 'USA' },
  { id: 3, name: 'Tech Guru', location: { lat: 51.5074, lng: -0.1278 }, niche: 'Coding Courses', country: 'UK' },
  { id: 4, name: 'Creative Mind', location: { lat: -33.8688, lng: 151.2093 }, niche: 'Digital Art', country: 'Australia' },
  { id: 5, name: 'Marketing Pro', location: { lat: 48.8566, lng: 2.3522 }, niche: 'Business Strategy', country: 'France' }
];

export function CreatorMap({ lang }: { lang: 'ko' | 'en' }) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: apiKey
  });

  const [selectedCreator, setSelectedCreator] = useState<any>(null);
  const [map, setMap] = useState<any>(null);

  const onLoad = useCallback(function callback(map: any) {
    const bounds = new window.google.maps.LatLngBounds();
    creators.forEach(c => bounds.extend(c.location));
    map.fitBounds(bounds);
    setMap(map);
  }, []);

  const onUnmount = useCallback(function callback(map: any) {
    setMap(null);
  }, []);

  if (!apiKey) {
    return (
      <div className="w-full h-[500px] bg-slate-100 dark:bg-slate-800 rounded-2xl flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-slate-200 dark:border-slate-700">
        <MapPin className="w-12 h-12 text-slate-400 mb-4" />
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
          {lang === 'ko' ? 'Google Maps API 키가 필요합니다' : 'Google Maps API Key Required'}
        </h3>
        <p className="text-slate-500 dark:text-slate-400 max-w-md">
          {lang === 'ko' 
            ? '관리자 설정에서 VITE_GOOGLE_MAPS_API_KEY를 설정하여 글로벌 크리에이터 지도를 활성화하세요.' 
            : 'Set VITE_GOOGLE_MAPS_API_KEY in Admin Settings to enable the Global Creator Map.'}
        </p>
      </div>
    );
  }

  return isLoaded ? (
    <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={2}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={{
          styles: [
            {
              "featureType": "all",
              "elementType": "labels.text.fill",
              "stylers": [{ "color": "#ffffff" }]
            },
            {
              "featureType": "all",
              "elementType": "labels.text.stroke",
              "stylers": [{ "color": "#000000" }, { "lightness": 13 }]
            },
            {
              "featureType": "administrative",
              "elementType": "geometry.fill",
              "stylers": [{ "color": "#000000" }]
            },
            {
              "featureType": "administrative",
              "elementType": "geometry.stroke",
              "stylers": [{ "color": "#144b53" }, { "lightness": 14 }, { "weight": 1.4 }]
            },
            {
              "featureType": "landscape",
              "elementType": "all",
              "stylers": [{ "color": "#08304b" }]
            },
            {
              "featureType": "poi",
              "elementType": "geometry",
              "stylers": [{ "color": "#0c4152" }, { "lightness": 5 }]
            },
            {
              "featureType": "road.highway",
              "elementType": "geometry.fill",
              "stylers": [{ "color": "#000000" }]
            },
            {
              "featureType": "road.highway",
              "elementType": "geometry.stroke",
              "stylers": [{ "color": "#0b434f" }, { "lightness": 25 }]
            },
            {
              "featureType": "road.arterial",
              "elementType": "geometry.fill",
              "stylers": [{ "color": "#000000" }]
            },
            {
              "featureType": "road.arterial",
              "elementType": "geometry.stroke",
              "stylers": [{ "color": "#0b3d51" }, { "lightness": 16 }]
            },
            {
              "featureType": "road.local",
              "elementType": "geometry",
              "stylers": [{ "color": "#000000" }]
            },
            {
              "featureType": "transit",
              "elementType": "all",
              "stylers": [{ "color": "#146474" }]
            },
            {
              "featureType": "water",
              "elementType": "all",
              "stylers": [{ "color": "#021019" }]
            }
          ]
        }}
      >
        {creators.map(creator => (
          <Marker
            key={creator.id}
            position={creator.location}
            onClick={() => setSelectedCreator(creator)}
            icon={{
              url: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
              scaledSize: new window.google.maps.Size(30, 30)
            }}
          />
        ))}

        {selectedCreator && (
          <InfoWindow
            position={selectedCreator.location}
            onCloseClick={() => setSelectedCreator(null)}
          >
            <div className="p-2 min-w-[200px]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{selectedCreator.name}</h4>
                  <p className="text-[10px] text-slate-500">{selectedCreator.country}</p>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-600 flex items-center gap-1">
                  <Globe className="w-3 h-3" /> {selectedCreator.niche}
                </p>
                <button className="w-full mt-2 py-1.5 bg-blue-600 text-white text-[10px] rounded font-bold flex items-center justify-center gap-1 hover:bg-blue-700 transition-colors">
                  {lang === 'ko' ? '프로필 보기' : 'View Profile'} <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
      
      <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur p-3 rounded-xl border border-slate-200 dark:border-slate-800 shadow-lg">
        <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-1">
          {lang === 'ko' ? '글로벌 크리에이터 네트워크' : 'Global Creator Network'}
        </h4>
        <p className="text-[10px] text-slate-500 dark:text-slate-400">
          {lang === 'ko' ? '전 세계 150+개국의 크리에이터와 함께하세요.' : 'Join creators from 150+ countries worldwide.'}
        </p>
      </div>
    </div>
  ) : <div className="w-full h-[500px] bg-slate-100 animate-pulse rounded-2xl" />;
}
