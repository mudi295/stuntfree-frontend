import React, { useState } from 'react';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Fungsi scroll halus ke section demo
  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Logika simulasi chat tanpa backend (aman & interaktif)
  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      let aiResponse = "Halo! Saya StuntFree AI+ siap membantu memantau gizi anak Anda. Berdasarkan standar Kemenkes RI, pastikan anak mendapatkan asupan protein hewani yang cukup seperti telur atau ikan.";
      
      const lowerInput = input.toLowerCase();
      if (lowerInput.includes("stunting")) {
        aiResponse = "Stunting adalah kondisi gagal tumbuh pada anak balita akibat kekurangan gizi kronis terutama dalam 1000 Hari Pertama Kehidupan (HPK). Fokus utama pencegahannya adalah ASI eksklusif dan MPASI padat gizi.";
      } else if (lowerInput.includes("menu") || lowerInput.includes("makan")) {
        aiResponse = "Rekomendasi menu hemat kaya gizi lokal: Nasi tim dengan hati ayam cincang, sayur kelor pelumat, dan telur rebus. Murah, mudah didapat, dan sangat tinggi zat besi serta protein!";
      } else if (lowerInput.includes("siapa") || lowerInput.includes("kamu")) {
        aiResponse = "Saya adalah asisten AI dari StuntFree AI+, dirancang khusus menggunakan kecerdasan penalaran Gemma AI untuk membantu mendampingi tumbuh kembang anak Indonesia.";
      }

      setMessages((prev) => [...prev, { role: 'ai', text: aiResponse }]);
      setLoading(false);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* 1. NAVBAR */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              StuntFree <span className="text-slate-200 font-light">AI+</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <button onClick={() => scrollToSection('tentang')} className="hover:text-emerald-400 transition-colors cursor-pointer">Tentang</button>
            <button onClick={() => scrollToSection('fitur')} className="hover:text-emerald-400 transition-colors cursor-pointer">Fitur Unggulan</button>
            <button onClick={() => scrollToSection('arsitektur')} className="hover:text-emerald-400 transition-colors cursor-pointer">Teknologi</button>
          </div>
          <button 
            onClick={() => scrollToSection('demo')}
            className="px-5 py-2 text-xs font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full hover:opacity-90 shadow-md shadow-emerald-500/10 transition-all cursor-pointer"
          >
            Mulai Konsultasi
          </button>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <header id="tentang" className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24">
        {/* Glow Latar Belakang */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-800 bg-slate-900/40 text-xs font-medium text-emerald-400 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Project Build with Gemma AI Hackathon 2026
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-tight">
            Membawa Kecerdasan Generatif <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Untuk Pencegahan Stunting
            </span>
          </h1>
          
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Kolaborasi mutakhir antara model prediktif presisi <strong className="text-slate-200">XGBoost</strong> dan kekuatan penalaran kontekstual <strong className="text-emerald-400">Gemma AI</strong> untuk menyajikan solusi kesehatan anak yang dipersonalisasi.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => scrollToSection('demo')}
              className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-bold rounded-xl shadow-lg hover:opacity-90 transition-all text-sm cursor-pointer"
            >
              Coba Chatbot Demo
            </button>
            <button 
              onClick={() => scrollToSection('fitur')}
              className="w-full sm:w-auto px-6 py-3.5 bg-slate-900/60 hover:bg-slate-800 border border-slate-800 font-semibold rounded-xl transition-all text-sm cursor-pointer"
            >
              Pelajari Fitur
            </button>
          </div>
        </div>
      </header>

      {/* 3. ALUR KERJA (WORKFLOW GRID) */}
      <section className="py-12 bg-slate-900/20 border-y border-slate-900">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-500 mb-8">
            Alur Integrasi Sistem Pintar
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl border border-slate-900 bg-slate-950/40 text-center">
              <div className="text-xs font-bold text-emerald-400 mb-1">1. Input Data</div>
              <p className="text-xs text-slate-400">Antropometri & asupan pangan anak</p>
            </div>
            <div className="p-5 rounded-2xl border border-slate-900 bg-slate-950/40 text-center">
              <div className="text-xs font-bold text-emerald-400 mb-1">2. Prediksi XGBoost</div>
              <p className="text-xs text-slate-400">Klasifikasi status gizi standar Kemenkes</p>
            </div>
            <div className="p-5 rounded-2xl border border-slate-900 bg-slate-950/40 text-center">
              <div className="text-xs font-bold text-emerald-400 mb-1">3. Penalaran Gemma</div>
              <p className="text-xs text-slate-400">Penyusunan rekomendasi tindakan & nutrisi</p>
            </div>
            <div className="p-5 rounded-2xl border border-slate-900 bg-slate-950/40 text-center">
              <div className="text-xs font-bold text-emerald-400 mb-1">4. Notifikasi Aksi</div>
              <p className="text-xs text-slate-400">Peringatan otomatis & panduan via WhatsApp</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FITUR GRID */}
      <section id="fitur" className="py-20 max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight mb-3">Fitur Cerdas Generasi Baru</h2>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            Memanfaatkan kemampuan Large Language Model untuk menyulap data kaku menjadi solusi ramah keluarga.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold mb-4">💡</div>
            <h3 className="font-bold text-base mb-2">Penjelas Hasil Prediksi</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Menerjemahkan grafik & angka hasil analisis klinis menjadi narasi penjelasan kesehatan yang hangat dan mudah dipahami orang tua.</p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold mb-4">📸</div>
            <h3 className="font-bold text-base mb-2">Analisis Foto Makanan</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Gunakan input gambar makanan anak untuk estimasi kandungan protein dan kalori secara instan via model multimodal Gemma.</p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold mb-4">🍳</div>
            <h3 className="font-bold text-base mb-2">Rencana Menu Belanja</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Susun variasi pola makan harian anak yang bergizi tinggi namun tetap ramah di kantong dengan memanfaatkan komoditas lokal.</p>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE DEMO (MOCK CHATBOT) */}
      <section id="demo" className="py-16 bg-slate-900/10 border-t border-slate-900">
        <div className="max-w-md mx-auto px-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl relative">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <h3 className="font-bold text-slate-100 text-sm">Konsultasi Interaktif StuntFree</h3>
            </div>
            <p className="text-[11px] text-slate-500 mb-4">Gemma-Powered Consultation (Mode Simulasi Tanpa Backend)</p>

            {/* Kotak Chat */}
            <div className="h-64 overflow-y-auto mb-4 border border-slate-800 p-4 rounded-2xl bg-slate-950/80 space-y-3">
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 px-4">
                  <span className="text-2xl mb-2">💬</span>
                  <p className="text-[11px]">Silakan tanya apa saja! Contoh: <br /> <span className="text-emerald-400/80">"Bagaimana cara mencegah stunting?"</span> atau <span className="text-emerald-400/80">"Rekomendasi menu"</span></p>
                </div>
              )}
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <span className={`px-3 py-2 rounded-xl text-xs max-w-[85%] leading-relaxed ${m.role === 'user' ? 'bg-emerald-400 text-slate-950 font-semibold' : 'bg-slate-800 text-slate-200'}`}>
                    {m.text}
                  </span>
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce delay-100" />
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce delay-200" />
                  <span>Gemma sedang menyusun jawaban...</span>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Tulis pertanyaan di sini..." 
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
              />
              <button 
                onClick={handleSendMessage} 
                className="px-4 py-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold rounded-xl text-xs transition-colors cursor-pointer"
              >
                Kirim
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TEKNOLOGI */}
      <section id="arsitektur" className="py-16 text-center max-w-4xl mx-auto px-6">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-8">Teknologi Terintegrasi</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          <div className="p-4 rounded-xl border border-slate-900 bg-slate-900/10">
            <span className="text-[10px] text-slate-500 block uppercase mb-1">Frontend</span>
            <span className="text-xs font-bold text-slate-300">React + Vite + Tailwind v4</span>
          </div>
          <div className="p-4 rounded-xl border border-slate-900 bg-slate-900/10">
            <span className="text-[10px] text-slate-500 block uppercase mb-1">Backend</span>
            <span className="text-xs font-bold text-slate-300">Python Flask (Offline)</span>
          </div>
          <div className="p-4 rounded-xl border border-slate-900 bg-slate-900/10">
            <span className="text-[10px] text-slate-500 block uppercase mb-1">Predictive</span>
            <span className="text-xs font-bold text-slate-300">XGBoost Classifier</span>
          </div>
          <div className="p-4 rounded-xl border border-slate-900 bg-slate-900/10">
            <span className="text-[10px] text-slate-500 block uppercase mb-1">Generative</span>
            <span className="text-xs font-bold text-emerald-400">Gemma 2 AI</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center text-xs text-slate-600 border-t border-slate-900">
        <p>© 2026 Tim Hackathon StuntFree AI+. Hak Cipta Dilindungi.</p>
      </footer>

    </div>
  );
}