const ctx = document.getElementById('chart').getContext('2d');

const data = {
    labels: [
    'Geringer Kontrast',
    'Fehlende Alt Attribute',
    'Fehlende Form Labels',
    'Leere Links',
    'Leere Buttons',
    'Fehlende Sprachauszeichnung'
    ],
    datasets: [{
    label: 'Anteil an Seiten mit Fehlern (%)',
    data: [79.1, 55.5, 48.2, 45.4, 29.6, 15.8],
    backgroundColor: [
        'rgba(255, 99, 132, 0.5)',
        'rgba(54, 162, 235, 0.5)',
        'rgba(255, 206, 86, 0.5)',
        'rgba(75, 192, 192, 0.5)',
        'rgba(153, 102, 255, 0.5)',
        'rgba(255, 159, 64, 0.5)'
    ],
    borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)'
    ],
    borderWidth: 1
    }]
};

const config = {
    type: 'bar',
    data: data,
    options: {
    responsive: true,
    plugins: {
        legend: {
        position: 'top',
        },
        tooltip: {
        callbacks: {
            label: function(tooltipItem) {
            return tooltipItem.raw + '% der Seiten';
            }
        }
        }
    },
    scales: {
        y: {
        beginAtZero: true,
        ticks: {
            stepSize: 10
        }
        }
    }
    }
};

const myChart = new Chart(ctx, config);
