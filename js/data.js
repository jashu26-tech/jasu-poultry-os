/**
 * PoultryOS - Synthetic Enterprise Data Model
 * All data generated here is 100% synthetic for demonstration purposes.
 * Does not represent any real company's actual operational or financial figures.
 */

const PoultryData = (() => {
  // District Master List (Telangana & Andhra Pradesh)
  const DISTRICTS = [
    { name: 'Warangal', state: 'Telangana', hub: 'Telangana North', lat: 17.9689, lng: 79.5941 },
    { name: 'Karimnagar', state: 'Telangana', hub: 'Telangana North', lat: 18.4386, lng: 79.1288 },
    { name: 'Nizamabad', state: 'Telangana', hub: 'Telangana North', lat: 18.6725, lng: 78.0941 },
    { name: 'Hyderabad', state: 'Telangana', hub: 'Telangana South', lat: 17.3850, lng: 78.4867 },
    { name: 'Rangareddy', state: 'Telangana', hub: 'Telangana South', lat: 17.2403, lng: 78.4294 },
    { name: 'Medchal', state: 'Telangana', hub: 'Telangana South', lat: 17.6297, lng: 78.4814 },
    { name: 'Nalgonda', state: 'Telangana', hub: 'Telangana South', lat: 17.0577, lng: 79.2684 },
    { name: 'Suryapet', state: 'Telangana', hub: 'Telangana South', lat: 17.1439, lng: 79.6239 },
    { name: 'Khammam', state: 'Telangana', hub: 'Telangana South', lat: 17.2473, lng: 80.1514 },
    { name: 'Vijayawada', state: 'Andhra Pradesh', hub: 'Andhra Coastal', lat: 16.5062, lng: 80.6480 },
    { name: 'Guntur', state: 'Andhra Pradesh', hub: 'Andhra Coastal', lat: 16.3067, lng: 80.4365 },
    { name: 'Krishna', state: 'Andhra Pradesh', hub: 'Andhra Coastal', lat: 16.1800, lng: 81.1300 },
    { name: 'Nellore', state: 'Andhra Pradesh', hub: 'Andhra Coastal', lat: 14.4426, lng: 79.9865 }
  ];

  const FIRST_NAMES = [
    'Ramesh', 'Suresh', 'Venkat', 'Nageshwar', 'Kishore', 'Anjaneyulu', 'Mallesh', 'Srinivas',
    'Chandra', 'Satyanarayana', 'Prabhakar', 'Ravinder', 'Balaraju', 'Venkateswarlu', 'Mahesh',
    'Rajendra', 'Shankar', 'Jagadeesh', 'Laxman', 'Bhaskar', 'Gopal', 'Naresh', 'Sudhakar',
    'Madhusudhan', 'Anand', 'Praveen', 'Kalyan', 'Vijay', 'Krishna', 'Mohan', 'Apparao', 'Subbarao'
  ];

  const LAST_NAMES = [
    'Kumar', 'Rao', 'Reddy', 'Goud', 'Chary', 'Varma', 'Chowdary', 'Naidu', 'Raju', 'Sharma',
    'Yadav', 'Patel', 'Swamy', 'Murthy', 'Prasad', 'Sastry', 'Babu', 'Mani', 'Venkatesh'
  ];

  const SUPERVISOR_NAMES = [
    'Ramesh Kumar', 'K. Venkat Rao', 'M. Nageshwar Reddy', 'S. Kishore Goud', 'P. Anjaneyulu',
    'V. Srinivas Chary', 'B. Chandra Mohan', 'G. Prabhakar Rao', 'T. Ravinder Reddy', 'D. Balaraju',
    'Ch. Venkateswarlu', 'A. Mahesh Varma', 'K. Rajendra Prasad', 'N. Shankar Goud', 'S. Jagadeesh Naidu',
    'M. Laxman Rao', 'P. Bhaskar Reddy', 'R. Gopal Krishna', 'V. Naresh Kumar', 'Y. Sudhakar Chowdary',
    'K. Madhusudhan Rao', 'L. Praveen Kumar', 'T. Kalyan Varma', 'G. Vijay Kumar', 'E. Krishna Murthy'
  ];

  // Seeded Random Helper for deterministic synthetic realism
  let seed = 42;
  function random() {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  }

  function randomInt(min, max) {
    return Math.floor(random() * (max - min + 1)) + min;
  }

  function randomFloat(min, max, decimals = 2) {
    const str = (random() * (max - min) + min).toFixed(decimals);
    return parseFloat(str);
  }

  function sample(array) {
    return array[Math.floor(random() * array.length)];
  }

  // Generate 126 Supervisors
  const supervisors = [];
  for (let i = 1; i <= 126; i++) {
    const name = i <= SUPERVISOR_NAMES.length ? SUPERVISOR_NAMES[i - 1] : `${sample(FIRST_NAMES)} ${sample(LAST_NAMES)}`;
    const dist = sample(DISTRICTS);
    const assignedFarms = randomInt(8, 14);
    const visitsScheduled = randomInt(10, 16);
    const completed = Math.min(visitsScheduled, randomInt(Math.floor(visitsScheduled * 0.75), visitsScheduled));
    const pending = visitsScheduled - completed;
    const distance = randomFloat(35.0, 92.5, 1);
    const compliance = parseFloat(((completed / visitsScheduled) * 100).toFixed(1));
    const risk = compliance < 80 ? 'High' : compliance < 90 ? 'Medium' : 'Low';

    supervisors.push({
      id: `SUP-${String(i).padStart(3, '0')}`,
      name,
      phone: `+91 98${randomInt(10, 99)} ${randomInt(10000, 99999)}`,
      district: dist.name,
      hub: dist.hub,
      assignedFarmsCount: assignedFarms,
      visitsScheduled,
      completed,
      pending,
      distanceKm: distance,
      compliance,
      risk,
      activeStatus: i <= 119 ? 'Active' : 'On Leave',
      avgDurationMin: randomInt(28, 55),
      lastVisitTime: `${randomInt(8, 16)}:${String(randomInt(0, 59)).padStart(2, '0')} ${randomInt(8, 11) >= 12 ? 'PM' : 'AM'}`
    });
  }

  // Generate 1,248 Synthetic Farms
  const farms = [];
  const batches = [];
  let farmCounter = 1001;

  for (let i = 0; i < 1248; i++) {
    const farmId = `F-${farmCounter + i}`;
    const dist = sample(DISTRICTS);
    const supervisor = sample(supervisors.filter(s => s.district === dist.name) || supervisors);
    const farmerName = `${sample(FIRST_NAMES)} ${sample(LAST_NAMES)}`;
    const capacity = sample([5000, 8000, 10000, 12000, 15000, 20000]);
    const birdsPlaced = capacity;
    const batchAge = randomInt(3, 41);
    
    // Benchmark physics curves
    const targetMortality = 4.0;
    // Mortality grows with age, some farms spike
    const isSpike = (farmId === 'F-1048' || random() < 0.045);
    const isFeedVariance = (farmId === 'F-0832' || random() < 0.06);
    
    const mortalityPct = isSpike ? randomFloat(4.5, 7.8) : randomFloat(2.1, 4.2);
    const deathsCumulative = Math.floor(birdsPlaced * (mortalityPct / 100));
    const currentBirds = birdsPlaced - deathsCumulative;
    
    // Standard weight vs age formula (approx Ross 308)
    const stdWeight = Math.min(2.45, parseFloat((0.045 + (batchAge * 0.052) + Math.pow(batchAge / 38, 2.1) * 0.6).toFixed(2)));
    const avgWeight = parseFloat(Math.max(0.08, stdWeight + (isSpike ? -0.15 : randomFloat(-0.06, 0.08))).toFixed(2));
    
    // FCR standard curve
    const stdFCR = parseFloat((1.18 + (batchAge / 42) * 0.44).toFixed(2));
    const fcr = parseFloat(Math.max(1.15, stdFCR + (isSpike ? 0.12 : randomFloat(-0.04, 0.07))).toFixed(2));
    
    // Feed calculation
    const expectedFeedPerBird = parseFloat((avgWeight * fcr).toFixed(2));
    const totalExpectedFeedKg = Math.round(currentBirds * expectedFeedPerBird);
    const feedVarianceKg = isFeedVariance ? (farmId === 'F-0832' ? 480 : randomInt(280, 750)) : randomInt(-90, 110);
    const totalRecordedFeedKg = totalExpectedFeedKg + feedVarianceKg;
    
    // Financial exposure calculation formulas (DEMO SYNTHETIC)
    // Feed variance exposure = Unexplained Feed Variance * ₹35/kg
    const feedExposure = Math.max(0, Math.round(Math.max(0, feedVarianceKg) * 35));
    // Excess mortality exposure = (Actual Mortality % - Target 4.0%) * Birds * ₹125/bird (estimated contribution)
    const excessMortalityBirds = Math.max(0, deathsCumulative - Math.floor(birdsPlaced * (targetMortality / 100)));
    const mortalityExposure = Math.round(excessMortalityBirds * 125);
    // FCR exposure = (Actual FCR - Target FCR 1.60) * Weight * Current Birds * ₹35/kg
    const fcrDiff = Math.max(0, fcr - 1.60);
    const fcrExposure = Math.round(fcrDiff * avgWeight * currentBirds * 0.5 * 35);
    const transportExposure = random() < 0.12 ? randomInt(1200, 6800) : 0;
    const totalExposure = feedExposure + mortalityExposure + fcrExposure + transportExposure;

    // Risk categorization
    let risk = 'Low';
    let status = 'Healthy';
    if (farmId === 'F-1048' || mortalityPct >= 5.0 || totalExposure > 100000) {
      risk = 'Critical';
      status = 'Critical Alert';
    } else if (farmId === 'F-0832' || mortalityPct >= 4.0 || fcr >= 1.68 || totalExposure > 30000) {
      risk = 'High';
      status = 'Needs Attention';
    } else if (fcr >= 1.63 || feedVarianceKg > 150) {
      risk = 'Medium';
      status = 'Monitoring';
    }

    // Jitter coordinates for realistic farm cluster mapping
    const jitterLat = dist.lat + randomFloat(-0.25, 0.25, 5);
    const jitterLng = dist.lng + randomFloat(-0.25, 0.25, 5);

    const farmObj = {
      id: farmId,
      farmer: farmerName,
      farmerPhone: `+91 94${randomInt(10, 99)} ${randomInt(10000, 99999)}`,
      district: dist.name,
      hub: dist.hub,
      village: `${sample(['Kothapet', 'Maddur', 'Ramannapet', 'Choutuppal', 'Ghanpur', 'Jangaon', 'Alair', 'Bhuvanagiri', 'Kodad', 'Huzurnagar', 'Miryalaguda', 'Nandigama', 'Tenali', 'Mangalagiri', 'Gudivada', 'Kovur'])} Village`,
      supervisorId: supervisor.id,
      supervisor: supervisor.name,
      supervisorPhone: supervisor.phone,
      capacity,
      birdsPlaced,
      currentBirds,
      batchAge,
      batchId: `B-${dist.name.substring(0, 3).toUpperCase()}-${farmCounter + i}`,
      mortalityPct,
      targetMortality: 4.0,
      deathsCumulative,
      avgWeight,
      targetWeight: 2.00,
      fcr,
      targetFCR: 1.60,
      feedConversionCost: Math.round(fcr * 35 * 1.5),
      expectedFeedKg: totalExpectedFeedKg,
      recordedFeedKg: totalRecordedFeedKg,
      feedVarianceKg,
      feedStockSiloBags: randomInt(35, 140),
      waterPh: randomFloat(6.8, 7.4, 1),
      shedTempC: randomInt(27, 34),
      humidityPct: randomInt(55, 78),
      lastVisitDate: `Today, ${randomInt(8, 14)}:${String(randomInt(0, 59)).padStart(2, '0')} AM`,
      lastVisitDaysAgo: randomInt(0, 3),
      risk,
      status,
      lat: jitterLat,
      lng: jitterLng,
      financialExposure: {
        feedVariance: feedExposure,
        excessMortality: mortalityExposure,
        fcrDeterioration: fcrExposure,
        transportVariance: transportExposure,
        total: totalExposure
      },
      currentAlert: farmId === 'F-1048'
        ? 'Mortality increased 2.4% in the last 24 hours (High Heat Index)'
        : farmId === 'F-0832'
        ? 'Unexplained feed variance of +480 kg detected against standard curve'
        : risk === 'Critical'
        ? 'Excess mortality spike over daily threshold'
        : risk === 'High'
        ? 'FCR deviation above benchmark'
        : 'All operational parameters within standard limits'
    };

    farms.push(farmObj);

    // Generate matching batch record
    const placementDate = new Date();
    placementDate.setDate(placementDate.getDate() - batchAge);
    const harvestDate = new Date(placementDate);
    harvestDate.setDate(harvestDate.getDate() + 40);

    batches.push({
      batchId: farmObj.batchId,
      farmId: farmObj.id,
      farmer: farmObj.farmer,
      district: farmObj.district,
      hub: farmObj.hub,
      supervisor: farmObj.supervisor,
      placementDate: placementDate.toISOString().split('T')[0],
      expectedHarvest: harvestDate.toISOString().split('T')[0],
      birdsPlaced: farmObj.birdsPlaced,
      currentBirds: farmObj.currentBirds,
      age: farmObj.batchAge,
      weight: farmObj.avgWeight,
      mortalityPct: farmObj.mortalityPct,
      fcr: farmObj.fcr,
      feedConsumedKg: farmObj.recordedFeedKg,
      status: farmObj.batchAge >= 38 ? 'Ready for Harvest' : farmObj.batchAge >= 25 ? 'Finisher Stage' : farmObj.batchAge >= 11 ? 'Grower Stage' : 'Brooding/Starter',
      risk: farmObj.risk,
      hatcheryOrigin: sample(['Apex Hatcheries Warangal', 'Deccan Breeders Medchal', 'Coastal Day-Old Chicks Guntur', 'Royal Hatcheries Nizamabad']),
      breed: sample(['Cobb 500', 'Ross 308', 'Hubbard Classic']),
      vaccinationStatus: farmObj.batchAge >= 21 ? 'Complete (ND+IB+IBD)' : farmObj.batchAge >= 14 ? 'IBD 2nd Booster Complete' : 'ND Lasota Complete'
    });
  }

  // Generate Feed Reconciliation Ledger (Top 28 highlighted farms)
  const feedReconciliations = farms.slice(0, 28).map(f => ({
    farmId: f.id,
    farmer: f.farmer,
    district: f.district,
    feedIssuedKg: f.recordedFeedKg + randomInt(400, 1200),
    expectedConsumptionKg: f.expectedFeedKg,
    actualConsumptionKg: f.recordedFeedKg,
    closingStockKg: randomInt(600, 1800),
    varianceKg: f.feedVarianceKg,
    costPerKg: 35,
    estimatedExposure: f.financialExposure.feedVariance,
    status: f.feedVarianceKg > 250 ? 'Investigate' : f.feedVarianceKg > 100 ? 'Under Review' : 'Reconciled',
    lastAuditDate: '11 Aug 2026',
    dispatchOrigin: 'Central Feed Mill Jadcherla (Unit-2)'
  }));

  // Logistics & Transport Trips
  const transportTrips = [
    {
      vehicleId: 'AP-16-TX-4921',
      driver: 'K. Yadaiah',
      phone: '+91 98480 23114',
      origin: 'Hatchery Unit 3 (Warangal)',
      destination: 'Farm F-1048 (Nalgonda)',
      type: 'Day Old Chicks',
      birdsLoaded: 12500,
      birdsReceived: 12380,
      variance: -120,
      varianceReason: 'Transit Heat Mortality (42°C ambient temp)',
      transitMortalityPct: 0.96,
      estimatedExposure: 15000,
      departureTime: '04:30 AM',
      eta: '08:45 AM (Delivered)',
      status: 'Exception Investigating',
      gpsStatus: 'Verified Trail',
      route: 'Warangal → Jangaon → Suryapet → Nalgonda'
    },
    {
      vehicleId: 'TS-08-UB-8832',
      driver: 'M. Sreenu',
      phone: '+91 97011 44521',
      origin: 'Apex Feed Mill Jadcherla',
      destination: 'Farm F-0832 (Rangareddy)',
      type: 'Broiler Finisher Pellets',
      birdsLoaded: 0,
      birdsReceived: 0,
      feedBagsLoaded: 180, // 9000 kg
      feedBagsReceived: 172, // 8600 kg
      variance: -8, // 400 kg
      varianceReason: 'Weighbridge Discrepancy / Bag Count Mismatch',
      estimatedExposure: 14000,
      departureTime: '06:00 AM',
      eta: '09:30 AM (Delivered)',
      status: 'Exception Investigating',
      gpsStatus: 'Verified Trail',
      route: 'Jadcherla → Shadnagar → Shamshabad'
    },
    {
      vehicleId: 'TS-07-ZA-1044',
      driver: 'G. Bixapathi',
      phone: '+91 99890 12876',
      origin: 'Farm F-1002 (Medchal)',
      destination: 'Central Processing Plant Hyderabad',
      type: 'Live Broiler Birds (Harvest Lift)',
      birdsLoaded: 4200,
      birdsReceived: 4168,
      variance: -32,
      varianceReason: 'Transit Weight Loss / Crate Count Tally',
      transitMortalityPct: 0.76,
      estimatedExposure: 9400,
      departureTime: '02:00 AM',
      eta: '05:15 AM (Delivered)',
      status: 'Exception Logged',
      gpsStatus: 'Verified Trail',
      route: 'Medchal → ORR → Gundlapochampally'
    },
    {
      vehicleId: 'AP-39-TC-6612',
      driver: 'V. Ramanjaneyulu',
      phone: '+91 94401 55672',
      origin: 'Coastal Feed Mill Guntur',
      destination: 'Farm F-1120 (Krishna)',
      type: 'Broiler Starter Crumbles',
      feedBagsLoaded: 120,
      feedBagsReceived: 120,
      variance: 0,
      varianceReason: 'None',
      estimatedExposure: 0,
      departureTime: '07:30 AM',
      eta: '11:00 AM (In Transit)',
      status: 'On Schedule',
      gpsStatus: 'Live Tracking Active',
      route: 'Guntur → Vijayawada → Gudivada'
    },
    {
      vehicleId: 'TS-09-VB-3390',
      driver: 'Ch. Satish',
      phone: '+91 98665 99012',
      origin: 'Hatchery Unit 1 (Hyderabad)',
      destination: 'Farm F-1088 (Warangal)',
      type: 'Day Old Chicks',
      birdsLoaded: 10000,
      birdsReceived: 9980,
      variance: -20,
      varianceReason: 'Normal Hatchery Rejection / Cull in Transit',
      transitMortalityPct: 0.20,
      estimatedExposure: 2500,
      departureTime: '05:00 AM',
      eta: '09:15 AM (Delivered)',
      status: 'Closed',
      gpsStatus: 'Verified Trail',
      route: 'Ghatkesar → Bhongir → Jangaon → Warangal'
    },
    {
      vehicleId: 'TS-03-FA-7721',
      driver: 'P. Narsing Rao',
      phone: '+91 99480 33412',
      origin: 'Deccan Feed Mill Karimnagar',
      destination: 'Farm F-1015 (Nizamabad)',
      type: 'Broiler Finisher Feed',
      feedBagsLoaded: 200,
      feedBagsReceived: 198,
      variance: -2,
      varianceReason: 'Torn Bag Spillage during Unloading',
      estimatedExposure: 3500,
      departureTime: '08:00 AM',
      eta: '01:30 PM (In Transit)',
      status: 'On Schedule',
      gpsStatus: 'Live Tracking Active',
      route: 'Karimnagar → Jagtial → Armoor → Nizamabad'
    }
  ];

  // Centralized Alerts Pool
  const alerts = [
    {
      id: 'ALT-9041',
      severity: 'Critical',
      category: 'Mortality',
      farmId: 'F-1048',
      farmer: 'Balaraju Varma',
      district: 'Nalgonda',
      title: 'Mortality spiked +2.4% in the last 24 hours',
      details: 'Recorded 148 bird deaths today (cumulative 6.2% vs target 4.0%). High ambient shed temperature (34°C).',
      estimatedExposure: 182000,
      assignedTo: 'Ramesh Kumar (Supervisor)',
      manager: 'Dr. Ashok Varma (Vet Head)',
      time: '18 mins ago',
      status: 'Action Required',
      workflowSteps: ['Alert Fired', 'Supervisor Notified', 'Veterinary Visit Dispatched', 'Awaiting Post-Mortem Log']
    },
    {
      id: 'ALT-9042',
      severity: 'Critical',
      category: 'Feed',
      farmId: 'F-0832',
      farmer: 'Mahesh Goud',
      district: 'Rangareddy',
      title: 'Unexplained feed variance of +480 kg detected',
      details: 'Recorded consumption of 8,720 kg against standard breed expectation of 8,240 kg (+5.8% variance).',
      estimatedExposure: 16800,
      assignedTo: 'M. Nageshwar Reddy (Supervisor)',
      manager: 'Sunil Rao (Feed Logistics Head)',
      time: '42 mins ago',
      status: 'Investigating',
      workflowSteps: ['Discrepancy Detected', 'Silo Weighing Flagged', 'Weighbridge Audit In Progress']
    },
    {
      id: 'ALT-9043',
      severity: 'High',
      category: 'Supervisor',
      farmId: 'F-0921',
      farmer: 'K. Krishna Murthy',
      district: 'Warangal',
      title: 'Supervisor scheduled farm visit overdue by 4.5 hours',
      details: 'Scheduled physical visit at 10:00 AM. Geofence timestamp has not triggered for 48 hours.',
      estimatedExposure: 8500,
      assignedTo: 'T. Ravinder Reddy (Supervisor)',
      manager: 'K. Anand (Area Manager)',
      time: '1 hour ago',
      status: 'Assigned',
      workflowSteps: ['Visit Overdue Flag', 'Supervisor SMS Ping Sent', 'Area Manager Escalation']
    },
    {
      id: 'ALT-9044',
      severity: 'High',
      category: 'FCR',
      farmId: 'F-1012',
      farmer: 'Venkat Reddy',
      district: 'Karimnagar',
      title: 'FCR deteriorated to 1.76 at Day 34 (Target 1.60)',
      details: 'Batch FCR is 0.16 above standard curve. Feed conversion cost escalated to ₹94.50/kg.',
      estimatedExposure: 78000,
      assignedTo: 'S. Kishore Goud (Supervisor)',
      manager: 'Dr. Ashok Varma (Vet Head)',
      time: '2 hours ago',
      status: 'Investigating',
      workflowSteps: ['FCR Curve Deviation Flag', 'Water Line Check Requested']
    },
    {
      id: 'ALT-9045',
      severity: 'Medium',
      category: 'Transport',
      farmId: 'TR-104',
      farmer: 'Trip: Live Bird Lift',
      district: 'Medchal → Hyd',
      title: 'Delivery quantity variance of 32 live birds',
      details: 'Loaded 4,200 birds at Farm F-1002, processing plant weighed 4,168 birds (-0.76%).',
      estimatedExposure: 9400,
      assignedTo: 'G. Bixapathi (Driver)',
      manager: 'P. Mohan (Logistics Head)',
      time: '3 hours ago',
      status: 'Investigating',
      workflowSteps: ['Weight Ticket Discrepancy', 'Crate Tally Audit']
    },
    {
      id: 'ALT-9046',
      severity: 'Medium',
      category: 'Health',
      farmId: 'F-1065',
      farmer: 'Anjaneyulu Naidu',
      district: 'Suryapet',
      title: 'IBD booster vaccination log missing at Day 14',
      details: 'Digital vaccination record overdue by 24 hours. Cold chain verification required.',
      estimatedExposure: 45000,
      assignedTo: 'V. Srinivas Chary (Supervisor)',
      manager: 'Dr. Ashok Varma (Vet Head)',
      time: '5 hours ago',
      status: 'Assigned',
      workflowSteps: ['Vaccine Overdue Trigger', 'Vaccinator Dispatched']
    },
    {
      id: 'ALT-9047',
      severity: 'Low',
      category: 'Data Quality',
      farmId: 'F-1102',
      farmer: 'Chandra Shekar',
      district: 'Khammam',
      title: 'Water pH reading entered as 8.9 (Unlikely outlier)',
      details: 'Previous reading was 7.2. Suspected entry error or sensor calibration failure.',
      estimatedExposure: 2400,
      assignedTo: 'B. Chandra Mohan (Supervisor)',
      manager: 'K. Anand (Area Manager)',
      time: '6 hours ago',
      status: 'Open',
      workflowSteps: ['Sensor Outlier Flag', 'Re-measurement Requested']
    }
  ];

  // Loss Analytics Breakdown Formula Repository
  const lossAnalyticsBreakdown = [
    {
      category: 'Excess Mortality',
      problem: 'Mortality Spike above 4.0% Standard Benchmark',
      exposure: 1680000, // ₹16.8L
      pctOfTotal: 34.6,
      trend: '↓ 3.2% vs last month',
      trendType: 'positive',
      status: 'Action Required',
      correctedAmount: 920000,
      farmsImpacted: 84,
      formula: 'Excess Mortality Birds = (Actual Mortality % - 4.0% Target) × Birds Placed\nEstimated Exposure = Excess Mortality Birds × Estimated Contribution Value (₹125/bird)',
      rootCauses: ['High summer heat stress in non-EC sheds', 'Respiratory infection in Warangal cluster', 'Brooding temperature drop in early days']
    },
    {
      category: 'Feed Variance',
      problem: 'Unexplained Feed Consumption vs Ross/Cobb Standard Curve',
      exposure: 1420000, // ₹14.2L
      pctOfTotal: 29.2,
      trend: '↓ 8.1% vs last month',
      trendType: 'positive',
      status: 'Investigating',
      correctedAmount: 1140000,
      farmsImpacted: 62,
      formula: 'Feed Variance kg = Recorded Silo Feed Consumed - Expected Breed Curve Feed\nEstimated Exposure = Unexplained Variance kg × Verified Feed Production Cost (₹35/kg)',
      rootCauses: ['Feeder spillage and improper pan adjustment', 'Bag moisture loss in transit', 'Weighbridge calibration variance']
    },
    {
      category: 'FCR Deterioration',
      problem: 'Feed Conversion Ratio Deviation >1.60 Target',
      exposure: 970000, // ₹9.7L
      pctOfTotal: 20.0,
      trend: '→ Flat (±0.4%)',
      trendType: 'neutral',
      status: 'Monitoring',
      correctedAmount: 480000,
      farmsImpacted: 112,
      formula: 'FCR Exposure = (Actual FCR - 1.60 Target) × Average Bird Weight × Active Birds × Verified Feed Cost/kg (₹35/kg)',
      rootCauses: ['Water acidification issues', 'Sub-optimal pellet durability index (PDI)', 'Ventilation airflow deficit during finisher stage']
    },
    {
      category: 'Transport & Logistics Variance',
      problem: 'Delivery Quantity & Live Lift Transit Shrinkage',
      exposure: 340000, // ₹3.4L
      pctOfTotal: 7.0,
      trend: '↓ 14.5% vs last month',
      trendType: 'positive',
      status: 'Improving',
      correctedAmount: 180000,
      farmsImpacted: 18,
      formula: 'Transport Exposure = (Birds Loaded - Birds Received at Plant/Farm) × Bird Value (₹110/kg × Avg Weight)',
      rootCauses: ['Crate stacking ventilation block', 'Transit heat index during daytime movement', 'Weighbridge tare weight differences']
    },
    {
      category: 'Data Quality & Discrepancies',
      problem: 'Late Manual Farm Entries & Inconsistent Silo Readings',
      exposure: 240000, // ₹2.4L
      pctOfTotal: 4.9,
      trend: '→ Monitoring',
      trendType: 'neutral',
      status: 'Investigating',
      correctedAmount: 80000,
      farmsImpacted: 45,
      formula: 'Data Discrepancy Exposure = Estimated Planning Buffer & Safety Stock Margin Cost from Delayed Reporting',
      rootCauses: ['Paper-based delay in field submission', 'Incorrect closing bag tally on manual sheets']
    },
    {
      category: 'Supervisor Inefficiency',
      problem: 'Missed & Overdue Geofenced Farm Inspections',
      exposure: 210000, // ₹2.1L
      pctOfTotal: 4.3,
      trend: '↓ 18.2% vs last month',
      trendType: 'positive',
      status: 'Improving',
      correctedAmount: 50000,
      farmsImpacted: 26,
      formula: 'Supervisor Exposure = Delayed Disease Intervention Cost on Unvisited Farms Overdue >48h',
      rootCauses: ['Clustered route scheduling inefficiencies', 'Delayed alert escalation from field to veterinary staff']
    }
  ];

  // Helper formatter for Indian Rupee format
  function formatINR(amount, format = 'lakh') {
    if (format === 'lakh') {
      if (amount >= 10000000) {
        return `₹${(amount / 10000000).toFixed(2)} Cr`;
      } else if (amount >= 100000) {
        return `₹${(amount / 100000).toFixed(1)} Lakh`;
      } else if (amount >= 1000) {
        return `₹${(amount / 1000).toFixed(1)} K`;
      }
      return `₹${amount.toLocaleString('en-IN')}`;
    }
    return `₹${Math.round(amount).toLocaleString('en-IN')}`;
  }

  // Real-time Visit Submissions Log
  const recentVisits = [
    {
      visitId: 'VST-20260811-0941',
      farmId: 'F-1001',
      farmer: 'Ramesh Kumar',
      supervisorId: 'SUP-001',
      supervisor: 'Ramesh Kumar',
      district: 'Warangal',
      timestamp: 'Today 10:45 AM',
      gpsVerified: true,
      timestampVerified: true,
      photoVerified: true,
      birdCount: 11840,
      todayDeaths: 12,
      feedBagsLeft: 84,
      waterPh: 7.1,
      tempC: 30.5,
      humidityPct: 62,
      vaccineGiven: 'ND Lasota Booster (Verified)',
      remarks: 'Flock activity vigorous, feed pan height adjusted, litter dry.'
    },
    {
      visitId: 'VST-20260811-0940',
      farmId: 'F-1014',
      farmer: 'Suresh Reddy',
      supervisorId: 'SUP-003',
      supervisor: 'M. Nageshwar Reddy',
      district: 'Rangareddy',
      timestamp: 'Today 09:30 AM',
      gpsVerified: true,
      timestampVerified: true,
      photoVerified: true,
      birdCount: 9780,
      todayDeaths: 8,
      feedBagsLeft: 52,
      waterPh: 7.2,
      tempC: 29.8,
      humidityPct: 65,
      vaccineGiven: 'None scheduled',
      remarks: 'Water lines flushed with chlorine sanitizer. Flock uniform.'
    }
  ];

  return {
    DISTRICTS,
    supervisors,
    farms,
    batches,
    feedReconciliations,
    transportTrips,
    alerts,
    lossAnalyticsBreakdown,
    recentVisits,
    formatINR,
    // Executive Metrics
    stats: {
      activeFarms: 1248,
      birdsUnderManagement: 12400000, // 12.4M
      activeBatches: 842,
      supervisorsTotal: 126,
      supervisorsActiveToday: 119,
      visitsScheduledToday: 1540,
      visitsCompletedToday: 1392,
      supervisorCompliance: 90.4,
      mortalityCurrent: 4.8,
      mortalityTarget: 4.0,
      fcrCurrent: 1.68,
      fcrTarget: 1.60,
      avgWeightKg: 1.94,
      targetWeightKg: 2.00,
      feedConversionCostPerKg: 88.50,
      totalEstimatedExposure: 4860000, // ₹48.6 Lakh
      exposureRecovered: 2850000, // ₹28.5 Lakh
      exposureOpen: 2010000, // ₹20.1 Lakh
      exposureTrendPct: -12.4, // ↓ 12.4% vs prev month
      activeVehicles: 48,
      vehiclesInTransit: 32,
      birdsInTransit: 142000,
      deliveryExceptions: 4,
      transportMortalityPct: 0.22
    }
  };
})();

// Export globally for browser scripts
if (typeof window !== 'undefined') {
  window.PoultryData = PoultryData;
}
