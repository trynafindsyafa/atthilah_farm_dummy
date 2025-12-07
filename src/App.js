import React, { useState } from 'react';
import Login from './Components/Login';
import Register from './Components/Register';
import AdminDashboard from './Components/AdminDashboard';
import CustomerDashboard from './Components/CustomerDashboard';

// --- DATA DUMMY GLOBAL ---

// Data Dummy Akun (Ubah menjadi state agar bisa ditambahkan user baru)
const INITIAL_USERS = [
  { username: "admin", password: "123", role: "admin" },
  { username: "pelanggan", password: "456", role: "customer" }
];

// Data Dummy Pelanggan (Tambahkan role 'customer' ke sini agar data lengkap)
const INITIAL_CUSTOMERS = [
  { id: 1, name: "Budi Santoso", username: "pelanggan" },
  { id: 2, name: "Citra Dewi", username: "admin" }, 
];

// Data Dummy Produk Awal
const INITIAL_PRODUCTS = [
  { id: 101, name: "Beras Premium", price: 12000, stock: 50 },
  { id: 102, name: "Gula Pasir", price: 14000, stock: 30 },
  { id: 103, name: "Minyak Goreng", price: 16000, stock: 45 },
];


const App = () => {
  const [userRole, setUserRole] = useState(null); 
  const [products, setProducts] = useState(INITIAL_PRODUCTS); 
  const [orders, setOrders] = useState([]); 
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  
  const [currentPage, setCurrentPage] = useState('login'); 
  const [appUsers, setAppUsers] = useState(INITIAL_USERS);

  // --- LOGIKA CRUD DAN STATE MANAGEMENT ---

  // FUNGSI REGISTER
  const handleRegister = (username, password, name) => {
    const userExists = appUsers.some(user => user.username === username);
    if (userExists) {
      return { success: false, message: 'Username sudah digunakan.' };
    }

    const newUser = { username, password, role: 'customer' };
    setAppUsers(prevUsers => [...prevUsers, newUser]);

    const newCustomer = { 
        id: Date.now(), 
        name: name, 
        username: username 
    };
    setCustomers(prevCustomers => [...prevCustomers, newCustomer]);
    
    setCurrentPage('login');
    return { success: true, message: 'Registrasi berhasil! Silakan Login.' };
  };
  
  // FUNGSI LOGIN
  const handleLogin = (username, password) => {
    const userFound = appUsers.find( (user) => user.username === username && user.password === password );
    
    if (userFound) {
      // Cari data pelanggan di kedua list (INITIAL dan yang baru ditambahkan)
      const customerData = INITIAL_CUSTOMERS.find(c => c.username === username) || customers.find(c => c.username === username);
      
      if (customerData) {
        setUserRole({ ...userFound, customerId: customerData.id, customerName: customerData.name });
      } else {
        setUserRole(userFound); // Untuk admin (jika tidak ditemukan di CUSTOMERS)
      }
      return true;
    } else {
      return false;
    }
  };

  // FUNGSI LOGOUT
  const handleLogout = () => { setUserRole(null); };

  // FUNGSI TAMBAH PRODUK (Admin)
  const addProduct = (newProduct) => { 
    setProducts((prevProducts) => [ ...prevProducts, { id: Date.now(), ...newProduct } ]);
  };
  
  // FUNGSI EDIT PRODUK (Admin)
  const editProduct = (id, updatedFields) => {
    setProducts((prevProducts) => 
      prevProducts.map(product => 
        product.id === id ? { ...product, ...updatedFields } : product
      )
    );
  };
  
  // FUNGSI TAMBAH PESANAN (Customer)
  const addOrder = (orderItems, total) => {
    if (!userRole || !userRole.customerId) {
        alert("Terjadi kesalahan: Data pelanggan tidak ditemukan.");
        return;
    }

    const newOrder = {
        id: Date.now(),
        customerId: userRole.customerId,
        customerName: userRole.customerName,
        items: orderItems,
        total: total,
        status: 'Pending', 
        date: new Date().toLocaleDateString()
    };

    setOrders((prevOrders) => [...prevOrders, newOrder]);
    alert(`Pesanan berhasil dibuat! No. Order: ${newOrder.id}`);
  };


  // --- CONDITIONAL RENDERING ---

  const renderContent = () => {
    // Jika sudah login, tampilkan Dashboard
    if (userRole) {
      if (userRole.role === 'admin') {
        return ( 
          <AdminDashboard 
            onLogout={handleLogout} 
            products={products} 
            orders={orders}
            customers={customers}
            onAddProduct={addProduct}
            onEditProduct={editProduct}
          /> 
        );
      } else if (userRole.role === 'customer') {
        return ( 
          <CustomerDashboard 
            onLogout={handleLogout} 
            products={products}
            onAddOrder={addOrder}
          /> 
        );
      }
    } 
    
    // Jika belum login, tampilkan Login atau Register
    if (currentPage === 'register') {
      return <Register 
                onRegister={handleRegister} 
                onNavigate={() => setCurrentPage('login')} 
             />;
    } else {
      return <Login 
                onLogin={handleLogin} 
                onNavigate={() => setCurrentPage('register')}
             />;
    }
  };

  return (
    <div className="App">
      {renderContent()}
    </div>
  );
};

export default App;