import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="sticky top-0 z-40 w-full border-b border-[#f4ede7] bg-[#fcfaf8]/90 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <span className="material-symbols-outlined">bakery_dining</span>
                    </div>
                    <h1 className="text-xl font-bold tracking-tight text-text-main">RotiMama</h1>
                </div>
                <nav className="hidden md:flex items-center gap-8">
                    <a className="text-sm font-medium text-text-main hover:text-primary transition-colors" href="#home">Home</a>
                    <a className="text-sm font-medium text-text-main hover:text-primary transition-colors" href="#menu">Best Seller</a>
                    <a className="text-sm font-medium text-text-main hover:text-primary transition-colors" href="#promo">Promo</a>
                    <a className="text-sm font-medium text-text-main hover:text-primary transition-colors" href="#lokasi">Lokasi</a>
                </nav>
                <div className="flex items-center gap-4">
                    <button className="hidden sm:flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-primary-dark transition-colors">
                        <span className="mr-2 material-symbols-outlined text-[20px]">shopping_cart</span>
                        Order via WhatsApp
                    </button>
                    <button className="md:hidden flex items-center justify-center p-2 text-text-main">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
