import 'package:flutter/material.dart';
import 'package:intl/intl.dart';

void main() {
  runApp(const PoultryOSApp());
}

class PoultryOSApp extends StatelessWidget {
  const PoultryOSApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'PoultryOS — Poultry Operations & Intelligence Platform',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        fontFamily: 'Roboto',
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF0F172A),
          primary: const Color(0xFF0F172A),
          secondary: const Color(0xFF2563EB),
          surface: const Color(0xFFFFFFFF),
          background: const Color(0xFFF8FAFC),
        ),
        scaffoldBackgroundColor: const Color(0xFFF8FAFC),
        cardTheme: CardTheme(
          color: Colors.white,
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(8),
            side: const BorderSide(color: Color(0xFFE2E8F0)),
          ),
        ),
      ),
      home: const MainDashboardScreen(),
    );
  }
}

/* ==========================================================================
   STATE MANAGEMENT & DATA REPOSITORY
   ========================================================================== */

class FarmModel {
  final String id;
  final String farmer;
  final String district;
  final String supervisor;
  final int capacity;
  final int birdsPlaced;
  int currentBirds;
  final int batchAge;
  final String batchId;
  double mortalityPct;
  final double fcr;
  final double avgWeight;
  int recordedFeedKg;
  int expectedFeedKg;
  int feedVarianceKg;
  int siloBags;
  double waterPh;
  double tempC;
  int humidityPct;
  String lastVisit;
  final String risk;
  final String status;
  final double totalExposure;
  final String currentAlert;

  FarmModel({
    required this.id,
    required this.farmer,
    required this.district,
    required this.supervisor,
    required this.capacity,
    required this.birdsPlaced,
    required this.currentBirds,
    required this.batchAge,
    required this.batchId,
    required this.mortalityPct,
    required this.fcr,
    required this.avgWeight,
    required this.recordedFeedKg,
    required this.expectedFeedKg,
    required this.feedVarianceKg,
    required this.siloBags,
    required this.waterPh,
    required this.tempC,
    required this.humidityPct,
    required this.lastVisit,
    required this.risk,
    required this.status,
    required this.totalExposure,
    required this.currentAlert,
  });
}

class AlertModel {
  final String id;
  final String severity;
  final String category;
  final String farmId;
  final String title;
  final String details;
  final double exposure;
  final String assignedTo;
  String status;

  AlertModel({
    required this.id,
    required this.severity,
    required this.category,
    required this.farmId,
    required this.title,
    required this.details,
    required this.exposure,
    required this.assignedTo,
    required this.status,
  });
}

class MainDashboardScreen extends StatefulWidget {
  const MainDashboardScreen({super.key});

  @override
  State<MainDashboardScreen> createState() => _MainDashboardScreenState();
}

class _MainDashboardScreenState extends State<MainDashboardScreen> {
  int _selectedNavIndex = 0;
  String _selectedDistrict = 'All';

  // Sample Synthetic Farms
  late List<FarmModel> _farms;
  late List<AlertModel> _alerts;

  final currencyFormat = NumberFormat.currency(locale: 'en_IN', symbol: '₹', decimalDigits: 0);

  @override
  void initState() {
    super.initState();
    _initSyntheticData();
  }

  void _initSyntheticData() {
    _farms = [
      FarmModel(
        id: 'F-1048',
        farmer: 'Balaraju Varma',
        district: 'Nalgonda',
        supervisor: 'Ramesh Kumar',
        capacity: 12000,
        birdsPlaced: 12000,
        currentBirds: 11256,
        batchAge: 32,
        batchId: 'B-NAL-1048',
        mortalityPct: 6.2,
        fcr: 1.72,
        avgWeight: 1.84,
        recordedFeedKg: 14200,
        expectedFeedKg: 13600,
        feedVarianceKg: 600,
        siloBags: 45,
        waterPh: 7.1,
        tempC: 34.0,
        humidityPct: 68,
        lastVisit: 'Today, 10:45 AM',
        risk: 'Critical',
        status: 'Critical Alert',
        totalExposure: 182000,
        currentAlert: 'Mortality spiked +2.4% in 24 hours (Heat stress 34°C)',
      ),
      FarmModel(
        id: 'F-0832',
        farmer: 'Mahesh Goud',
        district: 'Rangareddy',
        supervisor: 'M. Nageshwar Reddy',
        capacity: 10000,
        birdsPlaced: 10000,
        currentBirds: 9620,
        batchAge: 26,
        batchId: 'B-RAN-0832',
        mortalityPct: 3.8,
        fcr: 1.66,
        avgWeight: 1.48,
        recordedFeedKg: 8720,
        expectedFeedKg: 8240,
        feedVarianceKg: 480,
        siloBags: 64,
        waterPh: 7.2,
        tempC: 30.2,
        humidityPct: 62,
        lastVisit: 'Today, 09:30 AM',
        risk: 'High',
        status: 'Needs Attention',
        totalExposure: 16800,
        currentAlert: 'Unexplained feed variance of +480 kg detected',
      ),
      FarmModel(
        id: 'F-1001',
        farmer: 'Ramesh Kumar',
        district: 'Warangal',
        supervisor: 'Ramesh Kumar',
        capacity: 15000,
        birdsPlaced: 15000,
        currentBirds: 14550,
        batchAge: 28,
        batchId: 'B-WAR-1001',
        mortalityPct: 3.0,
        fcr: 1.58,
        avgWeight: 1.62,
        recordedFeedKg: 12400,
        expectedFeedKg: 12420,
        feedVarianceKg: -20,
        siloBags: 110,
        waterPh: 7.0,
        tempC: 28.5,
        humidityPct: 58,
        lastVisit: 'Today, 11:15 AM',
        risk: 'Low',
        status: 'Healthy',
        totalExposure: 0,
        currentAlert: 'All parameters optimal',
      ),
      FarmModel(
        id: 'F-1014',
        farmer: 'Suresh Reddy',
        district: 'Rangareddy',
        supervisor: 'M. Nageshwar Reddy',
        capacity: 10000,
        birdsPlaced: 10000,
        currentBirds: 9780,
        batchAge: 21,
        batchId: 'B-RAN-1014',
        mortalityPct: 2.2,
        fcr: 1.45,
        avgWeight: 1.05,
        recordedFeedKg: 6200,
        expectedFeedKg: 6180,
        feedVarianceKg: 20,
        siloBags: 82,
        waterPh: 7.1,
        tempC: 29.0,
        humidityPct: 60,
        lastVisit: 'Today, 08:45 AM',
        risk: 'Low',
        status: 'Healthy',
        totalExposure: 0,
        currentAlert: 'All parameters optimal',
      ),
      FarmModel(
        id: 'F-1022',
        farmer: 'Venkat Rao',
        district: 'Karimnagar',
        supervisor: 'S. Kishore Goud',
        capacity: 8000,
        birdsPlaced: 8000,
        currentBirds: 7640,
        batchAge: 35,
        batchId: 'B-KAR-1022',
        mortalityPct: 4.5,
        fcr: 1.74,
        avgWeight: 1.95,
        recordedFeedKg: 11200,
        expectedFeedKg: 10800,
        feedVarianceKg: 400,
        siloBags: 30,
        waterPh: 7.3,
        tempC: 31.5,
        humidityPct: 65,
        lastVisit: 'Yesterday',
        risk: 'High',
        status: 'Needs Attention',
        totalExposure: 32000,
        currentAlert: 'FCR deviation above benchmark',
      ),
    ];

    _alerts = [
      AlertModel(
        id: 'ALT-9041',
        severity: 'Critical',
        category: 'Mortality',
        farmId: 'F-1048',
        title: 'Mortality spiked +2.4% in 24 hours',
        details: 'Recorded 148 deaths today. Ambient shed temperature 34°C.',
        exposure: 182000,
        assignedTo: 'Ramesh Kumar (Supervisor)',
        status: 'Action Required',
      ),
      AlertModel(
        id: 'ALT-9042',
        severity: 'Critical',
        category: 'Feed',
        farmId: 'F-0832',
        title: 'Unexplained feed variance +480 kg',
        details: 'Recorded 8,720 kg vs expected 8,240 kg (+5.8% variance).',
        exposure: 16800,
        assignedTo: 'M. Nageshwar Reddy (Supervisor)',
        status: 'Investigating',
      ),
      AlertModel(
        id: 'ALT-9043',
        severity: 'High',
        category: 'Supervisor',
        farmId: 'F-0921',
        title: 'Supervisor inspection overdue by 4.5h',
        details: 'Scheduled physical visit at 10:00 AM not triggered.',
        exposure: 8500,
        assignedTo: 'T. Ravinder Reddy (Supervisor)',
        status: 'Assigned',
      ),
    ];
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Row(
        children: [
          // Sidebar Navigation
          _buildSidebar(),

          // Main Content
          Expanded(
            child: Column(
              children: [
                _buildTopbar(),
                _buildWatermarkBanner(),
                Expanded(
                  child: SingleChildScrollView(
                    padding: const EdgeInsets.all(24.0),
                    child: _buildCurrentView(),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildWatermarkBanner() {
    return Container(
      color: const Color(0xFF1E293B),
      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 6),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                decoration: BoxDecoration(
                  color: const Color(0xFFDC2626),
                  borderRadius: BorderRadius.circular(3),
                ),
                child: const Text('DEMO DATA', style: TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.bold)),
              ),
              const SizedBox(width: 8),
              const Text(
                'SYNTHETIC OPERATIONAL DATA — Approximations for enterprise simulation.',
                style: TextStyle(color: Color(0xFFE2E8F0), fontSize: 11),
              ),
            ],
          ),
          const Text('Currency: INR (₹) | Mode: Enterprise Live', style: TextStyle(color: Color(0xFF94A3B8), fontSize: 11)),
        ],
      ),
    );
  }

  Widget _buildSidebar() {
    return Container(
      width: 240,
      color: const Color(0xFF0F172A),
      child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(20.0),
            child: Row(
              children: [
                Container(
                  width: 32,
                  height: 32,
                  decoration: BoxDecoration(
                    color: const Color(0xFF2563EB),
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: const Center(
                    child: Text('P', style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 18)),
                  ),
                ),
                const SizedBox(width: 10),
                const Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('PoultryOS', style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 16)),
                    Text('Operations Platform', style: TextStyle(color: Color(0xFF94A3B8), fontSize: 10)),
                  ],
                ),
              ],
            ),
          ),
          const Divider(color: Color(0xFF1E293B), height: 1),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.symmetric(vertical: 10, horizontal: 8),
              children: [
                _navTile(0, 'Dashboard', Icons.dashboard_outlined),
                _navTile(1, 'Farms (1,248)', Icons.home_work_outlined),
                _navTile(2, 'Batches (842)', Icons.inventory_2_outlined),
                _navTile(3, 'Supervisors (126)', Icons.people_outline),
                _navTile(4, 'Farm Visits Log', Icons.verified_outlined),
                _navTile(5, 'Feed Reconciliation', Icons.grain_outlined),
                _navTile(6, 'Health & Mortality', Icons.favorite_border),
                _navTile(7, 'Transport & Logistics', Icons.local_shipping_outlined),
                _navTile(8, 'Alerts Center', Icons.warning_amber_outlined, badgeCount: '3'),
                _navTile(9, 'Loss Analytics', Icons.trending_down, badgeCount: '₹48.6L'),
                _navTile(10, 'CEO Cockpit', Icons.assessment_outlined),
                _navTile(11, 'Data Privacy & RBAC', Icons.lock_outline),
              ],
            ),
          ),
          Container(
            padding: const EdgeInsets.all(16),
            color: const Color(0xFF0A0F1D),
            child: const Row(
              children: [
                CircleAvatar(backgroundColor: Color(0xFF334155), child: Text('RV', style: TextStyle(color: Colors.white, fontSize: 12))),
                SizedBox(width: 10),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Rajesh Varma', style: TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.bold)),
                    Text('Chief Operating Officer', style: TextStyle(color: Color(0xFF94A3B8), fontSize: 10)),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _navTile(int index, String title, IconData icon, {String? badgeCount}) {
    final isSelected = _selectedNavIndex == index;
    return ListTile(
      dense: true,
      selected: isSelected,
      selectedTileColor: const Color(0xFF1E293B),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(6)),
      leading: Icon(icon, color: isSelected ? Colors.white : const Color(0xFF94A3B8), size: 18),
      title: Text(
        title,
        style: TextStyle(
          color: isSelected ? Colors.white : const Color(0xFF94A3B8),
          fontSize: 13,
          fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
        ),
      ),
      trailing: badgeCount != null
          ? Container(
              padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
              decoration: BoxDecoration(
                color: const Color(0xFFDC2626),
                borderRadius: BorderRadius.circular(10),
              ),
              child: Text(badgeCount, style: const TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.bold)),
            )
          : null,
      onTap: () {
        setState(() {
          _selectedNavIndex = index;
        });
      },
    );
  }

  Widget _buildTopbar() {
    return Container(
      height: 60,
      padding: const EdgeInsets.symmetric(horizontal: 24),
      decoration: const BoxDecoration(
        color: Colors.white,
        border: Border(bottom: BorderSide(color: Color(0xFFE2E8F0))),
      ),
      child: Row(
        children: [
          const Text('Apex Agro Industries Ltd (Poultry Division)', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
          const SizedBox(width: 16),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
            decoration: BoxDecoration(
              color: const Color(0xFFF1F5F9),
              borderRadius: BorderRadius.circular(6),
              border: Border.all(color: const Color(0xFFCBD5E1)),
            ),
            child: DropdownButtonHideUnderline(
              child: DropdownButton<String>(
                value: _selectedDistrict,
                isDense: true,
                style: const TextStyle(color: Color(0xFF0F172A), fontSize: 12, fontWeight: FontWeight.w600),
                items: const [
                  DropdownMenuItem(value: 'All', child: Text('All Regions (Telangana & AP)')),
                  DropdownMenuItem(value: 'Warangal', child: Text('Warangal Hub')),
                  DropdownMenuItem(value: 'Nalgonda', child: Text('Nalgonda Hub')),
                  DropdownMenuItem(value: 'Rangareddy', child: Text('Rangareddy Hub')),
                  DropdownMenuItem(value: 'Karimnagar', child: Text('Karimnagar Hub')),
                ],
                onChanged: (val) {
                  if (val != null) setState(() => _selectedDistrict = val);
                },
              ),
            ),
          ),
          const Spacer(),
          ElevatedButton.icon(
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF0F172A),
              foregroundColor: Colors.white,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(6)),
            ),
            icon: const Icon(Icons.add, size: 16),
            label: const Text('+ Digital Farm Visit', style: TextStyle(fontSize: 12)),
            onPressed: () {
              setState(() => _selectedNavIndex = 4);
            },
          ),
        ],
      ),
    );
  }

  Widget _buildCurrentView() {
    switch (_selectedNavIndex) {
      case 0:
        return _buildDashboardView();
      case 1:
        return _buildFarmsView();
      case 4:
        return _buildFarmVisitSimulator();
      case 9:
        return _buildLossAnalyticsView();
      case 10:
        return _buildCEOCockpit();
      default:
        return _buildDashboardView();
    }
  }

  /* ==========================================================================
     1. DASHBOARD VIEW
     ========================================================================== */
  Widget _buildDashboardView() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('Operations Command Center', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold, color: Color(0xFF0F172A))),
        const Text('Real-time visibility across 1,248 broiler farms, supervisors, feed and logistics.', style: TextStyle(color: Color(0xFF64748B), fontSize: 13)),
        const SizedBox(height: 20),

        // 4 KPIs
        Row(
          children: [
            Expanded(child: _kpiCard('ACTIVE FARMS', '1,248', '13 TS & AP Districts', const Color(0xFF059669))),
            const SizedBox(width: 16),
            Expanded(child: _kpiCard('BIRDS MANAGED', '12.4M', '↑ 4.2% vs last cycle', const Color(0xFF2563EB))),
            const SizedBox(width: 16),
            Expanded(child: _kpiCard('ACTIVE BATCHES', '842', 'Avg Age: 24.2 Days', const Color(0xFFD97706))),
            const SizedBox(width: 16),
            Expanded(child: _kpiCard('SUPERVISORS', '119 / 126', '90.4% Compliance', const Color(0xFF059669))),
          ],
        ),
        const SizedBox(height: 20),

        // Estimated Operational Exposure Card
        Card(
          child: Container(
            decoration: const BoxDecoration(
              border: Border(left: BorderSide(color: Color(0xFFDC2626), width: 5)),
            ),
            padding: const EdgeInsets.all(20),
            child: Row(
              children: [
                Expanded(
                  flex: 2,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('ESTIMATED OPERATIONAL EXPOSURE', style: TextStyle(color: Color(0xFFDC2626), fontSize: 12, fontWeight: FontWeight.bold)),
                      const SizedBox(height: 6),
                      const Text('₹48.6 Lakh', style: TextStyle(fontSize: 32, fontWeight: FontWeight.w800, color: Color(0xFF0F172A))),
                      const SizedBox(height: 4),
                      const Text('↓ 12.4% vs previous month • Demo calculation', style: TextStyle(color: Color(0xFF059669), fontSize: 12, fontWeight: FontWeight.w600)),
                    ],
                  ),
                ),
                const VerticalDivider(),
                Expanded(
                  flex: 3,
                  child: Wrap(
                    spacing: 12,
                    runSpacing: 10,
                    children: [
                      _exposurePill('Feed Variance', '₹14.2L (29.2%)'),
                      _exposurePill('Excess Mortality', '₹16.8L (34.6%)'),
                      _exposurePill('FCR Deterioration', '₹9.7L (20.0%)'),
                      _exposurePill('Transport Variance', '₹3.4L (7.0%)'),
                      _exposurePill('Supervisor Delay', '₹2.1L (4.3%)'),
                      _exposurePill('Data Quality', '₹2.4L (4.9%)'),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 20),

        // Production KPIs
        Row(
          children: [
            Expanded(child: _productionMetricCard('Mortality Rate', '4.8%', 'Target: 4.0%', const Color(0xFFDC2626), 'Critical')),
            const SizedBox(width: 16),
            Expanded(child: _productionMetricCard('Flock FCR', '1.68', 'Target: 1.60', const Color(0xFFD97706), 'Attention')),
            const SizedBox(width: 16),
            Expanded(child: _productionMetricCard('Avg Weight', '1.94 kg', 'Target: 2.00 kg', const Color(0xFF059669), 'On Track')),
            const SizedBox(width: 16),
            Expanded(child: _productionMetricCard('Feed Cost / kg', '₹88.50', 'Base: ₹35/kg', const Color(0xFF0F172A), 'Standard')),
          ],
        ),
        const SizedBox(height: 24),

        // Critical Alerts Section
        Card(
          child: Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text('Critical Operational Alerts', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                    TextButton(
                      onPressed: () => setState(() => _selectedNavIndex = 8),
                      child: const Text('View All Alerts'),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                ..._alerts.map((a) => _alertTile(a)),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _kpiCard(String label, String value, String sub, Color accent) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(label, style: const TextStyle(color: Color(0xFF64748B), fontSize: 11, fontWeight: FontWeight.bold)),
            const SizedBox(height: 6),
            Text(value, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Color(0xFF0F172A))),
            const SizedBox(height: 4),
            Text(sub, style: TextStyle(color: accent, fontSize: 11, fontWeight: FontWeight.w600)),
          ],
        ),
      ),
    );
  }

  Widget _productionMetricCard(String title, String val, String target, Color valColor, String badge) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(title, style: const TextStyle(fontSize: 12, color: Color(0xFF64748B), fontWeight: FontWeight.w600)),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                  decoration: BoxDecoration(
                    color: valColor.withOpacity(0.1),
                    borderRadius: BorderRadius.circular(4),
                  ),
                  child: Text(badge, style: TextStyle(color: valColor, fontSize: 10, fontWeight: FontWeight.bold)),
                ),
              ],
            ),
            const SizedBox(height: 6),
            Text(val, style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold, color: valColor)),
            const SizedBox(height: 4),
            Text(target, style: const TextStyle(fontSize: 11, color: Color(0xFF64748B))),
          ],
        ),
      ),
    );
  }

  Widget _exposurePill(String title, String value) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: const Color(0xFFF8FAFC),
        borderRadius: BorderRadius.circular(6),
        border: Border.all(color: const Color(0xFFE2E8F0)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: const TextStyle(fontSize: 11, color: Color(0xFF64748B), fontWeight: FontWeight.w600)),
          Text(value, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.bold, color: Color(0xFF0F172A))),
        ],
      ),
    );
  }

  Widget _alertTile(AlertModel alert) {
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: alert.severity == 'Critical' ? const Color(0xFFFEF2F2) : const Color(0xFFFFFBEB),
        borderRadius: BorderRadius.circular(6),
        border: Border.all(color: alert.severity == 'Critical' ? const Color(0xFFFECACA) : const Color(0xFFFDE68A)),
      ),
      child: Row(
        children: [
          Icon(Icons.warning, color: alert.severity == 'Critical' ? const Color(0xFFDC2626) : const Color(0xFFD97706)),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(alert.title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                Text('${alert.details} • Est. Exposure: ₹${alert.exposure.toInt()}', style: const TextStyle(fontSize: 11, color: Color(0xFF64748B))),
              ],
            ),
          ),
          ElevatedButton(
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF0F172A),
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
            ),
            child: const Text('Review', style: TextStyle(fontSize: 11)),
            onPressed: () => _showFarmDetailsDialog(_farms.firstWhere((f) => f.id == alert.farmId, orElse: () => _farms.first)),
          ),
        ],
      ),
    );
  }

  /* ==========================================================================
     2. FARMS LIST VIEW
     ========================================================================== */
  Widget _buildFarmsView() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('Contract Broiler Farms Registry', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
        const Text('1,248 contract broiler farms under management across Telangana & Andhra Pradesh.', style: TextStyle(color: Color(0xFF64748B), fontSize: 13)),
        const SizedBox(height: 16),
        Card(
          child: DataTable(
            columns: const [
              DataColumn(label: Text('Farm ID')),
              DataColumn(label: Text('Farmer Name')),
              DataColumn(label: Text('District')),
              DataColumn(label: Text('Supervisor')),
              DataColumn(label: Text('Live Birds')),
              DataColumn(label: Text('Mortality %')),
              DataColumn(label: Text('FCR')),
              DataColumn(label: Text('Status')),
              DataColumn(label: Text('Action')),
            ],
            rows: _farms.map((f) {
              return DataRow(
                cells: [
                  DataCell(Text(f.id, style: const TextStyle(fontWeight: FontWeight.bold))),
                  DataCell(Text(f.farmer)),
                  DataCell(Text(f.district)),
                  DataCell(Text(f.supervisor)),
                  DataCell(Text(f.currentBirds.toString())),
                  DataCell(Text('${f.mortalityPct}%', style: TextStyle(color: f.mortalityPct > 4 ? const Color(0xFFDC2626) : const Color(0xFF059669), fontWeight: FontWeight.bold))),
                  DataCell(Text(f.fcr.toString())),
                  DataCell(Text(f.status, style: TextStyle(color: f.risk == 'Critical' ? const Color(0xFFDC2626) : const Color(0xFF059669), fontWeight: FontWeight.w600))),
                  DataCell(
                    OutlinedButton(
                      child: const Text('View', style: TextStyle(fontSize: 11)),
                      onPressed: () => _showFarmDetailsDialog(f),
                    ),
                  ),
                ],
              );
            }).toList(),
          ),
        ),
      ],
    );
  }

  /* ==========================================================================
     3. DIGITAL FARM VISIT SIMULATOR
     ========================================================================== */
  Widget _buildFarmVisitSimulator() {
    final selectedFarm = _farms.first;
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Digital Farm Visit & Inspection Workflow', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const Text('Replaces paper logbooks with tamper-proof GPS, timestamp, and photo verification.', style: TextStyle(color: Color(0xFF64748B), fontSize: 13)),
            const Divider(height: 30),

            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: const Color(0xFFECFDF5),
                borderRadius: BorderRadius.circular(6),
                border: Border.all(color: const Color(0xFFA7F3D0)),
              ),
              child: const Row(
                children: [
                  Icon(Icons.gps_fixed, color: Color(0xFF059669)),
                  SizedBox(width: 8),
                  Text('GPS Verified: 17.0577° N, 79.2684° E (Accuracy: ±3.8m inside Geofence) ✓', style: TextStyle(color: Color(0xFF065F46), fontWeight: FontWeight.bold, fontSize: 12)),
                ],
              ),
            ),
            const SizedBox(height: 16),

            Text('Target Farm: ${selectedFarm.id} — ${selectedFarm.farmer} (${selectedFarm.district})', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
            const SizedBox(height: 16),

            Row(
              children: [
                Expanded(
                  child: TextFormField(
                    initialValue: selectedFarm.currentBirds.toString(),
                    decoration: const InputDecoration(labelText: 'Live Bird Count', border: OutlineInputBorder()),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextFormField(
                    initialValue: '12',
                    decoration: const InputDecoration(labelText: "Today's Mortality (Deaths)", border: OutlineInputBorder()),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextFormField(
                    initialValue: selectedFarm.siloBags.toString(),
                    decoration: const InputDecoration(labelText: 'Closing Feed Stock (Bags)', border: OutlineInputBorder()),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),

            Row(
              children: [
                Expanded(
                  child: TextFormField(
                    initialValue: '30.2',
                    decoration: const InputDecoration(labelText: 'Shed Temperature (°C)', border: OutlineInputBorder()),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextFormField(
                    initialValue: '62',
                    decoration: const InputDecoration(labelText: 'Humidity (%)', border: OutlineInputBorder()),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextFormField(
                    initialValue: '7.1',
                    decoration: const InputDecoration(labelText: 'Water pH Reading', border: OutlineInputBorder()),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 24),

            ElevatedButton(
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(0xFF0F172A),
                foregroundColor: Colors.white,
                padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
              ),
              child: const Text('Submit Verified Farm Inspection'),
              onPressed: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('✓ Farm inspection verified & submitted successfully!'), backgroundColor: Color(0xFF059669)),
                );
              },
            ),
          ],
        ),
      ),
    );
  }

  /* ==========================================================================
     4. LOSS ANALYTICS & FORMULA VIEW
     ========================================================================== */
  Widget _buildLossAnalyticsView() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('Operational Loss Intelligence & Exposure Modeling', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
        const Text('Quantify where operational value leaks and audit formula exposure across production stages.', style: TextStyle(color: Color(0xFF64748B), fontSize: 13)),
        const SizedBox(height: 20),

        Card(
          child: Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Operational Exposure Breakdown Formulas', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                const SizedBox(height: 12),
                _formulaTile('Feed Variance Exposure', 'Feed Variance kg × Verified Feed Production Cost (₹35/kg)', '₹14.2 Lakh'),
                _formulaTile('Excess Mortality Exposure', 'Excess Mortality Birds × Estimated Contribution Value (₹125/bird)', '₹16.8 Lakh'),
                _formulaTile('FCR Deterioration Exposure', '(Actual FCR - 1.60 Target) × Avg Weight × Live Birds × Feed Cost (₹35/kg)', '₹9.7 Lakh'),
                _formulaTile('Transport Variance Exposure', '(Birds Loaded - Birds Received) × Bird Value (₹110/kg × Weight)', '₹3.4 Lakh'),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _formulaTile(String name, String formula, String exposure) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: const Color(0xFFF8FAFC),
        borderRadius: BorderRadius.circular(6),
        border: Border.all(color: const Color(0xFFE2E8F0)),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(name, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
              const SizedBox(height: 2),
              Text(formula, style: const TextStyle(fontFamily: 'monospace', fontSize: 11, color: Color(0xFF64748B))),
            ],
          ),
          Text(exposure, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 15, color: Color(0xFFDC2626))),
        ],
      ),
    );
  }

  /* ==========================================================================
     5. CEO COCKPIT
     ========================================================================== */
  Widget _buildCEOCockpit() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('Executive Management Command Cockpit', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
        const Text('Strategic decisions and priority action items for CEO, CFO, and Executive Committee.', style: TextStyle(color: Color(0xFF64748B), fontSize: 13)),
        const SizedBox(height: 20),

        Card(
          child: Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Where Should Management Act Today?', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Color(0xFF0F172A))),
                const SizedBox(height: 12),
                _ceoActionTile('1. Farm F-1048 (Nalgonda)', 'Mortality spike +2.4% in 24 hours. Heat stress 34°C.', '₹1.82 Lakh Exposure', const Color(0xFFDC2626)),
                _ceoActionTile('2. Farm F-0832 (Rangareddy)', 'Feed variance +480 kg recorded above standard curve.', '₹16,800 Exposure', const Color(0xFFD97706)),
                _ceoActionTile('3. Transport AP-16-TX-4921', 'Live chick delivery variance of -120 chicks in transit.', '₹15,000 Exposure', const Color(0xFF2563EB)),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _ceoActionTile(String title, String desc, String exp, Color color) {
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        border: Border(left: BorderSide(color: color, width: 4)),
        color: const Color(0xFFF8FAFC),
        borderRadius: BorderRadius.circular(4),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(title, style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: color)),
              Text(desc, style: const TextStyle(fontSize: 12, color: Color(0xFF475569))),
            ],
          ),
          Text(exp, style: TextStyle(fontWeight: FontWeight.bold, fontSize: 14, color: color)),
        ],
      ),
    );
  }

  void _showFarmDetailsDialog(FarmModel farm) {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text('Farm ${farm.id} — ${farm.farmer}'),
        content: SizedBox(
          width: 500,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('District: ${farm.district} | Supervisor: ${farm.supervisor}'),
              Text('Live Birds: ${farm.currentBirds} / ${farm.birdsPlaced} placed'),
              Text('Mortality: ${farm.mortalityPct}% | FCR: ${farm.fcr} | Avg Weight: ${farm.avgWeight} kg'),
              const Divider(height: 20),
              const Text('Estimated Exposure Breakdown:', style: TextStyle(fontWeight: FontWeight.bold)),
              Text('Feed Variance: ₹${farm.feedVarianceKg * 35}'),
              Text('Total Estimated Exposure: ₹${farm.totalExposure.toInt()}', style: const TextStyle(color: Color(0xFFDC2626), fontWeight: FontWeight.bold)),
            ],
          ),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text('Close')),
        ],
      ),
    );
  }
}
