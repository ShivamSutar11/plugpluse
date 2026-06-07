export const MOCK_USER = {
  id: 'u1',
  name: 'Alex Volt',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  level: 'Charger Hunter',
  trustScore: 92,
  activityScore: 85,
  communityRating: 4.8,
  verifiedReports: 243,
  flashCoins: 1250,
  vehicle: {
    brand: 'Tesla',
    model: 'Model 3',
    connectorType: 'CCS2',
    range: 400
  },
  joinedDate: '2023-05-15',
  badges: ['Early Adopter', 'Top Verifier', 'Weekend Warrior']
};

export const MOCK_CHARGERS = [
  {
    "id": "c1",
    "name": "EcoPlug - Kolhapur Central",
    "city": "kolhapur",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "1.4 km",
    "status": "busy",
    "slots": {
      "total": 9,
      "available": 0
    },
    "queue": {
      "count": 3,
      "waitTimeMin": 45
    },
    "speed": "120 kW",
    "price": "₹19 / kWh",
    "confidenceScore": 87,
    "reliabilityScore": 82,
    "safetyScore": 4.1,
    "lastVerified": "55 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "LocalPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 92
  },
  {
    "id": "c2",
    "name": "GreenCharge - Kolhapur Highway",
    "city": "kolhapur",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "6.2 km",
    "status": "offline",
    "slots": {
      "total": 3,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "30 kW",
    "price": "₹15 / kWh",
    "confidenceScore": 93,
    "reliabilityScore": 88,
    "safetyScore": 3.3,
    "lastVerified": "30 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "ChargeIt",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 128
  },
  {
    "id": "c3",
    "name": "Tata Power Hub - Kolhapur Mall",
    "city": "kolhapur",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "6.6 km",
    "status": "working",
    "slots": {
      "total": 2,
      "available": 1
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "350 kW",
    "price": "₹15 / kWh",
    "confidenceScore": 88,
    "reliabilityScore": 83,
    "safetyScore": 3.5,
    "lastVerified": "39 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "ChargeIt",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 192
  },
  {
    "id": "c4",
    "name": "EcoPlug - Kolhapur Plaza",
    "city": "kolhapur",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "3.8 km",
    "status": "busy",
    "slots": {
      "total": 6,
      "available": 0
    },
    "queue": {
      "count": 2,
      "waitTimeMin": 30
    },
    "speed": "60 kW",
    "price": "₹16 / kWh",
    "confidenceScore": 89,
    "reliabilityScore": 84,
    "safetyScore": 4.1,
    "lastVerified": "5 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "GreenCharge",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 76
  },
  {
    "id": "c5",
    "name": "GreenCharge - Kolhapur Park",
    "city": "kolhapur",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "6.1 km",
    "status": "busy",
    "slots": {
      "total": 9,
      "available": 0
    },
    "queue": {
      "count": 4,
      "waitTimeMin": 60
    },
    "speed": "350 kW",
    "price": "₹12 / kWh",
    "confidenceScore": 82,
    "reliabilityScore": 77,
    "safetyScore": 3.7,
    "lastVerified": "21 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "GreenCharge",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 183
  },
  {
    "id": "c6",
    "name": "Tata Power Hub - Kolhapur Station",
    "city": "kolhapur",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "1.1 km",
    "status": "offline",
    "slots": {
      "total": 8,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "350 kW",
    "price": "₹20 / kWh",
    "confidenceScore": 83,
    "reliabilityScore": 78,
    "safetyScore": 3.8,
    "lastVerified": "22 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "LocalPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 139
  },
  {
    "id": "c7",
    "name": "Tata Power Hub - Kolhapur Tech Hub",
    "city": "kolhapur",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "2.9 km",
    "status": "unknown",
    "slots": {
      "total": 5,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "60 kW",
    "price": "₹13 / kWh",
    "confidenceScore": 0,
    "reliabilityScore": 0,
    "safetyScore": 0,
    "lastVerified": null,
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "VoltStation",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 0
  },
  {
    "id": "c8",
    "name": "EcoPlug - Pune Central",
    "city": "pune",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "7.9 km",
    "status": "working",
    "slots": {
      "total": 9,
      "available": 4
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "50 kW",
    "price": "₹12 / kWh",
    "confidenceScore": 80,
    "reliabilityScore": 75,
    "safetyScore": 4.5,
    "lastVerified": "45 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "GreenCharge",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 149
  },
  {
    "id": "c9",
    "name": "VoltStation - Pune Highway",
    "city": "pune",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "5.2 km",
    "status": "busy",
    "slots": {
      "total": 4,
      "available": 0
    },
    "queue": {
      "count": 2,
      "waitTimeMin": 30
    },
    "speed": "30 kW",
    "price": "₹20 / kWh",
    "confidenceScore": 81,
    "reliabilityScore": 76,
    "safetyScore": 3.9,
    "lastVerified": "35 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "LocalPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 190
  },
  {
    "id": "c10",
    "name": "LocalPlug - Pune Mall",
    "city": "pune",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "8.1 km",
    "status": "offline",
    "slots": {
      "total": 6,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "50 kW",
    "price": "₹16 / kWh",
    "confidenceScore": 92,
    "reliabilityScore": 87,
    "safetyScore": 4.2,
    "lastVerified": "34 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "Tata Power Hub",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 206
  },
  {
    "id": "c11",
    "name": "GreenCharge - Pune Plaza",
    "city": "pune",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "4.0 km",
    "status": "offline",
    "slots": {
      "total": 6,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "350 kW",
    "price": "₹20 / kWh",
    "confidenceScore": 95,
    "reliabilityScore": 90,
    "safetyScore": 3.7,
    "lastVerified": "10 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "ChargeIt",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 134
  },
  {
    "id": "c12",
    "name": "VoltStation - Pune Park",
    "city": "pune",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "4.3 km",
    "status": "offline",
    "slots": {
      "total": 3,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "120 kW",
    "price": "₹16 / kWh",
    "confidenceScore": 88,
    "reliabilityScore": 83,
    "safetyScore": 5,
    "lastVerified": "9 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "GreenCharge",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 171
  },
  {
    "id": "c13",
    "name": "VoltStation - Pune Station",
    "city": "pune",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "7.8 km",
    "status": "working",
    "slots": {
      "total": 5,
      "available": 4
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "350 kW",
    "price": "₹12 / kWh",
    "confidenceScore": 90,
    "reliabilityScore": 85,
    "safetyScore": 4.5,
    "lastVerified": "51 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "GreenCharge",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 110
  },
  {
    "id": "c14",
    "name": "Tata Power Hub - Pune Tech Hub",
    "city": "pune",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "5.7 km",
    "status": "unknown",
    "slots": {
      "total": 9,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "350 kW",
    "price": "₹21 / kWh",
    "confidenceScore": 0,
    "reliabilityScore": 0,
    "safetyScore": 0,
    "lastVerified": null,
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "VoltStation",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 0
  },
  {
    "id": "c15",
    "name": "GreenCharge - Mumbai Central",
    "city": "mumbai",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "2.3 km",
    "status": "offline",
    "slots": {
      "total": 6,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "150 kW",
    "price": "₹13 / kWh",
    "confidenceScore": 80,
    "reliabilityScore": 75,
    "safetyScore": 4.6,
    "lastVerified": "28 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "LocalPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 170
  },
  {
    "id": "c16",
    "name": "GreenCharge - Mumbai Highway",
    "city": "mumbai",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "2.7 km",
    "status": "working",
    "slots": {
      "total": 2,
      "available": 1
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "350 kW",
    "price": "₹17 / kWh",
    "confidenceScore": 86,
    "reliabilityScore": 81,
    "safetyScore": 3.1,
    "lastVerified": "55 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "VoltStation",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 181
  },
  {
    "id": "c17",
    "name": "Tata Power Hub - Mumbai Mall",
    "city": "mumbai",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "0.7 km",
    "status": "offline",
    "slots": {
      "total": 3,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "50 kW",
    "price": "₹20 / kWh",
    "confidenceScore": 87,
    "reliabilityScore": 82,
    "safetyScore": 4.9,
    "lastVerified": "58 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "EcoPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 180
  },
  {
    "id": "c18",
    "name": "ChargeIt - Mumbai Plaza",
    "city": "mumbai",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "7.0 km",
    "status": "busy",
    "slots": {
      "total": 7,
      "available": 0
    },
    "queue": {
      "count": 5,
      "waitTimeMin": 75
    },
    "speed": "50 kW",
    "price": "₹15 / kWh",
    "confidenceScore": 81,
    "reliabilityScore": 76,
    "safetyScore": 4.1,
    "lastVerified": "34 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "ChargeIt",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 142
  },
  {
    "id": "c19",
    "name": "EcoPlug - Mumbai Park",
    "city": "mumbai",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "2.1 km",
    "status": "busy",
    "slots": {
      "total": 2,
      "available": 0
    },
    "queue": {
      "count": 1,
      "waitTimeMin": 15
    },
    "speed": "30 kW",
    "price": "₹17 / kWh",
    "confidenceScore": 97,
    "reliabilityScore": 92,
    "safetyScore": 3.5,
    "lastVerified": "13 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "LocalPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 194
  },
  {
    "id": "c20",
    "name": "Tata Power Hub - Mumbai Station",
    "city": "mumbai",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "7.5 km",
    "status": "working",
    "slots": {
      "total": 3,
      "available": 1
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "30 kW",
    "price": "₹13 / kWh",
    "confidenceScore": 95,
    "reliabilityScore": 90,
    "safetyScore": 3.7,
    "lastVerified": "46 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "Tata Power Hub",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 11
  },
  {
    "id": "c21",
    "name": "Tata Power Hub - Mumbai Tech Hub",
    "city": "mumbai",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "2.9 km",
    "status": "unknown",
    "slots": {
      "total": 3,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "30 kW",
    "price": "₹14 / kWh",
    "confidenceScore": 0,
    "reliabilityScore": 0,
    "safetyScore": 0,
    "lastVerified": null,
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "ChargeIt",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 0
  },
  {
    "id": "c22",
    "name": "Tata Power Hub - Bangalore Central",
    "city": "bangalore",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "5.8 km",
    "status": "working",
    "slots": {
      "total": 6,
      "available": 2
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "60 kW",
    "price": "₹15 / kWh",
    "confidenceScore": 89,
    "reliabilityScore": 84,
    "safetyScore": 4.9,
    "lastVerified": "48 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "EcoPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 142
  },
  {
    "id": "c23",
    "name": "GreenCharge - Bangalore Highway",
    "city": "bangalore",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "3.9 km",
    "status": "busy",
    "slots": {
      "total": 7,
      "available": 0
    },
    "queue": {
      "count": 2,
      "waitTimeMin": 30
    },
    "speed": "150 kW",
    "price": "₹20 / kWh",
    "confidenceScore": 97,
    "reliabilityScore": 92,
    "safetyScore": 3.3,
    "lastVerified": "16 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "LocalPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 176
  },
  {
    "id": "c24",
    "name": "GreenCharge - Bangalore Mall",
    "city": "bangalore",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "2.8 km",
    "status": "busy",
    "slots": {
      "total": 4,
      "available": 0
    },
    "queue": {
      "count": 2,
      "waitTimeMin": 30
    },
    "speed": "30 kW",
    "price": "₹14 / kWh",
    "confidenceScore": 81,
    "reliabilityScore": 76,
    "safetyScore": 3.8,
    "lastVerified": "22 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "VoltStation",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 29
  },
  {
    "id": "c25",
    "name": "VoltStation - Bangalore Plaza",
    "city": "bangalore",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "6.9 km",
    "status": "working",
    "slots": {
      "total": 8,
      "available": 7
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "30 kW",
    "price": "₹13 / kWh",
    "confidenceScore": 93,
    "reliabilityScore": 88,
    "safetyScore": 3,
    "lastVerified": "3 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "VoltStation",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 28
  },
  {
    "id": "c26",
    "name": "LocalPlug - Bangalore Park",
    "city": "bangalore",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "6.4 km",
    "status": "offline",
    "slots": {
      "total": 8,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "50 kW",
    "price": "₹19 / kWh",
    "confidenceScore": 99,
    "reliabilityScore": 94,
    "safetyScore": 4.6,
    "lastVerified": "31 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "GreenCharge",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 76
  },
  {
    "id": "c27",
    "name": "EcoPlug - Bangalore Station",
    "city": "bangalore",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "2.9 km",
    "status": "busy",
    "slots": {
      "total": 5,
      "available": 0
    },
    "queue": {
      "count": 5,
      "waitTimeMin": 75
    },
    "speed": "120 kW",
    "price": "₹21 / kWh",
    "confidenceScore": 81,
    "reliabilityScore": 76,
    "safetyScore": 3.6,
    "lastVerified": "5 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "EcoPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 130
  },
  {
    "id": "c28",
    "name": "ChargeIt - Bangalore Tech Hub",
    "city": "bangalore",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "6.0 km",
    "status": "unknown",
    "slots": {
      "total": 8,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "60 kW",
    "price": "₹13 / kWh",
    "confidenceScore": 0,
    "reliabilityScore": 0,
    "safetyScore": 0,
    "lastVerified": null,
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "EcoPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 0
  },
  {
    "id": "c29",
    "name": "LocalPlug - Delhi Central",
    "city": "delhi",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "8.3 km",
    "status": "busy",
    "slots": {
      "total": 5,
      "available": 0
    },
    "queue": {
      "count": 5,
      "waitTimeMin": 75
    },
    "speed": "350 kW",
    "price": "₹15 / kWh",
    "confidenceScore": 89,
    "reliabilityScore": 84,
    "safetyScore": 3.2,
    "lastVerified": "21 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "VoltStation",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 148
  },
  {
    "id": "c30",
    "name": "LocalPlug - Delhi Highway",
    "city": "delhi",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "8.0 km",
    "status": "offline",
    "slots": {
      "total": 9,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "150 kW",
    "price": "₹12 / kWh",
    "confidenceScore": 93,
    "reliabilityScore": 88,
    "safetyScore": 3.2,
    "lastVerified": "59 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "GreenCharge",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 39
  },
  {
    "id": "c31",
    "name": "Tata Power Hub - Delhi Mall",
    "city": "delhi",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "0.6 km",
    "status": "offline",
    "slots": {
      "total": 6,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "150 kW",
    "price": "₹15 / kWh",
    "confidenceScore": 89,
    "reliabilityScore": 84,
    "safetyScore": 3.5,
    "lastVerified": "38 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "GreenCharge",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 175
  },
  {
    "id": "c32",
    "name": "ChargeIt - Delhi Plaza",
    "city": "delhi",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "8.3 km",
    "status": "busy",
    "slots": {
      "total": 3,
      "available": 0
    },
    "queue": {
      "count": 2,
      "waitTimeMin": 30
    },
    "speed": "120 kW",
    "price": "₹13 / kWh",
    "confidenceScore": 89,
    "reliabilityScore": 84,
    "safetyScore": 4,
    "lastVerified": "9 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "EcoPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 206
  },
  {
    "id": "c33",
    "name": "VoltStation - Delhi Park",
    "city": "delhi",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "5.8 km",
    "status": "offline",
    "slots": {
      "total": 9,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "60 kW",
    "price": "₹20 / kWh",
    "confidenceScore": 98,
    "reliabilityScore": 93,
    "safetyScore": 3.1,
    "lastVerified": "43 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "EcoPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 152
  },
  {
    "id": "c34",
    "name": "LocalPlug - Delhi Station",
    "city": "delhi",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "4.8 km",
    "status": "working",
    "slots": {
      "total": 4,
      "available": 4
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "30 kW",
    "price": "₹12 / kWh",
    "confidenceScore": 91,
    "reliabilityScore": 86,
    "safetyScore": 4.7,
    "lastVerified": "36 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "VoltStation",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 93
  },
  {
    "id": "c35",
    "name": "VoltStation - Delhi Tech Hub",
    "city": "delhi",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "7.3 km",
    "status": "unknown",
    "slots": {
      "total": 7,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "150 kW",
    "price": "₹14 / kWh",
    "confidenceScore": 0,
    "reliabilityScore": 0,
    "safetyScore": 0,
    "lastVerified": null,
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "ChargeIt",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 0
  },
  {
    "id": "c36",
    "name": "EcoPlug - Hyderabad Central",
    "city": "hyderabad",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "6.9 km",
    "status": "busy",
    "slots": {
      "total": 6,
      "available": 0
    },
    "queue": {
      "count": 2,
      "waitTimeMin": 30
    },
    "speed": "150 kW",
    "price": "₹19 / kWh",
    "confidenceScore": 88,
    "reliabilityScore": 83,
    "safetyScore": 4,
    "lastVerified": "21 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "EcoPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 29
  },
  {
    "id": "c37",
    "name": "VoltStation - Hyderabad Highway",
    "city": "hyderabad",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "5.7 km",
    "status": "offline",
    "slots": {
      "total": 3,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "150 kW",
    "price": "₹15 / kWh",
    "confidenceScore": 94,
    "reliabilityScore": 89,
    "safetyScore": 4.8,
    "lastVerified": "49 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "GreenCharge",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 80
  },
  {
    "id": "c38",
    "name": "VoltStation - Hyderabad Mall",
    "city": "hyderabad",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "4.1 km",
    "status": "busy",
    "slots": {
      "total": 2,
      "available": 0
    },
    "queue": {
      "count": 1,
      "waitTimeMin": 15
    },
    "speed": "120 kW",
    "price": "₹20 / kWh",
    "confidenceScore": 86,
    "reliabilityScore": 81,
    "safetyScore": 3.3,
    "lastVerified": "34 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "EcoPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 202
  },
  {
    "id": "c39",
    "name": "EcoPlug - Hyderabad Plaza",
    "city": "hyderabad",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "3.8 km",
    "status": "busy",
    "slots": {
      "total": 8,
      "available": 0
    },
    "queue": {
      "count": 2,
      "waitTimeMin": 30
    },
    "speed": "120 kW",
    "price": "₹21 / kWh",
    "confidenceScore": 91,
    "reliabilityScore": 86,
    "safetyScore": 4.5,
    "lastVerified": "10 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "Tata Power Hub",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 149
  },
  {
    "id": "c40",
    "name": "Tata Power Hub - Hyderabad Park",
    "city": "hyderabad",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "8.1 km",
    "status": "busy",
    "slots": {
      "total": 2,
      "available": 0
    },
    "queue": {
      "count": 5,
      "waitTimeMin": 75
    },
    "speed": "350 kW",
    "price": "₹21 / kWh",
    "confidenceScore": 90,
    "reliabilityScore": 85,
    "safetyScore": 4.8,
    "lastVerified": "24 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "GreenCharge",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 27
  },
  {
    "id": "c41",
    "name": "GreenCharge - Hyderabad Station",
    "city": "hyderabad",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "7.9 km",
    "status": "working",
    "slots": {
      "total": 3,
      "available": 1
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "350 kW",
    "price": "₹20 / kWh",
    "confidenceScore": 85,
    "reliabilityScore": 80,
    "safetyScore": 4.1,
    "lastVerified": "24 mins ago",
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "EcoPlug",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 178
  },
  {
    "id": "c42",
    "name": "VoltStation - Hyderabad Tech Hub",
    "city": "hyderabad",
    "location": {
      "lat": 0,
      "lng": 0
    },
    "distance": "5.6 km",
    "status": "unknown",
    "slots": {
      "total": 9,
      "available": 0
    },
    "queue": {
      "count": 0,
      "waitTimeMin": 0
    },
    "speed": "150 kW",
    "price": "₹20 / kWh",
    "confidenceScore": 0,
    "reliabilityScore": 0,
    "safetyScore": 0,
    "lastVerified": null,
    "connectorTypes": [
      "CCS2",
      "Type 2"
    ],
    "network": "GreenCharge",
    "amenities": [
      "WiFi",
      "Restroom"
    ],
    "reviews": 0
  }
];

export const MOCK_NOTIFICATIONS = [
  {
    id: 'n1',
    type: 'alert',
    title: 'EcoPlug Highway Offline',
    message: 'A charger you saved recently went offline.',
    time: '10 mins ago',
    read: false
  },
  {
    id: 'n2',
    type: 'reward',
    title: 'Flash Coins Earned!',
    message: 'You earned +15 coins for your verified report at GreenCharge Hub.',
    time: '2 hours ago',
    read: false
  },
  {
    id: 'n3',
    type: 'info',
    title: 'Queue Update',
    message: 'The queue at VoltStation Mall has increased to 4 cars.',
    time: '5 hours ago',
    read: true
  }
];

export const MOCK_ACTIVITY_FEED = [
  {
    id: 'a1',
    user: 'Sarah M.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    action: 'reported charger offline',
    target: 'EcoPlug Highway',
    time: '2 mins ago',
    likes: 12
  },
  {
    id: 'a2',
    user: 'John D.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    action: 'verified report',
    target: 'GreenCharge Hub',
    time: '15 mins ago',
    likes: 5
  },
  {
    id: 'a3',
    user: 'Mike R.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    action: 'joined the waitlist',
    target: 'VoltStation Mall',
    time: '32 mins ago',
    likes: 2
  }
];

export const MOCK_TRANSACTIONS = [
  { id: 't1', type: 'earn', title: 'Verified Report', amount: '+15', date: 'Today, 2:30 PM' },
  { id: 't2', type: 'earn', title: 'Photo Upload', amount: '+10', date: 'Yesterday' },
  { id: 't3', type: 'redeem', title: 'Charging Bill Discount', amount: '-500', date: 'May 28' },
  { id: 't4', type: 'earn', title: 'First Outage Report', amount: '+25', date: 'May 25' },
];

export const MOCK_LEADERBOARD = [
  { rank: 1, name: 'ElectroKing', points: 4500, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1' },
  { rank: 2, name: 'ChargeMaster', points: 4120, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2' },
  { rank: 3, name: 'Alex Volt', points: 3850, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', isCurrentUser: true },
  { rank: 4, name: 'BatterySaver', points: 3200, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=4' },
  { rank: 5, name: 'GreenDriver', points: 2900, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=5' },
];
