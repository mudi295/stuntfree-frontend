// src/App.jsx
import PredictionExplainer from "./components/PredictionExplainer";
import MealPlannerAndAction from "./components/MealPlannerAndAction";
// import ChatWidget from "./components/ChatWidget"; // Buka comment jika Orang 2 sudah selesai
// import FoodAnalysis from "./components/FoodAnalysis"; // Buka comment jika Orang 2 sudah selesai

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header Dashboard */}
      <header className="bg-white shadow-sm border-b border-gray-200 p-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
            ✨ StuntFree <span className="text-emerald-600">AI+</span>
          </h1>
          <span className="text-xs px-2 py-1 bg-gray-100 rounded-md font-mono text-gray-500">
            Hackathon Build with Gemma 2026
          </span>
        </div>
      </header>

      {/* Main Layout Area */}
      <main className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        
        {/* FITUR 1: Explainer Hasil Prediksi (Bagian Kamu) */}
        <section>
          <PredictionExplainer />
        </section>

        <div className="grid grid-cols-1 gap-6">
          {/* FITUR 4 & 5: Rencana Menu & Simulasi Aksi WA (Bagian Kamu) */}
          <section>
            <MealPlannerAndAction />
          </section>
        </div>

        {/* AREA TITIPAN ORANG 2 (Bisa kamu siapkan tempatnya dulu) */}
        {/* 
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FoodAnalysis />
          <ChatWidget />
        </section> 
        */}

      </main>
    </div>
  );
}