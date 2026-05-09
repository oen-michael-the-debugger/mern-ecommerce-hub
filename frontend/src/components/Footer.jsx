const Footer = () => {
  return (
    <footer className="bg-brand-dark text-gray-400 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">ELECTRO<span className="text-brand-primary">HUB.</span></h2>
          <p className="text-sm leading-relaxed">The future of technology, delivered to your doorstep. Quality and innovation in every click.</p>
        </div>
        <div>
          <h4 className="text-gray-600 font-bold mb-4 text-sm uppercase tracking-widest">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-black transition">Laptops & PCs</a></li>
            <li><a href="#" className="hover:text-black transition">Smartphones</a></li>
            <li><a href="#" className="hover:text-black transition">Accessories</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-gray-600 font-bold mb-4 text-sm uppercase tracking-widest">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-black transition">Order Tracking</a></li>
            <li><a href="#" className="hover:text-black transition">Returns Policy</a></li>
            <li><a href="#" className="hover:text-black transition">Privacy</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-gray-600 font-bold mb-4 text-sm uppercase tracking-widest">Join our Tech-letter</h4>
          <div className="flex bg-gray-800 p-1 rounded-lg">
            <input type="email" placeholder="Email" className="bg-transparent border-none focus:ring-0 p-2 w-full text-sm" />
            <button className="bg-brand-primary text-white px-4 py-2 rounded-md text-xs font-bold">JOIN</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-xs">
        © 2026 ELECTROHUB. Built for the future.
      </div>
    </footer>
  );
};
export default Footer;