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
        'rgba(37, 83, 127, 0.6)',
        'rgba(37, 83, 127, 0.5)',
        'rgba(37, 83, 127, 0.4)',
        'rgba(37, 83, 127, 0.3)',
        'rgba(37, 83, 127, 0.2)',
        'rgba(37, 83, 127, 0.1)'
    ],
    borderColor: [
        'rgba(37, 83, 127, 0.7)',
        'rgba(37, 83, 127, 0.6)',
        'rgba(37, 83, 127, 0.5)',
        'rgba(37, 83, 127, 0.4)',
        'rgba(37, 83, 127, 0.3)',
        'rgba(37, 83, 127, 0.2)'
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
