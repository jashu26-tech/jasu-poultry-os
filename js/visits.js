/**
 * PoultryOS - Digital Farm Visit System Engine
 * Enables field supervisors to capture verified GPS, timestamp, photos, and operational data.
 */

const PoultryVisits = (() => {
  let activeVisitState = {
    farmId: null,
    gpsLocked: false,
    timestampLocked: false,
    photoCaptured: false,
    photoDataUrl: null
  };

  function startNewVisit(farmId = 'F-1048') {
    const farm = PoultryData.farms.find(f => f.id === farmId) || PoultryData.farms[0];
    activeVisitState.farmId = farm.id;
    activeVisitState.gpsLocked = false;
    activeVisitState.timestampLocked = false;
    activeVisitState.photoCaptured = false;

    // Populate Farm Visit Form Fields
    const selectEl = document.getElementById('visit-farm-select');
    if (selectEl) selectEl.value = farm.id;

    updateVisitFarmContext(farm);

    // Auto trigger GPS & Timestamp simulation
    simulateGPSSignal(farm);
    simulateTimestamp();
    resetCameraBox();
  }

  function updateVisitFarmContext(farm) {
    const infoBox = document.getElementById('visit-farm-info-summary');
    if (infoBox) {
      infoBox.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <h4 style="font-size: 15px; font-weight: 700; color: #0F172A;">${farm.id} — ${farm.farmer}</h4>
            <p style="font-size: 12px; color: #64748B;">${farm.village}, ${farm.district} | Supervisor: ${farm.supervisor}</p>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 11px; color: #64748B;">Active Batch: <b>${farm.batchId}</b></div>
            <div style="font-size: 11px; color: #64748B;">Birds: <b>${farm.currentBirds.toLocaleString()}</b> (Day ${farm.batchAge})</div>
          </div>
        </div>
      `;
    }

    // Pre-populate realistic current measurements
    const birdCountInput = document.getElementById('visit-bird-count');
    const deathsInput = document.getElementById('visit-today-deaths');
    const feedStockInput = document.getElementById('visit-feed-stock');
    const tempInput = document.getElementById('visit-temp');
    const humidityInput = document.getElementById('visit-humidity');
    const phInput = document.getElementById('visit-water-ph');

    if (birdCountInput) birdCountInput.value = farm.currentBirds;
    if (deathsInput) deathsInput.value = farm.risk === 'Critical' ? 42 : 12;
    if (feedStockInput) feedStockInput.value = farm.feedStockSiloBags;
    if (tempInput) tempInput.value = farm.shedTempC;
    if (humidityInput) humidityInput.value = farm.humidityPct;
    if (phInput) phInput.value = farm.waterPh;
  }

  function simulateGPSSignal(farm) {
    const badge = document.getElementById('gps-verify-badge');
    if (!badge) return;
    badge.innerHTML = `<span style="color:#D97706;">📡 Acquiring Geofence Lock...</span>`;
    
    setTimeout(() => {
      activeVisitState.gpsLocked = true;
      badge.innerHTML = `
        <span style="color:#059669; font-weight:700;">
          ✓ GPS Verified (${farm.lat.toFixed(4)}° N, ${farm.lng.toFixed(4)}° E • Accuracy ±3.8m • Inside Geofence)
        </span>
      `;
    }, 400);
  }

  function simulateTimestamp() {
    const badge = document.getElementById('timestamp-verify-badge');
    if (!badge) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const dateStr = now.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    activeVisitState.timestampLocked = true;
    badge.innerHTML = `
      <span style="color:#059669; font-weight:700;">
        ✓ Timestamp Locked (${dateStr}, ${timeStr} IST)
      </span>
    `;
  }

  function triggerCameraSnap() {
    const box = document.getElementById('visit-camera-box');
    if (!box) return;

    box.classList.add('captured');
    activeVisitState.photoCaptured = true;
    box.innerHTML = `
      <div style="text-align: center; color: #FFFFFF; z-index: 2;">
        <div style="font-size: 24px; margin-bottom: 4px;">📸</div>
        <div style="font-size: 12px; font-weight: 700;">Shed Camera Photo Captured & Watermarked</div>
        <div style="font-size: 10px; color: #94A3B8;">GPS: 17.0577, 79.2684 | Geo-Hash: #8f2830 | 11-Aug-2026</div>
      </div>
    `;
  }

  function resetCameraBox() {
    const box = document.getElementById('visit-camera-box');
    if (!box) return;
    box.classList.remove('captured');
    activeVisitState.photoCaptured = false;
    box.innerHTML = `
      <div style="font-size: 28px; color: #64748B;">📷</div>
      <div style="font-size: 13px; font-weight: 600;">Tap to Capture Shed / Bird Condition Photo</div>
      <div style="font-size: 11px; color: #94A3B8;">Automatic digital geotagging and EXIF signature</div>
    `;
  }

  function submitVisit(event) {
    if (event) event.preventDefault();

    const farmId = activeVisitState.farmId || 'F-1048';
    const farm = PoultryData.farms.find(f => f.id === farmId);
    if (!farm) return;

    const deaths = parseInt(document.getElementById('visit-today-deaths')?.value || '12', 10);
    const feedStock = parseInt(document.getElementById('visit-feed-stock')?.value || '80', 10);
    const tempC = parseFloat(document.getElementById('visit-temp')?.value || '30.0');
    const humidity = parseInt(document.getElementById('visit-humidity')?.value || '60', 10);
    const waterPh = parseFloat(document.getElementById('visit-water-ph')?.value || '7.1');
    const vaccine = document.getElementById('visit-vaccine-select')?.value || 'Standard ND Routine';
    const remarks = document.getElementById('visit-remarks')?.value || 'Routine inspection completed. Flock active.';

    // Update farm record
    farm.deathsCumulative += deaths;
    farm.currentBirds = Math.max(0, farm.birdsPlaced - farm.deathsCumulative);
    farm.mortalityPct = parseFloat(((farm.deathsCumulative / farm.birdsPlaced) * 100).toFixed(2));
    farm.feedStockSiloBags = feedStock;
    farm.shedTempC = tempC;
    farm.humidityPct = humidity;
    farm.waterPh = waterPh;
    farm.lastVisitDate = 'Just Now (Verified)';
    farm.lastVisitDaysAgo = 0;

    // Create visit record
    const newVisitRecord = {
      visitId: `VST-${Date.now().toString().slice(-8)}`,
      farmId: farm.id,
      farmer: farm.farmer,
      supervisorId: farm.supervisorId,
      supervisor: farm.supervisor,
      district: farm.district,
      timestamp: 'Just Now',
      gpsVerified: true,
      timestampVerified: true,
      photoVerified: true,
      birdCount: farm.currentBirds,
      todayDeaths: deaths,
      feedBagsLeft: feedStock,
      waterPh,
      tempC,
      humidityPct: humidity,
      vaccineGiven: vaccine,
      remarks
    };

    PoultryData.recentVisits.unshift(newVisitRecord);

    // Increment supervisor stats
    const sup = PoultryData.supervisors.find(s => s.id === farm.supervisorId);
    if (sup) {
      sup.completed += 1;
      sup.pending = Math.max(0, sup.visitsScheduled - sup.completed);
      sup.compliance = parseFloat(((sup.completed / sup.visitsScheduled) * 100).toFixed(1));
    }

    // Sync to connected Cloud Database (Firebase / Supabase / REST)
    if (window.PoultryIntegrations) {
      window.PoultryIntegrations.syncDataToCloud('farm_visits', newVisitRecord);
    }

    // Refresh application UI
    if (window.PoultryApp) {
      window.PoultryApp.showToast(`✓ Visit successfully verified & submitted for Farm ${farm.id} (Synced to Cloud DB)`, 'success');
      window.PoultryApp.renderSupervisorTable();
      window.PoultryApp.renderVisitsList();
      window.PoultryApp.renderFarmsTable();
      window.PoultryApp.updateDashboardStats();
      window.PoultryApp.navigateTo('farm-visits');
    }
  }

  return {
    startNewVisit,
    triggerCameraSnap,
    submitVisit,
    updateVisitFarmContext
  };
})();

if (typeof window !== 'undefined') {
  window.PoultryVisits = PoultryVisits;
}
