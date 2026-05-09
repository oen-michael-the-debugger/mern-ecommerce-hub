import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCartStore } from '../store/useCartStore';
import ProductCard from '../components/ProductCard';
import { 
  ShoppingBagIcon, 
  ShieldCheckIcon, 
  TruckIcon, 
  StarIcon,
  ArrowRightIcon 
} from '@heroicons/react/24/solid';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [mainImage, setMainImage] = useState('');
  const { addToCart } = useCartStore();

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/products/${id}`);
        setProduct(data);
        setMainImage(data.image);

        // Fetch related products
        const { data: allProducts } = await axios.get(`${import.meta.env.VITE_API_URL}/api/products`);
        const related = allProducts
          .filter(p => p.category === data.category && p._id !== id)
          .slice(0, 4);
        setRelatedProducts(related);
      } catch (err) {
        console.error("Error fetching product data", err);
      }
    };
    fetchProductData();
    window.scrollTo(0, 0); 
  }, [id]);

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center font-black text-slate-200 animate-pulse uppercase tracking-widest">
      Syncing Gear...
    </div>
  );

  return (
    <div className="min-h-screen bg-white pt-24 md:pt-32 pb-20 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* --- LEFT SIDE: VISUALS --- */}
          <div className="space-y-6">
            <div className="bg-slate-50 rounded-[2.5rem] p-4 md:p-12 aspect-square flex items-center justify-center overflow-hidden border border-slate-100 shadow-inner">
              <img 
                src={mainImage} 
                alt={product.name} 
                className="w-full h-full object-contain mix-blend-multiply transition-all duration-500 hover:scale-105"
              />
            </div>

            {/* GALLERY LOGIC: Always shows main image thumbnail, plus gallery if it exists */}
            <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar lg:grid lg:grid-cols-5 lg:overflow-visible">
              {/* Primary Image Thumbnail (Always Visible) */}
              <button 
                onClick={() => setMainImage(product.image)}
                className={`flex-shrink-0 w-20 h-20 rounded-2xl border-2 transition-all overflow-hidden bg-slate-50 ${mainImage === product.image ? 'border-blue-600 shadow-md scale-95' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={product.image} className="w-full h-full object-cover" alt="Primary" />
              </button>

              {/* Additional Gallery Images */}
              {product.gallery && product.gallery.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`flex-shrink-0 w-20 h-20 rounded-2xl border-2 transition-all overflow-hidden bg-slate-50 ${mainImage === img ? 'border-blue-600 shadow-md scale-95' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} className="w-full h-full object-cover" alt={`Gallery ${idx}`} />
                </button>
              ))}
            </div>
          </div>

          {/* --- RIGHT SIDE: INFO --- */}
          <div className="flex flex-col">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest w-fit mb-6">
              Verified Hub Gear <StarIcon className="h-3 w-3" />
              <span className="text-slate-400 ml-2">{product.rating || "5.0"} (Verified)</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter uppercase italic mb-2 leading-tight">
              {product.name}
            </h1>
            
            <p className="text-blue-600 font-black text-xs uppercase tracking-widest mb-8">
              Sold by <span className="underline cursor-pointer">{product.storeName}</span>
            </p>

            {/* DESCRIPTION: Fixed with break-words to handle "Cassava Fan" test cases */}
            <div className="max-w-prose">
              <p className="text-slate-500 font-medium text-base md:text-lg leading-relaxed break-words whitespace-pre-line overflow-hidden">
                {product.description}
              </p>
            </div>

            {/* PRICE & ACTION BAR */}
            <div className="mt-10 mb-12 p-1 bg-slate-900 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between shadow-2xl overflow-hidden">
              <div className="px-8 py-6 md:py-0 text-center md:text-left">
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Price per Unit</p>
                <p className="text-4xl font-black text-white italic tracking-tighter">${product.price}</p>
              </div>
              <button 
                onClick={() => addToCart(product)}
                className="w-full md:w-auto px-10 py-6 bg-blue-600 hover:bg-white hover:text-blue-600 text-white rounded-[2.2rem] font-black uppercase text-xs tracking-[0.2em] transition-all flex items-center justify-center gap-3 m-1 shadow-xl active:scale-95"
              >
                <ShoppingBagIcon className="h-5 w-5" /> Add to Hub Bag
              </button>
            </div>

            {/* TRUST TILES */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-center gap-4">
                <ShieldCheckIcon className="h-6 w-6 text-blue-600" />
                <div className="overflow-hidden">
                  <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Warranty</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase truncate">24-Month Cover</p>
                </div>
              </div>
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-center gap-4">
                <TruckIcon className="h-6 w-6 text-blue-600" />
                <div className="overflow-hidden">
                  <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Logistics</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase truncate">Priority Ship</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- SPECS SECTION --- */}
        {product.specs && product.specs.length > 0 && (
          <div className="mt-32 border-t border-slate-100 pt-20">
            <h2 className="text-3xl font-black text-slate-900 italic tracking-tighter uppercase mb-12">
              Technical <span className="text-slate-300">Blueprint.</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {product.specs.map((spec, i) => (
                <div key={i} className="flex justify-between items-center p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-lg transition-all">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{spec.label}</span>
                  <span className="text-sm font-black text-slate-900 uppercase italic">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- RELATED SECTION --- */}
        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <div className="flex justify-between items-end mb-12 px-2">
              <div>
                <h2 className="text-3xl font-black text-slate-900 italic tracking-tighter uppercase">Related Gear.</h2>
                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-2">Elite matches from {product.category}</p>
              </div>
              <Link to="/marketplace" className="hidden md:flex items-center gap-2 text-blue-600 font-black uppercase text-[10px] tracking-widest group">
                Shop All <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            <div className="flex overflow-x-auto gap-6 pb-10 no-scrollbar md:grid md:grid-cols-4 md:overflow-visible">
              {relatedProducts.map((p) => (
                <div key={p._id} className="min-w-[280px] md:min-w-0">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;