import { useNavigate } from "react-router-dom";
import { useCartStore } from "../stores/cartStore";

export default function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart } = useCartStore();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center py-24 text-center">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">🛒</div>
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-8">다른 옷들을 담아보세요!</p>
        <button 
          onClick={() => navigate("/products")}
          className="bg-blue-900 text-white px-8 py-3 rounded-full font-bold"
        >
          Go Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-10">Shopping Cart</h2>
      <div className="space-y-4 mb-10">
        {cart.map((item, index) => (
          <div key={index} className="flex items-center gap-6 p-4 bg-white rounded-2xl border border-slate-100">
            <img src={item.image} className="w-20 h-20 object-cover rounded-xl" alt="" />
            <div className="flex-1">
              <h4 className="font-bold text-slate-900">{item.name}</h4>
              <p className="text-blue-600 font-medium">{item.price.toLocaleString()}원</p>
            </div>
            <button 
              onClick={() => removeFromCart(index)}
              className="text-slate-300 hover:text-red-500 p-2 transition-colors"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="bg-slate-900 rounded-3xl p-8 text-white">
        <div className="flex justify-between items-center mb-6">
          <span className="text-slate-400">Total Balance</span>
          <span className="text-3xl font-bold">{total.toLocaleString()}원</span>
        </div>
        <button className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-xl font-bold transition-colors">
          Checkout Now
        </button>
      </div>
    </div>
  );
}