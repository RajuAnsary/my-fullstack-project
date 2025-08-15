
    // let MapToken = mapToken;
  
    
    // const map = L.map('map').setView([28.6139, 77.2090], 10); 

    // L.tileLayer(`https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${MapToken}`, {
    //     tileSize: 512,
    //     zoomOffset: -1,
    //     minZoom: 1,
    //     attribution: '<a href="https://www.maptiler.com/">© MapTiler</a> contributors'
    // }).addTo(map);

    

//     let MapToken = listingData.MapTokenap;

// // GeoJSON stores as [lng, lat], Leaflet needs [lat, lng]
// const lat = listingData.coordinates[1];
// const lng = listingData.coordinates[0];

// const map = L.map('map').setView([lat, lng], 10);

// L.tileLayer(`https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${MapToken}`, {
//     tileSize: 512,
//     zoomOffset: -1,
//     minZoom: 1,
//     attribution: '<a href="https://www.maptiler.com/">© MapTiler</a> contributors'
// }).addTo(map);

// L.marker([lat, lng])
//     .addTo(map)
//     .bindPopup(`<b>${listingData.title}</b><br>${listingData.location}`)
//     .openPopup();



  // Create map and set default location (latitude, longitude, zoom)
// var map = L.map('map').setView([22.5726, 88.3639], 10);//    Kolkata




 var map = L.map('map').setView(coordinates, 10);
  // Add OpenStreetMap tiles
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);

// 
//  Add a marker
  L.marker(coordinates)
    .addTo(map)
    .bindPopup("Exact location will be provided after booking!")
    .openPopup();
  L.circle(coordinates, {
    color: "black",
    fillColor: 'rgba(15, 13, 20, 1)',
    fillOpacity: 0.3,
    radius: 700
}).addTo(map);




// L.marker([listing.geometry.coordinates[1], listing.geometry.coordinates[0]]).addTo(map);


    // Extract coordinates correctly for Leaflet
    // const lat = <%= listing.geometry.coordinates[1] %>;
    // const lon = <%= listing.geometry.coordinates[0] %>;
    // const coordinates = [lat, lon]; // Leaflet format

    // Initialize map
    // var map = L.map('map').setView(coordinates, 10);

    // // Add OpenStreetMap tiles
    // L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    //     attribution: '© OpenStreetMap contributors'
    // }).addTo(map);

    // // Main marker from your listing
    // L.marker(coordinates)
    //     .addTo(map)
    //     .bindPopup("<%= listing.title %>")
    //     .openPopup();

    // // Example fixed circle (optional)
    // L.circle([22.5731, 88.3636], {
    //     color: "blue",
    //     fillColor: 'rgba(77, 31, 192, 1)',
    //     fillOpacity: 0.3,
    //     radius: 700
    // }).addTo(map);





