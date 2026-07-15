import { useState } from "react";
import LandingPage from "./components/LandingPage";
import ChatWidget from "./components/ChatWidget"; // Import widget chatbot kamu

// Catatan: Jika Frontend Lead (Orang 1) sudah selesai membuat Fitur 1 & 4, 
// kamu tinggal uncomment baris import di bawah ini nanti:
// import PredictionExplainer from "./components/PredictionExplainer";
// import MealPlannerAndAction from "./components/MealPlannerAndAction";

export default function App() {
  const [view, setView] = useState("landing");

  // State Utama untuk menyimpan data antropometri anak & status dari XGBoost
  const [childContext, setChildContext] = useState({
    kategori: "Risiko Stunting", // Data default untuk bahan simulasi tes lokal kamu
    usia_bulan: 18,
    berat_kg: 9.1,
    tinggi_cm: 76,
  });

  // Fungsi penangan saat tombol di Landing Page diklik
  // Fungsi ini dipersiapkan agar bisa menerima input data riil dari form Landing Page nanti
  const handleStartApp = (newData) => {
    if (newData) {
      setChildContext(newData);
    }
    setView("dashboard");
  };

  // 1. TAMPILAN HALAMAN DEPAN (LANDING PAGE)
  if (view === "landing") {
    return <LandingPage onStartApp={handleStartApp} />;
  }

  // 2. TAMPILAN HALAMAN UTAMA (DASHBOARD INTERVENSI)
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      
      {/* Header Dashboard yang Informatif */}
      <header className="bg-white shadow-sm border-b border-slate-200 p-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
            ✨ StuntFree <span className="text-emerald-600">AI+</span>
          </h1>
          <div className="flex items-center space-x-3">
            {/* Badge status anak agar juri tahu data tersinkronisasi ke sistem */}
            <span className="text-xs px-2 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-md font-semibold">
              Status: {childContext.kategori}
            </span>
            <span className="text-xs px-2 py-1 bg-gray-100 rounded-md font-mono text-gray-500 hidden sm:inline">
              Build with Gemma 2026
            </span>
          </div>
        </div>
      </header>

      {/* Area Layout Dashboard */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6">
        
        {/* Ringkasan Data Antropometri Anak */}
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-2xl">📊</span>
            <h2 className="text-lg font-bold">Data Tumbuh Kembang Anak</h2>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100 text-sm">
            <div><span className="text-slate-400 block text-xs">Usia Anak</span> <strong>{childContext.usia_bulan} Bulan</strong></div>
            <div><span className="text-slate-400 block text-xs">Berat Badan</span> <strong>{childContext.berat_kg} kg</strong></div>
            <div><span className="text-slate-400 block text-xs">Tinggi Badan</span> <strong>{childContext.tinggi_cm} cm</strong></div>
            <div><span className="text-slate-400 block text-xs">Kesimpulan Gizi</span> <strong className="text-amber-600">{childContext.kategori}</strong></div>
          </div>

          <button 
            onClick={() => setView("landing")} 
            className="mt-6 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-4 py-2 rounded-xl transition border border-slate-200"
          >
            ← Kembali ke Landing Page
          </button>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* TEMPAT INTEGRASI FITUR LAIN (Tinggal buka comment jika file sudah ada) */}
        
        {/* <section>
          <PredictionExplainer childContext={childContext} />
        </section> */}

        {/* <section>
          <MealPlannerAndAction childContext={childContext} />
        </section> */}
        {/* ------------------------------------------------------------- */}

      </main>

      {/* FITUR 2: WIDGET CHATBOT KAMU */}
      {/* Posisinya di luar <main> agar bebas melayang di pojok layar dashboard */}
      <ChatWidget childContext={childContext} />
      
    </div>
  );
}