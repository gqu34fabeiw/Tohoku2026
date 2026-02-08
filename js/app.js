const tabsEl = document.getElementById("day-tabs");
const contentEl = document.getElementById("day-content");

// 建立指示條
const indicator = document.createElement("div");
indicator.className = "tab-indicator";
tabsEl.appendChild(indicator);

// 更新指示條位置（可橫向滑動版本）
function updateIndicator(tabEl) {
  const rect = tabEl.getBoundingClientRect();
  const tabsRect = tabsEl.getBoundingClientRect();

  indicator.style.width = `${rect.width}px`;
  indicator.style.left = `${rect.left - tabsRect.left + tabsEl.scrollLeft}px`;
}

// 顯示某一天
function showDay(dayIndex) {
  const day = itinerary[dayIndex];
  contentEl.innerHTML = "";

  const timelineEl = document.createElement("div");
  timelineEl.className = "timeline";

  // 清除地圖 marker
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  day.locations.forEach(loc => {
    const event = document.createElement("div");
    event.className = "event";
    event.innerHTML = `
      <div class="event-time">${loc.time}</div>
      <div class="event-title">${loc.name}</div>
      <div class="event-desc">${loc.desc}</div>
    `;
    timelineEl.appendChild(event);

    const marker = L.marker([loc.lat, loc.lng])
      .bindPopup(`<b>${loc.name}</b><br>${loc.time}`)
      .addTo(map);

    markers.push(marker);

    event.addEventListener("click", () => {
      map.flyTo([loc.lat, loc.lng], 14, { duration: 1 });
      marker.openPopup();
      animatePolyline(day.locations.map(l => [l.lat, l.lng]));
    });
  });

  contentEl.appendChild(timelineEl);

  // 調整地圖視角
  const bounds = L.latLngBounds(day.locations.map(l => [l.lat, l.lng]));
  map.flyToBounds(bounds, { duration: 1.2 });

  // 更新 tab 狀態
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((t, i) => t.classList.toggle("active", i === dayIndex));
  updateIndicator(tabs[dayIndex]);
}

// 建立 Tabs
itinerary.forEach((day, index) => {
  const tab = document.createElement("div");
  tab.className = "tab";
  tab.textContent = `Day ${day.day}｜${day.title}`;
  tab.addEventListener("click", () => showDay(index));
  tabsEl.appendChild(tab);
});

// 預設顯示第一天（DOM Ready 後執行）
requestAnimationFrame(() => {
  showDay(0);
});
