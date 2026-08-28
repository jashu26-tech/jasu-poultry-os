/**
 * PoultryOS - Charts & Analytics Visualization Engine
 * Integrates with Chart.js with responsive canvas layouts and tooltips.
 */

const PoultryCharts = (() => {
  let chartInstances = {};

  function destroyChart(id) {
    if (chartInstances[id]) {
      chartInstances[id].destroy();
      delete chartInstances[id];
    }
  }

  // Common Theme Options
  const fontConfig = {
    family: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    size: 11
  };

  /**
   * 1. 30-Day Mortality Trend Chart
   */
  function initMortalityChart(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof Chart === 'undefined') return;
    destroyChart(canvasId);

    const labels = Array.from({ length: 30 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (29 - i));
      return `${d.getDate()} ${d.toLocaleString('default', { month: 'short' })}`;
    });

    // Synthetic daily mortality trend spiking in last week
    const dataPoints = [
      3.8, 3.9, 3.7, 3.8, 3.9, 4.0, 4.1, 4.0, 3.9, 3.8,
      3.9, 4.1, 4.0, 4.2, 4.1, 4.3, 4.2, 4.4, 4.3, 4.5,
      4.4, 4.6, 4.5, 4.7, 4.6, 4.7, 4.9, 5.0, 4.9, 4.8
    ];
    const targetLine = Array(30).fill(4.0);

    chartInstances[canvasId] = new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Actual Mortality Rate (%)',
            data: dataPoints,
            borderColor: '#DC2626',
            backgroundColor: 'rgba(220, 38, 38, 0.08)',
            borderWidth: 2.2,
            tension: 0.3,
            fill: true,
            pointRadius: 3,
            pointHoverRadius: 6,
            pointBackgroundColor: '#DC2626'
          },
          {
            label: 'Target Benchmark (4.0%)',
            data: targetLine,
            borderColor: '#059669',
            borderWidth: 1.8,
            borderDash: [5, 5],
            fill: false,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'top', labels: { font: fontConfig, boxWidth: 12, usePointStyle: true } },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(2)}%`
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: fontConfig, maxTicksLimit: 8 } },
          y: {
            min: 3.0,
            max: 6.0,
            grid: { color: '#F1F5F9' },
            ticks: { font: fontConfig, callback: v => `${v}%` }
          }
        }
      }
    });
  }

  /**
   * 2. 30-Day FCR Trend Chart
   */
  function initFCRChart(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof Chart === 'undefined') return;
    destroyChart(canvasId);

    const labels = Array.from({ length: 30 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (29 - i));
      return `${d.getDate()} ${d.toLocaleString('default', { month: 'short' })}`;
    });

    const fcrData = [
      1.58, 1.59, 1.60, 1.59, 1.61, 1.60, 1.62, 1.61, 1.63, 1.62,
      1.63, 1.64, 1.63, 1.65, 1.64, 1.66, 1.65, 1.66, 1.67, 1.66,
      1.67, 1.68, 1.67, 1.69, 1.68, 1.67, 1.69, 1.70, 1.69, 1.68
    ];
    const targetLine = Array(30).fill(1.60);

    chartInstances[canvasId] = new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Actual FCR',
            data: fcrData,
            borderColor: '#D97706',
            backgroundColor: 'rgba(217, 119, 6, 0.08)',
            borderWidth: 2.2,
            tension: 0.3,
            fill: true,
            pointRadius: 3,
            pointHoverRadius: 6,
            pointBackgroundColor: '#D97706'
          },
          {
            label: 'Target FCR (1.60)',
            data: targetLine,
            borderColor: '#059669',
            borderWidth: 1.8,
            borderDash: [5, 5],
            fill: false,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'top', labels: { font: fontConfig, boxWidth: 12, usePointStyle: true } },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(2)}`
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: fontConfig, maxTicksLimit: 8 } },
          y: {
            min: 1.50,
            max: 1.80,
            grid: { color: '#F1F5F9' },
            ticks: { font: fontConfig, callback: v => v.toFixed(2) }
          }
        }
      }
    });
  }

  /**
   * 3. Financial Exposure Breakdown Donut Chart
   */
  function initExposureDonut(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof Chart === 'undefined') return;
    destroyChart(canvasId);

    const data = [16.8, 14.2, 9.7, 3.4, 2.4, 2.1]; // in Lakhs
    const labels = [
      'Excess Mortality (₹16.8L)',
      'Feed Variance (₹14.2L)',
      'FCR Deterioration (₹9.7L)',
      'Transport Variance (₹3.4L)',
      'Data Discrepancies (₹2.4L)',
      'Supervisor Delay (₹2.1L)'
    ];

    chartInstances[canvasId] = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [
          {
            data,
            backgroundColor: [
              '#DC2626', // Mortality - Red
              '#D97706', // Feed - Amber
              '#2563EB', // FCR - Blue
              '#7C3AED', // Transport - Purple
              '#0D9488', // Data - Teal
              '#64748B'  // Supervisor - Slate
            ],
            borderWidth: 2,
            borderColor: '#FFFFFF'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right', labels: { font: fontConfig, boxWidth: 12 } },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.label}: ₹${ctx.raw} Lakh (${((ctx.raw / 48.6) * 100).toFixed(1)}%)`
            }
          }
        },
        cutout: '68%'
      }
    });
  }

  /**
   * 4. Operational Loss Waterfall Chart
   */
  function initLossWaterfall(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof Chart === 'undefined') return;
    destroyChart(canvasId);

    const labels = [
      'Total Production Value',
      'Feed Variance Leakage',
      'Excess Mortality Loss',
      'FCR Deterioration',
      'Transport Shrinkage',
      'Supervisor Delays',
      'Data Margin Buffer',
      'Realized Value'
    ];

    // Floating bar values [bottom, top]
    const data = [
      [0, 124.0],      // Total 124 Cr
      [109.8, 124.0],  // -14.2L
      [93.0, 109.8],   // -16.8L
      [83.3, 93.0],    // -9.7L
      [79.9, 83.3],    // -3.4L
      [77.8, 79.9],    // -2.1L
      [75.4, 77.8],    // -2.4L
      [0, 75.4]        // Final Net Realized
    ];

    const bgColors = [
      '#059669', // Starting Green
      '#DC2626', // Feed Red
      '#DC2626', // Mortality Red
      '#D97706', // FCR Amber
      '#D97706', // Transport Amber
      '#64748B', // Supervisor
      '#64748B', // Data
      '#2563EB'  // Final Blue
    ];

    chartInstances[canvasId] = new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: '₹ Value Impact',
            data,
            backgroundColor: bgColors,
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => {
                const range = ctx.raw;
                const diff = Math.abs(range[1] - range[0]).toFixed(1);
                return ` Value: ₹${diff} Lakh (Range: ₹${range[0]}L - ₹${range[1]}L)`;
              }
            }
          }
        },
        scales: {
          x: { ticks: { font: fontConfig, maxRotation: 25, minRotation: 20 } },
          y: {
            ticks: { font: fontConfig, callback: v => `₹${v}L` },
            grid: { color: '#F1F5F9' }
          }
        }
      }
    });
  }

  /**
   * 5. Batch Growth Curve vs Standard
   */
  function initBatchGrowthChart(canvasId, currentAge = 28, currentWeight = 1.62) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof Chart === 'undefined') return;
    destroyChart(canvasId);

    const days = Array.from({ length: 42 }, (_, i) => `Day ${i + 1}`);
    const stdCurve = Array.from({ length: 42 }, (_, i) => {
      const day = i + 1;
      return parseFloat((0.045 + (day * 0.052) + Math.pow(day / 38, 2.1) * 0.6).toFixed(2));
    });

    const actualCurve = Array.from({ length: 42 }, (_, i) => {
      const day = i + 1;
      if (day > currentAge) return null;
      return parseFloat((0.045 + (day * 0.049) + Math.pow(day / 39, 2.1) * 0.58).toFixed(2));
    });

    chartInstances[canvasId] = new Chart(canvas, {
      type: 'line',
      data: {
        labels: days,
        datasets: [
          {
            label: 'Actual Batch Growth (kg)',
            data: actualCurve,
            borderColor: '#2563EB',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            borderWidth: 2.5,
            pointRadius: 2,
            tension: 0.2
          },
          {
            label: 'Ross 308 Standard Curve',
            data: stdCurve,
            borderColor: '#64748B',
            borderWidth: 1.5,
            borderDash: [4, 4],
            pointRadius: 0,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: fontConfig } },
          tooltip: { callbacks: { label: ctx => ` ${ctx.dataset.label}: ${ctx.raw} kg` } }
        },
        scales: {
          x: { ticks: { font: fontConfig, maxTicksLimit: 10 } },
          y: {
            title: { display: true, text: 'Weight (kg)', font: fontConfig },
            ticks: { font: fontConfig, callback: v => `${v} kg` },
            grid: { color: '#F1F5F9' }
          }
        }
      }
    });
  }

  return {
    initMortalityChart,
    initFCRChart,
    initExposureDonut,
    initLossWaterfall,
    initBatchGrowthChart,
    destroyChart
  };
})();

if (typeof window !== 'undefined') {
  window.PoultryCharts = PoultryCharts;
}
