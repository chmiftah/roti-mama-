import React from 'react';

const WhyChooseUs: React.FC = () => {
    return (
        <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 flex flex-col gap-4 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">Kenapa Harus Roti Kami?</h2>
                    <p className="mx-auto max-w-2xl text-text-muted">Kualitas dan rasa adalah prioritas kami. Kami memastikan setiap potong roti yang Anda makan membawa kebahagiaan.</p>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        { icon: 'schedule', title: 'Fresh Setiap Hari', desc: 'Roti yang tidak habis hari ini tidak akan kami jual besok. Jaminan fresh 100%.' },
                        { icon: 'grain', title: 'Bahan Premium', desc: 'Menggunakan tepung jepang pilihan dan butter import berkualitas tinggi.' },
                        { icon: 'redeem', title: 'Custom & Hampers', desc: 'Terima pesanan untuk acara spesial, ulang tahun, dan hampers lebaran/natal.' },
                        { icon: 'thumb_up', title: 'Rasa Autentik', desc: 'Resep turun temurun yang dijaga kualitasnya untuk rasa yang tak terlupakan.' }
                    ].map((feat, i) => (
                        <div key={i} className="group flex flex-col gap-4 rounded-2xl border border-[#e8dbce] bg-white p-6 transition-all hover:border-primary/50 hover:shadow-lg">
                            <div className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                                <span className="material-symbols-outlined">{feat.icon}</span>
                            </div>
                            <div>
                                <h3 className="mb-1 text-lg font-bold text-text-main">{feat.title}</h3>
                                <p className="text-sm text-text-muted">{feat.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
