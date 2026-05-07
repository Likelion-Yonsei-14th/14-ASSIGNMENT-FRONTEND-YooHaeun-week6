import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useCartStore } from "../stores/cartStore";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart); // Zustand 사용
  const [added, setAdded] = useState(false);
  
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="p-6 text-center">
        <p>상품을 찾을 수 없습니다.</p>
        <button onClick={() => navigate(-1)} className="bg-gray-500 text-white px-4 py-2 rounded">
          목록으로
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="p-4">
      <button onClick={() => navigate(-1)} className="mb-4 text-blue-600 hover:underline">
        ← 목록으로
      </button>
      <div className="flex gap-8 flex-col md:flex-row">
        <img src={product.image} alt={product.name} className="w-full md:w-1/2 h-80 object-cover rounded-lg" />
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-2">{product.name}</h2>
          <p className="text-2xl text-blue-600 font-semibold mb-4">{product.price.toLocaleString()}원</p>
          <p className="text-gray-600 mb-8">{product.description}</p>
          <button
            onClick={handleAddToCart}
            className={`px-8 py-4 rounded-xl text-white font-bold transition-all ${
              added ? "bg-green-500" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {added ? "✓ 장바구니에 쏙!" : "🛒 장바구니 담기"}
          </button>
        </div>
      </div>
    </div>
  );
}