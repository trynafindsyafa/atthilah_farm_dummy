import React from 'react';

// AdminOverview menerima data ringkasan dan fungsi untuk navigasi (onNavigate)
const AdminOverview = ({ orders, products, customers, onNavigate }) => {
    
    // Data Ringkasan untuk Kartu Dashboard
    const summaryData = [
        { 
            title: "Total Pesanan", 
            value: orders.length, 
            color: '#3498db', // Biru
            icon: '📦',
            target: 'orders' // Navigasi ke halaman Pesanan
        },
        { 
            title: "Jumlah Produk", 
            value: products.length, 
            color: '#2ecc71', // Hijau
            icon: '🏷️',
            target: 'products' // Navigasi ke Halaman Produk
        },
        { 
            title: "Jumlah Pelanggan", 
            value: customers.length, 
            color: '#f39c12', // Kuning/Oranye
            icon: '👤',
            target: 'customers' // Navigasi ke halaman Pelanggan
        },
    ];

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Ringkasan Eksekutif</h2>
            <div style={styles.cardGrid}>
                {summaryData.map((item, index) => (
                    // Kartu bisa diklik untuk navigasi
                    <div 
                        key={index} 
                        style={{...styles.card, borderLeftColor: item.color}}
                        // Panggil onNavigate yang diterima dari AdminDashboard
                        onClick={() => onNavigate(item.target)}
                    >
                        <div style={styles.cardHeader}>
                            <span style={styles.cardIcon}>{item.icon}</span>
                            <h3 style={styles.cardTitle}>{item.title}</h3>
                        </div>
                        <p style={styles.cardValue}>{item.value.toLocaleString('id-ID')}</p>
                        <p style={styles.cardFooter}>Klik untuk melihat detail</p>
                    </div>
                ))}
            </div>
            
            <div style={styles.noteBox}>
                <p>Saat ini, mengklik kartu akan mencoba mengubah tampilan navigasi. Untuk implementasi yang lengkap, Anda perlu membuat komponen <code>AdminOrderManager.jsx</code> dan <code>AdminCustomerManager.jsx</code>.</p>
            </div>
        </div>
    );
};

// --- STYLING AdminOverview ---
const styles = {
    container: { padding: '30px' },
    title: { color: '#333', borderBottom: '3px solid #3498db', paddingBottom: '10px', marginBottom: '30px', fontSize: '24px' },
    cardGrid: { 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '30px', 
        marginBottom: '40px' 
    },
    card: {
        backgroundColor: 'white',
        padding: '25px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        borderLeft: '5px solid', // Garis warna di kiri
        ':hover': { transform: 'translateY(-5px)', boxShadow: '0 6px 15px rgba(0,0,0,0.15)' },
    },
    cardHeader: { display: 'flex', alignItems: 'center', marginBottom: '10px' },
    cardIcon: { fontSize: '28px', marginRight: '10px' },
    cardTitle: { fontSize: '16px', color: '#555', margin: '0', textTransform: 'uppercase', fontWeight: 'bold' },
    cardValue: { fontSize: '56px', fontWeight: 'bold', margin: '0', color: '#333' },
    cardFooter: { fontSize: '12px', color: '#999', marginTop: '10px' },
    noteBox: { 
        backgroundColor: '#fffbe6', 
        border: '1px solid #ffe0b2', 
        padding: '15px', 
        borderRadius: '5px', 
        fontSize: '14px', 
        color: '#856404' 
    }
};

export default AdminOverview;