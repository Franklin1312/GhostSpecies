import {useState, useEffect} from 'react';
import {PermissionsAndroid, Platform} from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import speciesData from '../data/species.json';

export function useLocation() {
  const [coords, setCoords]               = useState(null);
  const [locationLabel, setLocationLabel] = useState(null);
  const [locationStatus, setLocationStatus] = useState('requesting');

  useEffect(() => {
    async function init() {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          setLocationStatus('denied');
          return;
        }
      }

      Geolocation.getCurrentPosition(
        async pos => {
          const {latitude, longitude} = pos.coords;
          setCoords({lat: latitude, lng: longitude});
          setLocationStatus('active');

          // Reverse geocode via Nominatim
          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
              {headers: {'Accept-Language': 'en'}},
            );
            const data = await res.json();
            const city =
              data.address?.city ||
              data.address?.town ||
              data.address?.village ||
              data.address?.county ||
              'your location';
            setLocationLabel(city);
          } catch {
            setLocationLabel(null);
          }
        },
        () => setLocationStatus('denied'),
        {enableHighAccuracy: true, timeout: 12000, maximumAge: 30000},
      );
    }

    init();
  }, []);

  // All species available everywhere — sorted by historical proximity
  const sortedSpecies = coords
    ? sortByProximity(speciesData, coords.lat, coords.lng)
    : speciesData;

  return {coords, locationLabel, locationStatus, nearbySpecies: sortedSpecies};
}

function sortByProximity(species, lat, lng) {
  return [...species].sort((a, b) => {
    const dA = dist(a, lat, lng);
    const dB = dist(b, lat, lng);
    return dA - dB;
  });
}

function dist(s, lat, lng) {
  const mLat = (s.latRange[0] + s.latRange[1]) / 2;
  const mLng = (s.lngRange[0] + s.lngRange[1]) / 2;
  return Math.sqrt(Math.pow(lat - mLat, 2) + Math.pow(lng - mLng, 2));
}
