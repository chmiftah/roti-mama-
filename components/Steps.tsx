import React from 'react';

const Steps: React.FC = () => {
    return (
        <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl font-bold text-text-main sm:text-4xl">Cara Pesan Mudah</h2>
                    <p className="mt-2 text-text-muted">Nikmati roti favoritmu dalam 3 langkah mudah.</p>
                </div>
                <div className="relative grid gap-8 sm:grid-cols-3">
                    <div className="absolute left-0 top-12 hidden h-0.5 w-full -translate-y-1/2 bg-[#e8dbce] sm:block"></div>
                    {[
                        { icon: 'menu_book', title: '1. Pilih Menu', desc: 'Cari roti atau kue favoritmu di menu kami.' },
                        { icon: 'chat', title: '2. Chat WhatsApp', desc: 'Klik tombol pesan, admin kami siap membantu.' },
                        { icon: 'local_shipping', title: '3. Antar / Ambil', desc: 'Tunggu dirumah atau ambil pesanan di toko.' }
                    ].map((step, i) => (
                        <div key={i} className="relative flex flex-col items-center gap-4 text-center">
                            <div className="relative z-10 flex size-24 items-center justify-center rounded-full border-4 border-white bg-secondary shadow-sm">
                                <span className="material-symbols-outlined text-4xl text-primary">{step.icon}</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-text-main">{step.title}</h3>
                                <p className="mt-2 text-sm text-text-muted">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-12 flex justify-center">
                    <button className="rounded-xl bg-primary px-8 py-3 text-base font-bold text-white shadow-md hover:bg-primary-dark">
                        Order Sekarang
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Steps;
