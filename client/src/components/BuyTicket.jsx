import React, { useState } from 'react';

export default function BuyTicket({ web3Data, eventId, name, price}) {
  const [status, setStatus] = useState('');

  const buy = async () => {
    try {
      setStatus("Mengirim transaksi...");

      const priceWei = web3Data.web3.utils.toWei(price, "ether");

            Promise.all([
        web3Data.contract.methods.events(1).call(),
        web3Data.contract.methods.events(2).call(),
        web3Data.contract.methods.events(3).call(),
        web3Data.contract.methods.events(4).call(),
        web3Data.contract.methods.events(5).call(),
      ]).then(console.log)

      await web3Data.contract.methods
        .buyTicket(eventId)
        .send({
          from: web3Data.accounts[0],
          value: priceWei
        })

      setStatus("Tiket berhasil dibeli ✓");
    } catch (err) {
        const msg =
            err?.data?.message ||
            err?.error?.message ||
            err?.message ||
            "Unknown error";

      setStatus("Error: " + msg);
      console.error("Load tickets error:", err);
    }
  };

  return (
    <div className="flex justify-center w-full">
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full">

        <div className="bg-indigo-600 px-6 py-8 text-white text-center">
          <p className="text-sm opacity-80">NFT EVENT TICKET</p>
          <h2 className="text-2xl font-bold">{name}</h2>
          <p className="text-sm">Event #{eventId}</p>
        </div>

        <div className="ticket-data px-8 py-8">

          <div className="flex justify-between bg-green-50 px-6 py-4 rounded-lg mb-6">
            <span className="text-lg font-semibold">Harga NFT:</span>
            <span className="text-3xl font-bold text-green-700">
              {price} ETH
            </span>
          </div>

          <button
            onClick={buy}
            className="w-full button-buy bg-indigo-600 text-white py-3 text-xl rounded-lg">
            Beli Tiket NFT 🛒
          </button>

          {status && <p className="text-center mt-4 text-sm">{status}</p>}
        </div>

      </div>
    </div>
  );
}
