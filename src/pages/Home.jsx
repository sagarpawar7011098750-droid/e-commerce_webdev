import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      
      {/* Hero Section */}
      <div className="flex flex-col items-center text-center mt-10 mb-24 relative">
        {/* Background glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/20 blur-[100px] rounded-full pointer-events-none"></div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 z-10">
          Future tech. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
            Delivered.
          </span>
        </h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mb-10 z-10 font-light">
          Experience the pinnacle of innovation. Curated smartphones and gadgets designed to push the boundaries of what's possible.
        </p>
        <Link to="/products" className="z-10 group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-indigo-600 border border-transparent rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600">
          Enter the Store
          <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </Link>
      </div>

      {/* Bento Box Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
        
        {/* Pro Laptops Link (Dynamic) */}
        <Link to="/products/laptops" className="col-span-1 md:col-span-2 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 rounded-3xl p-8 relative overflow-hidden group border border-gray-200 dark:border-gray-800 block">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700"></div>
          <div className="relative z-10 h-full flex flex-col justify-end">
            <h3 className="text-3xl font-bold mb-2">Pro Laptops</h3>
            <p className="text-gray-300 dark:text-gray-400">Power for your heaviest workflows.</p>
          </div>
        </Link>

        {/* Smartphones Link (Dynamic) */}
        <Link to="/products/smartphones" className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-8 relative overflow-hidden group shadow-lg shadow-indigo-500/20 block">
          <div className="relative z-10 h-full flex flex-col justify-end text-white">
            <h3 className="text-2xl font-bold mb-2">Smartphones</h3>
            <p className="text-indigo-100">Capture the world.</p>
          </div>
        </Link>

      </div>
    </div>
  );
}