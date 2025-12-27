import React, { useState, useEffect } from 'react';

const Promo: React.FC = () => {
    const [timeLeft, setTimeLeft] = useState({ h: 2, m: 45, s: 12 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                let { h, m, s } = prev;
                if (s > 0) s--;
                else {
                    s = 59;
                    if (m > 0) m--;
                    else {
                        m = 59;
                        if (h > 0) h--;
                    }
                }
                return { h, m, s };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative overflow-hidden bg-background-dark py-16 text-white sm:py-24" id="promo">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 size-96 rounded-full bg-primary/20 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 size-80 rounded-full bg-primary/10 blur-3xl"></div>
            <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
                <div className="flex flex-1 flex-col gap-6">
                    <div className="inline-flex w-fit items-center rounded-lg bg-primary/20 px-3 py-1 text-sm font-bold text-primary backdrop-blur-sm">
                        <span className="material-symbols-outlined mr-2 text-base">timer</span>
                        Promo Terbatas
                    </div>
                    <h2 className="text-4xl font-black leading-tight sm:text-5xl">Diskon 20% Untuk <br /><span className="text-primary">Paket Sarapan</span></h2>
                    <p className="max-w-md text-lg text-gray-400">Dapatkan Croissant + Kopi Susu Gula Aren dengan harga spesial. Mulai harimu dengan yang lezat!</p>
                    <div className="flex gap-4">
                        <div className="flex flex-col items-center rounded-lg bg-white/10 p-3 backdrop-blur-sm min-w-16">
                            <span className="text-2xl font-bold">{String(timeLeft.h).padStart(2, '0')}</span>
                            <span className="text-xs text-gray-400">Jam</span>
                        </div>
                        <div className="flex flex-col items-center rounded-lg bg-white/10 p-3 backdrop-blur-sm min-w-16">
                            <span className="text-2xl font-bold">{String(timeLeft.m).padStart(2, '0')}</span>
                            <span className="text-xs text-gray-400">Menit</span>
                        </div>
                        <div className="flex flex-col items-center rounded-lg bg-white/10 p-3 backdrop-blur-sm min-w-16">
                            <span className="text-2xl font-bold">{String(timeLeft.s).padStart(2, '0')}</span>
                            <span className="text-xs text-gray-400">Detik</span>
                        </div>
                    </div>
                    <button className="mt-4 w-full rounded-xl bg-primary px-8 py-4 text-lg font-bold text-white transition-transform hover:scale-105 hover:bg-primary-dark sm:w-fit">
                        Ambil Promo Sekarang
                    </button>
                </div>
                <div className="flex-1">
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-4 border-white/10 shadow-2xl sm:aspect-square">
                        <div
                            className="h-full w-full bg-cover bg-center"
                            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBHeHaVAcTsTF_zcOA3KH2xkQbpqRkirJDBF-Iga00ARXr7vNeIn7nfhHWd5yeySD4E7hBZpfy-lbPbNsW4kzOobeS0KDi84WUVGSBhzlfQ_U1Gnob_FU8d9GeOPf57DAeF8RuaejKwahhgRWS4EhEItvJQJJrVwXPrSJusJGBGOKtK59w_5Bs0bEWtiLmIaj2E4BPnSsiGLF2COOYpNIeZ7OVqwomXwNHldnha6g3mujlQZITMr_S4RwsZtjR6Exm77KfJDTk03I1K')` }}
                        ></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Promo;
