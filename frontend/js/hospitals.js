// Clinix-AI - hospitals.js
// Hospital list data. In real app this will come from backend.
// TODO: Replace filter with city API later

const HOSPITALS = [
  { id: 1, name: "Apollo Hospitals", city: "Hyderabad", area: "Jubilee Hills", spec: "General • Cardiology", rating: 4.8, dist: "2.1 km", open: "Open 24 hrs", fee: 500 },
  { id: 2, name: "Care Hospitals", city: "Hyderabad", area: "Banjara Hills", spec: "Cardiology • Ortho", rating: 4.7, dist: "3.4 km", open: "Open 24 hrs", fee: 450 },
  { id: 3, name: "KIMS Hospitals", city: "Hyderabad", area: "Kondapur", spec: "General • Neurology", rating: 4.6, dist: "4.2 km", open: "Open 24 hrs", fee: 400 },
  { id: 4, name: "Bangalore Super Speciality Hospital", city: "Bangalore", area: "Old Airport Road", spec: "General • Oncology", rating: 4.8, dist: "1.8 km", open: "Open 24 hrs", fee: 600 },
  { id: 5, name: "Fortis Hospital", city: "Bangalore", area: "Bannerghatta Road", spec: "Cardiology • Gastro", rating: 4.7, dist: "3.0 km", open: "Open 24 hrs", fee: 550 },
  { id: 6, name: "AIIMS Delhi", city: "Delhi", area: "Ansari Nagar", spec: "General • All Specialties", rating: 4.9, dist: "2.5 km", open: "Open 24 hrs", fee: 100 },
  { id: 7, name: "Medanta Hospital", city: "Delhi", area: "Gurugram", spec: "Cardiology • Neuro", rating: 4.8, dist: "5.1 km", open: "Open 24 hrs", fee: 800 },
  { id: 8, name: "Apollo Hospitals", city: "Chennai", area: "Greams Road", spec: "General • Cardiology", rating: 4.8, dist: "2.0 km", open: "Open 24 hrs", fee: 500 },
  { id: 9, name: "Lilavati Hospital", city: "Mumbai", area: "Bandra West", spec: "General • Gastro", rating: 4.7, dist: "2.8 km", open: "Open 24 hrs", fee: 700 },
  { id: 10, name: "Ruby Hall Clinic", city: "Pune", area: "Sassoon Road", spec: "General • Ortho", rating: 4.6, dist: "1.9 km", open: "Open 24 hrs", fee: 450 },
  { id: 11, name: "AMRI Hospitals", city: "Kolkata", area: "Salt Lake", spec: "General • Neurology", rating: 4.5, dist: "3.2 km", open: "Open 24 hrs", fee: 400 },
  { id: 12, name: "Aster Medcity", city: "Kochi", area: "Kuttisahib Road", spec: "General • Cardiology", rating: 4.7, dist: "2.4 km", open: "Open 24 hrs", fee: 500 },
  { id: 13, name: "Narayana Health", city: "Ahmedabad", area: "SG Highway", spec: "Cardiology • General", rating: 4.6, dist: "4.0 km", open: "Open 24 hrs", fee: 450 },
  { id: 14, name: "Guntur General Hospital", city: "Guntur", area: "Kothapet", spec: "General • Fever Clinic", rating: 4.4, dist: "1.2 km", open: "Open 24 hrs", fee: 200 },
  { id: 15, name: "Vijayawada Care", city: "Vijayawada", area: "MG Road", spec: "General • Pediatrics", rating: 4.5, dist: "2.6 km", open: "Open 24 hrs", fee: 350 },
];

// Used for search - matches in city / spec / name
function filterHospitals(query, specFilter) {
  let list = HOSPITALS;
  if (specFilter && specFilter !== "All") {
    list = list.filter(h => h.spec.toLowerCase().includes(specFilter.toLowerCase()));
  }
  if (query) {
    let q = query.toLowerCase();
    list = list.filter(h =>
      h.name.toLowerCase().includes(q) ||
      h.city.toLowerCase().includes(q) ||
      h.spec.toLowerCase().includes(q) ||
      h.area.toLowerCase().includes(q)
    );
  }
  return list;
}
