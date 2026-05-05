const api_url = 'https://api.wheretheiss.at/v1/satellites/25544';
 
const map = L.map('map').setView([0, 0], 2);
 
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);
 
const issIcon = L.icon({
    iconUrl: 'asssets/iss.png',
    iconSize: [50, 32],
    iconAnchor: [25, 16]
});
 
const marker = L.marker([0, 0], { icon: issIcon }).addTo(map);
 
async function GetISS() {
    const response = await fetch(api_url);
    const data = await response.json();
 
    const { latitude, longitude, altitude, velocity } = data;
 
    document.getElementById('lat').textContent = latitude.toFixed(2);
    document.getElementById('lon').textContent = longitude.toFixed(2);
    document.getElementById('alt').textContent = altitude.toFixed(2);
    document.getElementById('vel').textContent = velocity.toFixed(2);
 
    marker.setLatLng([latitude, longitude]);
    map.setView([latitude, longitude], 4);
}
 
GetISS();
setInterval(GetISS, 1000);

// Animation compteur fluide
function animateValue(id, start, end, duration) {
    let range = end - start;
    let current = start;
    let increment = range / (duration / 10);
    let obj = document.getElementById(id);

    let timer = setInterval(function() {
        current += increment;
        obj.textContent = current.toFixed(2);

        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            obj.textContent = end.toFixed(2);
            clearInterval(timer);
        }
    }, 10);
}

// Effet mise à jour visuelle
function flashEffect() {
    document.querySelector("p").style.boxShadow = "0 0 25px #00ffc3";
    setTimeout(()=>{
        document.querySelector("p").style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
    },500);
}

// Modification de ta fonction update existante
const originalUpdate = updateISS;
updateISS = async function(){
    await originalUpdate();

    let lat = parseFloat(document.getElementById("lat").textContent);
    let lon = parseFloat(document.getElementById("lon").textContent);
    let alt = parseFloat(document.getElementById("alt").textContent);
    let vel = parseFloat(document.getElementById("vel").textContent);

    animateValue("lat", lat-1, lat, 800);
    animateValue("lon", lon-1, lon, 800);
    animateValue("alt", alt-10, alt, 800);
    animateValue("vel", vel-50, vel, 800);

    flashEffect();
};