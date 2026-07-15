import React from "react";

export default function LandingPage({ onStartApp }) {
  return (
    <div className="bg-slate-50 text-slate-900 font-sans min-h-screen antialiased selection:bg-blue-500 selection:text-white">
      
      {/* HEADER / NAVBAR */}
      <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md shadow-blue-200">
              S+
            </div>
            <div>
              <span className="text-lg font-black tracking-tight block text-slate-900">StuntFree <span className="text-blue-600">AI+</span></span>
              <span className="text-[10px] text-slate-400 font-bold tracking-wider uppercase">Gemma Ecosystem</span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#fitur" className="hover:text-blue-600 transition">Fitur Utama</a>
            <a href="#alur" className="hover:text-blue-600 transition">Metodologi</a>
            <a href="#dampak" className="hover:text-blue-600 transition">Dampak Sosial</a>
          </nav>

          <button 
            onClick={onStartApp}
            className="bg-slate-900 hover:bg-blue-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition shadow-xs hover:shadow-lg hover:shadow-blue-100 flex items-center gap-2 group"
          >
            Buka Dashboard
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 lg:pt-44 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full text-xs font-bold text-blue-700 shadow-2xs">
            ✨ Build with Gemma AI Hackathon 2026
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.1]">
            Deteksi Risiko Stunting <br className="hidden sm:inline"/>
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent">
              Dengan Lapisan Penalaran AI
            </span>
          </h1>
          <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Menggabungkan presisi diagnosis prediktif model <strong>XGBoost (WHO &amp; Kemenkes RI)</strong> dengan kecerdasan generatif <strong>Gemma AI</strong> untuk melahirkan penjelasan hangat serta aksi intervensi nyata.
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
            <button 
              onClick={onStartApp}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-blue-100 transition text-sm sm:text-base"
            >
              Mulai Skrining Sekarang
            </button>
            <a 
              href="#fitur"
              className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold px-8 py-4 rounded-2xl transition text-sm sm:text-base flex items-center justify-center"
            >
              Pelajari Fitur
            </a>
          </div>
        </div>

        {/* Grafis Kanan Visual Mockup */}
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="absolute w-72 h-72 bg-blue-400/20 rounded-full filter blur-3xl -z-10 animate-pulse"></div>
          <div className="absolute w-60 h-60 bg-emerald-400/10 rounded-full filter blur-3xl -z-10 translate-x-20 translate-y-20"></div>
          
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 max-w-sm w-full space-y-4 transform hover:-translate-y-2 transition-transform duration-300">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Diagnosis Sistem</span>
              <span className="px-3 py-1 bg-amber-500 text-white font-extrabold rounded-full text-[10px]">Risiko Stunting</span>
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-slate-100 rounded-md w-3/4"></div>
              <div className="h-3 bg-slate-50 rounded-md w-full"></div>
              <div className="h-3 bg-slate-50 rounded-md w-5/6"></div>
            </div>
            <div className="p-3 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl text-[11px] leading-relaxed text-slate-600">
              <span className="font-bold text-slate-800 block mb-1">🤖 Penalaran Asisten Gemma:</span>
              {"\"Tinggi badan si kecil berada di ambang batas bawah. Disarankan untuk menambahkan porsi protein hewani (1 butir telur harian) selama 4 bulan ke depan...\""}
            </div>
          </div>
        </div>
      </section>

      {/* METODOLOGI HACKATHON SECTION */}
      <section id="alur" className="bg-white py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-bold text-blue-600 uppercase tracking-widest">Kerangka Kerja Sistem</h2>
            <p className="text-3xl font-black text-slate-900 tracking-tight sm:text-4xl">
              Paradigma Baru: Input → Penalaran → Output → Aksi
            </p>
            <p className="text-slate-400 text-sm">Bagaimana StuntFree AI+ mengesekusi data menjadi tindakan nyata di lapangan.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 relative">
              <span className="absolute -top-4 left-6 w-8 h-8 bg-slate-900 text-white rounded-xl font-black flex items-center justify-center text-sm">1</span>
              <h3 className="font-bold text-slate-900 mt-2 mb-1">Input Data</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Kader posyandu memasukkan data usia, berat, dan tinggi badan anak secara instan.</p>
            </div>

            <div className="p-6 bg-blue-50/50 border border-blue-100 rounded-2xl relative">
              <span className="absolute -top-4 left-6 w-8 h-8 bg-blue-600 text-white rounded-xl font-black flex items-center justify-center text-sm">2</span>
              <h3 className="font-bold text-blue-900 mt-2 mb-1">Penalaran (Reasoning)</h3>
              <p className="text-xs text-blue-700 leading-relaxed">Model XGBoost memprediksi risiko, dilanjutkan model Gemma AI yang merasionalkan alasan medisnya.</p>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 relative">
              <span className="absolute -top-4 left-6 w-8 h-8 bg-slate-900 text-white rounded-xl font-black flex items-center justify-center text-sm">3</span>
              <h3 className="font-bold text-slate-900 mt-2 mb-1">Output Konseptual</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Menampilkan metrik waktu pemulihan anak serta narasi kesehatan komprehensif bahasa awam.</p>
            </div>

            <div className="p-6 bg-emerald-50/50 border border-emerald-100 rounded-2xl relative">
              <span className="absolute -top-4 left-6 w-8 h-8 bg-emerald-600 text-white rounded-xl font-black flex items-center justify-center text-sm">4</span>
              <h3 className="font-bold text-emerald-900 mt-2 mb-1">Aksi Nyata (Intervensi)</h3>
              <p className="text-xs text-emerald-700 leading-relaxed">Otomatisasi perancangan menu makan murah berbasis pangan lokal dan trigger pesan WhatsApp ke orang tua.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FITUR UTAMA DASHBOARD GRID */}
      <section id="fitur" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">Modul Ekosistem</h2>
          <p className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Empat Pilar Solusi Pencegahan Stunting
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-white border border-slate-200 rounded-2xl hover:shadow-md transition group">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">📊</div>
            <h4 className="font-bold text-slate-900 mb-2 text-sm">Skrining &amp; Explainer AI</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Klasifikasi status gizi anak akurat yang diperjelas dengan kecerdasan generatif bahasa natural.</p>
          </div>

          <div className="p-6 bg-white border border-slate-200 rounded-2xl hover:shadow-md transition group">
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">💬</div>
            <h4 className="font-bold text-slate-900 mb-2 text-sm">Asisten Konsultasi Live</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Chatbot gizi responsif yang siap melayani pertanyaan seputar pola asuh anak kapan saja.</p>
          </div>

          <div className="p-6 bg-white border border-slate-200 rounded-2xl hover:shadow-md transition group">
            <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-amber-600 group-hover:text-white transition-colors">📸</div>
            <h4 className="font-bold text-slate-900 mb-2 text-sm">Analisis Foto Makanan</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Unggah foto MPASI untuk mendeteksi kelayakan kandungan kalori dan variasi nutrisi makro.</p>
          </div>

          <div className="p-6 bg-white border border-slate-200 rounded-2xl hover:shadow-md transition group">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">🥦</div>
            <h4 className="font-bold text-slate-900 mb-2 text-sm">Menu Pangan Lokal &amp; WA</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Pembuatan rencana belanja hemat dan otomasi blast pesan pengingat jadwal posyandu.</p>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION (CTA) */}
      <section className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white py-20 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Siap Melakukan Demonstrasi Aplikasi?</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Masuk ke dasbor utama untuk mensimulasikan data secara langsung di hadapan para dewan juri hackathon.
          </p>
          <button 
            onClick={onStartApp}
            className="inline-block bg-white text-slate-900 hover:bg-blue-500 hover:text-white font-bold px-8 py-3.5 rounded-xl transition text-sm sm:text-base shadow-lg"
          >
            Masuk ke Aplikasi Platform →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white py-8 border-t border-slate-200 text-center text-xs text-slate-400 font-medium">
        © 2026 Tim StuntFree AI+ • Build with Gemma AI Hackathon Jakarta. All Rights Reserved.
      </footer>

    </div>
  );
}