import React, { useState } from 'react';
import AdminOverview from './AdminOverview'; // Import Halaman Overview
import AdminProductManager from './AdminProductManager'; // Import Halaman Manajemen Produk

// AdminDashboard sekarang menerima semua props dari App.js
const AdminDashboard = ({ onLogout, products, orders, customers, onAddProduct, onEditProduct }) => {
  // State untuk melacak halaman yang sedang aktif: 'overview', 'products', 'customers'
  const [activePage, setActivePage] = useState('overview'); 

  // Fungsi navigasi yang akan di-pass ke AdminOverview
  const handleNavigate = (page) => {
    setActivePage(page);
  };
  
  // Logika untuk menampilkan komponen yang aktif
  const renderPage = () => {
    if (activePage === 'overview') {
      return (
        <AdminOverview 
          orders={orders} 
          products={products} 
          customers={customers} 
          onNavigate={handleNavigate} 
        />
      );
    } else if (activePage === 'products') {
      return (
        <AdminProductManager 
          products={products} 
          onAddProduct={onAddProduct} 
          onEditProduct={onEditProduct} 
        />
      );
    } 
    // Jika Anda memiliki halaman customers:
    // else if (activePage === 'customers') { return <AdminCustomerManager customers={customers} />; }
    
    return <div>Halaman tidak ditemukan.</div>;
  };

  return (
    <div style={styles.fullLayout}>
      {/* 🟢 NAVIGATION SIDEBAR */}
      <nav style={styles.sidebar}>
        <h3 style={styles.logo}>Atthilah Farm <br />Admin</h3>
        <ul style={styles.menuList}>
          <li 
            style={activePage === 'overview' ? styles.menuItemActive : styles.menuItem}
            onClick={() => setActivePage('overview')}
          >
            Dashboard Utama
          </li>
          <li 
            style={activePage === 'products' ? styles.menuItemActive : styles.menuItem}
            onClick={() => setActivePage('products')}
          >
            Manajemen Produk
          </li>
          <li 
            style={activePage === 'orders' ? styles.menuItemActive : styles.menuItem}
            onClick={() => setActivePage('orders')}
          >
            Manajemen Pesanan
          </li>
          <li 
            style={activePage === 'customers' ? styles.menuItemActive : styles.menuItem}
            onClick={() => setActivePage('customers')}
          >
            Data Pelanggan
          </li>
        </ul>
        <button onClick={onLogout} style={styles.logoutButton}>
          Logout
        </button>
      </nav>
      
      {/* 🟢 MAIN CONTENT AREA */}
      <main style={styles.mainContent}>
        {renderPage()}
      </main>
    </div>
  );
};

// --- STYLING AdminDashboard Container ---
const styles = {
    fullLayout: { display: 'flex', minHeight: '100vh' },
    sidebar: { 
        width: '250px', 
        backgroundColor: '#2c3e50', // Warna gelap modern
        color: 'white', 
        padding: '20px', 
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
    },
    logo: { color: '#ecf0f1', marginBottom: '30px', borderBottom: '1px solid #34495e', paddingBottom: '10px' },
    menuList: { listStyle: 'none', padding: '0', flexGrow: 1 },
    menuItem: { 
        padding: '12px 10px', 
        cursor: 'pointer', 
        marginBottom: '5px', 
        borderRadius: '4px', 
        transition: 'background-color 0.2s',
        ':hover': { backgroundColor: '#34495e' }
    },
    menuItemActive: { 
        padding: '12px 10px', 
        cursor: 'pointer', 
        marginBottom: '5px', 
        borderRadius: '4px', 
        backgroundColor: '#3498db', // Warna aktif
        fontWeight: 'bold'
    },
    logoutButton: { 
        padding: '10px 15px', 
        backgroundColor: '#e74c3c', 
        color: 'white', 
        border: 'none', 
        borderRadius: '5px', 
        cursor: 'pointer', 
        fontWeight: 'bold',
        marginTop: '20px'
    },
    mainContent: { flexGrow: 1, backgroundColor: '#f4f7fa' }
};

export default AdminDashboard;