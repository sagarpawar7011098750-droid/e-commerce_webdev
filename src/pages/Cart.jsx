import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-black mb-4">Your cart is empty.</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any tech yet.</p>
        <Link to="/products" className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-700 transition-colors">
          Go to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-4xl font-black tracking-tight mb-10">Checkout</h2>
      <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-xl">
        {cart.map((item, index) => (
          <div key={index} className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800 last:border-0">
            <div className="flex items-center gap-4">
              <img src={item.thumbnail} alt={item.title} className="w-16 h-16 object-cover rounded-xl bg-gray-100 dark:bg-gray-800 p-2" />
              <div>
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-gray-500">${item.price}</p>
              </div>
            </div>
            <button onClick={() => removeFromCart(index)} className="text-red-500 hover:text-red-600 font-semibold p-2 bg-red-50 dark:bg-red-500/10 rounded-lg transition-colors">
              Remove
            </button>
          </div>
        ))}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <span className="text-2xl text-gray-500 font-medium">Total:</span>
          <span className="text-4xl font-black">${total.toFixed(2)}</span>
        </div>
        <button className="w-full mt-8 bg-indigo-600 text-white py-4 rounded-2xl font-bold text-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/30">
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}