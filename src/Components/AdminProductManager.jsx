import React, { useState } from 'react';

const AdminProductManager = ({ products, onAddProduct, onEditProduct }) => {
    // --- STATE DAN LOGIKA CRUD PRODUK ---
    const [productName, setProductName] = useState('');
    const [productPrice, setProductPrice] = useState('');
    const [productStock, setProductStock] = useState('');
    const [message, setMessage] = useState('');
    const [editingProduct, setEditingProduct] = useState(null); 
    
    // Fungsi untuk menambah produk baru
    const handleAddProduct = (e) => {
        e.preventDefault();
        setMessage('');
        if (!productName || !productPrice || !productStock) {
            setMessage('Semua kolom wajib diisi!');
            return;
        }
        onAddProduct({ name: productName, price: parseFloat(productPrice), stock: parseInt(productStock) }); 
        setProductName('');
        setProductPrice('');
        setProductStock('');
        setMessage(`Produk "${productName}" berhasil ditambahkan!`);
    };

    // Fungsi untuk update state saat form edit berubah
    const handleEditChange = (e) => {
        setEditingProduct({
            ...editingProduct,
            [e.target.name]: e.target.value
        });
    };

    // Fungsi untuk menyimpan hasil edit
    const handleEditSubmit = (e) => {
        e.preventDefault();
        onEditProduct(editingProduct.id, {
            name: editingProduct.name,
            price: parseFloat(editingProduct.price),
            stock: parseInt(editingProduct.stock)
        });
        setMessage(`Produk "${editingProduct.name}" berhasil diperbarui!`);
        setEditingProduct(null); // Tutup form edit
    };

    // --- TAMPILAN ---
    return (
        <div style={styles.managerContainer}>
            <h2 style={styles.managerTitle}>Manajemen Data Produk</h2>
            
            {/* 🟢 AREA NOTIFIKASI */}
            {message && <div style={styles.messageBox}>{message}</div>}

            <div style={styles.contentGrid}>
                
                {/* 🟢 KARTU TAMBAH PRODUK */}
                <div style={styles.formCard}>
                    <h3>➕ Tambah Produk Baru</h3>
                    <form onSubmit={handleAddProduct} style={styles.form}>
                        <input type="text" placeholder="Nama Produk" value={productName} onChange={(e) => setProductName(e.target.value)} style={styles.input} required />
                        <input type="number" placeholder="Harga Jual" value={productPrice} onChange={(e) => setProductPrice(e.target.value)} style={styles.input} required />
                        <input type="number" placeholder="Stok Awal" value={productStock} onChange={(e) => setProductStock(e.target.value)} style={styles.input} required />
                        <button type="submit" style={styles.addButton}>Tambah ke Database</button>
                    </form>
                </div>

                {/* 🟢 KARTU EDIT PRODUK (Tampil Bersyarat) */}
                {editingProduct && (
                <div style={styles.editCard}>
                    <h3>✏️ Edit Produk: {editingProduct.name}</h3>
                    <form onSubmit={handleEditSubmit} style={styles.form}>
                        <input type="text" name="name" placeholder="Nama Produk" value={editingProduct.name} onChange={handleEditChange} style={styles.input} required />
                        <input type="number" name="price" placeholder="Harga Jual" value={editingProduct.price} onChange={handleEditChange} style={styles.input} required />
                        <input type="number" name="stock" placeholder="Stok Awal" value={editingProduct.stock} onChange={handleEditChange} style={styles.input} required />
                        
                        <div style={{display: 'flex', gap: '10px'}}>
                            <button type="submit" style={styles.updateButton}>Simpan Perubahan</button>
                            <button type="button" onClick={() => setEditingProduct(null)} style={styles.cancelButton}>Batal</button>
                        </div>
                    </form>
                </div>
                )}

            </div> 
            
            {/* --- TABEL DETAIL PRODUK --- */}
            <h3 style={styles.tableTitle}>Daftar Produk ({products.length} item)</h3>
            <div style={styles.tableContainer}>
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.tableHeader}>
                            <td style={styles.cell}>ID</td>
                            <td style={styles.cell}>Nama</td>
                            <td style={styles.cell}>Harga</td>
                            <td style={styles.cell}>Stok</td>
                            <td style={styles.cell}>Aksi</td>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                        <tr key={product.id} style={styles.tableRow}>
                            <td style={styles.cell}>{product.id}</td>
                            <td style={styles.cell}>{product.name}</td>
                            <td style={styles.cell}>Rp{product.price.toLocaleString('id-ID')}</td>
                            <td style={styles.cell}>{product.stock}</td>
                            <td style={styles.cellAction}>
                                <button 
                                    onClick={() => setEditingProduct(product)} 
                                    style={styles.editButton}
                                    disabled={editingProduct !== null}
                                >
                                    Edit
                                </button>
                            </td>
                        </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// --- STYLING AdminProductManager (Diambil dari AdminDashboard sebelumnya) ---
const styles = {
    managerContainer: { padding: '30px' },
    managerTitle: { color: '#333', borderBottom: '3px solid #2ecc71', paddingBottom: '10px', marginBottom: '30px', fontSize: '24px' },
    messageBox: { padding: '15px', backgroundColor: '#d4edda', color: '#155724', border: '1px solid #c3e6cb', borderRadius: '5px', marginBottom: '20px', fontWeight: 'bold' },
    contentGrid: { display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '30px' },
    formCard: { flex: '1', minWidth: '300px', backgroundColor: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' },
    editCard: { flex: '1', minWidth: '300px', backgroundColor: '#fff8e1', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', borderLeft: '5px solid #ffc107' },
    form: { display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' },
    input: { padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' },
    addButton: { padding: '12px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
    updateButton: { padding: '12px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
    cancelButton: { padding: '12px', backgroundColor: '#95a5a6', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
    tableTitle: { color: '#555', borderBottom: '2px solid #333', paddingBottom: '5px', marginBottom: '15px', marginTop: '30px' },
    tableContainer: { backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', overflow: 'hidden' },
    table: { width: '100%', borderCollapse: 'collapse' },
    tableHeader: { backgroundColor: '#ecf0f1', textAlign: 'left', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '12px', color: '#7f8c8d' },
    tableRow: { borderBottom: '1px solid #f0f0f0', transition: 'background-color 0.2s' },
    cell: { padding: '15px' },
    cellAction: { padding: '15px', width: '100px' },
    editButton: { padding: '6px 10px', backgroundColor: '#f1c40f', color: '#333', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }
};


export default AdminProductManager;