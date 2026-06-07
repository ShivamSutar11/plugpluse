let isScriptLoaded = false;
let isLoading = false;
let loadPromise = null;

export const initGoogleMaps = () => {
  if (isScriptLoaded && window.google) return Promise.resolve(window.google);
  if (isLoading) return loadPromise;

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return Promise.reject(new Error('No Google Maps API key provided'));
  }

  isLoading = true;
  loadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      isScriptLoaded = true;
      isLoading = false;
      resolve(window.google);
    };
    script.onerror = (e) => {
      isLoading = false;
      reject(new Error('Failed to load Google Maps script'));
    };
    document.head.appendChild(script);
  });

  return loadPromise;
};

export const fetchRealChargers = async (city) => {
  try {
    const google = await initGoogleMaps();
    const dummyNode = document.createElement('div');
    const service = new google.maps.places.PlacesService(dummyNode);

    return new Promise((resolve, reject) => {
      const request = {
        query: `electric vehicle charging station in ${city}`
      };

      service.textSearch(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          // Map to our structure
          const mappedChargers = results.map((place, index) => {
            // Try to extract speed/network from name if possible, else mock
            let network = 'Independent';
            if (place.name.toLowerCase().includes('tata')) network = 'Tata Power';
            else if (place.name.toLowerCase().includes('charge')) network = 'ChargeZone';
            else if (place.name.toLowerCase().includes('statiq')) network = 'Statiq';

            return {
              id: place.place_id || `google_${index}`,
              name: place.name,
              city: city.toLowerCase(),
              location: {
                lat: place.geometry?.location?.lat() || 0,
                lng: place.geometry?.location?.lng() || 0
              },
              distance: `${(Math.random() * 8 + 0.5).toFixed(1)} km`, // Mock distance without real user location
              status: 'unknown',
              slots: { total: 4, available: 0 },
              queue: { count: 0, waitTimeMin: 0 },
              speed: 'Unknown',
              price: 'Unknown',
              confidenceScore: 0,
              reliabilityScore: 0,
              safetyScore: 0,
              lastVerified: null,
              connectorTypes: ['Type 2'],
              network: network,
              amenities: [],
              reviews: 0,
              isRealApi: true
            };
          });
          resolve(mappedChargers);
        } else {
          reject(new Error(`Places API error: ${status}`));
        }
      });
    });
  } catch (err) {
    throw err;
  }
};
