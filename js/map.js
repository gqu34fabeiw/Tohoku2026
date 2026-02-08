// 初始化地圖
const map = L.map('main-map').setView([35.68, 139.77], 6);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

let currentPolyline = null;
let markers = [];

// 路線動畫
function animatePolyline(latlngs, duration = 1500) {
  if (!latlngs || latlngs.length < 2) return;

  if (currentPolyline) {
    map.removeLayer(currentPolyline);
  }

  const polyline = L.polyline([latlngs[0]], {
    color: "#7a9b99",
    weight: 4
  }).addTo(map);

  currentPolyline = polyline;

  let index = 1;
  const stepTime = duration / latlngs.length;

  const interval = setInterval(() => {
    if (index >= latlngs.length) {
      clearInterval(interval);
      return;
    }
    polyline.addLatLng(latlngs[index]);
    index++;
  }, stepTime);
}
