import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { gadgets } from '../data/gadgets';

const CategoryPage = () => {
  const { categoryName } = useParams(); // Using React Router params
  
  const allCategoryItems = gadgets.filter(
    item => item.category.toLowerCase() === categoryName.toLowerCase()
  );

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <h1 className="text-6xl font-black text-brand-dark uppercase tracking-tighter">
            {categoryName} <span className="text-brand-primary">.</span>
          </h1>
          <div className="h-2 w-24 bg-brand-primary mt-4 rounded-full"></div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {allCategoryItems.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;