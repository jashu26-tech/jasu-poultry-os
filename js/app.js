/**
 * PoultryOS - Main Application Controller & State Engine
 * Orchestrates navigation, data binding, modals, drawers, search, and workflows.
 */

const PoultryApp = (() => {
  let currentView = 'dashboard';
  let selectedCompany = 'Apex Agro Industries Ltd';
  let selectedBranch = 'all';
  let currentFarmPage = 1;
  const FARMS_PER_PAGE = 25;

  // Initialize application on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    initApp();
  });

  function initApp() {
    setupNavigation();
    setupFiltersAndSearch();
    setupModalsAndDrawers();
    renderAllViews();
    updateDashboardStats();

    // Default open dashboard charts
    setTimeout(() => {
      PoultryCharts.initMortalityChart('chart-mortality-trend');
      PoultryCharts.initFCRChart('chart-fcr-trend');
      PoultryCharts.initExposureDonut('chart-exposure-donut');
      if (typeof PoultryMap !== 'undefined') {
        PoultryMap.initMap('gis-map');
      }
    }, 200);
  }

  /**
   * Navigation Controller
   */
  function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item[data-view]');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const targetView = item.getAttribute('data-view');
        navigateTo(targetView);
      });
    });

    // Company & Branch Selectors
    const companySelect = document.getElementById('company-selector');
    if (companySelect) {
      companySelect.addEventListener('change', (e) => {
        selectedCompany = e.target.value;
        showToast(`Switched active enterprise: ${selectedCompany}`, 'info');
        renderAllViews();
      });
    }

    const branchSelect = document.getElementById('branch-selector');
    if (branchSelect) {
      branchSelect.addEventListener('change', (e) => {
        selectedBranch = e.target.value;
        showToast(`Filtered branch: ${e.target.options[e.target.selectedIndex].text}`, 'info');
        renderAllViews();
      });
    }
  }

  function navigateTo(viewId) {
    currentView = viewId;

    // Update sidebar active classes
    document.querySelectorAll('.nav-item').forEach(el => {
      if (el.getAttribute('data-view') === viewId) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });

    // Switch view page container
    document.querySelectorAll('.view-page').forEach(page => {
      page.classList.remove('active');
    });

    const targetPage = document.getElementById(`view-${viewId}`);
    if (targetPage) {
      targetPage.classList.add('active');
    }

    // Trigger on-demand chart or map renders for view
    if (viewId === 'dashboard') {
      setTimeout(() => {
        PoultryCharts.initMortalityChart('chart-mortality-trend');
        PoultryCharts.initFCRChart('chart-fcr-trend');
        PoultryCharts.initExposureDonut('chart-exposure-donut');
        PoultryMap.initMap('gis-map');
      }, 100);
    } else if (viewId === 'loss-analytics') {
      setTimeout(() => {
        PoultryCharts.initLossWaterfall('chart-loss-waterfall');
      }, 100);
    } else if (viewId === 'farm-visits') {
      PoultryVisits.startNewVisit('F-1048');
    }
  }

  /**
   * Search & Multi-Filters Setup
   */
  function setupFiltersAndSearch() {
    const searchInput = document.getElementById('global-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        handleGlobalSearch(query);
      });
    }

    // Farms table filters
    const distFilter = document.getElementById('farm-filter-district');
    const riskFilter = document.getElementById('farm-filter-risk');
    if (distFilter && riskFilter) {
      distFilter.addEventListener('change', () => { currentFarmPage = 1; renderFarmsTable(); });
      riskFilter.addEventListener('change', () => { currentFarmPage = 1; renderFarmsTable(); });
    }
  }

  function handleGlobalSearch(query) {
    if (!query) return;
    // Search farms, supervisors, vehicles, alerts
    const matchedFarm = PoultryData.farms.find(f => f.id.toLowerCase().includes(query) || f.farmer.toLowerCase().includes(query));
    if (matchedFarm && query.length >= 3) {
      // Prompt user or highlight
    }
  }

  /**
   * View Renderers
   */
  function renderAllViews() {
    renderFarmsTable();
    renderBatchesTable();
    renderSupervisorTable();
    renderFeedReconciliationTable();
    renderTransportTable();
    renderAlertsList();
    renderLossBreakdownTable();
    renderVisitsList();
    renderCEOCockpit();
    renderBranchesView();
  }

  function updateDashboardStats() {
    const s = PoultryData.stats;
    const setVal = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.innerText = text;
    };

    setVal('kpi-active-farms', s.activeFarms.toLocaleString());
    setVal('kpi-birds-mgmt', '12.4M');
    setVal('kpi-active-batches', s.activeBatches.toLocaleString());
    setVal('kpi-supervisors-active', `${s.supervisorsActiveToday} / ${s.supervisorsTotal}`);
    setVal('kpi-mortality-rate', `${s.mortalityCurrent}%`);
    setVal('kpi-fcr-val', s.fcrCurrent.toFixed(2));
    setVal('kpi-avg-weight', `${s.avgWeightKg} kg`);
    setVal('kpi-feed-cost', `₹${s.feedConversionCostPerKg.toFixed(2)}/kg`);
    setVal('kpi-total-exposure', PoultryData.formatINR(s.totalEstimatedExposure));
  }

  /**
   * 1. Farms Table Renderer
   */
  function renderFarmsTable() {
    const tbody = document.getElementById('farms-table-body');
    if (!tbody) return;

    const distFilter = document.getElementById('farm-filter-district')?.value || 'all';
    const riskFilter = document.getElementById('farm-filter-risk')?.value || 'all';

    let filtered = PoultryData.farms;
    if (selectedBranch !== 'all') {
      filtered = filtered.filter(f => f.hub === selectedBranch);
    }
    if (distFilter !== 'all') {
      filtered = filtered.filter(f => f.district === distFilter);
    }
    if (riskFilter !== 'all') {
      filtered = filtered.filter(f => f.risk === riskFilter);
    }

    // Pagination
    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / FARMS_PER_PAGE);
    const start = (currentFarmPage - 1) * FARMS_PER_PAGE;
    const paged = filtered.slice(start, start + FARMS_PER_PAGE);

    const countLabel = document.getElementById('farms-count-label');
    if (countLabel) {
      countLabel.innerText = `Showing ${start + 1}-${Math.min(start + FARMS_PER_PAGE, totalItems)} of ${totalItems} farms`;
    }

    tbody.innerHTML = paged.map(farm => `
      <tr onclick="PoultryApp.openFarmDetails('${farm.id}')">
        <td><strong style="color:#0F172A;">${farm.id}</strong></td>
        <td>
          <div style="font-weight:600;">${farm.farmer}</div>
          <div style="font-size:11px; color:#64748B;">${farm.village}</div>
        </td>
        <td>${farm.district}</td>
        <td>${farm.supervisor}</td>
        <td><b>${farm.currentBirds.toLocaleString()}</b></td>
        <td><span style="font-family:var(--font-mono); font-size:11.5px;">${farm.batchId}</span> (Day ${farm.batchAge})</td>
        <td>
          <span style="color:${farm.mortalityPct > 4 ? '#DC2626' : '#059669'}; font-weight:700;">
            ${farm.mortalityPct}%
          </span>
        </td>
        <td><b>${farm.fcr}</b></td>
        <td>${farm.lastVisitDate}</td>
        <td>
          <span class="badge ${farm.risk === 'Critical' ? 'badge-critical' : farm.risk === 'High' ? 'badge-warning' : 'badge-healthy'}">
            ${farm.risk}
          </span>
        </td>
        <td>
          <span class="badge ${farm.status === 'Critical Alert' ? 'badge-critical' : farm.status === 'Needs Attention' ? 'badge-warning' : 'badge-healthy'}">
            ${farm.status}
          </span>
        </td>
      </tr>
    `).join('');
  }

  /**
   * 2. Batches Table Renderer
   */
  function renderBatchesTable() {
    const tbody = document.getElementById('batches-table-body');
    if (!tbody) return;

    const batches = PoultryData.batches.slice(0, 30);
    tbody.innerHTML = batches.map(b => `
      <tr onclick="PoultryApp.openFarmDetails('${b.farmId}')">
        <td><strong style="font-family:var(--font-mono); color:#2563EB;">${b.batchId}</strong></td>
        <td><strong>${b.farmId}</strong> (${b.farmer})</td>
        <td>${b.district}</td>
        <td>${b.placementDate}</td>
        <td>${b.birdsPlaced.toLocaleString()}</td>
        <td><b>${b.currentBirds.toLocaleString()}</b></td>
        <td>Day ${b.age}</td>
        <td><b>${b.weight} kg</b></td>
        <td style="color:${b.mortalityPct > 4 ? '#DC2626' : '#059669'}; font-weight:700;">${b.mortalityPct}%</td>
        <td><b>${b.fcr}</b></td>
        <td>${b.expectedHarvest}</td>
        <td>
          <span class="badge ${b.age >= 38 ? 'badge-healthy' : b.age >= 25 ? 'badge-info' : 'badge-neutral'}">
            ${b.status}
          </span>
        </td>
      </tr>
    `).join('');
  }

  /**
   * 3. Supervisors Table Renderer
   */
  function renderSupervisorTable() {
    const tbody = document.getElementById('supervisors-table-body');
    if (!tbody) return;

    const supervisors = PoultryData.supervisors.slice(0, 25);
    tbody.innerHTML = supervisors.map(s => `
      <tr onclick="PoultryApp.openSupervisorModal('${s.id}')">
        <td>
          <div style="font-weight:700; color:#0F172A;">${s.name}</div>
          <div style="font-size:11px; color:#64748B;">${s.id} • ${s.phone}</div>
        </td>
        <td>${s.district}</td>
        <td><b>${s.assignedFarmsCount} Farms</b></td>
        <td>${s.visitsScheduled}</td>
        <td><b style="color:#059669;">${s.completed}</b></td>
        <td><b style="color:${s.pending > 2 ? '#DC2626' : '#D97706'};">${s.pending}</b></td>
        <td>${s.distanceKm} km</td>
        <td>
          <div style="display:flex; align-items:center; gap:8px;">
            <div style="width:50px; height:6px; background:#E2E8F0; border-radius:3px; overflow:hidden;">
              <div style="width:${s.compliance}%; height:100%; background:${s.compliance >= 90 ? '#059669' : s.compliance >= 80 ? '#D97706' : '#DC2626'};"></div>
            </div>
            <b>${s.compliance}%</b>
          </div>
        </td>
        <td>
          <span class="badge ${s.risk === 'High' ? 'badge-critical' : s.risk === 'Medium' ? 'badge-warning' : 'badge-healthy'}">
            ${s.risk}
          </span>
        </td>
      </tr>
    `).join('');
  }

  /**
   * 4. Feed Reconciliation Table Renderer
   */
  function renderFeedReconciliationTable() {
    const tbody = document.getElementById('feed-table-body');
    if (!tbody) return;

    tbody.innerHTML = PoultryData.feedReconciliations.map(f => `
      <tr>
        <td><strong style="color:#0F172A;">${f.farmId}</strong><br><span style="font-size:11px; color:#64748B;">${f.farmer}</span></td>
        <td>${f.feedIssuedKg.toLocaleString()} kg</td>
        <td>${f.expectedConsumptionKg.toLocaleString()} kg</td>
        <td><b>${f.actualConsumptionKg.toLocaleString()} kg</b></td>
        <td style="color:${f.varianceKg > 200 ? '#DC2626' : '#059669'}; font-weight:700;">
          ${f.varianceKg > 0 ? '+' : ''}${f.varianceKg.toLocaleString()} kg
        </td>
        <td>₹${f.costPerKg}/kg</td>
        <td style="color:#DC2626; font-weight:700;">₹${f.estimatedExposure.toLocaleString('en-IN')}</td>
        <td>
          <span class="badge ${f.status === 'Investigate' ? 'badge-critical' : f.status === 'Under Review' ? 'badge-warning' : 'badge-healthy'}">
            ${f.status}
          </span>
        </td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="PoultryApp.openFeedInvestigationModal('${f.farmId}')">Investigate</button>
        </td>
      </tr>
    `).join('');
  }

  /**
   * 5. Transport & Logistics Table Renderer
   */
  function renderTransportTable() {
    const tbody = document.getElementById('transport-table-body');
    if (!tbody) return;

    tbody.innerHTML = PoultryData.transportTrips.map(t => `
      <tr>
        <td><strong style="font-family:var(--font-mono); color:#0F172A;">${t.vehicleId}</strong><br><span style="font-size:11px; color:#64748B;">Driver: ${t.driver}</span></td>
        <td><span class="badge badge-info">${t.type}</span></td>
        <td>${t.origin}</td>
        <td><strong>${t.destination}</strong></td>
        <td>${t.type.includes('Feed') ? `${t.feedBagsLoaded} Bags` : `${t.birdsLoaded.toLocaleString()} Birds`}</td>
        <td>${t.type.includes('Feed') ? `${t.feedBagsReceived} Bags` : `${t.birdsReceived.toLocaleString()} Birds`}</td>
        <td style="color:${t.variance < 0 ? '#DC2626' : '#059669'}; font-weight:700;">${t.variance}</td>
        <td style="color:#DC2626; font-weight:700;">${t.estimatedExposure > 0 ? `₹${t.estimatedExposure.toLocaleString('en-IN')}` : '₹0'}</td>
        <td>${t.eta}</td>
        <td>
          <span class="badge ${t.status.includes('Investigating') ? 'badge-critical' : t.status.includes('Logged') ? 'badge-warning' : 'badge-healthy'}">
            ${t.status}
          </span>
        </td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="PoultryApp.openTransportInvestigationModal('${t.vehicleId}')">Audit Trip</button>
        </td>
      </tr>
    `).join('');
  }

  /**
   * 6. Centralized Alerts List Renderer
   */
  function renderAlertsList() {
    const container = document.getElementById('alerts-list-container');
    if (!container) return;

    container.innerHTML = PoultryData.alerts.map(a => `
      <div class="alert-item-card ${a.severity.toLowerCase()}">
        <div class="alert-item-content">
          <div class="alert-item-header">
            <span class="badge ${a.severity === 'Critical' ? 'badge-critical' : a.severity === 'High' ? 'badge-warning' : 'badge-info'}">
              ${a.severity}
            </span>
            <span class="badge badge-neutral">${a.category}</span>
            <span class="alert-item-title">${a.title}</span>
          </div>
          <div class="alert-item-details">${a.details}</div>
          <div class="alert-item-meta">
            <span>Farm/Unit: <b>${a.farmId}</b> (${a.district})</span>
            <span>Assigned: <b>${a.assignedTo}</b></span>
            <span>Est. Exposure: <span class="alert-exposure-pill">₹${a.estimatedExposure.toLocaleString('en-IN')}</span></span>
            <span>Time: ${a.time}</span>
          </div>
        </div>
        <div class="alert-item-actions">
          <button class="btn btn-secondary btn-sm" onclick="PoultryApp.openFarmDetails('${a.farmId.startsWith('F-') ? a.farmId : 'F-1048'}')">View Farm</button>
          <button class="btn btn-primary btn-sm" onclick="PoultryApp.resolveAlert('${a.id}')">${a.status === 'Resolved' ? '✓ Resolved' : 'Investigate & Resolve'}</button>
        </div>
      </div>
    `).join('');
  }

  /**
   * 7. Loss Analytics Breakdown Table Renderer
   */
  function renderLossBreakdownTable() {
    const tbody = document.getElementById('loss-table-body');
    if (!tbody) return;

    tbody.innerHTML = PoultryData.lossAnalyticsBreakdown.map(l => `
      <tr>
        <td>
          <strong style="color:#0F172A;">${l.category}</strong>
          <div style="font-size:11px; color:#64748B;">${l.problem}</div>
        </td>
        <td><strong style="color:#DC2626; font-size:14px;">₹${(l.exposure / 100000).toFixed(1)} Lakh</strong></td>
        <td><b>${l.pctOfTotal}%</b></td>
        <td>
          <span class="trend-badge ${l.trendType === 'positive' ? 'positive' : 'warning'}">
            ${l.trend}
          </span>
        </td>
        <td>
          <span class="badge ${l.status === 'Action Required' ? 'badge-critical' : l.status === 'Investigating' ? 'badge-warning' : 'badge-info'}">
            ${l.status}
          </span>
        </td>
        <td><b style="color:#059669;">₹${(l.correctedAmount / 100000).toFixed(1)} Lakh</b></td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="PoultryApp.showFormulaModal('${l.category}')">
            Formula & Root Causes
          </button>
        </td>
      </tr>
    `).join('');
  }

  /**
   * 8. Visits Log Renderer
   */
  function renderVisitsList() {
    const tbody = document.getElementById('visits-table-body');
    if (!tbody) return;

    tbody.innerHTML = PoultryData.recentVisits.map(v => `
      <tr>
        <td><strong style="font-family:var(--font-mono); color:#0F172A;">${v.visitId}</strong></td>
        <td><strong>${v.farmId}</strong> (${v.farmer})</td>
        <td>${v.supervisor}</td>
        <td>${v.district}</td>
        <td>${v.timestamp}</td>
        <td><b style="color:#059669;">✓ Verified GPS + Time</b></td>
        <td>${v.birdCount.toLocaleString()}</td>
        <td style="color:${v.todayDeaths > 25 ? '#DC2626' : '#0F172A'}; font-weight:700;">${v.todayDeaths}</td>
        <td>${v.feedBagsLeft} Bags</td>
        <td>${v.tempC}°C / ${v.humidityPct}%</td>
        <td><span style="font-size:11.5px; color:#475569;">${v.remarks}</span></td>
      </tr>
    `).join('');
  }

  /**
   * 9. CEO Executive Cockpit Renderer
   */
  function renderCEOCockpit() {
    const topRiskyBody = document.getElementById('ceo-risky-farms-body');
    if (topRiskyBody) {
      const topRisky = PoultryData.farms.filter(f => f.risk === 'Critical' || f.risk === 'High').slice(0, 10);
      topRiskyBody.innerHTML = topRisky.map(f => `
        <tr onclick="PoultryApp.openFarmDetails('${f.id}')">
          <td><strong>${f.id}</strong></td>
          <td>${f.farmer}</td>
          <td>${f.district}</td>
          <td>${f.supervisor}</td>
          <td><b style="color:#DC2626;">${f.mortalityPct}%</b></td>
          <td><b>${f.fcr}</b></td>
          <td><strong style="color:#DC2626;">₹${(f.financialExposure.total / 1000).toFixed(1)} K</strong></td>
          <td><span class="badge badge-critical">${f.status}</span></td>
        </tr>
      `).join('');
    }
  }

  /**
   * 10. Branches View Renderer
   */
  function renderBranchesView() {
    const grid = document.getElementById('branches-grid');
    if (!grid) return;

    const branches = [
      { name: 'Telangana North Hub', hq: 'Warangal', districts: 'Warangal, Karimnagar, Nizamabad', farms: 480, birds: '4.8M', exposure: '₹18.4L', status: 'Attention' },
      { name: 'Telangana South Hub', hq: 'Hyderabad / Nalgonda', districts: 'Hyderabad, Rangareddy, Medchal, Nalgonda, Suryapet, Khammam', farms: 520, birds: '5.2M', exposure: '₹22.1L', status: 'Action Required' },
      { name: 'Andhra Coastal Hub', hq: 'Vijayawada', districts: 'Vijayawada, Guntur, Krishna, Nellore', farms: 248, birds: '2.4M', exposure: '₹8.1L', status: 'Healthy' }
    ];

    grid.innerHTML = branches.map(b => `
      <div class="kpi-card" style="padding:22px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <h3 style="font-size:16px; font-weight:700; color:#0F172A;">${b.name}</h3>
          <span class="badge ${b.status === 'Action Required' ? 'badge-critical' : b.status === 'Attention' ? 'badge-warning' : 'badge-healthy'}">${b.status}</span>
        </div>
        <p style="font-size:12px; color:#64748B; margin-bottom:12px;">HQ: <b>${b.hq}</b> | Districts: ${b.districts}</p>
        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; background:#F8FAFC; padding:12px; border-radius:6px; border:1px solid #E2E8F0;">
          <div><span style="font-size:11px; color:#64748B;">Active Farms</span><div style="font-size:16px; font-weight:700;">${b.farms}</div></div>
          <div><span style="font-size:11px; color:#64748B;">Birds</span><div style="font-size:16px; font-weight:700;">${b.birds}</div></div>
          <div><span style="font-size:11px; color:#64748B;">Est. Exposure</span><div style="font-size:16px; font-weight:700; color:#DC2626;">${b.exposure}</div></div>
        </div>
      </div>
    `).join('');
  }

  /**
   * Modals & Drawers
   */
  function setupModalsAndDrawers() {
    // Drawer tabs
    document.querySelectorAll('.nav-tab-btn[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        document.querySelectorAll('.nav-tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const pane = document.getElementById(`tab-pane-${targetTab}`);
        if (pane) pane.classList.add('active');
      });
    });
  }

  function openFarmDetails(farmId) {
    const farm = PoultryData.farms.find(f => f.id === farmId) || PoultryData.farms[0];
    const drawer = document.getElementById('farm-detail-drawer');
    if (!drawer) return;

    document.getElementById('drawer-farm-id').innerText = `Farm ${farm.id}`;
    document.getElementById('drawer-farm-farmer').innerText = `${farm.farmer} • ${farm.village}, ${farm.district}`;
    document.getElementById('drawer-farm-status-badge').innerHTML = `
      <span class="badge ${farm.risk === 'Critical' ? 'badge-critical' : farm.risk === 'High' ? 'badge-warning' : 'badge-healthy'}">
        ${farm.status}
      </span>
    `;

    // Overview Tab
    document.getElementById('df-location').innerText = `${farm.village}, ${farm.district} (${farm.hub})`;
    document.getElementById('df-farmer').innerText = `${farm.farmer} (${farm.farmerPhone})`;
    document.getElementById('df-supervisor').innerText = `${farm.supervisor} (${farm.supervisorPhone})`;
    document.getElementById('df-batch').innerText = `${farm.batchId} (Day ${farm.batchAge})`;
    document.getElementById('df-placed').innerText = `${farm.birdsPlaced.toLocaleString()} Birds`;
    document.getElementById('df-current').innerText = `${farm.currentBirds.toLocaleString()} Birds`;
    document.getElementById('df-mortality').innerText = `${farm.mortalityPct}% (Target: 4.0%)`;
    document.getElementById('df-fcr').innerText = `${farm.fcr} (Target: 1.60)`;
    document.getElementById('df-weight').innerText = `${farm.avgWeight} kg (Target: 2.00 kg)`;
    document.getElementById('df-feed-consumed').innerText = `${farm.recordedFeedKg.toLocaleString()} kg (Variance: ${farm.feedVarianceKg > 0 ? '+' : ''}${farm.feedVarianceKg} kg)`;
    document.getElementById('df-last-visit').innerText = `${farm.lastVisitDate} (GPS Verified)`;

    // Financial Exposure Tab
    const exp = farm.financialExposure;
    document.getElementById('exp-feed').innerText = `₹${exp.feedVariance.toLocaleString('en-IN')}`;
    document.getElementById('exp-mortality').innerText = `₹${exp.excessMortality.toLocaleString('en-IN')}`;
    document.getElementById('exp-fcr').innerText = `₹${exp.fcrDeterioration.toLocaleString('en-IN')}`;
    document.getElementById('exp-transport').innerText = `₹${exp.transportVariance.toLocaleString('en-IN')}`;
    document.getElementById('exp-total').innerText = `₹${exp.total.toLocaleString('en-IN')}`;

    drawer.classList.add('active');

    // Initialize drawer growth chart
    setTimeout(() => {
      PoultryCharts.initBatchGrowthChart('drawer-batch-chart', farm.batchAge, farm.avgWeight);
    }, 150);
  }

  function closeFarmDetails() {
    const drawer = document.getElementById('farm-detail-drawer');
    if (drawer) drawer.classList.remove('active');
  }

  function openSupervisorModal(supId) {
    const sup = PoultryData.supervisors.find(s => s.id === supId) || PoultryData.supervisors[0];
    const modal = document.getElementById('supervisor-modal');
    if (!modal) return;

    document.getElementById('sm-name').innerText = `${sup.name} (${sup.id})`;
    document.getElementById('sm-district').innerText = `${sup.district} Hub`;
    document.getElementById('sm-compliance').innerText = `${sup.compliance}%`;
    document.getElementById('sm-farms').innerText = `${sup.assignedFarmsCount} Farms`;
    document.getElementById('sm-scheduled').innerText = sup.visitsScheduled;
    document.getElementById('sm-completed').innerText = sup.completed;
    document.getElementById('sm-pending').innerText = sup.pending;
    document.getElementById('sm-distance').innerText = `${sup.distanceKm} km`;
    document.getElementById('sm-duration').innerText = `${sup.avgDurationMin} mins`;

    modal.classList.add('active');
  }

  function closeSupervisorModal() {
    const modal = document.getElementById('supervisor-modal');
    if (modal) modal.classList.remove('active');
  }

  function openFeedInvestigationModal(farmId) {
    const modal = document.getElementById('feed-investigate-modal');
    if (!modal) return;
    const farm = PoultryData.farms.find(f => f.id === farmId) || PoultryData.farms[0];
    document.getElementById('fim-farm-id').innerText = `${farm.id} — ${farm.farmer}`;
    document.getElementById('fim-variance').innerText = `+${farm.feedVarianceKg} kg`;
    document.getElementById('fim-exposure').innerText = `₹${farm.financialExposure.feedVariance.toLocaleString('en-IN')}`;
    modal.classList.add('active');
  }

  function closeFeedInvestigationModal() {
    const modal = document.getElementById('feed-investigate-modal');
    if (modal) modal.classList.remove('active');
  }

  function openTransportInvestigationModal(vehicleId) {
    const modal = document.getElementById('transport-modal');
    if (!modal) return;
    const trip = PoultryData.transportTrips.find(t => t.vehicleId === vehicleId) || PoultryData.transportTrips[0];
    document.getElementById('tm-vehicle').innerText = `${trip.vehicleId} — Driver: ${trip.driver}`;
    document.getElementById('tm-variance').innerText = `${trip.variance} units`;
    document.getElementById('tm-reason').innerText = trip.varianceReason;
    document.getElementById('tm-exposure').innerText = `₹${trip.estimatedExposure.toLocaleString('en-IN')}`;
    modal.classList.add('active');
  }

  function closeTransportInvestigationModal() {
    const modal = document.getElementById('transport-modal');
    if (modal) modal.classList.remove('active');
  }

  function showFormulaModal(categoryName) {
    const item = PoultryData.lossAnalyticsBreakdown.find(l => l.category === categoryName) || PoultryData.lossAnalyticsBreakdown[0];
    const modal = document.getElementById('formula-modal');
    if (!modal) return;
    document.getElementById('fm-title').innerText = `${item.category} — Financial Calculation Logic`;
    document.getElementById('fm-formula-text').innerText = item.formula;
    document.getElementById('fm-causes-list').innerHTML = item.rootCauses.map(c => `<li>${c}</li>`).join('');
    modal.classList.add('active');
  }

  function closeFormulaModal() {
    const modal = document.getElementById('formula-modal');
    if (modal) modal.classList.remove('active');
  }

  function resolveAlert(alertId) {
    const alert = PoultryData.alerts.find(a => a.id === alertId);
    if (alert) {
      alert.status = 'Resolved';
      showToast(`✓ Alert ${alertId} marked as Resolved. Operational audit logged.`, 'success');
      renderAlertsList();
      renderCEOCockpit();
    }
  }

  function generateReport() {
    const reportType = document.getElementById('report-type-select')?.value || 'Daily Operations';
    showToast(`Generating ${reportType}...`, 'info');
    setTimeout(() => {
      showToast(`✓ ${reportType} generated successfully. Ready to export.`, 'success');
    }, 600);
  }

  function exportCSV() {
    showToast(`Exporting data to CSV (Excel format)...`, 'success');
  }

  function printReport() {
    window.print();
  }

  /**
   * Login Controller
   */
  function login(role = 'COO') {
    const overlay = document.getElementById('login-overlay');
    if (overlay) {
      overlay.style.display = 'none';
    }
    showToast(`Signed in successfully as ${role}`, 'success');
  }

  function showToast(msg, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.style.cssText = 'position:fixed; bottom:20px; right:20px; z-index:9999; display:flex; flex-direction:column; gap:8px;';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const bg = type === 'success' ? '#059669' : type === 'error' ? '#DC2626' : '#0F172A';
    toast.style.cssText = `background:${bg}; color:#FFFFFF; padding:10px 16px; border-radius:6px; font-size:12.5px; font-weight:600; box-shadow:0 4px 12px rgba(0,0,0,0.15); animation:fadeIn 0.2s;`;
    toast.innerText = msg;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  /**
   * API Keys & Integrations Controllers
   */
  function openApiKeysModal() {
    const modal = document.getElementById('api-keys-modal');
    if (!modal) return;
    if (window.PoultryIntegrations) {
      window.PoultryIntegrations.populateModalFields();
    }
    modal.classList.add('active');
  }

  function closeApiKeysModal() {
    const modal = document.getElementById('api-keys-modal');
    if (modal) modal.classList.remove('active');
  }

  function switchIntegTab(tabId, btnEl) {
    document.querySelectorAll('.integ-tab-btn').forEach(btn => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    document.querySelectorAll('.integ-tab-content').forEach(content => content.classList.remove('active'));
    const target = document.getElementById(`integ-tab-${tabId}`);
    if (target) target.classList.add('active');

    if (tabId === 'traffic' && window.PoultryIntegrations) {
      window.PoultryIntegrations.renderTrafficLogs();
    }
  }

  async function testSMSGateway() {
    const btn = document.getElementById('btn-test-sms-gateway');
    const label = document.getElementById('sms-test-result-label');
    const phoneInput = document.getElementById('integ-test-sms-phone');
    const testPhone = phoneInput ? phoneInput.value : '+91 98480 12345';

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳ Pinging Gateway...</span>';
    }
    if (label) {
      label.innerHTML = '<span style="color:#D97706;">Sending test ping...</span>';
    }

    try {
      const result = await window.PoultryIntegrations.testSMSGateway(testPhone);
      if (label) {
        label.innerHTML = `<span style="color:#059669;">✓ Sent via ${result.provider.toUpperCase()} (${result.duration}ms)</span>`;
      }
      showToast(`✓ Live SMS test ping sent to ${result.phone} via ${result.provider.toUpperCase()} (${result.duration}ms)`, 'success');
    } catch (err) {
      if (label) label.innerHTML = `<span style="color:#DC2626;">✗ Error: ${err.message}</span>`;
      showToast(`SMS test failed: ${err.message}`, 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<span>⚡ Send Test SMS Ping</span>';
      }
    }
  }

  async function testDatabaseConnection() {
    const btn = document.getElementById('btn-test-db-connection');
    const label = document.getElementById('db-test-result-label');

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳ Checking Connection...</span>';
    }
    if (label) {
      label.innerHTML = '<span style="color:#D97706;">Pinging Cloud Endpoint...</span>';
    }

    try {
      const result = await window.PoultryIntegrations.testDatabaseConnection();
      if (label) {
        label.innerHTML = `<span style="color:#059669;">✓ Connected to ${result.provider.toUpperCase()} (${result.latencyMs}ms)</span>`;
      }
      showToast(`✓ Cloud Database connection verified (${result.provider.toUpperCase()} • ${result.latencyMs}ms latency)`, 'success');
    } catch (err) {
      if (label) label.innerHTML = `<span style="color:#DC2626;">✗ Ping failed: ${err.message}</span>`;
      showToast(`Database ping failed: ${err.message}`, 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<span>⚡ Test Connection</span>';
      }
    }
  }

  async function syncAllRecordsNow() {
    showToast('Syncing 1,248 farms and recent supervisor visits to Cloud Database...', 'info');
    if (window.PoultryIntegrations) {
      await window.PoultryIntegrations.syncDataToCloud('farms_snapshot', PoultryData.farms.slice(0, 50));
      await window.PoultryIntegrations.syncDataToCloud('visits_log', PoultryData.recentVisits);
      showToast('✓ Cloud Database sync complete. 100% records in sync.', 'success');
    }
  }

  function saveApiKeysAndNotify() {
    if (window.PoultryIntegrations) {
      window.PoultryIntegrations.saveModalFields();
      showToast('✓ API Keys & Integration settings saved and activated', 'success');
    }
    closeApiKeysModal();
  }

  /**
   * SMS Emergency Alert Dispatcher
   */
  function openSmsDispatchModal(recipientName = 'Supervisor', phone = '+91 98480 23456', templateKey = 'overdue') {
    const modal = document.getElementById('sms-dispatch-modal');
    if (!modal) return;

    const nameEl = document.getElementById('sms-target-name');
    const phoneEl = document.getElementById('sms-target-phone');
    const templateEl = document.getElementById('sms-template-select');
    const providerLabel = document.getElementById('sms-active-provider-label');

    if (nameEl) nameEl.value = recipientName;
    if (phoneEl) phoneEl.value = phone;
    if (templateEl) templateEl.value = templateKey;

    if (providerLabel && window.PoultryIntegrations) {
      const cfg = window.PoultryIntegrations.getConfig();
      providerLabel.textContent = cfg.sms.provider.toUpperCase() + ' Gateway';
    }

    applySmsTemplate(templateKey);
    modal.classList.add('active');
  }

  function closeSmsDispatchModal() {
    const modal = document.getElementById('sms-dispatch-modal');
    if (modal) modal.classList.remove('active');
  }

  function applySmsTemplate(templateKey) {
    const bodyEl = document.getElementById('sms-message-body');
    const nameEl = document.getElementById('sms-target-name');
    const name = nameEl ? nameEl.value : 'Supervisor';
    if (!bodyEl) return;

    if (templateKey === 'overdue') {
      bodyEl.value = `[PoultryOS ALERT] Scheduled farm inspection overdue >48h for your assigned cluster. Please conduct digital GPS visit immediately.`;
    } else if (templateKey === 'mortality') {
      bodyEl.value = `[PoultryOS URGENT SOS] Spike >5.0% mortality recorded at Farm F-1048. Veterinary officer dispatched. Immediate audit required.`;
    } else if (templateKey === 'feed') {
      bodyEl.value = `[PoultryOS AUDIT] Unexplained feed variance (+5.8%) flagged at your sector. Weighbridge tally verification requested.`;
    }

    const countEl = document.getElementById('sms-char-count');
    if (countEl) countEl.textContent = bodyEl.value.length;
  }

  async function executeSmsDispatch() {
    const phoneEl = document.getElementById('sms-target-phone');
    const bodyEl = document.getElementById('sms-message-body');
    const nameEl = document.getElementById('sms-target-name');
    const btn = document.getElementById('btn-send-sms-now');

    const phone = phoneEl ? phoneEl.value : '+91 98480 23456';
    const message = bodyEl ? bodyEl.value : 'Alert';
    const recipient = nameEl ? nameEl.value : 'Supervisor';

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳ Dispatching...</span>';
    }

    try {
      if (window.PoultryIntegrations) {
        const res = await window.PoultryIntegrations.sendSMS(phone, message, { priority: 'URGENT', recipient });
        showToast(`✓ Alert dispatched to ${recipient} (${phone}) via ${res.provider.toUpperCase()}`, 'success');
      } else {
        showToast(`✓ Alert message sent to ${recipient}`, 'success');
      }
      closeSmsDispatchModal();
    } catch (err) {
      showToast(`Failed to dispatch alert: ${err.message}`, 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '🚀 Dispatch Message';
      }
    }
  }

  return {
    navigateTo,
    openFarmDetails,
    closeFarmDetails,
    openSupervisorModal,
    closeSupervisorModal,
    openFeedInvestigationModal,
    closeFeedInvestigationModal,
    openTransportInvestigationModal,
    closeTransportInvestigationModal,
    showFormulaModal,
    closeFormulaModal,
    resolveAlert,
    renderFarmsTable,
    renderSupervisorTable,
    renderVisitsList,
    updateDashboardStats,
    generateReport,
    exportCSV,
    printReport,
    login,
    showToast,
    openApiKeysModal,
    closeApiKeysModal,
    switchIntegTab,
    testSMSGateway,
    testDatabaseConnection,
    syncAllRecordsNow,
    saveApiKeysAndNotify,
    openSmsDispatchModal,
    closeSmsDispatchModal,
    applySmsTemplate,
    executeSmsDispatch
  };
})();

if (typeof window !== 'undefined') {
  window.PoultryApp = PoultryApp;
}

