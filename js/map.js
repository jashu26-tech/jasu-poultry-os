/**
 * PoultryOS - GIS Farm Map Engine (Telangana & Andhra Pradesh)
 * Uses Leaflet.js with custom enterprise status pins and drilldown triggers.
 */

const PoultryMap = (() => {
  let mapInstance = null;
  let markersLayer = null;

  function initMap(containerId = 'gis-map') {
    const container = document.getElementById(containerId);
    if (!container || typeof L === 'undefined') return;

    // Reset container if previously initialized
    if (mapInstance) {
      mapInstance.remove();
      mapInstance = null;
    }

    // Centered on Telangana & Andhra Pradesh
    mapInstance = L.map(containerId, {
      center: [17.1500, 79.4000],
      zoom: 7,
      minZoom: 6,
      maxZoom: 13,
      zoomControl: true
    });

    // Clean, high-contrast Positron CartoDB tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> | Synthetic Farm Coordinates',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(mapInstance);

    markersLayer = L.layerGroup().addTo(mapInstance);
    renderFarmMarkers();
  }

  function createCustomIcon(status, farmId) {
    let color = '#059669'; // Green
    if (status === 'Critical Alert' || farmId === 'F-1048') {
      color = '#DC2626'; // Red
    } else if (status === 'Needs Attention' || farmId === 'F-0832') {
      color = '#D97706'; // Amber
    }

    return L.divIcon({
      className: 'custom-farm-pin',
      html: `
        <div style="
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background-color: ${color};
          border: 2px solid #FFFFFF;
          box-shadow: 0 1px 4px rgba(0,0,0,0.4);
          cursor: pointer;
          transition: transform 0.15s ease;
        " onmouseover="this.style.transform='scale(1.4)'" onmouseout="this.style.transform='scale(1)'"></div>
      `,
      iconSize: [14, 14],
      iconAnchor: [7, 7]
    });
  }

  function renderFarmMarkers(filterDistrict = 'all', filterRisk = 'all') {
    if (!mapInstance || !markersLayer || !window.PoultryData) return;

    markersLayer.clearLayers();
    const farms = PoultryData.farms;

    let displayCount = 0;
    farms.forEach(farm => {
      if (filterDistrict !== 'all' && farm.district !== filterDistrict) return;
      if (filterRisk !== 'all' && farm.risk !== filterRisk) return;

      displayCount++;
      // Limit to 350 rendered markers simultaneously for maximum 60fps buttery smoothness
      if (displayCount > 350 && filterDistrict === 'all' && filterRisk === 'all' && farm.risk === 'Low') return;

      const marker = L.marker([farm.lat, farm.lng], {
        icon: createCustomIcon(farm.status, farm.id)
      });

      const popupContent = `
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 220px; font-size: 12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom: 1px solid #E2E8F0; padding-bottom: 6px; margin-bottom: 6px;">
            <strong style="font-size: 14px; color: #0F172A;">${farm.id}</strong>
            <span style="font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 4px; background-color: ${farm.risk === 'Critical' ? '#FEE2E2' : farm.risk === 'High' ? '#FEF3C7' : '#D1FAE5'}; color: ${farm.risk === 'Critical' ? '#991B1B' : farm.risk === 'High' ? '#92400E' : '#065F46'};">${farm.status}</span>
          </div>
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 4px; margin-bottom: 8px;">
            <div><span style="color:#64748B;">District:</span> <b>${farm.district}</b></div>
            <div><span style="color:#64748B;">Birds:</span> <b>${farm.currentBirds.toLocaleString()}</b></div>
            <div><span style="color:#64748B;">Mortality:</span> <b style="color:${farm.mortalityPct > 4 ? '#DC2626' : '#059669'}">${farm.mortalityPct}%</b></div>
            <div><span style="color:#64748B;">FCR:</span> <b>${farm.fcr}</b></div>
          </div>
          <div style="font-size: 11px; color:#475569; margin-bottom: 8px;">
            <div>Supervisor: <b>${farm.supervisor}</b></div>
            <div>Last Visit: <b>${farm.lastVisitDate}</b></div>
          </div>
          <div style="font-size: 11px; background:#F8FAFC; padding: 4px 6px; border-radius: 4px; border: 1px solid #E2E8F0; margin-bottom: 8px; color: ${farm.risk === 'Critical' ? '#DC2626' : '#334155'};">
            <b>Alert:</b> ${farm.currentAlert}
          </div>
          <button onclick="window.PoultryApp.openFarmDetails('${farm.id}')" style="width: 100%; padding: 6px; background-color: #0F172A; color: #FFFFFF; border: none; border-radius: 4px; font-weight: 600; font-size: 11.5px; cursor: pointer;">View Farm Profile</button>
        </div>
      `;

      marker.bindPopup(popupContent);
      markersLayer.addLayer(marker);
    });
  }

  function filterMap(district, risk) {
    renderFarmMarkers(district, risk);
  }

  function focusFarm(farmId) {
    if (!mapInstance || !window.PoultryData) return;
    const farm = PoultryData.farms.find(f => f.id === farmId);
    if (farm) {
      mapInstance.setView([farm.lat, farm.lng], 12);
    }
  }

  return {
    initMap,
    renderFarmMarkers,
    filterMap,
    focusFarm
  };
})();

if (typeof window !== 'undefined') {
  window.PoultryMap = PoultryMap;
}
