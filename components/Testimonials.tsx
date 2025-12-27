import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
    return (
        <section className="bg-secondary/30 py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 flex flex-col items-center text-center">
                    <h2 className="text-3xl font-bold text-text-main sm:text-4xl">Kata Pelanggan Kami</h2>
                    <div className="mt-4 flex items-center gap-1 rounded-full bg-white px-4 py-1 shadow-sm">
                        <span className="font-bold text-text-main">4.9/5.0</span>
                        <div className="flex text-amber-400">
                            {[...Array(5)].map((_, i) => <span key={i} className="material-symbols-outlined fill-current text-sm">star</span>)}
                        </div>
                        <span className="text-xs text-text-muted text-gray-400 ml-1">dari 500+ review</span>
                    </div>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {TESTIMONIALS.map((t) => (
                        <div key={t.id} className="rounded-2xl bg-white p-6 shadow-sm">
                            <div className="mb-4 flex items-center gap-4">
                                <div
                                    className="size-12 rounded-full bg-gray-200 bg-cover"
                                    style={{ backgroundImage: `url('${t.avatar}')` }}
                                ></div>
                                <div>
                                    <h4 className="font-bold text-text-main">{t.name}</h4>
                                    <div className="flex text-amber-400">
                                        {[...Array(t.rating)].map((_, i) => <span key={i} className="material-symbols-outlined text-sm fill-current">star</span>)}
                                    </div>
                                </div>
                            </div>
                            <p className="text-text-muted italic">{t.comment}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
