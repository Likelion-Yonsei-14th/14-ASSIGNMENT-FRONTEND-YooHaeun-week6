import { Outlet, Link } from "react-router-dom";
import { useCartStore } from "../stores/cartStore";

export default function Layout() {
  const cart = useCartStore((state) => state.cart);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <nav className="bg-white border-b border-[#E2E8F0] sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link to="/" className="text-lg font-bold text-[#0F172A] tracking-tight">
            Haeun's Shopping Mall
          </Link>
          <div className="flex gap-8 items-center text-sm font-medium text-[#475569]">
            <Link to="/products" className="hover:text-[#0F172A]">Products</Link>
            <Link to="/cart" className="flex items-center gap-2 hover:text-[#0F172A]">
              Cart
              <span className="bg-[#0F172A] text-white text-[10px] px-1.5 py-0.5 rounded">
                {cart.length}
              </span>
            </Link>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto py-12 px-6">
        <Outlet />
      </main>
    </div>
  );
}