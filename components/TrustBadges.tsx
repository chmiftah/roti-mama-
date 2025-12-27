import React from 'react';

const TrustBadges: React.FC = () => {
    return (
        <div className="border-y border-[#f4ede7] bg-white py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                    {[
                        { icon: 'oven_gen', title: 'Fresh from Oven', desc: 'Dipanggang tiap pagi' },
                        { icon: 'verified', title: '100% Halal', desc: 'Sertifikasi resmi' },
                        { icon: 'health_and_safety', title: 'Tanpa Pengawet', desc: 'Aman untuk anak' },
                        { icon: 'local_shipping', title: 'Delivery Cepat', desc: 'Siap antar ke rumah' }
                    ].map((badge, i) => (
                        <div key={i} className="flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:text-left">
                            <div className="rounded-full bg-primary/10 p-3 text-primary">
                                <span className="material-symbols-outlined text-2xl">{badge.icon}</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-text-main">{badge.title}</h3>
                                <p className="hidden text-xs text-text-muted sm:block">{badge.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TrustBadges;
