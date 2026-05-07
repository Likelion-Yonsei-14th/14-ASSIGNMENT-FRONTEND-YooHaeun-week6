import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <span className="text-blue-600 font-bold tracking-widest text-sm mb-4">NEW ARRIVALS</span>
      <h1 className="text-6xl font-black text-slate-900 mb-6 leading-tight">
        Haeun's Shopping Mall
      </h1>
      <p className="text-slate-500 text-lg mb-10 max-w-lg">
        LikeLion 14th week6 연습용 페이지입니다!
      </p>
      <button 
        onClick={() => navigate("/products")}
        className="bg-blue-900 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-800 hover:shadow-2xl hover:-translate-y-1 transition-all active:scale-95"
      >
        Explore Collection
      </button>
    </div>
  );
}