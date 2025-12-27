
import { Product, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Croissant Butter',
    description: 'Renyah di luar, lembut berlapis di dalam dengan butter wangi.',
    price: 22000,
    rating: 4.9,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0digMNPhZ-MQoQ8FscBZn3pxmNKpRuxkppBlzHy2eApc7ZcDtJQkc3VasxMl8vPYZKUvUCx7HTlfHN6Iss-zFVQ87HSNKPfccBrBBZtVIHZKsaMZVNyr8NAwrrkIfjTsXBLn94EDghaTq_MQHvDmi7OC4gbV7f3ES0pIrWk_tdKMQ-YzBVVjAxlvlNwUn0jNtDjnn1xP27Uy-26Fu3tj_5-7BiplWNgyHOe_dZXasGtqgxeUQs-vcpL5Pgilt4ULdUy7s-aLaS0iz',
    badge: 'Best Seller',
    badgeColor: 'bg-primary'
  },
  {
    id: '2',
    name: 'Sourdough Loaf',
    description: 'Roti fermentasi alami, sehat, rendah gula, dan kaya serat.',
    price: 45000,
    rating: 4.8,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSY1I9gCazNCqGvSt_u-n9si44lfabnLFO5qr6111qAbbKBDrh2Ifz9SaOsICeH6fNBLvAzF_ONEeWJRjuUdsf-8Mht42Bzr2AKjB2TbVDuE6seuyKNBnfg0cPIfVD4wfQaamCpg5rZ4oO5priZArudx8PL050gqXXyxrJU_D5NqSKfn5FrWVAXZQb_-EQFP66jBlkZYp7ygy7SBIRAT--hlVD1VefROILSGs2LwGp0D8cjoLYLlS--DH_uzMKa8GTK7k8DVZzEEMA',
    badge: 'Hot',
    badgeColor: 'bg-red-500'
  },
  {
    id: '3',
    name: 'Choco Lava Bun',
    description: 'Roti lembut dengan isian coklat belgia yang lumer dimulut.',
    price: 15000,
    rating: 5.0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKz2mh0bQ9pV0Hl-ChhvyG2sCDrN2bkv2M-iTYnfBz90SBHuugWo7uvXSDaFrWCeYamLqMYcADptiK_g3XxkEfx8m_dyblOkBw5JYLkptFzguiVwVU7jhAgFeE7OfwqTyg8Z9qWn7asBu1Q3HEhlgAllfKMboKlFReUwaDHHuU2W7kZjiPwPcVtzsCoHHA8AVg-Qiv4j2d4BQ0u-malyBl-puD9GZAV_hsNgxrVs3ja_iBwvr2gY_i-QmUrx7SP-JHv3zUY4bQjdOp',
  },
  {
    id: '4',
    name: 'Korean Garlic',
    description: 'Roti gurih dengan cream cheese garlic sauce yang melimpah.',
    price: 20000,
    rating: 4.7,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDI3-gA5cyRRncAjVu-BEMa7EgxlZLWNOpSo3uuhOx0mzYjlkkjgJy9v2fBjRN_nBfODxy-kGgzKGaGs7xh5JhmXilIKgBr2nSOowqfgTzxEmN-Dq5Fw6R2vDUM3ioOV1EQJrAQzsegnbNKeW0xSA524HH2NcntPdbpr6JUh3V9LpV1IZcyU-rdW8LpQ-iPScQ2G7Aj3g4r-N_QHP_VDpB9h1yrtCQkAk97EeU9nM6qAqNgwSeOsNK4RaGlmo1H8SrLHBYcs2Lv2CX8',
    badge: 'New',
    badgeColor: 'bg-green-600'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sari Hapsari',
    rating: 5,
    comment: '"Rotinya beneran lembut banget! Anak-anak suka banget sama choco bun nya. Pasti bakal langganan terus disini."',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaNVqVBSqEH3Ozny0RA0448dqtmjboNz_DhTBhwM4igLkwoqZf2-eSUZrjwbcNg5_a0M8DLULUrDEt-qN7_Ag2rfm4eaHal0yVCHmWFbO-UCrshNgOqHU_UqROpwgoqjccaNUDVCbLA72bPOSYJ0wq0oQc6t16Q9mlpNYh9Wlxq_BkM-0mDI1eBMxG3wyeTgJ5u_fsVkOo5Mgvi8dllfKhqBIqZWpWy5KUZh0mWOjY6N90yYDIk6rLZvbKmKnpFzabk2n-ut42p9KJ'
  },
  {
    id: '2',
    name: 'Budi Santoso',
    rating: 5,
    comment: '"Sourdough nya juara. Susah cari yang authentic kayak gini di kota ini. Harganya juga worth it banget."',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgCLE_xAkndASTGZopEvEoC0orYgGjjQSbj3am34wbcWFfDwCQ-nR5OFlO18aojc-0wU4CFHLfV7QwXbcLKqazIBPJZ0wYrqnICnQ9Z116zjgzUOBleH-TNHnfqxmCjF_V8DuBB4b7Jcvrd7QXepE-77stnRxCJYg0ilrrTwGnzh9fLxI5RcdJHHfsYI3BEuOaB3fEqfCeKx4_DlApgtCZd_fY41rg1g9qgsFU_ybzHFVQE4TN9PXfB0Rj_AMstH-Nj_uT-rCnXm8V'
  },
  {
    id: '3',
    name: 'Linda Kusuma',
    rating: 5,
    comment: '"Pesen buat hampers lebaran kemarin, packagingnya rapi dan cantik. Penerima hampers nya seneng banget."',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsHg5xnzKnKz1SVuKVyoY3NssabVEOph1edIStMIRgQ6H9_08vfh9pf4u8eiciegikpwUPJh63bu1nNJ045vdJ2NQdSRXckEYuYwys1usI_GYvY_z2nP8xkdKw6DAEcu9sD_a7nIQ69l6GLEjzvzdShOZZSlpLUWHQZDC1HI8_m8dhMXndahTsLEk2FAqbj5OtfI4YyfvCoXLT9ducegJ2kTcsg90Y8t29osuCsTCWiuJM3yDd2lX--fPm2CL4UU5J-H-qr4LIvW2q'
  }
];
