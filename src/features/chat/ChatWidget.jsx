// src/features/chat/ChatWidget.jsx
import { useState } from 'react';
import { API_BASE_URL } from '../../config/api'; // Import alamat IP terpusat

export default function ChatWidget() {
  const [pesan, setPesan] = useState("");

  const kirimPesan = async () => {
    // Memanggil API Flask secara dinamis lewat variabel API_BASE_URL
    const response = await fetch(`${API_BASE_URL}/chat`, { 
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pesan: pesan }),
    });
    const data = await response.json();
    console.log(data.balasan);
  };

  return (
    <div>
      <input value={pesan} onChange={(e) => setPesan(e.target.value)} />
      <button onClick={kirimPesan}>Kirim</button>
    </div>
  );
}