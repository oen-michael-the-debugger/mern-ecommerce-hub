import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const StoreRoom = () => {
  const { storeName } = useParams(); // Grabs "Circuit City" from the URL
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchStoreProducts = async () => {
      const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/products`);
      // Filter products to only show ones matching this store
      const storeItems = data.filter(p => p.storeName === storeName);
      setProducts(storeItems);
    };
    fetchStoreProducts();
  }, [storeName]);

  return (
    <div className="pt-32 px-6 max-w-7xl mx-auto">
      <header className="mb-12">
        <span className="text-blue-600 font-black uppercase tracking-[0.3em] text-[10px]">Official Store</span>
        <h1 className="text-5xl font-black text-slate-900 italic tracking-tighter">{storeName}</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default StoreRoom;