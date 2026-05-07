import { useState, useEffect, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useParams } from 'react-router-dom';

export default function Products() {
 
  const { category } = useParams();
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  
  const activeCategory = category || 'smartphones';

  useEffect(() => {
    
    setLoading(true); 
    
  
    fetch(`https://dummyjson.com/products/category/${activeCategory}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
      
  // 4. Add activeCategory to the dependency array so it refetches if the user clicks a new link
  }, [activeCategory]); 

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-10">
       
        <h2 className="text-4xl font-black tracking-tight mb-4 capitalize">
          {activeCategory.replace('-', ' ')}
        </h2>
        <div className="w-20 h-1 bg-indigo-500 rounded-full"></div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {loading && [...Array(8)].map((_, i) => (
          <div key={i} className="animate-pulse bg-white dark:bg-gray-900 rounded-3xl p-4 border border-gray-200 dark:border-gray-800">
            <div className="bg-gray-200 dark:bg-gray-800 h-48 rounded-2xl mb-4"></div>
            <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded-full w-3/4 mb-3"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded-full w-1/2 mb-6"></div>
            <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded-xl w-full"></div>
          </div>
        ))}

        {!loading && products.map((product) => (
          <div key={product.id} className="group flex flex-col bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1">
            <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-white p-6">
              <img src={product.images[0]} alt={product.title} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-xl" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-black text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                ★ {product.rating}
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="font-bold text-lg leading-tight line-clamp-1 mb-2">{product.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 mb-4 flex-grow">{product.description}</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
                <span className="text-2xl font-black">${product.price}</span>
                <button onClick={() => addToCart(product)} className="bg-gray-900 dark:bg-white text-white dark:text-black hover:bg-indigo-600 dark:hover:bg-indigo-500 hover:text-white px-5 py-2.5 rounded-xl font-bold transition-colors shadow-md active:scale-95">
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}