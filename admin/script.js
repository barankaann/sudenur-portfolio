// Menu aktif olma
const menuItems = document.querySelectorAll('.menu-item');
const sections = document.querySelectorAll('.section');

menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
        if (!item.classList.contains('logout')) {
            e.preventDefault();
            
            // Aktif menü öğesini güncelle
            menuItems.forEach(m => m.classList.remove('active'));
            item.classList.add('active');
            
            // Aktif bölümü göster
            const targetId = item.getAttribute('href').substring(1);
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');
            
            // Grafiği yeniden çiz (Dashboard için)
            if (targetId === 'dashboard') {
                setTimeout(() => {
                    initCharts();
                }, 100);
            }
        }
    });
});

// Grafikler
let visitorsChart, pagesChart;

function initCharts() {
    // Ziyaretçi Grafiği
    const visitorsCtx = document.getElementById('visitorsChart');
    if (visitorsCtx && !visitorsChart) {
        visitorsChart = new Chart(visitorsCtx, {
            type: 'line',
            data: {
                labels: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran'],
                datasets: [{
                    label: 'Ziyaretçiler',
                    data: [120, 190, 150, 220, 180, 200],
                    borderColor: '#7c3aed',
                    backgroundColor: 'rgba(124, 58, 237, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                }
            }
        });
    }

    // Sayfa İstatistikleri
    const pagesCtx = document.getElementById('pagesChart');
    if (pagesCtx && !pagesChart) {
        pagesChart = new Chart(pagesCtx, {
            type: 'doughnut',
            data: {
                labels: ['Ana Sayfa', 'Şehrim', 'İlgi Alanları', 'İletişim'],
                datasets: [{
                    data: [300, 150, 100, 80],
                    backgroundColor: [
                        '#7c3aed',
                        '#2563eb',
                        '#10b981',
                        '#f59e0b'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                    }
                }
            }
        });
    }
}

// Form gönderimi
document.querySelectorAll('.admin-form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Değişiklikler başarıyla kaydedildi!');
    });
});

// Mobil menü
const toggleBtn = document.querySelector('.toggle-btn');
const sidebar = document.querySelector('.sidebar');

toggleBtn?.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Sayfa açıldığında dashboard grafiklerini yükle
window.addEventListener('load', initCharts);