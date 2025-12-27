import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24" id="home">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
                    <div className="flex flex-col items-start gap-6 text-left">
                        <div className="inline-flex items-center rounded-full border border-[#e8dbce] bg-white px-3 py-1 text-xs font-semibold text-primary shadow-sm">
                            <span className="material-symbols-outlined mr-1 text-sm">workspace_premium</span>
                            Bakery Premium No.1 di Kota
                        </div>
                        <h1 className="text-4xl font-black leading-[1.15] tracking-tight text-text-main sm:text-5xl lg:text-6xl">
                            Roti Fresh Setiap Hari, <span className="text-primary">Lembut</span> & Tanpa Pengawet
                        </h1>
                        <p className="max-w-lg text-lg text-text-muted">
                            Dibuat dengan bahan premium, butter asli perancis, dan cinta. Rasakan kelembutan yang lumer di setiap gigitan untuk keluarga tercinta.
                        </p>
                        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                            <button className="flex h-12 w-full items-center justify-center rounded-xl bg-primary px-6 text-base font-bold text-white shadow-md transition-transform hover:scale-105 hover:bg-primary-dark sm:w-auto">
                                Order Sekarang (WA)
                            </button>
                            <button className="flex h-12 w-full items-center justify-center rounded-xl bg-secondary px-6 text-base font-bold text-text-main transition-colors hover:bg-[#ebdccb] sm:w-auto">
                                Lihat Menu
                            </button>
                        </div>
                        <div className="mt-4 flex items-center gap-6 text-sm font-medium text-text-muted">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">check_circle</span>
                                100% Halal
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">check_circle</span>
                                Fresh Daily
                            </div>
                        </div>
                    </div>
                    <div className="relative w-full">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-2xl">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10"></div>
                            <div
                                className="h-full w-full bg-cover bg-center transition-transform hover:scale-105 duration-700"
                                style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDIMMGBsBj63qOr96uxn8EXI1iZEeZtgyRi05hYqjLUUWlfKk-wQRkjrwOdEkGAKijgd5Y-ZmSY5lRBqiDRj_5x1_n20qYAv13Y2Gpy3pHJvGNwypqMsfqkuKU5JQBCr_g2oRmTHLGwaMfDpyOohbSQluuqSYTirAahzyYJaX4vH0ifEMgR9JGMxIOSmiU6k0ImWL7jWNNaMAvBYXSDA7s8CwsGJz8cq5bZkv8N7nM4gDyBOa4GC-rS4CfYK0Pv1B09jSx1PzYzGbOc')` }}
                            ></div>
                        </div>
                        <div className="absolute -bottom-6 -left-6 hidden md:flex items-center gap-3 rounded-xl bg-white p-4 shadow-xl z-20 border border-[#f4ede7]">
                            <div className="flex -space-x-3">
                                <div className="size-10 rounded-full border-2 border-white bg-cover" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAnbs6o5q7s7wTmqzz21mTxNiFO-W-TkampMFAfz_e--BpIxWs6FSBiygVHHgaxemdb95pXzv0O1kqVpnj-woet0byO62i8-pZJSeKLKNu0LPIEQSWA47yrj7jVnY2a1hxF6zSdIvCk0LVO1eSDtn6Ak3dwAGpW8oA0dSw3eoMd1_o0eytbDobuCwKrZIz0wyJvlwfwtpMN_IX5dxRVebiGTJfJXHPozClxCvPIi9Y9ulnl5IdUJz8ZwOCko-GRsX4rVCln8poQzRk3')` }}></div>
                                <div className="size-10 rounded-full border-2 border-white bg-cover" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBWqUbv65y3wAGpSJLLuce1GpGXtQFbF0RTp6LLngvC6Wr2tCm2GUs3x8gWWKBbospZup5P-2Tm2zDlu4B8Gzqto38hCoLw6jyhmO-jABgJx2kwkzENUSnWRi4bfwGu_ful512MXBu_dxabHB4B0b_iO2WPjCoLuNlQ_3x9EOe2Jw0qBauE_HYzcPnvG8qP7GyyUEctD2Cyarc_aKmlmjcdmbLlKBB1oKUOF4a2o5C3aa6gkoZVCeybXPMKYXspdJP_zRUnWoMsR5hP')` }}></div>
                                <div className="size-10 rounded-full border-2 border-white bg-cover" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuA3oYCjklX9ZqQvYBshyQm3As64TqAQwebH0nmUN-rz9w2gBbmw40HBVUCQw8wg-MpFdpQ-1nQMIy-vpOh5q0JA6bE5nuSWBqqV55YMNCr2fSYTcfydp8B1efWMRZH2wmoSfdedzGWWl3AXYz8mR38z_5Xm4XmjpckmNAK_kUPoxa4HDwpQkCbvXC3SolhFvMTayjlRLi5HMKaSEWba4_KsIEZtoXPc2D6HeQv8D9HX3M9VeQEGkw9xkUQKlFlVj6ODgCobmsfyANrq')` }}></div>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-text-main">1000+</span>
                                <span className="text-xs text-text-muted">Pelanggan Puas</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
