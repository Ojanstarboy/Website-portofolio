// =========================================================================
// PANEL KONTROL DATA PEMILIK (Hanya Anda yang bisa mengubah file ini)
// =========================================================================

const SITE_DATA = {
    // 1. Nomor WhatsApp Anda (Gunakan format 628xxx tanpa tanda + atau spasi)
    whatsappNumber: "6282285456181",

    // 2. Daftar Tanggal yang KUOTA PENUH (Format Wajib: "YYYY-MM-DD")
    // Tanggal selain yang tertulis di sini otomatis berstatus "Slot Tersedia"
    bookedDates: [
        "2026-12-18",
        "2026-12-19",
    ],

    // 3. Daftar Portofolio / Karya Anda
    // Kategori hanya ada dua: "wedding" atau "biasa"
    portfolios: [
        {
            title: "Undangan Pernikahan Adit & Clara",
            category: "wedding",
            categoryLabel: "Website Wedding",
            image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
            demoUrl: "https://prewed-demo.vercel.app"
        },
        {
            title: "Pembuatan website aplikasi parkir online",
            category: "biasa",
            categoryLabel: "Website Biasa",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
            demoUrl: "https://aplikasi-parkir-kappa.vercel.app/"
        },
        {
            title: "List data dan tanggal website",
            category: "biasa",
            categoryLabel: "Website Bisnis",
            image: "https://media.istockphoto.com/id/1352367851/vector/dx-vector-icon-illustration.jpg?s=612x612&w=0&k=20&c=_m2prNR3aJFKZ-AH5kVKMr9RGmBnKoWU6J-ExRMBaC0=",
            demoUrl: "https://jadwal-vidio.vercel.app/"
        }
    ],

    // 4. Daftar Paket Harga
    // orderType harus sama persis dengan nilai opsi di form:
    // "Website Wedding" atau "Website Biasa (Bisnis/Landing Page)"
    pricingPackages: [
        {
            tag: "KATEGORI WEDDING",
            title: "Paket Website Wedding",
            title: "Start form",
            price: "Rp 200.000",
            featured: true,
            orderType: "Website Wedding",
            features: [
                "Desain Tema Eksklusif & Responsif",
                "Fitur Nama Tamu Tanpa Batas",
                "Galeri Foto & Video Prewedding",
                "Amplop Digital & Konfirmasi RSVP",
                "Musik Latar Otomatis & Navigasi Maps",
                "Masa Aktif Selamanya (Subdomain)"
            ]
        },
        {
            tag: "KATEGORI BISNIS / UMUM",
            title: "Paket Website Biasa",
            title: "Start form",
            price: "Rp 300.000",
            featured: false,
            orderType: "Website Biasa (Bisnis/Landing Page)",
            features: [
                "Landing Page / Company Profile Modern",
                "Gratis Hosting & SSL Keamanan",
                "Integrasi Tombol Chat WhatsApp",
                "Optimasi Kecepatan & SEO Dasar",
                "Gratis Revisi Desain 2x"
            ]
        }
    ]
};
