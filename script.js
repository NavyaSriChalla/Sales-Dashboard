// Global Chart.js Defaults for Neon Theme
Chart.defaults.color = '#888899';
Chart.defaults.font.family = "'Rajdhani', sans-serif";
Chart.defaults.font.size = 14;
Chart.defaults.scale.grid.color = 'rgba(255, 255, 255, 0.05)';
Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(10, 10, 15, 0.9)';
Chart.defaults.plugins.tooltip.titleColor = '#fff';
Chart.defaults.plugins.tooltip.bodyColor = '#0ff';
Chart.defaults.plugins.tooltip.borderColor = 'rgba(0, 243, 255, 0.3)';
Chart.defaults.plugins.tooltip.borderWidth = 1;

// Neon Color Palette
const colors = {
    cyan: '#00f3ff',
    pink: '#ff007f',
    purple: '#b026ff',
    cyanTrans: 'rgba(0, 243, 255, 0.2)',
    pinkTrans: 'rgba(255, 0, 127, 0.2)',
    purpleTrans: 'rgba(176, 38, 255, 0.2)',
    gridLine: 'rgba(255, 255, 255, 0.05)'
};

// 1. Line Chart: Revenue Trends (YTD)
const ctxLine = document.getElementById('revenueLineChart').getContext('2d');
// Create a gradient for the line chart fill
const gradientLine = ctxLine.createLinearGradient(0, 0, 0, 400);
gradientLine.addColorStop(0, colors.cyanTrans);
gradientLine.addColorStop(1, 'rgba(0, 243, 255, 0)');

new Chart(ctxLine, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
            label: 'Revenue 2026 ($)',
            data: [45000, 52000, 48000, 61000, 59000, 75000, 82000, 78000, 91000, 105000, 112000, 128450],
            borderColor: colors.cyan,
            backgroundColor: gradientLine,
            borderWidth: 3,
            pointBackgroundColor: colors.bg,
            pointBorderColor: colors.cyan,
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
            fill: true,
            tension: 0.4 // Smooth curves
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: colors.gridLine }
            },
            x: {
                grid: { display: false }
            }
        }
    }
});

// 2. Bar Chart: Monthly Sales Volume
const ctxBar = document.getElementById('salesBarChart').getContext('2d');
new Chart(ctxBar, {
    type: 'bar',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Sales Volume',
            data: [1200, 1900, 1500, 2200, 1800, 2800],
            backgroundColor: colors.pinkTrans,
            borderColor: colors.pink,
            borderWidth: 2,
            borderRadius: 4,
            hoverBackgroundColor: colors.pink
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: colors.gridLine }
            },
            x: {
                grid: { display: false }
            }
        }
    }
});

// 3. Pie Chart: Sales by Category
const ctxPie = document.getElementById('categoryPieChart').getContext('2d');
new Chart(ctxPie, {
    type: 'pie',
    data: {
        labels: ['Electronics', 'Software', 'Services', 'Hardware'],
        datasets: [{
            data: [45, 25, 20, 10],
            backgroundColor: [
                colors.cyanTrans,
                colors.pinkTrans,
                colors.purpleTrans,
                'rgba(255, 255, 255, 0.1)'
            ],
            borderColor: [
                colors.cyan,
                colors.pink,
                colors.purple,
                '#fff'
            ],
            borderWidth: 2,
            hoverOffset: 10
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right',
                labels: { color: '#fff' }
            }
        }
    }
});

// 4. Doughnut Chart: Regional Distribution
const ctxDoughnut = document.getElementById('regionDoughnutChart').getContext('2d');
new Chart(ctxDoughnut, {
    type: 'doughnut',
    data: {
        labels: ['North America', 'Europe', 'Asia Pacific', 'LATAM'],
        datasets: [{
            data: [50, 30, 15, 5],
            backgroundColor: [
                colors.purpleTrans,
                colors.cyanTrans,
                colors.pinkTrans,
                'rgba(255, 255, 255, 0.1)'
            ],
            borderColor: [
                colors.purple,
                colors.cyan,
                colors.pink,
                '#fff'
            ],
            borderWidth: 2,
            cutout: '75%', // Make it thin
            hoverOffset: 10
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { color: '#fff' }
            }
        }
    }
});

// 5. Radar Chart: Team Performance Metrics
const ctxRadar = document.getElementById('teamRadarChart').getContext('2d');
new Chart(ctxRadar, {
    type: 'radar',
    data: {
        labels: ['Speed', 'Quality', 'Communication', 'Conversion', 'Retention'],
        datasets: [
            {
                label: 'Team Alpha',
                data: [85, 90, 80, 75, 88],
                backgroundColor: colors.cyanTrans,
                borderColor: colors.cyan,
                pointBackgroundColor: colors.cyan,
                borderWidth: 2
            },
            {
                label: 'Team Beta',
                data: [70, 85, 95, 80, 70],
                backgroundColor: colors.pinkTrans,
                borderColor: colors.pink,
                pointBackgroundColor: colors.pink,
                borderWidth: 2
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            r: {
                angleLines: { color: colors.gridLine },
                grid: { color: colors.gridLine },
                pointLabels: {
                    color: '#fff',
                    font: { size: 12 }
                },
                ticks: {
                    display: false, // Hide numbers on the web
                    max: 100,
                    min: 0
                }
            }
        },
        plugins: {
            legend: {
                position: 'top',
                labels: { color: '#fff' }
            }
        }
    }
});
