import React, { useState, useEffect } from 'react';

// Terima props onAddOrder
const CustomerDashboard = ({ onLogout, products, onAddOrder }) => {
    const [cart, setCart] = useState([]);
    
    // Mengatur judul halaman
    useEffect(() => {
        document.title = "Katalog & Pesanan | Pelanggan";
    }, []);

    // LOGIKA KERANJANG BELANJA
    const handleAddToCart = (product) => {
        // Cari apakah produk sudah ada di keranjang
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            // Jika sudah ada, tambah kuantitas
            setCart(cart.map(item => 
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ));
        } else {
            // Jika belum ada, tambah item baru dengan kuantitas 1
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    };
    
    // LOGIKA MEMBUAT PESANAN
    const handlePlaceOrder = () => {
        if (cart.length === 0) {
            alert("Keranjang belanja Anda masih kosong!");
            return;
        }

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        // Panggil fungsi addOrder dari App.js
        onAddOrder(cart, total);
        
        // Reset keranjang belanja setelah sukses
        setCart([]);
    };

    const totalCartPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    return (
        <div style={styles.dashboardContainer}>
            <header style={styles.header}>
                <h1 style={styles.headerTitle}>Katalog Produk 👋</h1>
                <button onClick={onLogout} style={styles.logoutButton}>
                    Logout Pelanggan
                </button>
            </header>
            
            <div style={styles.contentGrid}>
                
                {/* 🟢 KOLOM KIRI: KATALOG PRODUK */}
                <div style={styles.catalogArea}>
                    <h3 style={styles.catalogTitle}>Pilih Produk</h3>
                    <div style={styles.productList}>
                        {products.length === 0 ? (
                            <p>Belum ada produk yang tersedia saat ini.</p>
                        ) : (
                            products.map(product => (
                                <div key={product.id} style={styles.productCard}>
                                    <h4 style={styles.productName}>{product.name}</h4>
                                    <p style={styles.productPrice}>Rp{product.price.toLocaleString('id-ID')}</p>
                                    <p style={styles.productStock}>Stok: {product.stock}</p>
                                    <button 
                                        style={styles.buyButton}
                                        onClick={() => handleAddToCart(product)}
                                    >
                                        + Keranjang
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* 🟢 KOLOM KANAN: KERANJANG BELANJA */}
                <div style={styles.cartArea}>
                    <div style={styles.cartBox}>
                        <h3 style={styles.cartTitle}>🛒 Keranjang Belanja ({cart.length})</h3>
                        <ul style={styles.cartList}>
                            {cart.length === 0 ? (
                                <p style={{textAlign: 'center', color: '#777'}}>Keranjang masih kosong.</p>
                            ) : (
                                cart.map(item => (
                                    <li key={item.id} style={styles.cartItem}>
                                        <span>{item.name}</span>
                                        <span style={{fontWeight: 'bold'}}>x{item.quantity}</span>
                                        <span>Rp{(item.price * item.quantity).toLocaleString('id-ID')}</span>
                                    </li>
                                ))
                            )}
                        </ul>
                        
                        <div style={styles.summary}>
                            <p style={styles.summaryTotal}>Total Bayar: </p>
                            <p style={styles.summaryValue}>Rp{totalCartPrice.toLocaleString('id-ID')}</p>
                        </div>

                        <button 
                            style={styles.placeOrderButton}
                            onClick={handlePlaceOrder}
                            disabled={cart.length === 0}
                        >
                            Pesan Sekarang!
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};

// --- STYLING PELANGGAN MODERN (Disesuaikan untuk 2 Kolom) ---
const styles = {
    dashboardContainer: { fontFamily: 'Arial, sans-serif', backgroundColor: '#e6f7ff', minHeight: '100vh', padding: '0 30px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: '1px solid #a8cfff', marginBottom: '20px' },
    headerTitle: { color: '#007bff', fontSize: '28px', fontWeight: 'bold' },
    logoutButton: { padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
    contentGrid: { display: 'flex', gap: '30px', alignItems: 'flex-start' }, // Flexbox untuk 2 kolom
    
    // Area Kiri (Katalog)
    catalogArea: { flex: 3, minWidth: '60%' },
    catalogTitle: { color: '#333', borderBottom: '2px solid #3498db', paddingBottom: '5px', marginBottom: '25px' },
    productList: { 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
        gap: '20px'
    },
    productCard: { 
        padding: '15px', 
        border: '1px solid #eee', 
        borderRadius: '8px', 
        backgroundColor: 'white',
        boxShadow: '0 2px 5px rgba(0, 0, 0, 0.05)',
        display: 'flex',
        flexDirection: 'column'
    },
    productName: { fontSize: '16px', color: '#333', marginBottom: '5px', fontWeight: 'bold' },
    productPrice: { fontSize: '20px', fontWeight: 'bold', color: '#27ae60', margin: '5px 0 10px 0' },
    productStock: { fontSize: '12px', color: '#7f8c8d', marginBottom: '15px' },
    buyButton: { 
        padding: '8px', 
        backgroundColor: '#27ae60', 
        color: 'white', 
        border: 'none', 
        borderRadius: '5px', 
        cursor: 'pointer', 
        fontWeight: 'bold',
        marginTop: 'auto' 
    },

    // Area Kanan (Keranjang)
    cartArea: { flex: 1, minWidth: '350px' },
    cartBox: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' },
    cartTitle: { borderBottom: '2px solid #3498db', paddingBottom: '10px', marginBottom: '15px' },
    cartList: { listStyleType: 'none', padding: '0' },
    cartItem: { 
        display: 'flex', 
        justifyContent: 'space-between', 
        marginBottom: '8px', 
        borderBottom: '1px dotted #eee',
        paddingBottom: '5px'
    },
    summary: { display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #ccc', paddingTop: '10px', marginTop: '15px' },
    summaryTotal: { fontWeight: 'bold', fontSize: '18px' },
    summaryValue: { fontWeight: 'bold', fontSize: '18px', color: '#e74c3c' },
    placeOrderButton: { 
        width: '100%', 
        padding: '12px', 
        backgroundColor: '#e74c3c', 
        color: 'white', 
        border: 'none', 
        borderRadius: '5px', 
        cursor: 'pointer', 
        fontWeight: 'bold',
        marginTop: '20px'
    }
};

export default CustomerDashboard;