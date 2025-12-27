import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white pt-16 pb-8" id="lokasi">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-2">
                    <div className="flex flex-col gap-6">
                        <div>
                            <h2 className="text-3xl font-bold text-text-main">Kunjungi Toko Kami</h2>
                            <p className="mt-2 text-text-muted">Cium wangi roti yang baru matang langsung dari oven kami.</p>
                        </div>
                        <div className="flex flex-col gap-4">
                            <div className="flex items-start gap-4">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                                    <span className="material-symbols-outlined">location_on</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-text-main">Alamat</h4>
                                    <p className="text-text-muted">Jl. Mawar Melati No. 123, Jakarta Selatan<br />Indonesia, 12345</p>
                                    <a className="mt-1 inline-block text-sm font-bold text-primary underline" href="#">Lihat di Google Maps</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                                    <span className="material-symbols-outlined">schedule</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-text-main">Jam Buka</h4>
                                    <p className="text-text-muted">Senin - Jumat: 07:00 - 20:00</p>
                                    <p className="text-text-muted">Sabtu - Minggu: 08:00 - 21:00</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                                    <span className="material-symbols-outlined">call</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-text-main">Kontak</h4>
                                    <p className="text-text-muted">+62 812-3456-7890</p>
                                    <div className="mt-2 flex gap-3">
                                        <button className="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-primary-dark">Chat WhatsApp</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="h-80 w-full overflow-hidden rounded-2xl bg-gray-200">
                        <div
                            className="flex h-full w-full flex-col items-center justify-center bg-gray-100 bg-cover bg-center text-gray-500"
                            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBgIT8oRnIrM27oXaC5awzBonGZboXpxtjjj6zOquhNGJVZNM5RokjZFADygUKLUkjQskWBvUXPHEBhDqyObSF5Gjz7Wu82WI4VkQgiWkwPNDxR2LTWPGbBGhxcO5xm-GN-Pl2M7GyrH6J7L1O6ZXhoNT98x9BIjS692l56zpxGETez6Nu3X9lznqwOYclCI65XRSLcsbPNgfzC6bhay1jlnldADa0cV3R3HpCb_4Vb73-wtL6SgVikjkiCqHurtw8cg3lqxNL_e-TY')` }}
                        >
                            <div className="flex flex-col items-center rounded-xl bg-white/80 p-6 text-center backdrop-blur-sm">
                                <span className="material-symbols-outlined mb-2 text-4xl text-primary">map</span>
                                <span className="font-bold text-text-main">Peta Lokasi Toko</span>
                                <span className="text-xs">Jakarta Selatan, Indonesia</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="my-16 rounded-3xl bg-primary px-6 py-12 text-center text-white sm:px-12">
                    <h2 className="mb-4 text-3xl font-black sm:text-5xl">Lapar? Roti Hangat Sudah Siap!</h2>
                    <p className="mb-8 text-lg font-medium text-white/90">Jangan sampai kehabisan menu favoritmu hari ini.</p>
                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <button className="flex h-14 w-full items-center justify-center rounded-xl bg-white px-8 text-lg font-bold text-primary shadow-lg hover:bg-gray-50 sm:w-auto">
                            <span className="material-symbols-outlined mr-2">shopping_bag</span>
                            Order via WhatsApp SEKARANG
                        </button>
                    </div>
                </div>
                <div className="mt-16 border-t border-gray-200 pt-8 text-center text-sm text-text-muted">
                    <p>© 2023 RotiMama Bakery. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
