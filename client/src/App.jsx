import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { initWeb3 } from './utils/loadContract'; 
import CreateEvent from './components/CreateEvent';
import BuyTicket from './components/BuyTicket';
import TicketHistory from "./components/TicketHistory";
import './styles.css'; 

const Header = ({ account }) => (
    <header className="flex h-32 justify-center items-center bg-white shadow-xl rounded-b-3xl mb-10">
        <div className="h-32 container mx-auto flex justify-center items-center">
            <h1 className="h-16 border-2 text-4xl sm:text-5xl font-extrabold text-transparent
             bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight">
                🎟️ Decentralized Event Ticketing
            </h1>
        </div>
    </header>
);

export default function App() {
    const [web3Data, setWeb3Data] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [reloadHistory, setReloadHistory] = useState(false);

    const connect = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await initWeb3();
            setWeb3Data(data);
        } catch (err) {
            console.error(err);
            setError(err.message || "Koneksi gagal. Cek MetaMask.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        if (window.ethereum && !web3Data) {
        }
    }, [connect, web3Data]);

    const connectedAccount = web3Data?.accounts?.[0];

    const events = [
        { id: "1", name: "Konser Musik Galaxy Fest", price: "0.05", max: 100 },
        { id: "2", name: "Seminar Web3 & Blockchain", price: "0.02", max: 50 },
        { id: "3", name: "Turnamen Esport NFT Arena", price: "0.03", max: 80 },
        { id: "4", name: "Pameran Teknologi FutureTech Expo", price: "0.04", max: 60 },
        { id: "5", name: "Festival Game & Anime", price: "0.025", max: 120 }
    ];

    const Content = useMemo(() => {
        if (isLoading) {
            return (
                <div className="text-center mt-10 text-xl text-indigo-600">
                    Loading Web3 Data...
                </div>
            );
        }

        if (error) {
            return (
                <p className="text-center mt-10 text-xl text-red-600">
                    Error: {error}
                </p>
            );
        }

        if (!connectedAccount) {
            return (
                <div className="min-h-screen flex items-center justify-center -mt-32">
                    <button
                        onClick={connect}
                        className="group w-full max-w-lg p-10 md:p-16 bg-white rounded-3xl 
                        shadow-2xl h-64 border-b-8 border-indigo-500 hover:border-indigo-700 
                        transform transition duration-300 hover:scale-[1.03] cursor-pointer
                        focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 text-left">
                        
                        <div className="text-center">
                            <h2 className="text-4xl font-extrabold mb-4 text-gray-900 
                                           group-hover:text-indigo-700 transition duration-300">
                                Akses DApp NFT Ticketing
                            </h2>
                        </div>
                    </button>
                </div>
            );
        }

        return (
            <div className="w-full justify-center items-center">
                <div className="bg-black-200 h-12"></div>

                {/* kode untuk menambahkan event ke smart */}
                {/* <div className="max-w-xl mx-auto mb-10">
                        <CreateEvent web3Data={web3Data} />
                </div> */}

                <h2 className="mb-6 title-available w-fit mx-auto text-3xl font-bold text-gray-800">
                    ✨ Event Tersedia
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    {events.map(ev => (
                        <BuyTicket
                            key={ev.id}
                            web3Data={web3Data}
                            eventId={ev.id}
                            name={ev.name}
                            price={ev.price}
                        />
                    ))}
                </div>

                  <TicketHistory web3Data={web3Data} reload={reloadHistory} />
            </div>
        );
    }, [connectedAccount, error, isLoading, connect, web3Data]);

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <Header account={connectedAccount} />
            {Content}
        </div>
    );
}
