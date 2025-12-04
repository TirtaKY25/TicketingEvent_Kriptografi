import { useEffect, useState } from "react";

export default function TicketHistory({ web3Data, reload }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (web3Data.contract && web3Data.accounts?.[0]) {
      loadHistory();
    }
  }, [web3Data, reload]);

  const loadHistory = async () => {
    try {
      setLoading(true);

      const user = web3Data.accounts[0];

      const list = await web3Data.contract.methods
        .getUserTickets(user)
        .call({ from: user });

      console.log("Ticket list:", list);

      const enriched = await Promise.all(
        list.map(async (t) => {
          const ev = await web3Data.contract.methods.events(t.eventId).call();
          return {
            buyer: t.buyer,
            ticketId: t.ticketId,
            eventId: t.eventId,
            timestamp: t.timestamp,
            eventName: ev.name,
            price: ev.price
          };
        })
      );

      const sorted = enriched.sort((a, b) => b.timestamp - a.timestamp);

      setTickets(sorted);
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

    return (
    <div className="ticket-purchase-container mt-12 bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
      
      <h2 className="ticket-purchase-title text-3xl font-extrabold text-gray-800 mb-8">
        🧾 Riwayat Pembelian
      </h2>

      {loading && (
        <p className="text-gray-600">Memuat data...</p>
      )}

      {!loading && tickets.length === 0 && (
        <p className="text-gray-500">Belum ada pembelian tiket.</p>
      )}

      {!loading && tickets.length > 0 && (
        <div className="overflow-x-auto">
          <table className="history-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Tanggal Pembelian</th>
              <th>Event</th>
              <th>Address Pembeli</th>
              <th>Harga (ETH)</th>
              <th>Ticket ID</th>
            </tr>
          </thead>

          <tbody>
            {tickets.map((t, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{new Date(t.timestamp * 1000).toLocaleString()}</td>
                <td className="event-name">{t.eventName}</td>
                <td className="contract-address">
                  {t.buyer}
                </td>
                <td className="price">
                  {web3Data.web3.utils.fromWei(t.price, "ether")} ETH
                </td>
                <td>#{t.ticketId}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}
    </div>
  );
}
