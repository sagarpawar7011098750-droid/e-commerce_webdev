import { Routes, Route, Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from './context/CartContext';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';

export default function App() {
  const { cart, toggleDarkMode, isDarkMode } = useContext(CartContext);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 transition-colors duration-500 font-sans">
      <nav className="sticky top-0 z-50 w-full backdrop-blur-xl bg-white/70 dark:bg-black/50 border-b border-gray-200 dark:border-gray-800 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="text-3xl font-black tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-lg shadow-indigo-500/30"></div>
            TechGear
          </Link>

          <div className="flex items-center gap-8 font-medium">
            <Link to="/" className="hover:text-indigo-500 transition-colors">Home</Link>
            <Link to="/products" className="hover:text-indigo-500 transition-colors">Shop</Link>
            
            <Link to="/cart" className="relative group cursor-pointer">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-200"></div>
              <button className="relative flex items-center gap-2 bg-white dark:bg-gray-900 px-5 py-2 rounded-full border border-gray-200 dark:border-gray-700 hover:border-indigo-500 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                <span>{cart.length}</span>
              </button>
            </Link>

            <button onClick={toggleDarkMode} className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-all">
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </nav>

      <main className="w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          {/* Add this new dynamic route right here: */}
          <Route path="/products/:category" element={<Products />} /> 
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
    </div>
  );
}