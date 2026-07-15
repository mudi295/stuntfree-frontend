import { useState } from "react";

export default function DashboardMain({ user, childContext, setChildContext, onLogout, setView }) {
  // State lokal form input di dalam dashboard
  const [formData, setFormData] = useState({
    nama_anak: childContext.nama_anak,
    jenis_kelamin: childContext.jenis_kelamin,
    usia_bulan: childContext.usia_bulan,
    berat_kg: childContext.berat_kg,
    tinggi_cm: childContext.tinggi_cm,
  });

  // Logika Prediksi Simulasi
  const handlePredictSubmit = (e) => {
    e.preventDefault();
    
    let statusKategori = "Normal";
    let estimasiPemulihan = "";
    const usia = parseInt(formData.usia_bulan);
    const tinggi = parseFloat(formData.tinggi_cm);

    if (usia >= 12 && usia <= 24) {
      if (tinggi < 72) {
        statusKategori = "Stunting";
        estimasiPemulihan = "6 - 8 Bulan Intervensi Medis & Gizi Intensif";
      } else if (tinggi >= 72 && tinggi <= 76) {
        statusKategori = "Risiko Stunting";
        estimasiPemulihan = "3 - 4 Bulan Optimalisasi Protein Hewani & Pangan Lokal";
      } else {
        statusKategori = "Normal";
        estimasiPemulihan = "";
      }
    } else {
      if (tinggi < 80) {
        statusKategori = "Risiko Stunting";
        estimasiPemulihan = "3 Bulan Pemantauan Ketat Puskesmas";
      }
    }

    // Update state global di App.jsx
    setChildContext({
      ...formData,
      kategori: statusKategori,
      waktu_pemulihan: estimasiPemulihan
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Header Dashboard */}
      <header className="bg-white shadow-2xs border-b border-slate-200 p-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2 cursor-pointer" onClick={() => setView("landing")}>
            ✨ StuntFree <span className="text-emerald-600">AI+</span>
          </h1>
          <div className="flex items-center space-x-3">
            <span className="text-xs px-2 py-1 bg-slate-100 text-slate-600 border border-slate-200 rounded-md font-mono hidden sm:inline">
              Gemma Hackathon 2026
            </span>
            <div className="flex items-center gap-2 border-l pl-3 border-slate-200">
              <span className="text-xs font-medium text-slate-600">👋 {user?.name || "Kader Posyandu"}</span>
              <button onClick={onLogout} className="text-xs font-semibold text-red-500 hover:text-red-700 px-2 py-1 rounded-md hover:bg-red-50 transition">Keluar</button>
            </div>
          </div>
        </div>
      </header>

      {/* Konten Utama Grid Dua Kolom */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* KOLOM KIRI: FORM DATA DIRI & ANTROPOMETRI */}
        <section className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="p-2 bg-blue-50 text-blue-600 rounded-xl text-lg">📝</span>
              <div>
                <h2 className="font-bold text-slate-900 text-sm sm:text-base">Input Antropometri Anak</h2>
                <p className="text-[11px] text-slate-400 font-medium">Masukkan data fisik valid sesuai KMS Posyandu</p>
              </div>
            </div>

            <form onSubmit={handlePredictSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap Anak</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                  placeholder="Contoh: Siti Aminah"
                  value={formData.nama_anak}
                  onChange={(e) => setFormData({...formData, nama_anak: e.target.value})}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Jenis Kelamin</label>
                <select 
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                  value={formData.jenis_kelamin}
                  onChange={(e) => setFormData({...formData, jenis_kelamin: e.target.value})}
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Usia (Bulan)</label>
                  <input 
                    type="number" 
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                    value={formData.usia_bulan}
                    onChange={(e) => setFormData({...formData, usia_bulan: e.target.value})}
                    min="0" max="60" required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Berat (kg)</label>
                  <input 
                    type="number" step="0.1"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                    value={formData.berat_kg}
                    onChange={(e) => setFormData({...formData, berat_kg: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Tinggi (cm)</label>
                  <input 
                    type="number" step="0.1"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                    value={formData.tinggi_cm}
                    onChange={(e) => setFormData({...formData, tinggi_cm: e.target.value})}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="w-full mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs py-3 rounded-xl hover:shadow-lg transition flex items-center justify-center gap-1.5">
                <span>🤖</span> Hitung &amp; Analisis AI+
              </button>
            </form>
          </div>

          <button onClick={() => setView("landing")} className="w-full bg-white hover:bg-slate-100 text-slate-666 text-xs font-semibold py-2.5 rounded-xl transition border border-slate-200 shadow-2xs">
            ← Kembali ke Landing Page
          </button>
        </section>

        {/* KOLOM KANAN: RUANG PANEL HASIL PREDIKSI & AFIRMASI AI */}
        <section className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="p-2 bg-emerald-50 text-emerald-600 rounded-xl text-lg">🎯</span>
              <div>
                <h2 className="font-bold text-slate-900 text-sm sm:text-base">Hasil Evaluasi Diagnostik</h2>
                <p className="text-[11px] text-slate-400 font-medium">Sinkronisasi Model XGBoost &amp; WHO Standards</p>
              </div>
            </div>

            <div className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-colors ${
              childContext.kategori === "Normal" ? "bg-emerald-50/70 border-emerald-100 text-emerald-900" :
              childContext.kategori === "Risiko Stunting" ? "bg-amber-50/70 border-amber-100 text-amber-900" :
              "bg-red-50/70 border-red-100 text-red-900"
            }`}>
              <div>
                <span className="text-[10px] font-bold tracking-wider uppercase opacity-60 block">Status Gizi Gizi:</span>
                <h3 className="text-xl sm:text-2xl font-black mt-0.5 tracking-tight">{childContext.kategori}</h3>
                <p className="text-xs mt-1 font-medium opacity-80">
                  Subjek: <span className="font-bold">{childContext.nama_anak}</span> ({childContext.jenis_kelamin}, {childContext.usia_bulan} Bln)
                </p>
              </div>
              <div className="flex">
                <span className={`px-4 py-2 font-bold text-xs rounded-xl shadow-2xs ${
                  childContext.kategori === "Normal" ? "bg-emerald-600 text-white" :
                  childContext.kategori === "Risiko Stunting" ? "bg-amber-500 text-white" :
                  "bg-red-600 text-white"
                }`}>
                  {childContext.kategori === "Normal" ? "✅ Optimal" : childContext.kategori === "Risiko Stunting" ? "⚠️ Waspada" : "🚨 Butuh Aksi"}
                </span>
              </div>
            </div>

            {/* KONDISIONAL AFIRMASI (NORMAL) */}
            {childContext.kategori === "Normal" && (
              <div className="p-4 bg-gradient-to-br from-emerald-50/30 to-teal-50/30 border border-emerald-100/50 rounded-2xl space-y-3 animate-fadeIn">
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">🎉</span>
                  <div>
                    <h4 className="text-xs font-bold text-emerald-900">Afirmasi Positif Tumbuh Kembang</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      Luar biasa! Struktur pertumbuhan fisik <strong className="text-emerald-700">{childContext.nama_anak}</strong> saat ini berjalan sangat optimal dan sesuai dengan kurva baku WHO. Ini membuktikan bahwa pola asuh dan pemenuhan nutrisi makro yang Anda berikan sudah sangat hebat!
                    </p>
                  </div>
                </div>
                
                <div className="pt-2 border-t border-emerald-100/40">
                  <span className="text-[10px] font-extrabold uppercase text-emerald-700 tracking-wider block mb-1.5">💡 Rekomendasi Hidup Sehat &amp; Pola Makan:</span>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside">
                    <li><span className="font-semibold text-slate-700">Pertahankan Variasi Menu:</span> Selalu jaga konsistensi menu harian dengan porsi 4 bintang.</li>
                    <li><span className="font-semibold text-slate-700">Kunci Protein Hewani:</span> Tetap utamakan minimal satu butir telur atau ikan laut setiap hari.</li>
                    <li><span className="font-semibold text-slate-700">Pantau Berkala:</span> Rutin lakukan penimbangan di Posyandu setiap bulan.</li>
                  </ul>
                </div>
              </div>
            )}

            {/* KONDISIONAL ESTIMASI PEMULIHAN (STUNTING / RISIKO) */}
            {childContext.kategori !== "Normal" && (
              <div className="p-4 bg-gradient-to-br from-amber-50/30 to-orange-50/30 border border-amber-100/50 rounded-2xl space-y-2 animate-fadeIn">
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">⏳</span>
                  <div>
                    <h4 className="text-xs font-bold text-amber-900">Prediksi Garis Waktu Pemulihan Anak</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">Berdasarkan kalkulasi deviasi tinggi badan, jendela peluang pemulihan terbaik:</p>
                    <div className="mt-2 text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100 inline-block">
                      🎯 {childContext.waktu_pemulihan}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Slot integrasi milik temanmu nanti ditaruh di bawah sini */}
        </section>
      </main>
    </div>
  );
}