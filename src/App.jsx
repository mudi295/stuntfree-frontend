// src/App.jsx
import { useState } from "react";
import LandingPage from "./components/LandingPage"; // Hanya memuat Landing Page

export default function App() {
  const [view, setView] = useState("landing");

  // Jika halaman landing aktif
  if (view === "landing") {
    return <LandingPage onStartApp={() => setView("dashboard")} />;
  }

  // Jika tombol diklik dan masuk ke dashboard sementara
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-slate-900">
      <div className="text-center p-8 bg-white border border-slate-200 rounded-2xl shadow-sm max-w-sm">
        <span className="text-4xl">🎉</span>
        <h1 className="text-xl font-black mt-4">Dashboard Terbuka!</h1>
        <p className="text-xs text-slate-400 mt-2">
          Jika kamu bisa melihat layar ini setelah klik tombol di Landing Page, artinya struktur dasar antarmuka kamu sudah 100% aman.
        </p>
        <button 
          onClick={() => setView("landing")} 
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition"
        >
          ← Kembali ke Landing Page
        </button>
      </div>
    </div>
  );
}