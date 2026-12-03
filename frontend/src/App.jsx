
// import { useEffect, useState } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useNavigate,
//   Navigate
// } from "react-router-dom";
// import {
//   ShoppingCart,
//   Search,
//   User,
//   LogOut,
//   Package,
//   Plus,
//   Trash2,
//   Store
// } from "lucide-react";
// import api from "./api";
// import "./App.css";

// function getSavedUser() {
//   try {
//     return JSON.parse(localStorage.getItem("user")) || null;
//   } catch {
//     return null;
//   }
// }

// function Navbar({ user, cartCount, logout }) {
//   return (
//     <header className="navbar">
//       <Link to="/" className="brand">
//         <Store size={25} />
//         <span>SHOP<span className="brand-accent">EASE</span></span>
//       </Link>

//       <nav>
//         <Link to="/">Home</Link>
//         <Link to="/">Products</Link>

//         {user?.role === "admin" && (
//           <Link to="/admin">Admin Dashboard</Link>
//         )}

//         {user?.role === "customer" && (
//           <Link to="/cart" className="cart-link">
//             <ShoppingCart size={19} />
//             Cart ({cartCount})
//           </Link>
//         )}

//         {user ? (
//           <button className="nav-button" onClick={logout}>
//             <LogOut size={17} /> Logout
//           </button>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/register" className="nav-register">Register</Link>
//           </>
//         )}
//       </nav>
//     </header>
//   );
// }

// function Home({ user, addToCart }) {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadProducts = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get("/products", {
//         params: search ? { search } : {}
//       });
//       setProducts(response.data.products || []);
//       setError("");
//     } catch {
//       setError("Unable to load products. Please check whether the backend is running.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadProducts();
//   }, [search]);

//   return (
//     <main>
//       <section className="hero">
//         <div className="hero-content">
//           <p className="eyebrow">WELCOME TO SHOPEASE</p>
//           <h1>Find what you love.<br />Shop with confidence.</h1>
//           <p>Explore our collection of products at great prices.</p>
//           <a href="#products" className="primary-button">Explore Products</a>
//         </div>
//       </section>

//       <section className="products-section" id="products">
//         <div className="section-heading">
//           <div>
//             <p className="eyebrow">OUR COLLECTION</p>
//             <h2>Featured Products</h2>
//           </div>

//           <div className="search-box">
//             <Search size={19} />
//             <input
//               type="search"
//               placeholder="Search products..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//         </div>

//         {loading && <p className="status-message">Loading products...</p>}
//         {error && <p className="error-message">{error}</p>}

//         {!loading && !error && products.length === 0 && (
//           <div className="empty-state">
//             <Package size={40} />
//             <h3>No products available yet</h3>
//             <p>Our products will appear here once the admin adds them.</p>
//           </div>
//         )}

//         <div className="product-grid">
//           {products.map((product) => (
//             <article className="product-card" key={product._id}>
//               <div className="product-image">
//                 {product.image ? (
//                   <img src={product.image} alt={product.name} />
//                 ) : (
//                   <Package size={45} />
//                 )}
//               </div>

//               <div className="product-info">
//                 <span className="product-category">{product.category}</span>
//                 <h3>{product.name}</h3>
//                 <p className="product-description">{product.description}</p>

//                 <div className="product-bottom">
//                   <strong>₹{Number(product.price).toLocaleString("en-IN")}</strong>
//                   <button
//                     className="add-button"
//                     disabled={product.stock <= 0 || user?.role === "admin"}
//                     onClick={() => addToCart(product)}
//                   >
//                     {product.stock <= 0 ? "Out of stock" : "Add to cart"}
//                   </button>
//                 </div>
//                 <small>{product.stock} available</small>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }

// function AuthPage({ type, setUser }) {
//   const navigate = useNavigate();
//   const isRegister = type === "register";

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const endpoint = isRegister ? "/auth/register" : "/auth/login";
//       const response = await api.post(endpoint, form);

//       if (isRegister) {
//         navigate("/login", {
//           state: { message: "Registration successful. Please log in." }
//         });
//       } else {
//         localStorage.setItem("token", response.data.token);
//         localStorage.setItem("user", JSON.stringify(response.data.user));
//         setUser(response.data.user);
//         navigate(response.data.user.role === "admin" ? "/admin" : "/");
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || "Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="auth-page">
//       <form className="auth-card" onSubmit={handleSubmit}>
//         <p className="eyebrow">{isRegister ? "JOIN SHOPEASE" : "WELCOME BACK"}</p>
//         <h2>{isRegister ? "Create your account" : "Sign in to your account"}</h2>

//         {isRegister && (
//           <label>
//             Full name
//             <input
//               required
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//               placeholder="Enter your name"
//             />
//           </label>
//         )}

//         <label>
//           Email address
//           <input
//             type="email"
//             required
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//             placeholder="Enter your email"
//           />
//         </label>

//         <label>
//           Password
//           <input
//             type="password"
//             required
//             minLength={8}
//             value={form.password}
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//             placeholder="Enter your password"
//           />
//         </label>

//         {error && <p className="error-message">{error}</p>}

//         <button className="primary-button full-button" disabled={loading}>
//           {loading ? "Please wait..." : isRegister ? "Create Account" : "Login"}
//         </button>

//         <p className="auth-switch">
//           {isRegister ? "Already have an account?" : "Don't have an account?"}
//           {" "}
//           <Link to={isRegister ? "/login" : "/register"}>
//             {isRegister ? "Login" : "Register"}
//           </Link>
//         </p>
//       </form>
//     </main>
//   );
// }

// function CartPage({ cart, updateQuantity, removeFromCart }) {
//   const total = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   return (
//     <main className="page-container">
//       <h2>Your Shopping Cart</h2>

//       {cart.length === 0 ? (
//         <div className="empty-state">
//           <ShoppingCart size={40} />
//           <h3>Your cart is empty</h3>
//           <Link to="/" className="primary-button">Continue Shopping</Link>
//         </div>
//       ) : (
//         <>
//           <div className="cart-list">
//             {cart.map((item) => (
//               <div className="cart-item" key={item._id}>
//                 <div>
//                   <h3>{item.name}</h3>
//                   <p>₹{item.price.toLocaleString("en-IN")}</p>
//                 </div>
//                 <div className="quantity-controls">
//                   <button onClick={() => updateQuantity(item._id, -1)}>−</button>
//                   <span>{item.quantity}</span>
//                   <button
//                     disabled={item.quantity >= item.stock}
//                     onClick={() => updateQuantity(item._id, 1)}
//                   >+</button>
//                 </div>
//                 <button className="remove-button" onClick={() => removeFromCart(item._id)}>
//                   <Trash2 size={18} /> Remove
//                 </button>
//               </div>
//             ))}
//           </div>

//           <div className="cart-total">
//             <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>
//             <p>Cash on Delivery will be available at checkout.</p>
//             <button className="primary-button" disabled>
//               Checkout — coming next
//             </button>
//           </div>
//         </>
//       )}
//     </main>
//   );
// }

// function AdminDashboard() {
//   const [products, setProducts] = useState([]);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");
//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     price: "",
//     category: "",
//     image: "",
//     stock: ""
//   });

//   const loadProducts = async () => {
//     try {
//       const response = await api.get("/products/admin/all");
//       setProducts(response.data);
//       setError("");
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not load admin products.");
//     }
//   };

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   const handleAdd = async (e) => {
//     e.preventDefault();
//     setError("");
//     setMessage("");

//     try {
//       await api.post("/products", {
//         ...form,
//         price: Number(form.price),
//         stock: Number(form.stock)
//       });

//       setForm({
//         name: "",
//         description: "",
//         price: "",
//         category: "",
//         image: "",
//         stock: ""
//       });

//       setMessage("Product added successfully.");
//       loadProducts();
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not add product.");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?")) return;

//     try {
//       await api.delete(`/products/${id}`);
//       setMessage("Product deleted successfully.");
//       loadProducts();
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not delete product.");
//     }
//   };

//   return (
//     <main className="page-container admin-page">
//       <div className="section-heading">
//         <div>
//           <p className="eyebrow">STORE MANAGEMENT</p>
//           <h2>Admin Dashboard</h2>
//         </div>
//         <span className="admin-label">Administrator</span>
//       </div>

//       <section className="admin-form-section">
//         <h3><Plus size={20} /> Add New Product</h3>

//         <form className="product-form" onSubmit={handleAdd}>
//           <label>
//             Product name
//             <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
//           </label>

//           <label>
//             Category
//             <input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
//           </label>

//           <label>
//             Price (₹)
//             <input type="number" min="0" step="0.01" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
//           </label>

//           <label>
//             Stock quantity
//             <input type="number" min="0" step="1" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
//           </label>

//           <label className="wide-field">
//             Image URL
//             <input type="url" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://example.com/image.jpg" />
//           </label>

//           <label className="wide-field">
//             Description
//             <textarea required rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
//           </label>

//           <button className="primary-button wide-field">Add Product</button>
//         </form>
//       </section>

//       {message && <p className="success-message">{message}</p>}
//       {error && <p className="error-message">{error}</p>}

//       <section className="admin-products">
//         <h3>Products ({products.length})</h3>

//         {products.length === 0 ? (
//           <p>No products added yet.</p>
//         ) : (
//           products.map((product) => (
//             <div className="admin-product-row" key={product._id}>
//               <div>
//                 <strong>{product.name}</strong>
//                 <p>{product.category} · ₹{product.price} · Stock: {product.stock}</p>
//               </div>
//               <button className="remove-button" onClick={() => handleDelete(product._id)}>
//                 <Trash2 size={17} /> Delete
//               </button>
//             </div>
//           ))
//         )}
//       </section>
//     </main>
//   );
// }

// function AppContent() {
//   const [user, setUser] = useState(getSavedUser);
//   const [cart, setCart] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("cart")) || [];
//     } catch {
//       return [];
//     }
//   });

//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   const addToCart = (product) => {
//     if (!user) {
//       window.location.href = "/login";
//       return;
//     }

//     setCart((current) => {
//       const existing = current.find((item) => item._id === product._id);

//       if (existing) {
//         if (existing.quantity >= product.stock) return current;

//         return current.map((item) =>
//           item._id === product._id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }

//       if (product.stock <= 0) return current;

//       return [...current, { ...product, quantity: 1 }];
//     });
//   };

//   const updateQuantity = (id, amount) => {
//     setCart((current) =>
//       current
//         .map((item) =>
//           item._id === id
//             ? { ...item, quantity: item.quantity + amount }
//             : item
//         )
//         .filter((item) => item.quantity > 0)
//     );
//   };

//   const removeFromCart = (id) => {
//     setCart((current) => current.filter((item) => item._id !== id));
//   };

//   const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

//   return (
//     <>
//       <Navbar user={user} cartCount={cartCount} logout={logout} />

//       <Routes>
//         <Route path="/" element={<Home user={user} addToCart={addToCart} />} />
//         <Route path="/login" element={<AuthPage type="login" setUser={setUser} />} />
//         <Route path="/register" element={<AuthPage type="register" setUser={setUser} />} />

//         <Route
//           path="/cart"
//           element={user?.role === "customer"
//             ? <CartPage cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} />
//             : <Navigate to="/login" replace />}
//         />

//         <Route
//           path="/admin"
//           element={user?.role === "admin"
//             ? <AdminDashboard />
//             : <Navigate to="/login" replace />}
//         />

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>

//       <footer className="footer">
//         <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
//       </footer>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppContent />
//     </BrowserRouter>
//   );
// }
// import { useEffect, useState } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useNavigate,
//   Navigate
// } from "react-router-dom";
// import {
//   ShoppingCart,
//   Search,
//   LogOut,
//   Package,
//   Plus,
//   Trash2,
//   Store
// } from "lucide-react";
// import api from "./api";
// import "./App.css";

// function getSavedUser() {
//   try {
//     return JSON.parse(localStorage.getItem("user")) || null;
//   } catch {
//     return null;
//   }
// }

// function Navbar({ user, cartCount, logout }) {
//   return (
//     <header className="navbar">
//       <Link to="/" className="brand">
//         <Store size={25} />
//         <span>SHOP<span className="brand-accent">EASE</span></span>
//       </Link>

//       <nav>
//         <Link to="/">Home</Link>
//         <Link to="/">Products</Link>

//         {user?.role === "admin" && (
//           <Link to="/admin">Admin Dashboard</Link>
//         )}

//         {user?.role === "customer" && (
//           <Link to="/cart" className="cart-link">
//             <ShoppingCart size={19} />
//             Cart ({cartCount})
//           </Link>
//         )}

//         {user ? (
//           <button className="nav-button" onClick={logout}>
//             <LogOut size={17} /> Logout
//           </button>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/register" className="nav-register">Register</Link>
//           </>
//         )}
//       </nav>
//     </header>
//   );
// }

// function Home({ user, addToCart }) {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadProducts = async () => {
//     try {
//       setLoading(true);
//       // Note: Our simple backend doesn't support search params yet, so we fetch all
//       const response = await api.get("/products");
//       // The backend returns a direct array
//       setProducts(response.data || []); 
//       setError("");
//     } catch {
//       setError("Unable to load products. Please check whether the backend is running.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   // Filter products locally based on search
//   const filteredProducts = products.filter(p => 
//     p.name.toLowerCase().includes(search.toLowerCase()) || 
//     p.category.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <main>
//       {/* UPDATED HERO SECTION FOR SAREE BUSINESS */}
//       <section 
//         className="hero" 
//         style={{
//           backgroundImage: "url('https://images.unsplash.com/photo-1610030469983-98e550d615ef?q=80&w=1920&auto=format&fit=crop')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           position: "relative",
//           color: "white",
//           minHeight: "500px",
//           display: "flex",
//           alignItems: "center"
//         }}
//       >
//         {/* Dark overlay to make text readable */}
//         <div style={{
//           position: "absolute",
//           top: 0, left: 0, right: 0, bottom: 0,
//           backgroundColor: "rgba(15, 23, 42, 0.65)",
//           zIndex: 0
//         }}></div>

//         <div className="hero-content" style={{ position: "relative", zIndex: 1, padding: "0 9%" }}>
//           <p className="eyebrow" style={{ color: "#93c5fd" }}>WELCOME TO SHOPEASE</p>
//           <h1 style={{ color: "white", fontSize: "clamp(35px, 5vw, 55px)", lineHeight: "1.12", letterSpacing: "-2px", margin: "15px 0" }}>
//             Exquisite Sarees.<br />Crafted for Elegance.
//           </h1>
//           <p style={{ color: "#e2e8f0", fontSize: "17px", marginBottom: "28px" }}>
//             Explore our exclusive collection of premium silk and designer sarees.
//           </p>
//           <a href="#products" className="primary-button" style={{ border: "none" }}>Shop the Collection</a>
//         </div>
//       </section>

//       <section className="products-section" id="products">
//         <div className="section-heading">
//           <div>
//             <p className="eyebrow">OUR COLLECTION</p>
//             <h2>Featured Products</h2>
//           </div>

//           <div className="search-box">
//             <Search size={19} />
//             <input
//               type="search"
//               placeholder="Search products..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//         </div>

//         {loading && <p className="status-message">Loading products...</p>}
//         {error && <p className="error-message">{error}</p>}

//         {!loading && !error && filteredProducts.length === 0 && (
//           <div className="empty-state">
//             <Package size={40} />
//             <h3>No products available yet</h3>
//             <p>Our products will appear here once the admin adds them.</p>
//           </div>
//         )}

//         <div className="product-grid">
//           {filteredProducts.map((product) => (
//             <article className="product-card" key={product._id}>
//               <div className="product-image">
//                 {product.image ? (
//                   // FIXED: Added the backend base URL for uploaded images
//                   <img src={`http://localhost:5000${product.image}`} alt={product.name} />
//                 ) : (
//                   <Package size={45} />
//                 )}
//               </div>

//               <div className="product-info">
//                 <span className="product-category">{product.category}</span>
//                 <h3>{product.name}</h3>
//                 <p className="product-description">{product.description}</p>

//                 <div className="product-bottom">
//                   <strong>₹{Number(product.price).toLocaleString("en-IN")}</strong>
//                   <button
//                     className="add-button"
//                     disabled={product.stock <= 0 || user?.role === "admin"}
//                     onClick={() => addToCart(product)}
//                   >
//                     {product.stock <= 0 ? "Out of stock" : "Add to cart"}
//                   </button>
//                 </div>
//                 <small>{product.stock} available</small>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }

// function AuthPage({ type, setUser }) {
//   const navigate = useNavigate();
//   const isRegister = type === "register";

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const endpoint = isRegister ? "/auth/register" : "/auth/login";
//       const response = await api.post(endpoint, form);

//       if (isRegister) {
//         navigate("/login", {
//           state: { message: "Registration successful. Please log in." }
//         });
//       } else {
//         localStorage.setItem("token", response.data.token);
//         localStorage.setItem("user", JSON.stringify(response.data.user));
//         setUser(response.data.user);
//         navigate(response.data.user.role === "admin" ? "/admin" : "/");
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || "Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="auth-page">
//       <form className="auth-card" onSubmit={handleSubmit}>
//         <p className="eyebrow">{isRegister ? "JOIN SHOPEASE" : "WELCOME BACK"}</p>
//         <h2>{isRegister ? "Create your account" : "Sign in to your account"}</h2>

//         {isRegister && (
//           <label>
//             Full name
//             <input
//               required
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//               placeholder="Enter your name"
//             />
//           </label>
//         )}

//         <label>
//           Email address
//           <input
//             type="email"
//             required
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//             placeholder="Enter your email"
//           />
//         </label>

//         <label>
//           Password
//           <input
//             type="password"
//             required
//             minLength={6}
//             value={form.password}
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//             placeholder="Enter your password"
//           />
//         </label>

//         {error && <p className="error-message">{error}</p>}

//         <button className="primary-button full-button" disabled={loading}>
//           {loading ? "Please wait..." : isRegister ? "Create Account" : "Login"}
//         </button>

//         <p className="auth-switch">
//           {isRegister ? "Already have an account?" : "Don't have an account?"}
//           {" "}
//           <Link to={isRegister ? "/login" : "/register"}>
//             {isRegister ? "Login" : "Register"}
//           </Link>
//         </p>
//       </form>
//     </main>
//   );
// }

// function CartPage({ cart, updateQuantity, removeFromCart }) {
//   const total = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   return (
//     <main className="page-container">
//       <h2>Your Shopping Cart</h2>

//       {cart.length === 0 ? (
//         <div className="empty-state">
//           <ShoppingCart size={40} />
//           <h3>Your cart is empty</h3>
//           <Link to="/" className="primary-button">Continue Shopping</Link>
//         </div>
//       ) : (
//         <>
//           <div className="cart-list">
//             {cart.map((item) => (
//               <div className="cart-item" key={item._id}>
//                 <div>
//                   <h3>{item.name}</h3>
//                   <p>₹{item.price.toLocaleString("en-IN")}</p>
//                 </div>
//                 <div className="quantity-controls">
//                   <button onClick={() => updateQuantity(item._id, -1)}>−</button>
//                   <span>{item.quantity}</span>
//                   <button
//                     disabled={item.quantity >= item.stock}
//                     onClick={() => updateQuantity(item._id, 1)}
//                   >+</button>
//                 </div>
//                 <button className="remove-button" onClick={() => removeFromCart(item._id)}>
//                   <Trash2 size={18} /> Remove
//                 </button>
//               </div>
//             ))}
//           </div>

//           <div className="cart-total">
//             <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>
//             <p>Cash on Delivery will be available at checkout.</p>
//             {/* FIXED: Changed from button to Link so it navigates */}
//             <Link to="/checkout" className="primary-button" style={{ marginTop: "15px", display: "inline-block" }}>
//               Proceed to Checkout
//             </Link>
//           </div>
//         </>
//       )}
//     </main>
//   );
// }

// // --- NEW CHECKOUT PAGE ---
// function CheckoutPage({ cart, clearCart }) {
//   const [address, setAddress] = useState("");
//   const [phone, setPhone] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

//   const placeOrder = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       // Format items exactly as the backend expects
//       const formattedItems = cart.map(item => ({
//         product: item._id,
//         name: item.name,
//         price: item.price,
//         quantity: item.quantity
//       }));

//       await api.post("/orders", {
//         items: formattedItems,
//         totalAmount: total,
//         address,
//         phone
//       });

//       alert("Order placed successfully! You will pay on delivery.");
//       clearCart(); 
//       navigate("/"); 
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to place order");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="page-container">
//       <div className="section-heading">
//         <div>
//           <p className="eyebrow">SECURE CHECKOUT</p>
//           <h2>Complete Your Order</h2>
//         </div>
//       </div>

//       <div style={{ background: "#fff", padding: "30px", border: "1px solid #e5e7eb", maxWidth: "600px" }}>
//         <h3 style={{ marginTop: 0 }}>Payment Method: Cash on Delivery (COD)</h3>
//         <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "25px" }}>
//           Pay in cash when your order is delivered to your doorstep.
//         </p>

//         <form onSubmit={placeOrder}>
//           <label style={{ display: "block", marginBottom: "15px", fontWeight: "bold", fontSize: "14px" }}>
//             Delivery Address
//             <input 
//               required 
//               value={address} 
//               onChange={(e) => setAddress(e.target.value)} 
//               style={{ width: "100%", padding: "12px", marginTop: "8px", border: "1px solid #cbd5e1", fontWeight: "normal" }}
//               placeholder="Enter full delivery address"
//             />
//           </label>
//           <label style={{ display: "block", marginBottom: "25px", fontWeight: "bold", fontSize: "14px" }}>
//             Phone Number
//             <input 
//               required 
//               type="tel"
//               value={phone} 
//               onChange={(e) => setPhone(e.target.value)} 
//               style={{ width: "100%", padding: "12px", marginTop: "8px", border: "1px solid #cbd5e1", fontWeight: "normal" }}
//               placeholder="Enter 10-digit mobile number"
//             />
//           </label>
//           <button 
//             type="submit" 
//             className="primary-button" 
//             style={{ width: "100%", padding: "15px" }}
//             disabled={loading || cart.length === 0}
//           >
//             {loading ? "Processing..." : `Place Order (₹${total.toLocaleString("en-IN")})`}
//           </button>
//         </form>
//       </div>
//     </main>
//   );
// }
// // --------------------------

// function AdminDashboard() {
//   const [products, setProducts] = useState([]);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");
//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     price: "",
//     category: "",
//     stock: ""
//   });
//   const [imageFile, setImageFile] = useState(null);

//   const loadProducts = async () => {
//     try {
//       const response = await api.get("/products");
//       setProducts(response.data);
//       setError("");
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not load admin products.");
//     }
//   };

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   const handleAdd = async (e) => {
//     e.preventDefault();
//     setError("");
//     setMessage("");

//     if (!imageFile) {
//       setError("Please select an image file.");
//       return;
//     }

//     try {
//       const formData = new FormData();
//       formData.append("name", form.name);
//       formData.append("description", form.description);
//       formData.append("price", form.price);
//       formData.append("category", form.category);
//       formData.append("stock", form.stock);
//       formData.append("image", imageFile);

//       await api.post("/products", formData, {
//         headers: { "Content-Type": "multipart/form-data" }
//       });

//       setForm({ name: "", description: "", price: "", category: "", stock: "" });
//       setImageFile(null);
//       e.target.reset(); 
      
//       setMessage("Product added successfully.");
//       loadProducts();
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not add product.");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?")) return;

//     try {
//       await api.delete(`/products/${id}`);
//       setMessage("Product deleted successfully.");
//       loadProducts();
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not delete product.");
//     }
//   };

//   return (
//     <main className="page-container admin-page">
//       <div className="section-heading">
//         <div>
//           <p className="eyebrow">STORE MANAGEMENT</p>
//           <h2>Admin Dashboard</h2>
//         </div>
//         <span className="admin-label">Administrator</span>
//       </div>

//       <section className="admin-form-section">
//         <h3><Plus size={20} /> Add New Product</h3>

//         <form className="product-form" onSubmit={handleAdd}>
//           <label>
//             Product name
//             <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
//           </label>

//           <label>
//             Category
//             <input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
//           </label>

//           <label>
//             Price (₹)
//             <input type="number" min="0" step="0.01" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
//           </label>

//           <label>
//             Stock quantity
//             <input type="number" min="0" step="1" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
//           </label>

//           <label className="wide-field">
//             Product Image (File Upload)
//             <input 
//               type="file" 
//               accept="image/*" 
//               onChange={(e) => setImageFile(e.target.files[0])} 
//               required 
//             />
//           </label>

//           <label className="wide-field">
//             Description
//             <textarea required rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
//           </label>

//           <button type="submit" className="primary-button wide-field">Add Product</button>
//         </form>
//       </section>

//       {message && <p className="success-message">{message}</p>}
//       {error && <p className="error-message">{error}</p>}

//       <section className="admin-products">
//         <h3>Products ({products.length})</h3>

//         {products.length === 0 ? (
//           <p>No products added yet.</p>
//         ) : (
//           products.map((product) => (
//             <div className="admin-product-row" key={product._id}>
//               <div>
//                 <strong>{product.name}</strong>
//                 <p>{product.category} · ₹{product.price} · Stock: {product.stock}</p>
//               </div>
//               <button className="remove-button" onClick={() => handleDelete(product._id)}>
//                 <Trash2 size={17} /> Delete
//               </button>
//             </div>
//           ))
//         )}
//       </section>
//     </main>
//   );
// }

// function AppContent() {
//   const [user, setUser] = useState(getSavedUser);
//   const [cart, setCart] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("cart")) || [];
//     } catch {
//       return [];
//     }
//   });

//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   const addToCart = (product) => {
//     if (!user) {
//       window.location.href = "/login";
//       return;
//     }

//     setCart((current) => {
//       const existing = current.find((item) => item._id === product._id);

//       if (existing) {
//         if (existing.quantity >= product.stock) return current;

//         return current.map((item) =>
//           item._id === product._id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }

//       if (product.stock <= 0) return current;

//       return [...current, { ...product, quantity: 1 }];
//     });
//   };

//   const updateQuantity = (id, amount) => {
//     setCart((current) =>
//       current
//         .map((item) =>
//           item._id === id
//             ? { ...item, quantity: item.quantity + amount }
//             : item
//         )
//         .filter((item) => item.quantity > 0)
//     );
//   };

//   const removeFromCart = (id) => {
//     setCart((current) => current.filter((item) => item._id !== id));
//   };

//   const clearCart = () => setCart([]);

//   const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

//   return (
//     <>
//       <Navbar user={user} cartCount={cartCount} logout={logout} />

//       <Routes>
//         <Route path="/" element={<Home user={user} addToCart={addToCart} />} />
//         <Route path="/login" element={<AuthPage type="login" setUser={setUser} />} />
//         <Route path="/register" element={<AuthPage type="register" setUser={setUser} />} />

//         <Route
//           path="/cart"
//           element={user?.role === "customer"
//             ? <CartPage cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} />
//             : <Navigate to="/login" replace />}
//         />

//         <Route
//           path="/checkout"
//           element={user?.role === "customer"
//             ? <CheckoutPage cart={cart} clearCart={clearCart} />
//             : <Navigate to="/login" replace />}
//         />

//         <Route
//           path="/admin"
//           element={user?.role === "admin"
//             ? <AdminDashboard />
//             : <Navigate to="/login" replace />}
//         />

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>

//       <footer className="footer">
//         <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
//       </footer>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppContent />
//     </BrowserRouter>
//   );
// }
// import { useEffect, useState } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useNavigate,
//   Navigate
// } from "react-router-dom";
// import {
//   ShoppingCart,
//   Search,
//   LogOut,
//   Package,
//   Plus,
//   Trash2,
//   Store
// } from "lucide-react";
// import api from "./api";
// import "./App.css";

// function getSavedUser() {
//   try {
//     return JSON.parse(localStorage.getItem("user")) || null;
//   } catch {
//     return null;
//   }
// }

// function Navbar({ user, cartCount, logout }) {
//   return (
//     <header className="navbar">
//       <Link to="/" className="brand">
//         <Store size={25} />
//         <span>SHOP<span className="brand-accent">EASE</span></span>
//       </Link>

//       <nav>
//         <Link to="/">Home</Link>
//         <Link to="/">Products</Link>

//         {user?.role === "admin" && (
//           <Link to="/admin">Admin Dashboard</Link>
//         )}

//         {user?.role === "customer" && (
//           <Link to="/cart" className="cart-link">
//             <ShoppingCart size={19} />
//             Cart ({cartCount})
//           </Link>
//         )}

//         {user ? (
//           <button className="nav-button" onClick={logout}>
//             <LogOut size={17} /> Logout
//           </button>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/register" className="nav-register">Register</Link>
//           </>
//         )}
//       </nav>
//     </header>
//   );
// }

// function Home({ user, addToCart }) {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadProducts = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get("/products");
      
//       let productData = response.data;
//       if (response.data && !Array.isArray(response.data) && response.data.products) {
//         productData = response.data.products;
//       }
      
//       setProducts(Array.isArray(productData) ? productData : []);
//       setError("");
//     } catch (err) {
//       console.error(err);
//       setError("Unable to load products. Please check whether the backend is running.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   const filteredProducts = products.filter(p => 
//     (p.name && p.name.toLowerCase().includes(search.toLowerCase())) || 
//     (p.category && p.category.toLowerCase().includes(search.toLowerCase()))
//   );

//   return (
//     <main>
//       {/* HERO SECTION WITH YOUR CHOSEN IMAGE */}
//       <section 
//         className="hero" 
//         style={{
//           backgroundImage: "url('https://img.magnific.com/premium-photo/vibrant-traditional-fabric-hanging-against-turquoise-wall_1355444-19179.jpg?w=360')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           position: "relative",
//           color: "white",
//           minHeight: "500px",
//           display: "flex",
//           alignItems: "center"
//         }}
//       >
//         <div style={{
//           position: "absolute",
//           top: 0, left: 0, right: 0, bottom: 0,
//           backgroundColor: "rgba(15, 23, 42, 0.65)",
//           zIndex: 0
//         }}></div>

//         <div className="hero-content" style={{ position: "relative", zIndex: 1, padding: "0 9%" }}>
//           <p className="eyebrow" style={{ color: "#93c5fd" }}>WELCOME TO SHOPEASE</p>
//           <h1 style={{ color: "white", fontSize: "clamp(35px, 5vw, 55px)", lineHeight: "1.12", letterSpacing: "-2px", margin: "15px 0" }}>
//             Exquisite Sarees.<br />Crafted for Elegance.
//           </h1>
//           <p style={{ color: "#e2e8f0", fontSize: "17px", marginBottom: "28px" }}>
//             Explore our exclusive collection of premium silk and designer sarees.
//           </p>
//           <a href="#products" className="primary-button" style={{ border: "none" }}>Shop the Collection</a>
//         </div>
//       </section>

//       <section className="products-section" id="products">
//         <div className="section-heading">
//           <div>
//             <p className="eyebrow">OUR COLLECTION</p>
//             <h2>Featured Products</h2>
//           </div>

//           <div className="search-box">
//             <Search size={19} />
//             <input
//               type="search"
//               placeholder="Search products..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//         </div>

//         {loading && <p className="status-message">Loading products...</p>}
//         {error && <p className="error-message">{error}</p>}

//         {!loading && !error && filteredProducts.length === 0 && (
//           <div className="empty-state">
//             <Package size={40} />
//             <h3>No products available yet</h3>
//             <p>Our products will appear here once the admin adds them.</p>
//           </div>
//         )}

//         <div className="product-grid">
//           {filteredProducts.map((product) => (
//             <article className="product-card" key={product._id}>
//               <div className="product-image">
//                 {product.image ? (
//                   <img src={`http://localhost:5000${product.image}`} alt={product.name} />
//                 ) : (
//                   <Package size={45} />
//                 )}
//               </div>

//               <div className="product-info">
//                 <span className="product-category">{product.category}</span>
//                 <h3>{product.name}</h3>
//                 <p className="product-description">{product.description}</p>

//                 <div className="product-bottom">
//                   <strong>₹{Number(product.price).toLocaleString("en-IN")}</strong>
//                   <button
//                     className="add-button"
//                     disabled={product.stock <= 0 || user?.role === "admin"}
//                     onClick={() => addToCart(product)}
//                   >
//                     {product.stock <= 0 ? "Out of stock" : "Add to cart"}
//                   </button>
//                 </div>
//                 <small>{product.stock} available</small>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }

// function AuthPage({ type, setUser }) {
//   const navigate = useNavigate();
//   const isRegister = type === "register";

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const endpoint = isRegister ? "/auth/register" : "/auth/login";
//       const response = await api.post(endpoint, form);

//       if (isRegister) {
//         navigate("/login", {
//           state: { message: "Registration successful. Please log in." }
//         });
//       } else {
//         localStorage.setItem("token", response.data.token);
//         localStorage.setItem("user", JSON.stringify(response.data.user));
//         setUser(response.data.user);
//         navigate(response.data.user.role === "admin" ? "/admin" : "/");
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || "Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="auth-page">
//       <form className="auth-card" onSubmit={handleSubmit}>
//         <p className="eyebrow">{isRegister ? "JOIN SHOPEASE" : "WELCOME BACK"}</p>
//         <h2>{isRegister ? "Create your account" : "Sign in to your account"}</h2>

//         {isRegister && (
//           <label>
//             Full name
//             <input
//               required
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//               placeholder="Enter your name"
//             />
//           </label>
//         )}

//         <label>
//           Email address
//           <input
//             type="email"
//             required
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//             placeholder="Enter your email"
//           />
//         </label>

//         <label>
//           Password
//           <input
//             type="password"
//             required
//             minLength={6}
//             value={form.password}
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//             placeholder="Enter your password"
//           />
//         </label>

//         {error && <p className="error-message">{error}</p>}

//         <button className="primary-button full-button" disabled={loading}>
//           {loading ? "Please wait..." : isRegister ? "Create Account" : "Login"}
//         </button>

//         <p className="auth-switch">
//           {isRegister ? "Already have an account?" : "Don't have an account?"}
//           {" "}
//           <Link to={isRegister ? "/login" : "/register"}>
//             {isRegister ? "Login" : "Register"}
//           </Link>
//         </p>
//       </form>
//     </main>
//   );
// }

// function CartPage({ cart, updateQuantity, removeFromCart }) {
//   const total = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   return (
//     <main className="page-container">
//       <h2>Your Shopping Cart</h2>

//       {cart.length === 0 ? (
//         <div className="empty-state">
//           <ShoppingCart size={40} />
//           <h3>Your cart is empty</h3>
//           <Link to="/" className="primary-button">Continue Shopping</Link>
//         </div>
//       ) : (
//         <>
//           <div className="cart-list">
//             {cart.map((item) => (
//               <div className="cart-item" key={item._id}>
//                 <div>
//                   <h3>{item.name}</h3>
//                   <p>₹{item.price.toLocaleString("en-IN")}</p>
//                 </div>
//                 <div className="quantity-controls">
//                   <button onClick={() => updateQuantity(item._id, -1)}>−</button>
//                   <span>{item.quantity}</span>
//                   <button
//                     disabled={item.quantity >= item.stock}
//                     onClick={() => updateQuantity(item._id, 1)}
//                   >+</button>
//                 </div>
//                 <button className="remove-button" onClick={() => removeFromCart(item._id)}>
//                   <Trash2 size={18} /> Remove
//                 </button>
//               </div>
//             ))}
//           </div>

//           <div className="cart-total">
//             <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>
//             <p>Cash on Delivery will be available at checkout.</p>
//             <Link to="/checkout" className="primary-button" style={{ marginTop: "15px", display: "inline-block" }}>
//               Proceed to Checkout
//             </Link>
//           </div>
//         </>
//       )}
//     </main>
//   );
// }

// function CheckoutPage({ cart, clearCart }) {
//   const [address, setAddress] = useState("");
//   const [phone, setPhone] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

//   const placeOrder = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const formattedItems = cart.map(item => ({
//         product: item._id,
//         name: item.name,
//         price: item.price,
//         quantity: item.quantity
//       }));

//       await api.post("/orders", {
//         items: formattedItems,
//         totalAmount: total,
//         address,
//         phone
//       });

//       alert("Order placed successfully! You will pay on delivery.");
//       clearCart(); 
//       navigate("/"); 
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to place order");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="page-container">
//       <div className="section-heading">
//         <div>
//           <p className="eyebrow">SECURE CHECKOUT</p>
//           <h2>Complete Your Order</h2>
//         </div>
//       </div>

//       <div style={{ background: "#fff", padding: "30px", border: "1px solid #e5e7eb", maxWidth: "600px" }}>
//         <h3 style={{ marginTop: 0 }}>Payment Method: Cash on Delivery (COD)</h3>
//         <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "25px" }}>
//           Pay in cash when your order is delivered to your doorstep.
//         </p>

//         <form onSubmit={placeOrder}>
//           <label style={{ display: "block", marginBottom: "15px", fontWeight: "bold", fontSize: "14px" }}>
//             Delivery Address
//             <input 
//               required 
//               value={address} 
//               onChange={(e) => setAddress(e.target.value)} 
//               style={{ width: "100%", padding: "12px", marginTop: "8px", border: "1px solid #cbd5e1", fontWeight: "normal" }}
//               placeholder="Enter full delivery address"
//             />
//           </label>
//           <label style={{ display: "block", marginBottom: "25px", fontWeight: "bold", fontSize: "14px" }}>
//             Phone Number
//             <input 
//               required 
//               type="tel"
//               value={phone} 
//               onChange={(e) => setPhone(e.target.value)} 
//               style={{ width: "100%", padding: "12px", marginTop: "8px", border: "1px solid #cbd5e1", fontWeight: "normal" }}
//               placeholder="Enter 10-digit mobile number"
//             />
//           </label>
//           <button 
//             type="submit" 
//             className="primary-button" 
//             style={{ width: "100%", padding: "15px" }}
//             disabled={loading || cart.length === 0}
//           >
//             {loading ? "Processing..." : `Place Order (₹${total.toLocaleString("en-IN")})`}
//           </button>
//         </form>
//       </div>
//     </main>
//   );
// }

// function AdminDashboard() {
//   const [products, setProducts] = useState([]);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");
//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     price: "",
//     category: "",
//     stock: ""
//   });
//   const [imageFile, setImageFile] = useState(null);

//   const loadProducts = async () => {
//     try {
//       const response = await api.get("/products");
//       let productData = response.data;
//       if (response.data && !Array.isArray(response.data) && response.data.products) {
//         productData = response.data.products;
//       }
//       setProducts(Array.isArray(productData) ? productData : []);
//       setError("");
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not load admin products.");
//     }
//   };

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   const handleAdd = async (e) => {
//     e.preventDefault();
//     setError("");
//     setMessage("");

//     if (!imageFile) {
//       setError("Please select an image file.");
//       return;
//     }

//     try {
//       const formData = new FormData();
//       formData.append("name", form.name);
//       formData.append("description", form.description);
//       formData.append("price", form.price);
//       formData.append("category", form.category);
//       formData.append("stock", form.stock);
//       formData.append("image", imageFile);

//       await api.post("/products", formData, {
//         headers: { "Content-Type": "multipart/form-data" }
//       });

//       setForm({ name: "", description: "", price: "", category: "", stock: "" });
//       setImageFile(null);
//       e.target.reset(); 
      
//       setMessage("Product added successfully.");
//       loadProducts();
//     } catch (err) {
//       // Added detailed logging for debugging
//       console.error("Backend Error Details:", err.response?.data);
//       setError(err.response?.data?.message || "Could not add product.");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?")) return;

//     try {
//       await api.delete(`/products/${id}`);
//       setMessage("Product deleted successfully.");
//       loadProducts();
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not delete product.");
//     }
//   };

//   return (
//     <main className="page-container admin-page">
//       <div className="section-heading">
//         <div>
//           <p className="eyebrow">STORE MANAGEMENT</p>
//           <h2>Admin Dashboard</h2>
//         </div>
//         <span className="admin-label">Administrator</span>
//       </div>

//       <section className="admin-form-section">
//         <h3><Plus size={20} /> Add New Product</h3>

//         <form className="product-form" onSubmit={handleAdd}>
//           <label>
//             Product name
//             <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
//           </label>

//           <label>
//             Category
//             <input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
//           </label>

//           <label>
//             Price (₹)
//             <input type="number" min="0" step="0.01" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
//           </label>

//           <label>
//             Stock quantity
//             <input type="number" min="0" step="1" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
//           </label>

//           <label className="wide-field">
//             Product Image (File Upload)
//             <input 
//               type="file" 
//               accept="image/*" 
//               onChange={(e) => setImageFile(e.target.files[0])} 
//               required 
//             />
//           </label>

//           <label className="wide-field">
//             Description
//             <textarea required rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
//           </label>

//           <button type="submit" className="primary-button wide-field">Add Product</button>
//         </form>
//       </section>

//       {message && <p className="success-message">{message}</p>}
//       {error && <p className="error-message">{error}</p>}

//       <section className="admin-products">
//         <h3>Products ({products.length})</h3>

//         {products.length === 0 ? (
//           <p>No products added yet.</p>
//         ) : (
//           products.map((product) => (
//             <div className="admin-product-row" key={product._id}>
//               <div>
//                 <strong>{product.name}</strong>
//                 <p>{product.category} · ₹{product.price} · Stock: {product.stock}</p>
//               </div>
//               <button className="remove-button" onClick={() => handleDelete(product._id)}>
//                 <Trash2 size={17} /> Delete
//               </button>
//             </div>
//           ))
//         )}
//       </section>
//     </main>
//   );
// }

// function AppContent() {
//   const [user, setUser] = useState(getSavedUser);
//   const [cart, setCart] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("cart")) || [];
//     } catch {
//       return [];
//     }
//   });

//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   const addToCart = (product) => {
//     if (!user) {
//       window.location.href = "/login";
//       return;
//     }

//     setCart((current) => {
//       const existing = current.find((item) => item._id === product._id);

//       if (existing) {
//         if (existing.quantity >= product.stock) return current;

//         return current.map((item) =>
//           item._id === product._id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }

//       if (product.stock <= 0) return current;

//       return [...current, { ...product, quantity: 1 }];
//     });
//   };

//   const updateQuantity = (id, amount) => {
//     setCart((current) =>
//       current
//         .map((item) =>
//           item._id === id
//             ? { ...item, quantity: item.quantity + amount }
//             : item
//         )
//         .filter((item) => item.quantity > 0)
//     );
//   };

//   const removeFromCart = (id) => {
//     setCart((current) => current.filter((item) => item._id !== id));
//   };

//   const clearCart = () => setCart([]);

//   const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

//   return (
//     <>
//       <Navbar user={user} cartCount={cartCount} logout={logout} />

//       <Routes>
//         <Route path="/" element={<Home user={user} addToCart={addToCart} />} />
//         <Route path="/login" element={<AuthPage type="login" setUser={setUser} />} />
//         <Route path="/register" element={<AuthPage type="register" setUser={setUser} />} />

//         <Route
//           path="/cart"
//           element={user?.role === "customer"
//             ? <CartPage cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} />
//             : <Navigate to="/login" replace />}
//         />

//         <Route
//           path="/checkout"
//           element={user?.role === "customer"
//             ? <CheckoutPage cart={cart} clearCart={clearCart} />
//             : <Navigate to="/login" replace />}
//         />

//         <Route
//           path="/admin"
//           element={user?.role === "admin"
//             ? <AdminDashboard />
//             : <Navigate to="/login" replace />}
//         />

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>

//       <footer className="footer">
//         <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
//       </footer>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppContent />
//     </BrowserRouter>
//   );
// }
// import { useEffect, useState } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useNavigate,
//   Navigate
// } from "react-router-dom";
// import {
//   ShoppingCart,
//   Search,
//   LogOut,
//   Package,
//   Plus,
//   Trash2,
//   Store
// } from "lucide-react";
// import api from "./api";
// import "./App.css";

// function getSavedUser() {
//   try {
//     return JSON.parse(localStorage.getItem("user")) || null;
//   } catch {
//     return null;
//   }
// }

// function Navbar({ user, cartCount, logout, onOpenCart }) {
//   return (
//     <header className="navbar">
//       <Link to="/" className="brand">
//         <Store size={25} />
//         <span>SHOP<span className="brand-accent">EASE</span></span>
//       </Link>

//       <nav>
//         <Link to="/">Home</Link>
//         <Link to="/">Products</Link>

//         {user?.role === "admin" && (
//           <>
//             <Link to="/admin">Dashboard</Link>
//             <Link to="/admin/orders">Orders</Link>
//           </>
//         )}

//         {user?.role === "customer" && (
//           <button onClick={onOpenCart} className="cart-link" style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '7px' }}>
//             <ShoppingCart size={19} />
//             Cart ({cartCount})
//           </button>
//         )}

//         {user ? (
//           <button className="nav-button" onClick={logout}>
//             <LogOut size={17} /> Logout
//           </button>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/register" className="nav-register">Register</Link>
//           </>
//         )}
//       </nav>
//     </header>
//   );
// }

// function Home({ user, addToCart }) {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadProducts = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get("/products");
      
//       let productData = response.data;
//       if (response.data && !Array.isArray(response.data) && response.data.products) {
//         productData = response.data.products;
//       }
      
//       setProducts(Array.isArray(productData) ? productData : []);
//       setError("");
//     } catch (err) {
//       console.error(err);
//       setError("Unable to load products. Please check whether the backend is running.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   const filteredProducts = products.filter(p => 
//     (p.name && p.name.toLowerCase().includes(search.toLowerCase())) || 
//     (p.category && p.category.toLowerCase().includes(search.toLowerCase()))
//   );

//   return (
//     <main>
//       <section 
//         className="hero" 
//         style={{
//           backgroundImage: "url('https://img.magnific.com/premium-photo/vibrant-traditional-fabric-hanging-against-turquoise-wall_1355444-19179.jpg?w=360')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           position: "relative",
//           color: "white",
//           minHeight: "500px",
//           display: "flex",
//           alignItems: "center"
//         }}
//       >
//         <div style={{
//           position: "absolute",
//           top: 0, left: 0, right: 0, bottom: 0,
//           backgroundColor: "rgba(15, 23, 42, 0.65)",
//           zIndex: 0
//         }}></div>

//         <div className="hero-content" style={{ position: "relative", zIndex: 1, padding: "0 9%" }}>
//           <p className="eyebrow" style={{ color: "#93c5fd" }}>WELCOME TO SHOPEASE</p>
//           <h1 style={{ color: "white", fontSize: "clamp(35px, 5vw, 55px)", lineHeight: "1.12", letterSpacing: "-2px", margin: "15px 0" }}>
//             Exquisite Sarees.<br />Crafted for Elegance.
//           </h1>
//           <p style={{ color: "#e2e8f0", fontSize: "17px", marginBottom: "28px" }}>
//             Explore our exclusive collection of premium silk and designer sarees.
//           </p>
//           <a href="#products" className="primary-button" style={{ border: "none" }}>Shop the Collection</a>
//         </div>
//       </section>

//       <section className="products-section" id="products">
//         <div className="section-heading">
//           <div>
//             <p className="eyebrow">OUR COLLECTION</p>
//             <h2>Featured Products</h2>
//           </div>

//           <div className="search-box">
//             <Search size={19} />
//             <input
//               type="search"
//               placeholder="Search products..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//         </div>

//         {loading && <p className="status-message">Loading products...</p>}
//         {error && <p className="error-message">{error}</p>}

//         {!loading && !error && filteredProducts.length === 0 && (
//           <div className="empty-state">
//             <Package size={40} />
//             <h3>No products available yet</h3>
//             <p>Our products will appear here once the admin adds them.</p>
//           </div>
//         )}

//         <div className="product-grid">
//           {filteredProducts.map((product) => (
//             <article className="product-card" key={product._id}>
//               <div className="product-image">
//                 {product.image ? (
//                   <img src={`http://localhost:5000${product.image}`} alt={product.name} />
//                 ) : (
//                   <Package size={45} />
//                 )}
//               </div>

//               <div className="product-info">
//                 <span className="product-category">{product.category}</span>
//                 <h3>{product.name}</h3>
//                 <p className="product-description">{product.description}</p>

//                 <div className="product-bottom">
//                   <strong>₹{Number(product.price).toLocaleString("en-IN")}</strong>
//                   <button
//                     className="add-button"
//                     disabled={product.stock <= 0 || user?.role === "admin"}
//                     onClick={() => addToCart(product)}
//                   >
//                     {product.stock <= 0 ? "Out of stock" : "Add to cart"}
//                   </button>
//                 </div>
//                 <small>{product.stock} available</small>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }

// function AuthPage({ type, setUser }) {
//   const navigate = useNavigate();
//   const isRegister = type === "register";

//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const endpoint = isRegister ? "/auth/register" : "/auth/login";
//       const response = await api.post(endpoint, form);

//       if (isRegister) {
//         navigate("/login", { state: { message: "Registration successful. Please log in." } });
//       } else {
//         localStorage.setItem("token", response.data.token);
//         localStorage.setItem("user", JSON.stringify(response.data.user));
//         setUser(response.data.user);
//         navigate(response.data.user.role === "admin" ? "/admin" : "/");
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || "Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="auth-page">
//       <form className="auth-card" onSubmit={handleSubmit}>
//         <p className="eyebrow">{isRegister ? "JOIN SHOPEASE" : "WELCOME BACK"}</p>
//         <h2>{isRegister ? "Create your account" : "Sign in to your account"}</h2>

//         {isRegister && (
//           <label>
//             Full name
//             <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" />
//           </label>
//         )}

//         <label>
//           Email address
//           <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Enter your email" />
//         </label>

//         <label>
//           Password
//           <input type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Enter your password" />
//         </label>

//         {error && <p className="error-message">{error}</p>}

//         <button className="primary-button full-button" disabled={loading}>
//           {loading ? "Please wait..." : isRegister ? "Create Account" : "Login"}
//         </button>

//         <p className="auth-switch">
//           {isRegister ? "Already have an account?" : "Don't have an account?"} {" "}
//           <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Login" : "Register"}</Link>
//         </p>
//       </form>
//     </main>
//   );
// }

// // --- SIDEBAR COMPONENT ---
// function CartSidebar({ isOpen, onClose, cart, updateQuantity, removeFromCart }) {
//   const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

//   return (
//     <>
//       {isOpen && (
//         <div onClick={onClose} style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 40 }} />
//       )}

//       <div style={{
//         position: "fixed", top: 0, right: 0, bottom: 0, width: "400px", maxWidth: "100%",
//         backgroundColor: "#fff", zIndex: 50, transform: isOpen ? "translateX(0)" : "translateX(100%)",
//         transition: "transform 0.3s ease-in-out", display: "flex", flexDirection: "column",
//         boxShadow: "-5px 0 15px rgba(0,0,0,0.1)"
//       }}>
//         <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px", borderBottom: "1px solid #e5e7eb" }}>
//           <h2 style={{ margin: 0, fontSize: "20px" }}>Your Cart</h2>
//           <button onClick={onClose} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: "24px" }}>×</button>
//         </div>

//         <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
//           {cart.length === 0 ? (
//             <div style={{ textAlign: "center", marginTop: "50px", color: "#64748b" }}>
//               <ShoppingCart size={40} style={{ margin: "0 auto 10px" }} />
//               <p>Your cart is empty</p>
//             </div>
//           ) : (
//             cart.map(item => (
//               <div key={item._id} style={{ display: "flex", gap: "15px", marginBottom: "20px", borderBottom: "1px solid #f1f5f9", paddingBottom: "20px" }}>
//                 <img src={`http://localhost:5000${item.image}`} alt={item.name} style={{ width: "80px", height: "100px", objectFit: "cover", borderRadius: "4px" }} />
//                 <div style={{ flex: 1 }}>
//                   <h4 style={{ margin: "0 0 5px", fontSize: "14px", fontWeight: "600" }}>{item.name}</h4>
//                   <p style={{ margin: "0 0 10px", color: "#64748b", fontSize: "13px" }}>₹{item.price.toLocaleString("en-IN")}</p>
                  
//                   <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//                     <div style={{ display: "flex", alignItems: "center", border: "1px solid #cbd5e1", borderRadius: "4px" }}>
//                       <button onClick={() => updateQuantity(item._id, -1)} style={{ padding: "2px 10px", background: "transparent", border: "none", cursor: "pointer" }}>-</button>
//                       <span style={{ padding: "0 10px", fontSize: "14px" }}>{item.quantity}</span>
//                       <button onClick={() => updateQuantity(item._id, 1)} disabled={item.quantity >= item.stock} style={{ padding: "2px 10px", background: "transparent", border: "none", cursor: "pointer" }}>+</button>
//                     </div>
//                     <button onClick={() => removeFromCart(item._id)} style={{ background: "transparent", border: "none", color: "#dc2626", cursor: "pointer" }}>
//                       <Trash2 size={16} />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>

//         {cart.length > 0 && (
//           <div style={{ padding: "20px", borderTop: "1px solid #e5e7eb", background: "#f8fafc" }}>
//             <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", fontSize: "18px", fontWeight: "bold" }}>
//               <span>Total:</span>
//               <span>₹{total.toLocaleString("en-IN")}</span>
//             </div>
//             <Link to="/checkout" onClick={onClose} className="primary-button" style={{ width: "100%", padding: "15px", display: "block", textAlign: "center" }}>
//               Proceed to Checkout
//             </Link>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }
// // -------------------------

// function CheckoutPage({ cart, clearCart }) {
//   const [address, setAddress] = useState("");
//   const [phone, setPhone] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

//   const placeOrder = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const formattedItems = cart.map(item => ({
//         product: item._id, name: item.name, price: item.price, quantity: item.quantity
//       }));

//       await api.post("/orders", { items: formattedItems, totalAmount: total, address, phone });

//       alert("Order placed successfully! You will pay on delivery.");
//       clearCart(); 
//       navigate("/"); 
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to place order");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="page-container">
//       <div className="section-heading">
//         <div>
//           <p className="eyebrow">SECURE CHECKOUT</p>
//           <h2>Complete Your Order</h2>
//         </div>
//       </div>

//       <div style={{ background: "#fff", padding: "30px", border: "1px solid #e5e7eb", maxWidth: "600px" }}>
//         <h3 style={{ marginTop: 0 }}>Payment Method: Cash on Delivery (COD)</h3>
//         <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "25px" }}>Pay in cash when your order is delivered to your doorstep.</p>

//         <form onSubmit={placeOrder}>
//           <label style={{ display: "block", marginBottom: "15px", fontWeight: "bold", fontSize: "14px" }}>
//             Delivery Address
//             <input required value={address} onChange={(e) => setAddress(e.target.value)} style={{ width: "100%", padding: "12px", marginTop: "8px", border: "1px solid #cbd5e1", fontWeight: "normal" }} placeholder="Enter full delivery address" />
//           </label>
//           <label style={{ display: "block", marginBottom: "25px", fontWeight: "bold", fontSize: "14px" }}>
//             Phone Number
//             <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: "100%", padding: "12px", marginTop: "8px", border: "1px solid #cbd5e1", fontWeight: "normal" }} placeholder="Enter 10-digit mobile number" />
//           </label>
//           <button type="submit" className="primary-button" style={{ width: "100%", padding: "15px" }} disabled={loading || cart.length === 0}>
//             {loading ? "Processing..." : `Place Order (₹${total.toLocaleString("en-IN")})`}
//           </button>
//         </form>
//       </div>
//     </main>
//   );
// }

// function AdminDashboard() {
//   const [products, setProducts] = useState([]);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");
//   const [form, setForm] = useState({ name: "", description: "", price: "", category: "", stock: "" });
//   const [imageFile, setImageFile] = useState(null);

//   const loadProducts = async () => {
//     try {
//       const response = await api.get("/products");
//       let productData = response.data;
//       if (response.data && !Array.isArray(response.data) && response.data.products) {
//         productData = response.data.products;
//       }
//       setProducts(Array.isArray(productData) ? productData : []);
//       setError("");
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not load admin products.");
//     }
//   };

//   useEffect(() => { loadProducts(); }, []);

//   const handleAdd = async (e) => {
//     e.preventDefault();
//     setError(""); setMessage("");
//     if (!imageFile) { setError("Please select an image file."); return; }

//     try {
//       const formData = new FormData();
//       formData.append("name", form.name);
//       formData.append("description", form.description);
//       formData.append("price", form.price);
//       formData.append("category", form.category);
//       formData.append("stock", form.stock);
//       formData.append("image", imageFile);

//       await api.post("/products", formData, { headers: { "Content-Type": "multipart/form-data" } });

//       setForm({ name: "", description: "", price: "", category: "", stock: "" });
//       setImageFile(null);
//       e.target.reset(); 
//       setMessage("Product added successfully.");
//       loadProducts();
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not add product.");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?")) return;
//     try {
//       await api.delete(`/products/${id}`);
//       setMessage("Product deleted successfully.");
//       loadProducts();
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not delete product.");
//     }
//   };

//   return (
//     <main className="page-container admin-page">
//       <div className="section-heading">
//         <div>
//           <p className="eyebrow">STORE MANAGEMENT</p>
//           <h2>Admin Dashboard</h2>
//         </div>
//         <span className="admin-label">Administrator</span>
//       </div>

//       <section className="admin-form-section">
//         <h3><Plus size={20} /> Add New Product</h3>
//         <form className="product-form" onSubmit={handleAdd}>
//           <label>Product name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
//           <label>Category<input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></label>
//           <label>Price (₹)<input type="number" min="0" step="0.01" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
//           <label>Stock quantity<input type="number" min="0" step="1" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
//           <label className="wide-field">Product Image (File Upload)<input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} required /></label>
//           <label className="wide-field">Description<textarea required rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
//           <button type="submit" className="primary-button wide-field">Add Product</button>
//         </form>
//       </section>

//       {message && <p className="success-message">{message}</p>}
//       {error && <p className="error-message">{error}</p>}

//       <section className="admin-products">
//         <h3>Products ({products.length})</h3>
//         {products.length === 0 ? (
//           <p>No products added yet.</p>
//         ) : (
//           products.map((product) => (
//             <div className="admin-product-row" key={product._id}>
//               <div>
//                 <strong>{product.name}</strong>
//                 <p>{product.category} · ₹{product.price} · Stock: {product.stock}</p>
//               </div>
//               <button className="remove-button" onClick={() => handleDelete(product._id)}><Trash2 size={17} /> Delete</button>
//             </div>
//           ))
//         )}
//       </section>
//     </main>
//   );
// }

// // --- NEW ADMIN ORDERS PAGE ---
// function AdminOrders() {
//   const [orders, setOrders] = useState([]);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(true);

//   const loadOrders = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get("/orders");
//       setOrders(response.data);
//       setError("");
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not load orders.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadOrders();
//   }, []);

//   const handleStatusChange = async (orderId, newStatus) => {
//     try {
//       await api.put(`/orders/${orderId}`, { status: newStatus });
//       setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
//     } catch (err) {
//       alert("Failed to update status");
//     }
//   };

//   if (loading) return <p className="page-container">Loading orders...</p>;

//   return (
//     <main className="page-container admin-page">
//       <div className="section-heading">
//         <div>
//           <p className="eyebrow">STORE MANAGEMENT</p>
//           <h2>Manage Orders</h2>
//         </div>
//         <Link to="/admin" className="primary-button" style={{ padding: "10px 15px", fontSize: "12px" }}>
//           Back to Products
//         </Link>
//       </div>

//       {error && <p className="error-message">{error}</p>}

//       {orders.length === 0 ? (
//         <div className="empty-state">
//           <Package size={40} />
//           <h3>No orders yet</h3>
//           <p>When customers place orders, they will appear here.</p>
//         </div>
//       ) : (
//         <div className="cart-list">
//           {orders.map((order) => (
//             <div className="cart-item" key={order._id} style={{ display: "block" }}>
//               <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #e5e7eb", paddingBottom: "10px", marginBottom: "10px" }}>
//                 <div>
//                   <strong>Order ID: #{order._id.slice(-6)}</strong>
//                   <p style={{ fontSize: "12px", color: "#64748b" }}>Date: {new Date(order.createdAt).toLocaleString()}</p>
//                 </div>
//                 <div style={{ textAlign: "right" }}>
//                   <p style={{ fontWeight: "bold", color: "#2563eb", fontSize: "18px" }}>₹{order.totalAmount}</p>
//                   <span className="admin-label" style={{ background: order.status === "Pending" ? "#fef08a" : "#bbf7d0", color: "#000" }}>
//                     {order.status}
//                   </span>
//                 </div>
//               </div>

//               <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap" }}>
//                 <div style={{ flex: 1 }}>
//                   <strong style={{ fontSize: "14px" }}>Customer Details:</strong>
//                   <p style={{ fontSize: "13px" }}>Name: {order.user?.name || "User"}</p>
//                   <p style={{ fontSize: "13px" }}>Email: {order.user?.email || "N/A"}</p>
//                   <p style={{ fontSize: "13px" }}>Phone: {order.phone}</p>
//                   <p style={{ fontSize: "13px" }}>Address: {order.address}</p>
//                 </div>

//                 <div style={{ flex: 1 }}>
//                   <strong style={{ fontSize: "14px" }}>Items:</strong>
//                   {order.items.map((item, idx) => (
//                     <p key={idx} style={{ fontSize: "13px", margin: "4px 0" }}>
//                       • {item.name} (x{item.quantity}) - ₹{item.price * item.quantity}
//                     </p>
//                   ))}
//                 </div>

//                 <div style={{ alignSelf: "center" }}>
//                   <label style={{ fontSize: "12px", fontWeight: "bold", display: "block", marginBottom: "5px" }}>Update Status:</label>
//                   <select 
//                     value={order.status} 
//                     onChange={(e) => handleStatusChange(order._id, e.target.value)}
//                     style={{ padding: "8px", border: "1px solid #cbd5e1", borderRadius: "4px", background: "#fff", fontWeight: "bold" }}
//                   >
//                     <option value="Pending">Pending</option>
//                     <option value="Shipped">Shipped</option>
//                     <option value="Delivered">Delivered</option>
//                     <option value="Cancelled">Cancelled</option>
//                   </select>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </main>
//   );
// }
// // -----------------------------

// function AppContent() {
//   const [user, setUser] = useState(getSavedUser);
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [cart, setCart] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("cart")) || [];
//     } catch {
//       return [];
//     }
//   });

//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   const addToCart = (product) => {
//     if (!user) {
//       window.location.href = "/login";
//       return;
//     }

//     setCart((current) => {
//       const existing = current.find((item) => item._id === product._id);
//       if (existing) {
//         if (existing.quantity >= product.stock) return current;
//         return current.map((item) => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item);
//       }
//       if (product.stock <= 0) return current;
//       return [...current, { ...product, quantity: 1 }];
//     });
//     setIsCartOpen(true);
//   };

//   const updateQuantity = (id, amount) => {
//     setCart((current) =>
//       current.map((item) => item._id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0)
//     );
//   };

//   const removeFromCart = (id) => {
//     setCart((current) => current.filter((item) => item._id !== id));
//   };

//   const clearCart = () => setCart([]);

//   const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

//   return (
//     <>
//       <Navbar user={user} cartCount={cartCount} logout={logout} onOpenCart={() => setIsCartOpen(true)} />

//       <CartSidebar 
//         isOpen={isCartOpen} 
//         onClose={() => setIsCartOpen(false)} 
//         cart={cart} 
//         updateQuantity={updateQuantity} 
//         removeFromCart={removeFromCart} 
//       />

//       <Routes>
//         <Route path="/" element={<Home user={user} addToCart={addToCart} />} />
//         <Route path="/login" element={<AuthPage type="login" setUser={setUser} />} />
//         <Route path="/register" element={<AuthPage type="register" setUser={setUser} />} />
        
//         <Route path="/checkout" element={user?.role === "customer" ? <CheckoutPage cart={cart} clearCart={clearCart} /> : <Navigate to="/login" replace />} />
        
//         <Route path="/admin" element={user?.role === "admin" ? <AdminDashboard /> : <Navigate to="/login" replace />} />
        
//         <Route path="/admin/orders" element={user?.role === "admin" ? <AdminOrders /> : <Navigate to="/login" replace />} />

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>

//       <footer className="footer">
//         <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
//       </footer>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppContent />
//     </BrowserRouter>
//   );
// }
// import { useEffect, useState } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useNavigate,
//   Navigate
// } from "react-router-dom";
// import {
//   ShoppingCart,
//   Search,
//   LogOut,
//   Package,
//   Plus,
//   Trash2,
//   Store,
//   ShieldCheck
// } from "lucide-react";
// import api from "./api";
// import "./App.css";

// function getSavedUser() {
//   try {
//     return JSON.parse(localStorage.getItem("user")) || null;
//   } catch {
//     return null;
//   }
// }

// function Navbar({ user, cartCount, logout, onOpenCart }) {
//   return (
//     <header className="navbar">
//       <Link to="/" className="brand">
//         <Store size={25} />
//         <span>SHOP<span className="brand-accent">EASE</span></span>
//       </Link>

//       <nav>
//         <Link to="/">Home</Link>
//         <Link to="/">Products</Link>

//         {/* Admin Navbar Links */}
//         {user?.role === "admin" && (
//           <>
//             <Link to="/admin">Dashboard</Link>
//             <Link to="/admin/orders">Orders</Link>
//           </>
//         )}

//         {/* Customer Cart Button */}
//         {user?.role === "customer" && (
//           <button onClick={onOpenCart} className="cart-link" style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '7px' }}>
//             <ShoppingCart size={19} />
//             Cart ({cartCount})
//           </button>
//         )}

//         {user ? (
//           <button className="nav-button" onClick={logout}>
//             <LogOut size={17} /> Logout
//           </button>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/register" className="nav-register">Sign up</Link>
//           </>
//         )}
//       </nav>
//     </header>
//   );
// }

// function Home({ user, addToCart }) {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadProducts = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get("/products");
//       let productData = response.data;
//       if (response.data && !Array.isArray(response.data) && response.data.products) {
//         productData = response.data.products;
//       }
//       setProducts(Array.isArray(productData) ? productData : []);
//       setError("");
//     } catch (err) {
//       setError("Unable to load products. Please check whether the backend is running.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   const filteredProducts = products.filter(p => 
//     (p.name && p.name.toLowerCase().includes(search.toLowerCase())) || 
//     (p.category && p.category.toLowerCase().includes(search.toLowerCase()))
//   );

//   return (
//     <main>
//       <section 
//         className="hero" 
//         style={{
//           backgroundImage: "url('https://img.magnific.com/premium-photo/vibrant-traditional-fabric-hanging-against-turquoise-wall_1355444-19179.jpg?w=360')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           position: "relative",
//           color: "white",
//           minHeight: "500px",
//           display: "flex",
//           alignItems: "center"
//         }}
//       >
//         <div style={{
//           position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
//           backgroundColor: "rgba(15, 23, 42, 0.65)", zIndex: 0
//         }}></div>

//         <div className="hero-content" style={{ position: "relative", zIndex: 1, padding: "0 9%" }}>
//           <p className="eyebrow" style={{ color: "#93c5fd" }}>WELCOME TO SHOPEASE</p>
//           <h1 style={{ color: "white", fontSize: "clamp(35px, 5vw, 55px)", lineHeight: "1.12", letterSpacing: "-2px", margin: "15px 0" }}>
//             Exquisite Sarees.<br />Crafted for Elegance.
//           </h1>
//           <p style={{ color: "#e2e8f0", fontSize: "17px", marginBottom: "28px" }}>
//             Explore our exclusive collection of premium silk and designer sarees.
//           </p>
//           <a href="#products" className="primary-button" style={{ border: "none" }}>Shop the Collection</a>
//         </div>
//       </section>

//       <section className="products-section" id="products">
//         <div className="section-heading">
//           <div>
//             <p className="eyebrow">OUR COLLECTION</p>
//             <h2>Featured Products</h2>
//           </div>

//           <div className="search-box">
//             <Search size={19} />
//             <input
//               type="search" placeholder="Search products..." value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//         </div>

//         {loading && <p className="status-message">Loading products...</p>}
//         {error && <p className="error-message">{error}</p>}

//         {!loading && !error && filteredProducts.length === 0 && (
//           <div className="empty-state">
//             <Package size={40} />
//             <h3>No products available yet</h3>
//             <p>Our products will appear here once the admin adds them.</p>
//           </div>
//         )}

//         <div className="product-grid">
//           {filteredProducts.map((product) => (
//             <article className="product-card" key={product._id}>
//               <div className="product-image">
//                 {product.image ? (
//                   <img src={`http://localhost:5000${product.image}`} alt={product.name} />
//                 ) : (
//                   <Package size={45} />
//                 )}
//               </div>

//               <div className="product-info">
//                 <span className="product-category">{product.category}</span>
//                 <h3>{product.name}</h3>
//                 <p className="product-description">{product.description}</p>

//                 <div className="product-bottom">
//                   <strong>₹{Number(product.price).toLocaleString("en-IN")}</strong>
//                   <button
//                     className="add-button"
//                     disabled={product.stock <= 0 || user?.role === "admin"}
//                     onClick={() => addToCart(product)}
//                   >
//                     {product.stock <= 0 ? "Out of stock" : "Add to cart"}
//                   </button>
//                 </div>
//                 <small>{product.stock} available</small>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }

// // --- CUSTOMER LOGIN/REGISTER ---
// function AuthPage({ type, setUser }) {
//   const navigate = useNavigate();
//   const isRegister = type === "register";
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const endpoint = isRegister ? "/auth/register" : "/auth/login";
//       const response = await api.post(endpoint, form);

//       if (isRegister) {
//         navigate("/login", { state: { message: "Registration successful. Please log in." } });
//       } else {
//         if (response.data.user.role === "admin") {
//           setError("Please use the Admin Login portal in the footer.");
//           setLoading(false);
//           return;
//         }
//         localStorage.setItem("token", response.data.token);
//         localStorage.setItem("user", JSON.stringify(response.data.user));
//         setUser(response.data.user);
//         navigate("/");
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || "Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="auth-page">
//       <form className="auth-card" onSubmit={handleSubmit}>
//         <p className="eyebrow">{isRegister ? "JOIN SHOPEASE" : "WELCOME BACK"}</p>
//         <h2>{isRegister ? "Create your account" : "Sign in to your account"}</h2>

//         {isRegister && (
//           <label>Full name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" /></label>
//         )}
//         <label>Email address<input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Enter your email" /></label>
//         <label>Password<input type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Enter your password" /></label>

//         {error && <p className="error-message">{error}</p>}

//         <button className="primary-button full-button" disabled={loading}>
//           {loading ? "Please wait..." : isRegister ? "Create Account" : "Login"}
//         </button>

//         <p className="auth-switch">
//           {isRegister ? "Already have an account?" : "Don't have an account?"} {" "}
//           <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Login" : "Register"}</Link>
//         </p>
//       </form>
//     </main>
//   );
// }

// // --- NEW: DEDICATED ADMIN LOGIN ---
// function AdminLogin({ setUser }) {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const response = await api.post("/auth/login", form);

//       if (response.data.user.role !== "admin") {
//         setError("Access Denied: You are not an administrator.");
//         setLoading(false);
//         return;
//       }

//       localStorage.setItem("token", response.data.token);
//       localStorage.setItem("user", JSON.stringify(response.data.user));
//       setUser(response.data.user);
//       navigate("/admin");
//     } catch (err) {
//       setError(err.response?.data?.message || "Invalid admin credentials.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="auth-page" style={{ background: "#1e293b" }}>
//       <form className="auth-card" onSubmit={handleSubmit} style={{ borderTop: "5px solid #2563eb" }}>
//         <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", color: "#2563eb" }}>
//           <ShieldCheck size={28} />
//           <h2 style={{ margin: 0, fontSize: "22px" }}>Admin Portal</h2>
//         </div>
        
//         <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "20px" }}>
//           Restricted access. Please log in with your administrator credentials.
//         </p>

//         <label>Admin Email<input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="admin@shop.com" /></label>
//         <label>Password<input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" /></label>

//         {error && <p className="error-message">{error}</p>}

//         <button className="primary-button full-button" disabled={loading} style={{ background: "#1e293b", borderColor: "#1e293b" }}>
//           {loading ? "Authenticating..." : "Access Dashboard"}
//         </button>
//       </form>
//     </main>
//   );
// }

// // --- SIDEBAR COMPONENT ---
// function CartSidebar({ isOpen, onClose, cart, updateQuantity, removeFromCart }) {
//   const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

//   return (
//     <>
//       {isOpen && (
//         <div onClick={onClose} style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 40 }} />
//       )}

//       <div style={{
//         position: "fixed", top: 0, right: 0, bottom: 0, width: "400px", maxWidth: "100%",
//         backgroundColor: "#fff", zIndex: 50, transform: isOpen ? "translateX(0)" : "translateX(100%)",
//         transition: "transform 0.3s ease-in-out", display: "flex", flexDirection: "column",
//         boxShadow: "-5px 0 15px rgba(0,0,0,0.1)"
//       }}>
//         <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px", borderBottom: "1px solid #e5e7eb" }}>
//           <h2 style={{ margin: 0, fontSize: "20px" }}>Your Cart</h2>
//           <button onClick={onClose} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: "24px" }}>×</button>
//         </div>

//         <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
//           {cart.length === 0 ? (
//             <div style={{ textAlign: "center", marginTop: "50px", color: "#64748b" }}>
//               <ShoppingCart size={40} style={{ margin: "0 auto 10px" }} />
//               <p>Your cart is empty</p>
//             </div>
//           ) : (
//             cart.map(item => (
//               <div key={item._id} style={{ display: "flex", gap: "15px", marginBottom: "20px", borderBottom: "1px solid #f1f5f9", paddingBottom: "20px" }}>
//                 <img src={`http://localhost:5000${item.image}`} alt={item.name} style={{ width: "80px", height: "100px", objectFit: "cover", borderRadius: "4px" }} />
//                 <div style={{ flex: 1 }}>
//                   <h4 style={{ margin: "0 0 5px", fontSize: "14px", fontWeight: "600" }}>{item.name}</h4>
//                   <p style={{ margin: "0 0 10px", color: "#64748b", fontSize: "13px" }}>₹{item.price.toLocaleString("en-IN")}</p>
                  
//                   <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//                     <div style={{ display: "flex", alignItems: "center", border: "1px solid #cbd5e1", borderRadius: "4px" }}>
//                       <button onClick={() => updateQuantity(item._id, -1)} style={{ padding: "2px 10px", background: "transparent", border: "none", cursor: "pointer" }}>-</button>
//                       <span style={{ padding: "0 10px", fontSize: "14px" }}>{item.quantity}</span>
//                       <button onClick={() => updateQuantity(item._id, 1)} disabled={item.quantity >= item.stock} style={{ padding: "2px 10px", background: "transparent", border: "none", cursor: "pointer" }}>+</button>
//                     </div>
//                     <button onClick={() => removeFromCart(item._id)} style={{ background: "transparent", border: "none", color: "#dc2626", cursor: "pointer" }}><Trash2 size={16} /></button>
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>

//         {cart.length > 0 && (
//           <div style={{ padding: "20px", borderTop: "1px solid #e5e7eb", background: "#f8fafc" }}>
//             <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", fontSize: "18px", fontWeight: "bold" }}>
//               <span>Total:</span><span>₹{total.toLocaleString("en-IN")}</span>
//             </div>
//             <Link to="/checkout" onClick={onClose} className="primary-button" style={{ width: "100%", padding: "15px", display: "block", textAlign: "center" }}>
//               Proceed to Checkout
//             </Link>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// function CheckoutPage({ cart, clearCart }) {
//   const [address, setAddress] = useState("");
//   const [phone, setPhone] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();
//   const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

//   const placeOrder = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const formattedItems = cart.map(item => ({
//         product: item._id, name: item.name, price: item.price, quantity: item.quantity
//       }));
//       await api.post("/orders", { items: formattedItems, totalAmount: total, address, phone });
//       alert("Order placed successfully! You will pay on delivery.");
//       clearCart(); 
//       navigate("/"); 
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to place order");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="page-container">
//       <div className="section-heading">
//         <div><p className="eyebrow">SECURE CHECKOUT</p><h2>Complete Your Order</h2></div>
//       </div>

//       <div style={{ background: "#fff", padding: "30px", border: "1px solid #e5e7eb", maxWidth: "600px" }}>
//         <h3 style={{ marginTop: 0 }}>Payment Method: Cash on Delivery (COD)</h3>
//         <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "25px" }}>Pay in cash when your order is delivered to your doorstep.</p>

//         <form onSubmit={placeOrder}>
//           <label style={{ display: "block", marginBottom: "15px", fontWeight: "bold", fontSize: "14px" }}>
//             Delivery Address
//             <input required value={address} onChange={(e) => setAddress(e.target.value)} style={{ width: "100%", padding: "12px", marginTop: "8px", border: "1px solid #cbd5e1", fontWeight: "normal" }} placeholder="Enter full delivery address" />
//           </label>
//           <label style={{ display: "block", marginBottom: "25px", fontWeight: "bold", fontSize: "14px" }}>
//             Phone Number
//             <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: "100%", padding: "12px", marginTop: "8px", border: "1px solid #cbd5e1", fontWeight: "normal" }} placeholder="Enter 10-digit mobile number" />
//           </label>
//           <button type="submit" className="primary-button" style={{ width: "100%", padding: "15px" }} disabled={loading || cart.length === 0}>
//             {loading ? "Processing..." : `Place Order (₹${total.toLocaleString("en-IN")})`}
//           </button>
//         </form>
//       </div>
//     </main>
//   );
// }

// function AdminDashboard() {
//   const [products, setProducts] = useState([]);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");
//   const [form, setForm] = useState({ name: "", description: "", price: "", category: "", stock: "" });
//   const [imageFile, setImageFile] = useState(null);

//   const loadProducts = async () => {
//     try {
//       const response = await api.get("/products");
//       let productData = response.data;
//       if (response.data && !Array.isArray(response.data) && response.data.products) {
//         productData = response.data.products;
//       }
//       setProducts(Array.isArray(productData) ? productData : []);
//       setError("");
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not load admin products.");
//     }
//   };

//   useEffect(() => { loadProducts(); }, []);

//   const handleAdd = async (e) => {
//     e.preventDefault();
//     setError(""); setMessage("");
//     if (!imageFile) { setError("Please select an image file."); return; }

//     try {
//       const formData = new FormData();
//       formData.append("name", form.name);
//       formData.append("description", form.description);
//       formData.append("price", form.price);
//       formData.append("category", form.category);
//       formData.append("stock", form.stock);
//       formData.append("image", imageFile);

//       await api.post("/products", formData, { headers: { "Content-Type": "multipart/form-data" } });
//       setForm({ name: "", description: "", price: "", category: "", stock: "" });
//       setImageFile(null);
//       e.target.reset(); 
//       setMessage("Product added successfully.");
//       loadProducts();
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not add product.");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?")) return;
//     try {
//       await api.delete(`/products/${id}`);
//       setMessage("Product deleted successfully.");
//       loadProducts();
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not delete product.");
//     }
//   };

//   return (
//     <main className="page-container admin-page">
//       <div className="section-heading">
//         <div><p className="eyebrow">STORE MANAGEMENT</p><h2>Admin Dashboard</h2></div>
//         <span className="admin-label">Administrator</span>
//       </div>

//       <section className="admin-form-section">
//         <h3><Plus size={20} /> Add New Product</h3>
//         <form className="product-form" onSubmit={handleAdd}>
//           <label>Product name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
//           <label>Category<input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></label>
//           <label>Price (₹)<input type="number" min="0" step="0.01" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
//           <label>Stock quantity<input type="number" min="0" step="1" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
//           <label className="wide-field">Product Image (File Upload)<input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} required /></label>
//           <label className="wide-field">Description<textarea required rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
//           <button type="submit" className="primary-button wide-field">Add Product</button>
//         </form>
//       </section>

//       {message && <p className="success-message">{message}</p>}
//       {error && <p className="error-message">{error}</p>}

//       <section className="admin-products">
//         <h3>Products ({products.length})</h3>
//         {products.length === 0 ? <p>No products added yet.</p> : (
//           products.map((product) => (
//             <div className="admin-product-row" key={product._id}>
//               <div><strong>{product.name}</strong><p>{product.category} · ₹{product.price} · Stock: {product.stock}</p></div>
//               <button className="remove-button" onClick={() => handleDelete(product._id)}><Trash2 size={17} /> Delete</button>
//             </div>
//           ))
//         )}
//       </section>
//     </main>
//   );
// }

// function AdminOrders() {
//   const [orders, setOrders] = useState([]);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(true);

//   const loadOrders = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get("/orders");
//       setOrders(response.data);
//       setError("");
//     } catch (err) {
//       setError(err.response?.data?.message || "Could not load orders.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { loadOrders(); }, []);

//   const handleStatusChange = async (orderId, newStatus) => {
//     try {
//       await api.put(`/orders/${orderId}`, { status: newStatus });
//       setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
//     } catch (err) {
//       alert("Failed to update status");
//     }
//   };

//   if (loading) return <p className="page-container">Loading orders...</p>;

//   return (
//     <main className="page-container admin-page">
//       <div className="section-heading">
//         <div><p className="eyebrow">STORE MANAGEMENT</p><h2>Manage Orders</h2></div>
//         <Link to="/admin" className="primary-button" style={{ padding: "10px 15px", fontSize: "12px" }}>Back to Products</Link>
//       </div>

//       {error && <p className="error-message">{error}</p>}

//       {orders.length === 0 ? (
//         <div className="empty-state"><Package size={40} /><h3>No orders yet</h3><p>When customers place orders, they will appear here.</p></div>
//       ) : (
//         <div className="cart-list">
//           {orders.map((order) => (
//             <div className="cart-item" key={order._id} style={{ display: "block" }}>
//               <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #e5e7eb", paddingBottom: "10px", marginBottom: "10px" }}>
//                 <div>
//                   <strong>Order ID: #{order._id.slice(-6)}</strong>
//                   <p style={{ fontSize: "12px", color: "#64748b" }}>Date: {new Date(order.createdAt).toLocaleString()}</p>
//                 </div>
//                 <div style={{ textAlign: "right" }}>
//                   <p style={{ fontWeight: "bold", color: "#2563eb", fontSize: "18px" }}>₹{order.totalAmount}</p>
//                   <span className="admin-label" style={{ background: order.status === "Pending" ? "#fef08a" : "#bbf7d0", color: "#000" }}>{order.status}</span>
//                 </div>
//               </div>

//               <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap" }}>
//                 <div style={{ flex: 1 }}>
//                   <strong style={{ fontSize: "14px" }}>Customer Details:</strong>
//                   <p style={{ fontSize: "13px" }}>Name: {order.user?.name || "User"}</p>
//                   <p style={{ fontSize: "13px" }}>Email: {order.user?.email || "N/A"}</p>
//                   <p style={{ fontSize: "13px" }}>Phone: {order.phone}</p>
//                   <p style={{ fontSize: "13px" }}>Address: {order.address}</p>
//                 </div>

//                 <div style={{ flex: 1 }}>
//                   <strong style={{ fontSize: "14px" }}>Items:</strong>
//                   {order.items.map((item, idx) => (
//                     <p key={idx} style={{ fontSize: "13px", margin: "4px 0" }}>• {item.name} (x{item.quantity}) - ₹{item.price * item.quantity}</p>
//                   ))}
//                 </div>

//                 <div style={{ alignSelf: "center" }}>
//                   <label style={{ fontSize: "12px", fontWeight: "bold", display: "block", marginBottom: "5px" }}>Update Status:</label>
//                   <select 
//                     value={order.status} onChange={(e) => handleStatusChange(order._id, e.target.value)}
//                     style={{ padding: "8px", border: "1px solid #cbd5e1", borderRadius: "4px", background: "#fff", fontWeight: "bold" }}
//                   >
//                     <option value="Pending">Pending</option>
//                     <option value="Shipped">Shipped</option>
//                     <option value="Delivered">Delivered</option>
//                     <option value="Cancelled">Cancelled</option>
//                   </select>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </main>
//   );
// }

// function AppContent() {
//   const [user, setUser] = useState(getSavedUser);
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [cart, setCart] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("cart")) || [];
//     } catch {
//       return [];
//     }
//   });

//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   const addToCart = (product) => {
//     if (!user) { window.location.href = "/login"; return; }
//     setCart((current) => {
//       const existing = current.find((item) => item._id === product._id);
//       if (existing) {
//         if (existing.quantity >= product.stock) return current;
//         return current.map((item) => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item);
//       }
//       if (product.stock <= 0) return current;
//       return [...current, { ...product, quantity: 1 }];
//     });
//     setIsCartOpen(true);
//   };

//   const updateQuantity = (id, amount) => {
//     setCart((current) =>
//       current.map((item) => item._id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0)
//     );
//   };

//   const removeFromCart = (id) => {
//     setCart((current) => current.filter((item) => item._id !== id));
//   };

//   const clearCart = () => setCart([]);
//   const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

//   return (
//     <>
//       <Navbar user={user} cartCount={cartCount} logout={logout} onOpenCart={() => setIsCartOpen(true)} />

//       <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} />

//       <Routes>
//         <Route path="/" element={<Home user={user} addToCart={addToCart} />} />
//         <Route path="/login" element={<AuthPage type="login" setUser={setUser} />} />
//         <Route path="/register" element={<AuthPage type="register" setUser={setUser} />} />
        
//         {/* NEW: Dedicated Admin Login Route */}
//         <Route path="/admin/login" element={<AdminLogin setUser={setUser} />} />

//         <Route path="/checkout" element={user?.role === "customer" ? <CheckoutPage cart={cart} clearCart={clearCart} /> : <Navigate to="/login" replace />} />
        
//         {/* Admin Protected Routes now redirect to /admin/login */}
//         <Route path="/admin" element={user?.role === "admin" ? <AdminDashboard /> : <Navigate to="/admin/login" replace />} />
//         <Route path="/admin/orders" element={user?.role === "admin" ? <AdminOrders /> : <Navigate to="/admin/login" replace />} />

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>

//       <footer className="footer">
//         <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
//         <Link to="/admin/login" style={{ fontSize: "12px", color: "#94a3b8", marginTop: "10px", display: "inline-block", textDecoration: "underline" }}>
//           Admin Portal Login
//         </Link>
//       </footer>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppContent />
//     </BrowserRouter>
//   );
// }

// import { useEffect, useState } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useNavigate,
//   Navigate
// } from "react-router-dom";
// import {
//   ShoppingCart,
//   Search,
//   LogOut,
//   Package,
//   Plus,
//   Trash2,
//   Store,
//   ShieldCheck
// } from "lucide-react";
// import api from "./api";
// import "./App.css";

// function getSavedUser() {
//   try {
//     return JSON.parse(localStorage.getItem("user")) || null;
//   } catch {
//     return null;
//   }
// }

// // NEW: Generate a separate cart key for each customer
// function getCartStorageKey(user) {
//   const userId = user?.id || user?._id;
//   return userId ? `cart_${userId}` : null;
// }

// // NEW: Load the logged-in customer's cart
// function getUserCart(user) {
//   if (user?.role !== "customer") return [];

//   const key = getCartStorageKey(user);
//   if (!key) return [];

//   try {
//     return JSON.parse(localStorage.getItem(key)) || [];
//   } catch {
//     return [];
//   }
// }

// function Navbar({ user, cartCount, logout, onOpenCart }) {
//   return (
//     <header className="navbar">
//       <Link to="/" className="brand">
//         <Store size={25} />
//         <span>SHOP<span className="brand-accent">EASE</span></span>
//       </Link>

//       <nav>
//         <Link to="/">Home</Link>
//         <Link to="/">Products</Link>

//         {/* Admin Navbar Links */}
//         {user?.role === "admin" && (
//           <>
//             <Link to="/admin">Dashboard</Link>
//             <Link to="/admin/orders">Orders</Link>
//           </>
//         )}

//         {/* Customer Cart Button */}
//         {user?.role === "customer" && (
//           <button
//             onClick={onOpenCart}
//             className="cart-link"
//             style={{
//               background: "transparent",
//               border: "none",
//               cursor: "pointer",
//               fontSize: "14px",
//               fontWeight: "600",
//               display: "flex",
//               alignItems: "center",
//               gap: "7px"
//             }}
//           >
//             <ShoppingCart size={19} />
//             Cart ({cartCount})
//           </button>
//         )}

//         {user ? (
//           <button className="nav-button" onClick={logout}>
//             <LogOut size={17} /> Logout
//           </button>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/register" className="nav-register">Sign up</Link>
//           </>
//         )}
//       </nav>
//     </header>
//   );
// }

// function Home({ user, addToCart }) {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadProducts = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get("/products");
//       let productData = response.data;

//       if (
//         response.data &&
//         !Array.isArray(response.data) &&
//         response.data.products
//       ) {
//         productData = response.data.products;
//       }

//       setProducts(Array.isArray(productData) ? productData : []);
//       setError("");
//     } catch (err) {
//       setError(
//         "Unable to load products. Please check whether the backend is running."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   const filteredProducts = products.filter(p =>
//     (p.name && p.name.toLowerCase().includes(search.toLowerCase())) ||
//     (p.category && p.category.toLowerCase().includes(search.toLowerCase()))
//   );

//   return (
//     <main>
//       <section
//         className="hero"
//         style={{
//           backgroundImage:
//             "url('https://img.magnific.com/premium-photo/vibrant-traditional-fabric-hanging-against-turquoise-wall_1355444-19179.jpg?w=360')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           position: "relative",
//           color: "white",
//           minHeight: "500px",
//           display: "flex",
//           alignItems: "center"
//         }}
//       >
//         <div
//           style={{
//             position: "absolute",
//             top: 0,
//             left: 0,
//             right: 0,
//             bottom: 0,
//             backgroundColor: "rgba(15, 23, 42, 0.65)",
//             zIndex: 0
//           }}
//         ></div>

//         <div
//           className="hero-content"
//           style={{
//             position: "relative",
//             zIndex: 1,
//             padding: "0 9%"
//           }}
//         >
//           <p className="eyebrow" style={{ color: "#93c5fd" }}>
//             WELCOME TO SHOPEASE
//           </p>

//           <h1
//             style={{
//               color: "white",
//               fontSize: "clamp(35px, 5vw, 55px)",
//               lineHeight: "1.12",
//               letterSpacing: "-2px",
//               margin: "15px 0"
//             }}
//           >
//             Exquisite Sarees.<br />Crafted for Elegance.
//           </h1>

//           <p
//             style={{
//               color: "#e2e8f0",
//               fontSize: "17px",
//               marginBottom: "28px"
//             }}
//           >
//             Explore our exclusive collection of premium silk and designer sarees.
//           </p>

//           <a
//             href="#products"
//             className="primary-button"
//             style={{ border: "none" }}
//           >
//             Shop the Collection
//           </a>
//         </div>
//       </section>

//       <section className="products-section" id="products">
//         <div className="section-heading">
//           <div>
//             <p className="eyebrow">OUR COLLECTION</p>
//             <h2>Featured Products</h2>
//           </div>

//           <div className="search-box">
//             <Search size={19} />
//             <input
//               type="search"
//               placeholder="Search products..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//         </div>

//         {loading && <p className="status-message">Loading products...</p>}
//         {error && <p className="error-message">{error}</p>}

//         {!loading && !error && filteredProducts.length === 0 && (
//           <div className="empty-state">
//             <Package size={40} />
//             <h3>No products available yet</h3>
//             <p>Our products will appear here once the admin adds them.</p>
//           </div>
//         )}

//         <div className="product-grid">
//           {filteredProducts.map((product) => (
//             <article className="product-card" key={product._id}>
//               <div className="product-image">
//                 {product.image ? (
//                   <img
//                     src={`http://localhost:5000${product.image}`}
//                     alt={product.name}
//                   />
//                 ) : (
//                   <Package size={45} />
//                 )}
//               </div>

//               <div className="product-info">
//                 <span className="product-category">{product.category}</span>
//                 <h3>{product.name}</h3>
//                 <p className="product-description">{product.description}</p>

//                 <div className="product-bottom">
//                   <strong>
//                     ₹{Number(product.price).toLocaleString("en-IN")}
//                   </strong>

//                   <button
//                     className="add-button"
//                     disabled={product.stock <= 0 || user?.role === "admin"}
//                     onClick={() => addToCart(product)}
//                   >
//                     {product.stock <= 0 ? "Out of stock" : "Add to cart"}
//                   </button>
//                 </div>

//                 <small>{product.stock} available</small>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }

// // --- CUSTOMER LOGIN/REGISTER ---
// function AuthPage({ type, setUser }) {
//   const navigate = useNavigate();
//   const isRegister = type === "register";
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const endpoint = isRegister ? "/auth/register" : "/auth/login";
//       const response = await api.post(endpoint, form);

//       if (isRegister) {
//         navigate("/login", {
//           state: { message: "Registration successful. Please log in." }
//         });
//       } else {
//         if (response.data.user.role === "admin") {
//           setError("Please use the Admin Login portal in the footer.");
//           setLoading(false);
//           return;
//         }

//         localStorage.setItem("token", response.data.token);
//         localStorage.setItem("user", JSON.stringify(response.data.user));
//         setUser(response.data.user);
//         navigate("/");
//       }
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//         "Something went wrong. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="auth-page">
//       <form className="auth-card" onSubmit={handleSubmit}>
//         <p className="eyebrow">
//           {isRegister ? "JOIN SHOPEASE" : "WELCOME BACK"}
//         </p>

//         <h2>
//           {isRegister ? "Create your account" : "Sign in to your account"}
//         </h2>

//         {isRegister && (
//           <label>
//             Full name
//             <input
//               required
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//               placeholder="Enter your name"
//             />
//           </label>
//         )}

//         <label>
//           Email address
//           <input
//             type="email"
//             required
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//             placeholder="Enter your email"
//           />
//         </label>

//         <label>
//           Password
//           <input
//             type="password"
//             required
//             minLength={6}
//             value={form.password}
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//             placeholder="Enter your password"
//           />
//         </label>

//         {error && <p className="error-message">{error}</p>}

//         <button className="primary-button full-button" disabled={loading}>
//           {loading
//             ? "Please wait..."
//             : isRegister
//               ? "Create Account"
//               : "Login"}
//         </button>

//         <p className="auth-switch">
//           {isRegister
//             ? "Already have an account?"
//             : "Don't have an account?"}{" "}
//           <Link to={isRegister ? "/login" : "/register"}>
//             {isRegister ? "Login" : "Register"}
//           </Link>
//         </p>
//       </form>
//     </main>
//   );
// }

// // --- DEDICATED ADMIN LOGIN ---
// function AdminLogin({ setUser }) {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     email: "",
//     password: ""
//   });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const response = await api.post("/auth/login", form);

//       if (response.data.user.role !== "admin") {
//         setError("Access Denied: You are not an administrator.");
//         setLoading(false);
//         return;
//       }

//       localStorage.setItem("token", response.data.token);
//       localStorage.setItem("user", JSON.stringify(response.data.user));
//       setUser(response.data.user);
//       navigate("/admin");
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Invalid admin credentials."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="auth-page" style={{ background: "#1e293b" }}>
//       <form
//         className="auth-card"
//         onSubmit={handleSubmit}
//         style={{ borderTop: "5px solid #2563eb" }}
//       >
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: "10px",
//             marginBottom: "20px",
//             color: "#2563eb"
//           }}
//         >
//           <ShieldCheck size={28} />
//           <h2 style={{ margin: 0, fontSize: "22px" }}>Admin Portal</h2>
//         </div>

//         <p
//           style={{
//             color: "#64748b",
//             fontSize: "14px",
//             marginBottom: "20px"
//           }}
//         >
//           Restricted access. Please log in with your administrator credentials.
//         </p>

//         <label>
//           Admin Email
//           <input
//             type="email"
//             required
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//             placeholder="admin@shop.com"
//           />
//         </label>

//         <label>
//           Password
//           <input
//             type="password"
//             required
//             value={form.password}
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//             placeholder="••••••••"
//           />
//         </label>

//         {error && <p className="error-message">{error}</p>}

//         <button
//           className="primary-button full-button"
//           disabled={loading}
//           style={{
//             background: "#1e293b",
//             borderColor: "#1e293b"
//           }}
//         >
//           {loading ? "Authenticating..." : "Access Dashboard"}
//         </button>
//       </form>
//     </main>
//   );
// }

// // --- SIDEBAR COMPONENT ---
// function CartSidebar({
//   isOpen,
//   onClose,
//   cart,
//   updateQuantity,
//   removeFromCart
// }) {
//   const total = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   return (
//     <>
//       {isOpen && (
//         <div
//           onClick={onClose}
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             right: 0,
//             bottom: 0,
//             backgroundColor: "rgba(0,0,0,0.5)",
//             zIndex: 40
//           }}
//         />
//       )}

//       <div
//         style={{
//           position: "fixed",
//           top: 0,
//           right: 0,
//           bottom: 0,
//           width: "400px",
//           maxWidth: "100%",
//           backgroundColor: "#fff",
//           zIndex: 50,
//           transform: isOpen ? "translateX(0)" : "translateX(100%)",
//           transition: "transform 0.3s ease-in-out",
//           display: "flex",
//           flexDirection: "column",
//           boxShadow: "-5px 0 15px rgba(0,0,0,0.1)"
//         }}
//       >
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             padding: "20px",
//             borderBottom: "1px solid #e5e7eb"
//           }}
//         >
//           <h2 style={{ margin: 0, fontSize: "20px" }}>Your Cart</h2>

//           <button
//             onClick={onClose}
//             style={{
//               background: "transparent",
//               border: "none",
//               cursor: "pointer",
//               fontSize: "24px"
//             }}
//           >
//             ×
//           </button>
//         </div>

//         <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
//           {cart.length === 0 ? (
//             <div
//               style={{
//                 textAlign: "center",
//                 marginTop: "50px",
//                 color: "#64748b"
//               }}
//             >
//               <ShoppingCart size={40} style={{ margin: "0 auto 10px" }} />
//               <p>Your cart is empty</p>
//             </div>
//           ) : (
//             cart.map(item => (
//               <div
//                 key={item._id}
//                 style={{
//                   display: "flex",
//                   gap: "15px",
//                   marginBottom: "20px",
//                   borderBottom: "1px solid #f1f5f9",
//                   paddingBottom: "20px"
//                 }}
//               >
//                 <img
//                   src={`http://localhost:5000${item.image}`}
//                   alt={item.name}
//                   style={{
//                     width: "80px",
//                     height: "100px",
//                     objectFit: "cover",
//                     borderRadius: "4px"
//                   }}
//                 />

//                 <div style={{ flex: 1 }}>
//                   <h4
//                     style={{
//                       margin: "0 0 5px",
//                       fontSize: "14px",
//                       fontWeight: "600"
//                     }}
//                   >
//                     {item.name}
//                   </h4>

//                   <p
//                     style={{
//                       margin: "0 0 10px",
//                       color: "#64748b",
//                       fontSize: "13px"
//                     }}
//                   >
//                     ₹{item.price.toLocaleString("en-IN")}
//                   </p>

//                   <div
//                     style={{
//                       display: "flex",
//                       justifyContent: "space-between",
//                       alignItems: "center"
//                     }}
//                   >
//                     <div
//                       style={{
//                         display: "flex",
//                         alignItems: "center",
//                         border: "1px solid #cbd5e1",
//                         borderRadius: "4px"
//                       }}
//                     >
//                       <button
//                         onClick={() => updateQuantity(item._id, -1)}
//                         style={{
//                           padding: "2px 10px",
//                           background: "transparent",
//                           border: "none",
//                           cursor: "pointer"
//                         }}
//                       >
//                         -
//                       </button>

//                       <span style={{ padding: "0 10px", fontSize: "14px" }}>
//                         {item.quantity}
//                       </span>

//                       <button
//                         onClick={() => updateQuantity(item._id, 1)}
//                         disabled={item.quantity >= item.stock}
//                         style={{
//                           padding: "2px 10px",
//                           background: "transparent",
//                           border: "none",
//                           cursor: "pointer"
//                         }}
//                       >
//                         +
//                       </button>
//                     </div>

//                     <button
//                       onClick={() => removeFromCart(item._id)}
//                       style={{
//                         background: "transparent",
//                         border: "none",
//                         color: "#dc2626",
//                         cursor: "pointer"
//                       }}
//                     >
//                       <Trash2 size={16} />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>

//         {cart.length > 0 && (
//           <div
//             style={{
//               padding: "20px",
//               borderTop: "1px solid #e5e7eb",
//               background: "#f8fafc"
//             }}
//           >
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 marginBottom: "15px",
//                 fontSize: "18px",
//                 fontWeight: "bold"
//               }}
//             >
//               <span>Total:</span>
//               <span>₹{total.toLocaleString("en-IN")}</span>
//             </div>

//             <Link
//               to="/checkout"
//               onClick={onClose}
//               className="primary-button"
//               style={{
//                 width: "100%",
//                 padding: "15px",
//                 display: "block",
//                 textAlign: "center"
//               }}
//             >
//               Proceed to Checkout
//             </Link>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// function CheckoutPage({ cart, clearCart }) {
//   const [address, setAddress] = useState("");
//   const [phone, setPhone] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const total = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   const placeOrder = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const formattedItems = cart.map(item => ({
//         product: item._id,
//         name: item.name,
//         price: item.price,
//         quantity: item.quantity
//       }));

//       await api.post("/orders", {
//         items: formattedItems,
//         totalAmount: total,
//         address,
//         phone
//       });

//       alert("Order placed successfully! You will pay on delivery.");
//       clearCart();
//       navigate("/");
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to place order");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="page-container">
//       <div className="section-heading">
//         <div>
//           <p className="eyebrow">SECURE CHECKOUT</p>
//           <h2>Complete Your Order</h2>
//         </div>
//       </div>

//       <div
//         style={{
//           background: "#fff",
//           padding: "30px",
//           border: "1px solid #e5e7eb",
//           maxWidth: "600px"
//         }}
//       >
//         <h3 style={{ marginTop: 0 }}>
//           Payment Method: Cash on Delivery (COD)
//         </h3>

//         <p
//           style={{
//             color: "#64748b",
//             fontSize: "14px",
//             marginBottom: "25px"
//           }}
//         >
//           Pay in cash when your order is delivered to your doorstep.
//         </p>

//         <form onSubmit={placeOrder}>
//           <label
//             style={{
//               display: "block",
//               marginBottom: "15px",
//               fontWeight: "bold",
//               fontSize: "14px"
//             }}
//           >
//             Delivery Address
//             <input
//               required
//               value={address}
//               onChange={(e) => setAddress(e.target.value)}
//               style={{
//                 width: "100%",
//                 padding: "12px",
//                 marginTop: "8px",
//                 border: "1px solid #cbd5e1",
//                 fontWeight: "normal"
//               }}
//               placeholder="Enter full delivery address"
//             />
//           </label>

//           <label
//             style={{
//               display: "block",
//               marginBottom: "25px",
//               fontWeight: "bold",
//               fontSize: "14px"
//             }}
//           >
//             Phone Number
//             <input
//               required
//               type="tel"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
//               style={{
//                 width: "100%",
//                 padding: "12px",
//                 marginTop: "8px",
//                 border: "1px solid #cbd5e1",
//                 fontWeight: "normal"
//               }}
//               placeholder="Enter 10-digit mobile number"
//             />
//           </label>

//           <button
//             type="submit"
//             className="primary-button"
//             style={{ width: "100%", padding: "15px" }}
//             disabled={loading || cart.length === 0}
//           >
//             {loading
//               ? "Processing..."
//               : `Place Order (₹${total.toLocaleString("en-IN")})`}
//           </button>
//         </form>
//       </div>
//     </main>
//   );
// }

// function AdminDashboard() {
//   const [products, setProducts] = useState([]);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");
//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     price: "",
//     category: "",
//     stock: ""
//   });
//   const [imageFile, setImageFile] = useState(null);

//   const loadProducts = async () => {
//     try {
//       const response = await api.get("/products");
//       let productData = response.data;

//       if (
//         response.data &&
//         !Array.isArray(response.data) &&
//         response.data.products
//       ) {
//         productData = response.data.products;
//       }

//       setProducts(Array.isArray(productData) ? productData : []);
//       setError("");
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Could not load admin products."
//       );
//     }
//   };

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   const handleAdd = async (e) => {
//     e.preventDefault();
//     setError("");
//     setMessage("");

//     if (!imageFile) {
//       setError("Please select an image file.");
//       return;
//     }

//     try {
//       const formData = new FormData();
//       formData.append("name", form.name);
//       formData.append("description", form.description);
//       formData.append("price", form.price);
//       formData.append("category", form.category);
//       formData.append("stock", form.stock);
//       formData.append("image", imageFile);

//       await api.post("/products", formData, {
//         headers: { "Content-Type": "multipart/form-data" }
//       });

//       setForm({
//         name: "",
//         description: "",
//         price: "",
//         category: "",
//         stock: ""
//       });

//       setImageFile(null);
//       e.target.reset();
//       setMessage("Product added successfully.");
//       loadProducts();
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Could not add product."
//       );
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?")) {
//       return;
//     }

//     try {
//       await api.delete(`/products/${id}`);
//       setMessage("Product deleted successfully.");
//       loadProducts();
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Could not delete product."
//       );
//     }
//   };

//   return (
//     <main className="page-container admin-page">
//       <div className="section-heading">
//         <div>
//           <p className="eyebrow">STORE MANAGEMENT</p>
//           <h2>Admin Dashboard</h2>
//         </div>

//         <span className="admin-label">Administrator</span>
//       </div>

//       <section className="admin-form-section">
//         <h3><Plus size={20} /> Add New Product</h3>

//         <form className="product-form" onSubmit={handleAdd}>
//           <label>
//             Product name
//             <input
//               required
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//             />
//           </label>

//           <label>
//             Category
//             <input
//               required
//               value={form.category}
//               onChange={(e) => setForm({ ...form, category: e.target.value })}
//             />
//           </label>

//           <label>
//             Price (₹)
//             <input
//               type="number"
//               min="0"
//               step="0.01"
//               required
//               value={form.price}
//               onChange={(e) => setForm({ ...form, price: e.target.value })}
//             />
//           </label>

//           <label>
//             Stock quantity
//             <input
//               type="number"
//               min="0"
//               step="1"
//               required
//               value={form.stock}
//               onChange={(e) => setForm({ ...form, stock: e.target.value })}
//             />
//           </label>

//           <label className="wide-field">
//             Product Image (File Upload)
//             <input
//               type="file"
//               accept="image/*"
//               onChange={(e) => setImageFile(e.target.files[0])}
//               required
//             />
//           </label>

//           <label className="wide-field">
//             Description
//             <textarea
//               required
//               rows="3"
//               value={form.description}
//               onChange={(e) => setForm({ ...form, description: e.target.value })}
//             />
//           </label>

//           <button type="submit" className="primary-button wide-field">
//             Add Product
//           </button>
//         </form>
//       </section>

//       {message && <p className="success-message">{message}</p>}
//       {error && <p className="error-message">{error}</p>}

//       <section className="admin-products">
//         <h3>Products ({products.length})</h3>

//         {products.length === 0 ? (
//           <p>No products added yet.</p>
//         ) : (
//           products.map((product) => (
//             <div className="admin-product-row" key={product._id}>
//               <div>
//                 <strong>{product.name}</strong>
//                 <p>
//                   {product.category} · ₹{product.price} · Stock: {product.stock}
//                 </p>
//               </div>

//               <button
//                 className="remove-button"
//                 onClick={() => handleDelete(product._id)}
//               >
//                 <Trash2 size={17} /> Delete
//               </button>
//             </div>
//           ))
//         )}
//       </section>
//     </main>
//   );
// }

// function AdminOrders() {
//   const [orders, setOrders] = useState([]);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(true);

//   const loadOrders = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get("/orders");
//       setOrders(response.data);
//       setError("");
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Could not load orders."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadOrders();
//   }, []);

//   const handleStatusChange = async (orderId, newStatus) => {
//     try {
//       await api.put(`/orders/${orderId}`, { status: newStatus });

//       setOrders(orders.map(o =>
//         o._id === orderId ? { ...o, status: newStatus } : o
//       ));
//     } catch (err) {
//       alert("Failed to update status");
//     }
//   };

//   if (loading) {
//     return <p className="page-container">Loading orders...</p>;
//   }

//   return (
//     <main className="page-container admin-page">
//       <div className="section-heading">
//         <div>
//           <p className="eyebrow">STORE MANAGEMENT</p>
//           <h2>Manage Orders</h2>
//         </div>

//         <Link
//           to="/admin"
//           className="primary-button"
//           style={{ padding: "10px 15px", fontSize: "12px" }}
//         >
//           Back to Products
//         </Link>
//       </div>

//       {error && <p className="error-message">{error}</p>}

//       {orders.length === 0 ? (
//         <div className="empty-state">
//           <Package size={40} />
//           <h3>No orders yet</h3>
//           <p>When customers place orders, they will appear here.</p>
//         </div>
//       ) : (
//         <div className="cart-list">
//           {orders.map((order) => (
//             <div
//               className="cart-item"
//               key={order._id}
//               style={{ display: "block" }}
//             >
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   borderBottom: "1px solid #e5e7eb",
//                   paddingBottom: "10px",
//                   marginBottom: "10px"
//                 }}
//               >
//                 <div>
//                   <strong>Order ID: #{order._id.slice(-6)}</strong>
//                   <p style={{ fontSize: "12px", color: "#64748b" }}>
//                     Date: {new Date(order.createdAt).toLocaleString()}
//                   </p>
//                 </div>

//                 <div style={{ textAlign: "right" }}>
//                   <p
//                     style={{
//                       fontWeight: "bold",
//                       color: "#2563eb",
//                       fontSize: "18px"
//                     }}
//                   >
//                     ₹{order.totalAmount}
//                   </p>

//                   <span
//                     className="admin-label"
//                     style={{
//                       background:
//                         order.status === "Pending" ? "#fef08a" : "#bbf7d0",
//                       color: "#000"
//                     }}
//                   >
//                     {order.status}
//                   </span>
//                 </div>
//               </div>

//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   gap: "20px",
//                   flexWrap: "wrap"
//                 }}
//               >
//                 <div style={{ flex: 1 }}>
//                   <strong style={{ fontSize: "14px" }}>
//                     Customer Details:
//                   </strong>

//                   <p style={{ fontSize: "13px" }}>
//                     Name: {order.user?.name || "User"}
//                   </p>

//                   <p style={{ fontSize: "13px" }}>
//                     Email: {order.user?.email || "N/A"}
//                   </p>

//                   <p style={{ fontSize: "13px" }}>
//                     Phone: {order.phone}
//                   </p>

//                   <p style={{ fontSize: "13px" }}>
//                     Address: {order.address}
//                   </p>
//                 </div>

//                 <div style={{ flex: 1 }}>
//                   <strong style={{ fontSize: "14px" }}>Items:</strong>

//                   {order.items.map((item, idx) => (
//                     <p
//                       key={idx}
//                       style={{ fontSize: "13px", margin: "4px 0" }}
//                     >
//                       • {item.name} (x{item.quantity}) - ₹
//                       {item.price * item.quantity}
//                     </p>
//                   ))}
//                 </div>

//                 <div style={{ alignSelf: "center" }}>
//                   <label
//                     style={{
//                       fontSize: "12px",
//                       fontWeight: "bold",
//                       display: "block",
//                       marginBottom: "5px"
//                     }}
//                   >
//                     Update Status:
//                   </label>

//                   <select
//                     value={order.status}
//                     onChange={(e) =>
//                       handleStatusChange(order._id, e.target.value)
//                     }
//                     style={{
//                       padding: "8px",
//                       border: "1px solid #cbd5e1",
//                       borderRadius: "4px",
//                       background: "#fff",
//                       fontWeight: "bold"
//                     }}
//                   >
//                     <option value="Pending">Pending</option>
//                     <option value="Shipped">Shipped</option>
//                     <option value="Delivered">Delivered</option>
//                     <option value="Cancelled">Cancelled</option>
//                   </select>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </main>
//   );
// }

// // --- MAIN APP CONTENT ---
// function AppContent() {
//   const [user, setUser] = useState(getSavedUser);
//   const [isCartOpen, setIsCartOpen] = useState(false);

//   // NEW: Load the cart belonging to the currently logged-in customer
//   const [cart, setCart] = useState(() => getUserCart(getSavedUser()));

//   // NEW: Switch carts when a different user logs in
//   const handleSetUser = (nextUser) => {
//     if (nextUser?.role === "customer") {
//       setCart(getUserCart(nextUser));
//     } else {
//       setCart([]);
//     }

//     setUser(nextUser);
//   };

//   // NEW: Save each customer's cart using their unique ID
//   const cartStorageKey = getCartStorageKey(user);

//   useEffect(() => {
//     if (user?.role === "customer" && cartStorageKey) {
//       localStorage.setItem(cartStorageKey, JSON.stringify(cart));
//     }
//   }, [cart, cartStorageKey, user?.role]);

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");

//     setUser(null);
//     setCart([]);
//     setIsCartOpen(false);
//   };

//   const addToCart = (product) => {
//     if (!user) {
//       window.location.href = "/login";
//       return;
//     }

//     if (user.role !== "customer") return;

//     setCart((current) => {
//       const existing = current.find(
//         (item) => item._id === product._id
//       );

//       if (existing) {
//         if (existing.quantity >= product.stock) return current;

//         return current.map((item) =>
//           item._id === product._id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }

//       if (product.stock <= 0) return current;

//       return [...current, { ...product, quantity: 1 }];
//     });

//     setIsCartOpen(true);
//   };

//   const updateQuantity = (id, amount) => {
//     setCart((current) =>
//       current
//         .map((item) =>
//           item._id === id
//             ? {
//                 ...item,
//                 quantity: Math.min(
//                   item.stock,
//                   item.quantity + amount
//                 )
//               }
//             : item
//         )
//         .filter((item) => item.quantity > 0)
//     );
//   };

//   const removeFromCart = (id) => {
//     setCart((current) =>
//       current.filter((item) => item._id !== id)
//     );
//   };

//   const clearCart = () => setCart([]);

//   const cartCount = cart.reduce(
//     (sum, item) => sum + item.quantity,
//     0
//   );

//   return (
//     <>
//       <Navbar
//         user={user}
//         cartCount={cartCount}
//         logout={logout}
//         onOpenCart={() => setIsCartOpen(true)}
//       />

//       <CartSidebar
//         isOpen={isCartOpen}
//         onClose={() => setIsCartOpen(false)}
//         cart={cart}
//         updateQuantity={updateQuantity}
//         removeFromCart={removeFromCart}
//       />

//       <Routes>
//         <Route
//           path="/"
//           element={<Home user={user} addToCart={addToCart} />}
//         />

//         <Route
//           path="/login"
//           element={<AuthPage type="login" setUser={handleSetUser} />}
//         />

//         <Route
//           path="/register"
//           element={<AuthPage type="register" setUser={handleSetUser} />}
//         />

//         {/* Dedicated Admin Login Route */}
//         <Route
//           path="/admin/login"
//           element={<AdminLogin setUser={handleSetUser} />}
//         />

//         <Route
//           path="/checkout"
//           element={
//             user?.role === "customer"
//               ? <CheckoutPage cart={cart} clearCart={clearCart} />
//               : <Navigate to="/login" replace />
//           }
//         />

//         {/* Admin Protected Routes */}
//         <Route
//           path="/admin"
//           element={
//             user?.role === "admin"
//               ? <AdminDashboard />
//               : <Navigate to="/admin/login" replace />
//           }
//         />

//         <Route
//           path="/admin/orders"
//           element={
//             user?.role === "admin"
//               ? <AdminOrders />
//               : <Navigate to="/admin/login" replace />
//           }
//         />

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>

//       <footer className="footer">
//         <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>

//         <Link
//           to="/admin/login"
//           style={{
//             fontSize: "12px",
//             color: "#94a3b8",
//             marginTop: "10px",
//             display: "inline-block",
//             textDecoration: "underline"
//           }}
//         >
//           Admin Portal Login
//         </Link>
//       </footer>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppContent />
//     </BrowserRouter>
//   );
// }

import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  Navigate
} from "react-router-dom";
import {
  ShoppingCart,
  Search,
  LogOut,
  Package,
  Plus,
  Trash2,
  Store,
  ShieldCheck
} from "lucide-react";
import api from "./api";
import "./App.css";

function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || null;
  } catch {
    return null;
  }
}

// NEW: Generate a separate cart key for each customer
function getCartStorageKey(user) {
  const userId = user?.id || user?._id;
  return userId ? `cart_${userId}` : null;
}

// NEW: Load the logged-in customer's cart
function getUserCart(user) {
  if (user?.role !== "customer") return [];

  const key = getCartStorageKey(user);
  if (!key) return [];

  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function Navbar({ user, cartCount, logout, onOpenCart }) {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <Store size={25} />
        <span>SHOP<span className="brand-accent">EASE</span></span>
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/">Products</Link>

        {/* Admin Navbar Links */}
        {user?.role === "admin" && (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/admin/orders">Orders</Link>
          </>
        )}

        {/* Customer Cart Button */}
        {user?.role === "customer" && (
          <button
            onClick={onOpenCart}
            className="cart-link"
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "7px"
            }}
          >
            <ShoppingCart size={19} />
            Cart ({cartCount})
          </button>
        )}

        {user ? (
          <button className="nav-button" onClick={logout}>
            <LogOut size={17} /> Logout
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="nav-register">Sign up</Link>
          </>
        )}
      </nav>
    </header>
  );
}

function Home({ user, addToCart }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get("/products");
      let productData = response.data;

      if (
        response.data &&
        !Array.isArray(response.data) &&
        response.data.products
      ) {
        productData = response.data.products;
      }

      setProducts(Array.isArray(productData) ? productData : []);
      setError("");
    } catch (err) {
      setError(
        "Unable to load products. Please check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = products.filter(p =>
    (p.name && p.name.toLowerCase().includes(search.toLowerCase())) ||
    (p.category && p.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <main>
      <section
        className="hero"
        style={{
          backgroundImage:
            "url('https://img.magnific.com/premium-photo/vibrant-traditional-fabric-hanging-against-turquoise-wall_1355444-19179.jpg?w=360')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          color: "white",
          minHeight: "500px",
          display: "flex",
          alignItems: "center"
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(15, 23, 42, 0.65)",
            zIndex: 0
          }}
        ></div>

        <div
          className="hero-content"
          style={{
            position: "relative",
            zIndex: 1,
            padding: "0 9%"
          }}
        >
          <p className="eyebrow" style={{ color: "#93c5fd" }}>
            WELCOME TO SHOPEASE
          </p>

          <h1
            style={{
              color: "white",
              fontSize: "clamp(35px, 5vw, 55px)",
              lineHeight: "1.12",
              letterSpacing: "-2px",
              margin: "15px 0"
            }}
          >
            Exquisite Sarees.<br />Crafted for Elegance.
          </h1>

          <p
            style={{
              color: "#e2e8f0",
              fontSize: "17px",
              marginBottom: "28px"
            }}
          >
            Explore our exclusive collection of premium silk and designer sarees.
          </p>

          <a
            href="#products"
            className="primary-button"
            style={{ border: "none" }}
          >
            Shop the Collection
          </a>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Featured Products</h2>
          </div>

          <div className="search-box">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading && <p className="status-message">Loading products...</p>}
        {error && <p className="error-message">{error}</p>}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="empty-state">
            <Package size={40} />
            <h3>No products available yet</h3>
            <p>Our products will appear here once the admin adds them.</p>
          </div>
        )}

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product._id}>
              <div className="product-image">
                {product.image ? (
                  <img
                    src={`${import.meta.env.VITE_API_URL}${product.image}`}
                    alt={product.name}
                  />
                ) : (
                  <Package size={45} />
                )}
              </div>

              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>

                <div className="product-bottom">
                  <strong>
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </strong>

                  <button
                    className="add-button"
                    disabled={product.stock <= 0 || user?.role === "admin"}
                    onClick={() => addToCart(product)}
                  >
                    {product.stock <= 0 ? "Out of stock" : "Add to cart"}
                  </button>
                </div>

                <small>{product.stock} available</small>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

// --- CUSTOMER LOGIN/REGISTER ---
function AuthPage({ type, setUser }) {
  const navigate = useNavigate();
  const isRegister = type === "register";
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      const response = await api.post(endpoint, form);

      if (isRegister) {
        navigate("/login", {
          state: { message: "Registration successful. Please log in." }
        });
      } else {
        if (response.data.user.role === "admin") {
          setError("Please use the Admin Login portal in the footer.");
          setLoading(false);
          return;
        }

        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        setUser(response.data.user);
        navigate("/");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">
          {isRegister ? "JOIN SHOPEASE" : "WELCOME BACK"}
        </p>

        <h2>
          {isRegister ? "Create your account" : "Sign in to your account"}
        </h2>

        {isRegister && (
          <label>
            Full name
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter your name"
            />
          </label>
        )}

        <label>
          Email address
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Enter your email"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            required
            minLength={6}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Enter your password"
          />
        </label>

        {error && <p className="error-message">{error}</p>}

        <button className="primary-button full-button" disabled={loading}>
          {loading
            ? "Please wait..."
            : isRegister
              ? "Create Account"
              : "Login"}
        </button>

        <p className="auth-switch">
          {isRegister
            ? "Already have an account?"
            : "Don't have an account?"}{" "}
          <Link to={isRegister ? "/login" : "/register"}>
            {isRegister ? "Login" : "Register"}
          </Link>
        </p>
      </form>
    </main>
  );
}

// --- DEDICATED ADMIN LOGIN ---
function AdminLogin({ setUser }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", form);

      if (response.data.user.role !== "admin") {
        setError("Access Denied: You are not an administrator.");
        setLoading(false);
        return;
      }

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      setUser(response.data.user);
      navigate("/admin");
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid admin credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page" style={{ background: "#1e293b" }}>
      <form
        className="auth-card"
        onSubmit={handleSubmit}
        style={{ borderTop: "5px solid #2563eb" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "20px",
            color: "#2563eb"
          }}
        >
          <ShieldCheck size={28} />
          <h2 style={{ margin: 0, fontSize: "22px" }}>Admin Portal</h2>
        </div>

        <p
          style={{
            color: "#64748b",
            fontSize: "14px",
            marginBottom: "20px"
          }}
        >
          Restricted access. Please log in with your administrator credentials.
        </p>

        <label>
          Admin Email
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="admin@shop.com"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
          />
        </label>

        {error && <p className="error-message">{error}</p>}

        <button
          className="primary-button full-button"
          disabled={loading}
          style={{
            background: "#1e293b",
            borderColor: "#1e293b"
          }}
        >
          {loading ? "Authenticating..." : "Access Dashboard"}
        </button>
      </form>
    </main>
  );
}

// --- SIDEBAR COMPONENT ---
function CartSidebar({
  isOpen,
  onClose,
  cart,
  updateQuantity,
  removeFromCart
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            zIndex: 40
          }}
        />
      )}

      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "400px",
          maxWidth: "100%",
          backgroundColor: "#fff",
          zIndex: 50,
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease-in-out",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-5px 0 15px rgba(0,0,0,0.1)"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px",
            borderBottom: "1px solid #e5e7eb"
          }}
        >
          <h2 style={{ margin: 0, fontSize: "20px" }}>Your Cart</h2>

          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontSize: "24px"
            }}
          >
            ×
          </button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
          {cart.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                marginTop: "50px",
                color: "#64748b"
              }}
            >
              <ShoppingCart size={40} style={{ margin: "0 auto 10px" }} />
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div
                key={item._id}
                style={{
                  display: "flex",
                  gap: "15px",
                  marginBottom: "20px",
                  borderBottom: "1px solid #f1f5f9",
                  paddingBottom: "20px"
                }}
              >
                <img
                  src={`${import.meta.env.VITE_API_URL}${item.image}`}
                  alt={item.name}
                  style={{
                    width: "80px",
                    height: "100px",
                    objectFit: "cover",
                    borderRadius: "4px"
                  }}
                />

                <div style={{ flex: 1 }}>
                  <h4
                    style={{
                      margin: "0 0 5px",
                      fontSize: "14px",
                      fontWeight: "600"
                    }}
                  >
                    {item.name}
                  </h4>

                  <p
                    style={{
                      margin: "0 0 10px",
                      color: "#64748b",
                      fontSize: "13px"
                    }}
                  >
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        border: "1px solid #cbd5e1",
                        borderRadius: "4px"
                      }}
                    >
                      <button
                        onClick={() => updateQuantity(item._id, -1)}
                        style={{
                          padding: "2px 10px",
                          background: "transparent",
                          border: "none",
                          cursor: "pointer"
                        }}
                      >
                        -
                      </button>

                      <span style={{ padding: "0 10px", fontSize: "14px" }}>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => updateQuantity(item._id, 1)}
                        disabled={item.quantity >= item.stock}
                        style={{
                          padding: "2px 10px",
                          background: "transparent",
                          border: "none",
                          cursor: "pointer"
                        }}
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item._id)}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "#dc2626",
                        cursor: "pointer"
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div
            style={{
              padding: "20px",
              borderTop: "1px solid #e5e7eb",
              background: "#f8fafc"
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "15px",
                fontSize: "18px",
                fontWeight: "bold"
              }}
            >
              <span>Total:</span>
              <span>₹{total.toLocaleString("en-IN")}</span>
            </div>

            <Link
              to="/checkout"
              onClick={onClose}
              className="primary-button"
              style={{
                width: "100%",
                padding: "15px",
                display: "block",
                textAlign: "center"
              }}
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

function CheckoutPage({ cart, clearCart }) {
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formattedItems = cart.map(item => ({
        product: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      }));

      await api.post("/orders", {
        items: formattedItems,
        totalAmount: total,
        address,
        phone
      });

      alert("Order placed successfully! You will pay on delivery.");
      clearCart();
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-container">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SECURE CHECKOUT</p>
          <h2>Complete Your Order</h2>
        </div>
      </div>

      <div
        style={{
          background: "#fff",
          padding: "30px",
          border: "1px solid #e5e7eb",
          maxWidth: "600px"
        }}
      >
        <h3 style={{ marginTop: 0 }}>
          Payment Method: Cash on Delivery (COD)
        </h3>

        <p
          style={{
            color: "#64748b",
            fontSize: "14px",
            marginBottom: "25px"
          }}
        >
          Pay in cash when your order is delivered to your doorstep.
        </p>

        <form onSubmit={placeOrder}>
          <label
            style={{
              display: "block",
              marginBottom: "15px",
              fontWeight: "bold",
              fontSize: "14px"
            }}
          >
            Delivery Address
            <input
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "8px",
                border: "1px solid #cbd5e1",
                fontWeight: "normal"
              }}
              placeholder="Enter full delivery address"
            />
          </label>

          <label
            style={{
              display: "block",
              marginBottom: "25px",
              fontWeight: "bold",
              fontSize: "14px"
            }}
          >
            Phone Number
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "8px",
                border: "1px solid #cbd5e1",
                fontWeight: "normal"
              }}
              placeholder="Enter 10-digit mobile number"
            />
          </label>

          <button
            type="submit"
            className="primary-button"
            style={{ width: "100%", padding: "15px" }}
            disabled={loading || cart.length === 0}
          >
            {loading
              ? "Processing..."
              : `Place Order (₹${total.toLocaleString("en-IN")})`}
          </button>
        </form>
      </div>
    </main>
  );
}

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: ""
  });
  const [imageFile, setImageFile] = useState(null);

  const loadProducts = async () => {
    try {
      const response = await api.get("/products");
      let productData = response.data;

      if (
        response.data &&
        !Array.isArray(response.data) &&
        response.data.products
      ) {
        productData = response.data.products;
      }

      setProducts(Array.isArray(productData) ? productData : []);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not load admin products."
      );
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!imageFile) {
      setError("Please select an image file.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("category", form.category);
      formData.append("stock", form.stock);
      formData.append("image", imageFile);

      await api.post("/products", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setForm({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: ""
      });

      setImageFile(null);
      e.target.reset();
      setMessage("Product added successfully.");
      loadProducts();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not add product."
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await api.delete(`/products/${id}`);
      setMessage("Product deleted successfully.");
      loadProducts();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not delete product."
      );
    }
  };

  return (
    <main className="page-container admin-page">
      <div className="section-heading">
        <div>
          <p className="eyebrow">STORE MANAGEMENT</p>
          <h2>Admin Dashboard</h2>
        </div>

        <span className="admin-label">Administrator</span>
      </div>

      <section className="admin-form-section">
        <h3><Plus size={20} /> Add New Product</h3>

        <form className="product-form" onSubmit={handleAdd}>
          <label>
            Product name
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>

          <label>
            Category
            <input
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </label>

          <label>
            Price (₹)
            <input
              type="number"
              min="0"
              step="0.01"
              required
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
          </label>

          <label>
            Stock quantity
            <input
              type="number"
              min="0"
              step="1"
              required
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
            />
          </label>

          <label className="wide-field">
            Product Image (File Upload)
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
              required
            />
          </label>

          <label className="wide-field">
            Description
            <textarea
              required
              rows="3"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </label>

          <button type="submit" className="primary-button wide-field">
            Add Product
          </button>
        </form>
      </section>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <section className="admin-products">
        <h3>Products ({products.length})</h3>

        {products.length === 0 ? (
          <p>No products added yet.</p>
        ) : (
          products.map((product) => (
            <div className="admin-product-row" key={product._id}>
              <div>
                <strong>{product.name}</strong>
                <p>
                  {product.category} · ₹{product.price} · Stock: {product.stock}
                </p>
              </div>

              <button
                className="remove-button"
                onClick={() => handleDelete(product._id)}
              >
                <Trash2 size={17} /> Delete
              </button>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get("/orders");
      setOrders(response.data);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not load orders."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await api.put(`/orders/${orderId}`, { status: newStatus });

      setOrders(orders.map(o =>
        o._id === orderId ? { ...o, status: newStatus } : o
      ));
    } catch (err) {
      alert("Failed to update status");
    }
  };

  if (loading) {
    return <p className="page-container">Loading orders...</p>;
  }

  return (
    <main className="page-container admin-page">
      <div className="section-heading">
        <div>
          <p className="eyebrow">STORE MANAGEMENT</p>
          <h2>Manage Orders</h2>
        </div>

        <Link
          to="/admin"
          className="primary-button"
          style={{ padding: "10px 15px", fontSize: "12px" }}
        >
          Back to Products
        </Link>
      </div>

      {error && <p className="error-message">{error}</p>}

      {orders.length === 0 ? (
        <div className="empty-state">
          <Package size={40} />
          <h3>No orders yet</h3>
          <p>When customers place orders, they will appear here.</p>
        </div>
      ) : (
        <div className="cart-list">
          {orders.map((order) => (
            <div
              className="cart-item"
              key={order._id}
              style={{ display: "block" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  borderBottom: "1px solid #e5e7eb",
                  paddingBottom: "10px",
                  marginBottom: "10px"
                }}
              >
                <div>
                  <strong>Order ID: #{order._id.slice(-6)}</strong>
                  <p style={{ fontSize: "12px", color: "#64748b" }}>
                    Date: {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                <div style={{ textAlign: "right" }}>
                  <p
                    style={{
                      fontWeight: "bold",
                      color: "#2563eb",
                      fontSize: "18px"
                    }}
                  >
                    ₹{order.totalAmount}
                  </p>

                  <span
                    className="admin-label"
                    style={{
                      background:
                        order.status === "Pending" ? "#fef08a" : "#bbf7d0",
                      color: "#000"
                    }}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "20px",
                  flexWrap: "wrap"
                }}
              >
                <div style={{ flex: 1 }}>
                  <strong style={{ fontSize: "14px" }}>
                    Customer Details:
                  </strong>

                  <p style={{ fontSize: "13px" }}>
                    Name: {order.user?.name || "User"}
                  </p>

                  <p style={{ fontSize: "13px" }}>
                    Email: {order.user?.email || "N/A"}
                  </p>

                  <p style={{ fontSize: "13px" }}>
                    Phone: {order.phone}
                  </p>

                  <p style={{ fontSize: "13px" }}>
                    Address: {order.address}
                  </p>
                </div>

                <div style={{ flex: 1 }}>
                  <strong style={{ fontSize: "14px" }}>Items:</strong>

                  {order.items.map((item, idx) => (
                    <p
                      key={idx}
                      style={{ fontSize: "13px", margin: "4px 0" }}
                    >
                      • {item.name} (x{item.quantity}) - ₹
                      {item.price * item.quantity}
                    </p>
                  ))}
                </div>

                <div style={{ alignSelf: "center" }}>
                  <label
                    style={{
                      fontSize: "12px",
                      fontWeight: "bold",
                      display: "block",
                      marginBottom: "5px"
                    }}
                  >
                    Update Status:
                  </label>

                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order._id, e.target.value)
                    }
                    style={{
                      padding: "8px",
                      border: "1px solid #cbd5e1",
                      borderRadius: "4px",
                      background: "#fff",
                      fontWeight: "bold"
                    }}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

// --- MAIN APP CONTENT ---
function AppContent() {
  const [user, setUser] = useState(getSavedUser);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // NEW: Load the cart belonging to the currently logged-in customer
  const [cart, setCart] = useState(() => getUserCart(getSavedUser()));

  // NEW: Switch carts when a different user logs in
  const handleSetUser = (nextUser) => {
    if (nextUser?.role === "customer") {
      setCart(getUserCart(nextUser));
    } else {
      setCart([]);
    }

    setUser(nextUser);
  };

  // NEW: Save each customer's cart using their unique ID
  const cartStorageKey = getCartStorageKey(user);

  useEffect(() => {
    if (user?.role === "customer" && cartStorageKey) {
      localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    }
  }, [cart, cartStorageKey, user?.role]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setCart([]);
    setIsCartOpen(false);
  };

  const addToCart = (product) => {
    if (!user) {
      window.location.href = "/login";
      return;
    }

    if (user.role !== "customer") return;

    setCart((current) => {
      const existing = current.find(
        (item) => item._id === product._id
      );

      if (existing) {
        if (existing.quantity >= product.stock) return current;

        return current.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      if (product.stock <= 0) return current;

      return [...current, { ...product, quantity: 1 }];
    });

    setIsCartOpen(true);
  };

  const updateQuantity = (id, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item._id === id
            ? {
                ...item,
                quantity: Math.min(
                  item.stock,
                  item.quantity + amount
                )
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((current) =>
      current.filter((item) => item._id !== id)
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <>
      <Navbar
        user={user}
        cartCount={cartCount}
        logout={logout}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />

      <Routes>
        <Route
          path="/"
          element={<Home user={user} addToCart={addToCart} />}
        />

        <Route
          path="/login"
          element={<AuthPage type="login" setUser={handleSetUser} />}
        />

        <Route
          path="/register"
          element={<AuthPage type="register" setUser={handleSetUser} />}
        />

        {/* Dedicated Admin Login Route */}
        <Route
          path="/admin/login"
          element={<AdminLogin setUser={handleSetUser} />}
        />

        <Route
          path="/checkout"
          element={
            user?.role === "customer"
              ? <CheckoutPage cart={cart} clearCart={clearCart} />
              : <Navigate to="/login" replace />
          }
        />

        {/* Admin Protected Routes */}
        <Route
          path="/admin"
          element={
            user?.role === "admin"
              ? <AdminDashboard />
              : <Navigate to="/admin/login" replace />
          }
        />

        <Route
          path="/admin/orders"
          element={
            user?.role === "admin"
              ? <AdminOrders />
              : <Navigate to="/admin/login" replace />
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer className="footer">
        <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>

        <Link
          to="/admin/login"
          style={{
            fontSize: "12px",
            color: "#94a3b8",
            marginTop: "10px",
            display: "inline-block",
            textDecoration: "underline"
          }}
        >
          Admin Portal Login
        </Link>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
