import React from 'react';
import { PRODUCTS } from '../constants';

const Menu: React.FC = () => {
    return (
        <section className="bg-white py-16 sm:py-24" id="menu">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">Menu Best Seller</h2>
                        <p className="text-text-muted">Paling banyak dicari dan disukai pelanggan kami.</p>
                    </div>
                    <a className="group flex items-center text-sm font-bold text-primary hover:text-primary-dark" href="#">
                        Lihat Semua Menu
                        <span className="material-symbols-outlined ml-1 text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
                    </a>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {PRODUCTS.map((product) => (
                        <div key={product.id} className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#f4ede7] bg-white transition-all hover:-translate-y-1 hover:shadow-xl">
                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                                {product.badge && (
                                    <div className={`absolute left-3 top-3 z-10 rounded-full ${product.badgeColor} px-3 py-1 text-xs font-bold text-white shadow-sm`}>
                                        {product.badge}
                                    </div>
                                )}
                                <div
                                    className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                    style={{ backgroundImage: `url('${product.image}')` }}
                                ></div>
                            </div>
                            <div className="flex flex-1 flex-col p-4">
                                <div className="mb-2 flex items-start justify-between">
                                    <h3 className="text-lg font-bold text-text-main">{product.name}</h3>
                                    <div className="flex items-center gap-1 text-amber-400">
                                        <span className="material-symbols-outlined text-sm fill-current">star</span>
                                        <span className="text-xs font-semibold text-text-muted">{product.rating}</span>
                                    </div>
                                </div>
                                <p className="mb-4 text-sm text-text-muted line-clamp-2">{product.description}</p>
                                <div className="mt-auto flex items-center justify-between">
                                    <span className="text-lg font-bold text-text-main">Rp {product.price.toLocaleString()}</span>
                                    <button className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white">
                                        <span className="material-symbols-outlined text-xl">add</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Menu;
