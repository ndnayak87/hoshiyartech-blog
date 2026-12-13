// Service-area data for the locator demo.
// Client site ke liye sirf yahan coordinates/address badalne hote hain.

export const SERVICE_AREAS = [
  {
    id: "tilda",
    name: "Tilda (HQ)",
    type: "Head office",
    address: "Tilda, Raipur, Chhattisgarh",
    lat: 21.5497,
    lng: 81.7842,
    note: "Base office — meetings by appointment.",
  },
  {
    id: "simga",
    name: "Simga",
    type: "Service area",
    address: "Simga, Baloda Bazar, Chhattisgarh",
    lat: 21.6333,
    lng: 81.7,
    note: "Nearby service area — on-site visits available.",
  },
  {
    id: "bhatapara",
    name: "Bhatapara",
    type: "Service area",
    address: "Bhatapara, Baloda Bazar, Chhattisgarh",
    lat: 21.7333,
    lng: 81.9333,
    note: "Nearby service area — on-site visits available.",
  },
  {
    id: "raipur",
    name: "Raipur",
    type: "On-site + remote",
    address: "Raipur, Chhattisgarh",
    lat: 21.2514,
    lng: 81.6296,
    note: "Main city service area — on-site and remote work.",
  },
  {
    id: "mandir-hasaud",
    name: "Mandir Hasaud",
    type: "Service area",
    address: "Mandir Hasaud, Raipur, Chhattisgarh",
    lat: 21.1833,
    lng: 81.75,
    note: "Raipur airport belt — on-site and remote work.",
  },
  {
    id: "abhanpur",
    name: "Abhanpur",
    type: "Service area",
    address: "Abhanpur, Raipur, Chhattisgarh",
    lat: 21.0536,
    lng: 81.7339,
    note: "On-site visits by appointment.",
  },
  {
    id: "durg",
    name: "Durg",
    type: "Remote first",
    address: "Durg, Chhattisgarh",
    lat: 21.1904,
    lng: 81.2849,
    note: "Remote-first — on-site on request.",
  },
  {
    id: "bhilai",
    name: "Bhilai",
    type: "Remote first",
    address: "Bhilai, Durg, Chhattisgarh",
    lat: 21.1938,
    lng: 81.3509,
    note: "Remote-first — on-site on request.",
  },
];

// Great-circle distance in kilometres.
export function distanceKm(a, b) {
  const R = 6371;
  const toRad = (v) => (v * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
