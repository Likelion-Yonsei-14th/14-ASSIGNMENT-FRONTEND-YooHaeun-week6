import { useNavigate } from "react-router-dom";
import { products } from "../data/products";

export default function Products() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Collections</h2>
          <p className="text-slate-500">Haeun's latest products</p>
        </div>
        <span className="text-slate-400 text-sm">{products.length} items</span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((p) => (
          <div 
            key={p.id} 
            onClick={() => navigate(`/products/${p.id}`)}
            className="group cursor-pointer bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-500"
          >
            <div className="aspect-square overflow-hidden bg-slate-100">
              <img 
                src={p.image} 
                alt={p.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{p.name}</h3>
              <p className="text-blue-900 font-black text-xl">{p.price.toLocaleString()}원</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
