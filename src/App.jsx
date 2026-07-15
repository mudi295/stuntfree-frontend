import { useState } from "react";
import LandingPage from "./components/LandingPage";
import DashboardMain from "./components/DashboardMain";
import ChatWidget from "./components/ChatWidget";

export default function App() {
  // Jalur pertama: Tampilkan Landing Page megahmu
  const [view, setView] = useState("landing"); 

  // State Global: Data anak yang akan dibaca oleh Dashboard & ChatWidget
  const [childContext, setChildContext] = useState({
    nama_anak: "",
    jenis_kelamin: "Laki-laki",
    usia_bulan: "",
    berat_kg: "",
    tinggi_cm: "",
    kategori: "Belum Diperiksa", // Status awal sebelum dihitung
    waktu_pemulihan: "",
  });

  return (
    <>
      {/* 1. Mengintegrasikan Landing Page milikmu */}
      {view === "landing" && (
        <LandingPage onStartApp={() => setView("dashboard")} />
      )}

      {/* 2. Mengintegrasikan Daleman Dashboard fokusmu */}
      {view === "dashboard" && (
        <DashboardMain 
          childContext={childContext} 
          setChildContext={setChildContext} 
          setView={setView}
        />
      )}
      
      {/* 3. Widget Chatbot yang selalu ikut memperbarui data */}
      <ChatWidget childContext={childContext} />
    </>
  );
}