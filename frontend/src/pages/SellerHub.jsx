/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';
import {
  CloudArrowUpIcon,
  TrashIcon,
  PlusIcon,
  ShoppingBagIcon,
  PhotoIcon,
  CpuChipIcon,
  ArrowUpTrayIcon,
  CubeIcon
} from '@heroicons/react/24/outline';

const SellerHub = () => {
  const { user, token } = useAuthStore();
  const [products, setProducts] = useState([]);
  
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    countInStock: 0, // Added Stock State
    category: 'Laptops',
    image: '', 
    gallery: [], 
    storeName: '',
    description: '',
    specs: [{ label: '', value: '' }]
  });

  if (!user) {
    return (
      <div className="pt-40 text-center font-black text-slate-400 uppercase tracking-widest animate-pulse">
        Authenticating...
      </div>
    );
  }

  const fetchMyProducts = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
    const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/products/mystore`, config);
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products", err);
    }
  };

  useEffect(() => {
    fetchMyProducts();
  }, [token]);

  const processFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handlePrimaryUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const base64 = await processFile(file);
      setFormData({ ...formData, image: base64 });
    }
  };

  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files);
    
    // Check if adding these files exceeds the limit of 3
    if (formData.gallery.length + files.length > 3) {
      alert("Max 3 gallery images allowed aside from main image.");
      return;
    }

    const base64Promises = files.map(file => processFile(file));
    const allBase64 = await Promise.all(base64Promises);
    setFormData(prev => ({
      ...prev,
      gallery: [...prev.gallery, ...allBase64]
    }));
  };

  const addSpecField = () => setFormData({ ...formData, specs: [...formData.specs, { label: '', value: '' }] });
  
  const handleSpecChange = (index, field, val) => {
    const updatedSpecs = [...formData.specs];
    updatedSpecs[index][field] = val;
    setFormData({ ...formData, specs: updatedSpecs });
  };

  const removeSpecField = (index) => setFormData({ ...formData, specs: formData.specs.filter((_, i) => i !== index) });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.image) return alert("Main image is required");

    try {
      const config = {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
      };

      const payload = {
        ...formData,
        price: Number(formData.price),
        countInStock: Number(formData.countInStock), // Send stock to backend
        specs: formData.specs.filter(s => s.label.trim() !== '' && s.value.trim() !== '')
      };

      await axios.post(`${import.meta.env.VITE_API_URL}/api/products`, payload, config);
      
      // Reset Form
      setFormData({
        name: '', price: '', countInStock: 0, category: 'Laptops', image: '', 
        gallery: [], storeName: '', description: '', specs: [{ label: '', value: '' }]
      });
      
      fetchMyProducts();
      alert("Product Launched to the Hub!");
    } catch (err) {
      alert(`Error: ${err.response?.data?.message || "Upload failed"}`);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this listing?")) return;
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/products/${id}`, config);
      fetchMyProducts();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-50 pb-10">
          <div>
            <span className="text-blue-600 font-black uppercase text-[10px] tracking-[0.3em] mb-2 block">Merchant Control</span>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter italic">Inventory <span className="text-slate-200">Hub.</span></h1>
          </div>
          <div className="bg-slate-900 px-8 py-5 rounded-[2rem] text-white shadow-xl shadow-blue-900/10">
            <p className="text-blue-400 font-bold text-[10px] uppercase tracking-widest">Connected Store</p>
            <p className="text-xl font-black italic uppercase tracking-tight">{user.name}</p>
          </div>
        </header>

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* --- LEFT: DEPLOYMENT FORM (7 Columns) --- */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900 rounded-[3rem] p-8 md:p-12 text-white shadow-2xl sticky top-32 border border-white/5">
              <h2 className="text-2xl font-black mb-10 flex items-center gap-3 italic uppercase tracking-tighter">
                <ArrowUpTrayIcon className="h-6 w-6 text-blue-400" /> Deploy New Gear
              </h2>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 ml-2">Store Tag</label>
                    <input
                      type="text" required placeholder="e.g. Apple Official"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm outline-none focus:border-blue-500 transition-all"
                      value={formData.storeName} onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 ml-2">Product Name</label>
                    <input
                      type="text" required placeholder="e.g. MacBook Pro M3"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm outline-none focus:border-blue-500 transition-all"
                      value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 ml-2">Price ($)</label>
                    <input
                      type="number" required placeholder="0.00"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm outline-none focus:border-blue-500"
                      value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 ml-2">Stock Units</label>
                    <input
                      type="number" required placeholder="0"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm outline-none focus:border-blue-500"
                      value={formData.countInStock} onChange={(e) => setFormData({ ...formData, countInStock: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <label className="text-[10px] font-black uppercase text-slate-500 ml-2">Category</label>
                    <select
                      className="w-full bg-slate-800 border border-white/10 rounded-2xl px-5 py-4 text-sm outline-none cursor-pointer"
                      value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option>Laptops</option><option>Phones</option><option>Wearables</option><option>Audio</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-500 ml-2">Technical Description</label>
                  <textarea
                    required placeholder="Detailed gear breakdown..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm h-32 resize-none outline-none focus:border-blue-500"
                    value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                {/* --- MEDIA ASSETS --- */}
                <div className="space-y-4">
                  <p className="text-[10px] font-black uppercase text-blue-500 tracking-[0.2em] flex items-center gap-2">
                    <PhotoIcon className="h-4 w-4" /> Visual Assets (Max 3 Gallery)
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {/* Primary Picker */}
                    <label className="relative h-28 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition-all overflow-hidden bg-white/5">
                      {formData.image ? (
                        <img src={formData.image} className="absolute inset-0 w-full h-full object-cover" alt="Primary" />
                      ) : (
                        <div className="text-center">
                          <CloudArrowUpIcon className="h-6 w-6 text-slate-600 mx-auto" />
                          <span className="text-[8px] font-black uppercase mt-1 block">Hero Image</span>
                        </div>
                      )}
                      <input type="file" className="hidden" accept="image/*" onChange={handlePrimaryUpload} />
                    </label>

                    {/* Gallery Picker (Restricted to 3 total) */}
                    {formData.gallery.length < 3 && (
                      <label className="h-28 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition-all bg-white/5">
                        <PlusIcon className="h-6 w-6 text-slate-600" />
                        <span className="text-[8px] font-black uppercase mt-1">Gallery {formData.gallery.length}/3</span>
                        <input type="file" className="hidden" multiple accept="image/*" onChange={handleGalleryUpload} />
                      </label>
                    )}

                    {/* Gallery Previews */}
                    {formData.gallery.map((img, idx) => (
                      <div key={idx} className="relative h-28 w-full group rounded-2xl overflow-hidden border border-white/10">
                        <img src={img} className="h-full w-full object-cover" alt="Gallery preview" />
                        <button type="button" onClick={() => setFormData({...formData, gallery: formData.gallery.filter((_, i) => i !== idx)})} className="absolute inset-0 bg-red-600/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <TrashIcon className="h-6 w-6 text-white" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* --- SPECS --- */}
                <div className="space-y-4 bg-white/5 p-6 rounded-[2rem]">
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest flex items-center gap-2"><CpuChipIcon className="h-4 w-4" /> Attributes</p>
                    <button type="button" onClick={addSpecField} className="text-[10px] text-blue-400 font-black uppercase underline hover:text-white transition-colors">Add Field +</button>
                  </div>
                  <div className="space-y-3">
                    {formData.specs.map((spec, idx) => (
                      <div key={idx} className="flex gap-3">
                        <input placeholder="Label (e.g. RAM)" value={spec.label} onChange={(e) => handleSpecChange(idx, 'label', e.target.value)} className="flex-1 bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-[10px] outline-none" />
                        <input placeholder="Value (e.g. 16GB)" value={spec.value} onChange={(e) => handleSpecChange(idx, 'value', e.target.value)} className="flex-1 bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-[10px] outline-none" />
                        <button type="button" onClick={() => removeSpecField(idx)} className="text-slate-600 hover:text-red-400 px-2"><TrashIcon className="h-4 w-4" /></button>
                      </div>
                    ))}
                  </div>
                </div>

                <button type="submit" className="w-full py-6 bg-blue-600 hover:bg-white hover:text-blue-600 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs transition-all shadow-2xl shadow-blue-500/20 active:scale-95">
                  Authorize & Launch Listing
                </button>
              </form>
            </div>
          </div>

          {/* --- RIGHT: LIVE LISTINGS (5 Columns) --- */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-black text-slate-900 italic tracking-tighter uppercase">Live Vault.</h2>
              <span className="bg-slate-100 text-slate-400 text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest">{products.length} Products</span>
            </div>

            <div className="space-y-6">
              {products.length === 0 ? (
                <div className="py-32 text-center border-2 border-dashed border-slate-100 rounded-[3.5rem]">
                  <ShoppingBagIcon className="h-16 w-16 text-slate-100 mx-auto mb-4" />
                  <p className="text-slate-300 font-black tracking-[0.3em] uppercase text-[10px]">Vault Currently Offline</p>
                </div>
              ) : (
                products.map((p) => (
                  <div key={p._id} className="bg-white border border-slate-100 rounded-[2.5rem] p-5 hover:shadow-xl transition-all group relative overflow-hidden">
                    <div className="flex gap-6">
                      <div className="w-32 h-32 flex-shrink-0 bg-slate-50 rounded-[1.5rem] p-4 flex items-center justify-center relative overflow-hidden">
                        <img src={p.image} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-all duration-500" alt={p.name} />
                        {p.countInStock < 1 && (
                          <div className="absolute inset-0 bg-red-500/80 flex items-center justify-center">
                            <span className="text-white text-[8px] font-black uppercase rotate-[-15deg]">Sold Out</span>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 py-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest mb-1">{p.storeName}</p>
                            <h3 className="font-black text-slate-900 text-lg leading-none uppercase italic">{p.name}</h3>
                          </div>
                          <button onClick={() => deleteProduct(p._id)} className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"><TrashIcon className="h-4 w-4" /></button>
                        </div>

                        <div className="flex items-center gap-4 mt-4">
                          <span className="text-2xl font-black text-slate-900 italic tracking-tighter">${p.price}</span>
                          <div className="h-1 w-1 bg-slate-200 rounded-full"></div>
                          <div className="flex items-center gap-1.5 text-slate-400">
                            <CubeIcon className="h-3 w-3" />
                            <span className="text-[10px] font-black uppercase tracking-widest">{p.countInStock} Units</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerHub;