import './App.css';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import ProductDetails from './pages/ProductDetails/ProductDetails';
import Products from './pages/Products/Products';
import ShoppingCart from './pages/ShoppingCart/ShoppingCart'
import Home from './pages/Home/Home'
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import FavoriteProducts from './pages/FavoriteProducts/FavoriteProducts';



function App() {
  return (
    <div>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#fff",
            color: "#111827",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          },
        }}
      />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/products' element={<Products />} />
        <Route path='/product-details/:id' element={<ProductDetails />} />
        <Route path='/favorite-products' element={<FavoriteProducts />} />
        <Route path='/shopping-cart' element={<ShoppingCart />} />
      </Routes>
    </div>
  );
}

export default App;
