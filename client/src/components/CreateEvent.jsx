import React, { useState } from 'react';

export default function CreateEvent({ web3Data }) {
  const [status, setStatus] = useState('');

  const createAll = async () => {
    try {
      setStatus("Mengirim transaksi...");

      // daftar event default
      const events = [
        { name: "Konser Musik Galaxy Fest", price: "0.05", max: 100 },
        { name: "Seminar Web3 & Blockchain", price: "0.02", max: 50 },
        { name: "Turnamen Esport NFT Arena", price: "0.03", max: 80 },
        { name: "Pameran Teknologi FutureTech Expo", price: "0.04", max: 60 },
        { name: "Festival Game & Anime", price: "0.025", max: 120 }
      ];

      for (let ev of events) {
        const priceWei = web3Data.web3.utils.toWei(ev.price, "ether");

        await web3Data.contract.methods.createEvent(
          ev.name,
          priceWei,
          ev.max
        ).send({ from: web3Data.accounts[0] });
      }

      setStatus("🎉 Semua event berhasil dibuat!");
    } catch (err) {
      console.error(err);
      setStatus("Error: " + err.message);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-indigo-200">
      <h2 className="text-2xl font-bold text-indigo-700 mb-4">✍️ Tambahkan Event Default</h2>

      <button
        className="w-full bg-indigo-600 text-white py-2 rounded-md 
        font-semibold hover:bg-indigo-700 transition duration-150"
        onClick={createAll}
      >
        Tambah 5 Event Default
      </button>

      {status && (
        <p className="text-center text-sm mt-3">{status}</p>
      )}
    </div>
  );
}
