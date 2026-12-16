document.addEventListener("DOMContentLoaded", () => {
    // 1. Toggle Menu Mobile
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    // Tutup menu saat link diklik di HP
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => navLinks.classList.remove("active"));
    });

    // 2. Render Portofolio & Filter
    const portfolioGrid = document.getElementById("portfolioGrid");
    const filterBtns = document.querySelectorAll(".filter-btn");

    function renderPortfolios(filter = "all") {
        portfolioGrid.innerHTML = "";
        const filtered = filter === "all"
            ? SITE_DATA.portfolios
            : SITE_DATA.portfolios.filter(item => item.category === filter);

        filtered.forEach(item => {
            const card = document.createElement("div");
            card.className = "portfolio-card";
            card.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="portfolio-img">
                <div class="portfolio-body">
                    <span class="portfolio-cat">${item.categoryLabel}</span>
                    <h3>${item.title}</h3>
                    <a href="${item.demoUrl}" target="_blank" class="btn btn-outline btn-block">Lihat Live Preview</a>
                </div>
            `;
            portfolioGrid.appendChild(card);
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderPortfolios(btn.dataset.filter);
        });
    });

    renderPortfolios();

    // 3. Render Paket Harga & Pindah Border Biru saat Diklik
    const pricingGrid = document.getElementById("pricingGrid");

    SITE_DATA.pricingPackages.forEach(pkg => {
        const card = document.createElement("div");
        card.className = `pricing-card ${pkg.featured ? "featured" : ""}`;
        card.dataset.type = pkg.orderType;
        const featuresHtml = pkg.features.map(f => `<li>${f}</li>`).join("");

        card.innerHTML = `
            <div>
                <span class="pricing-tag">${pkg.tag}</span>
                <h3>${pkg.title}</h3>
                <div class="price">${pkg.price}</div>
                <ul class="features-list">${featuresHtml}</ul>
            </div>
            <button class="btn btn-primary btn-block select-pkg-btn" data-type="${pkg.orderType}">Pilih Paket</button>
        `;
        pricingGrid.appendChild(card);
    });

    const allPricingCards = document.querySelectorAll(".pricing-card");

    function setActivePricingCard(selectedType) {
        allPricingCards.forEach(c => {
            if (c.dataset.type === selectedType) {
                c.classList.add("featured");
            } else {
                c.classList.remove("featured");
            }
        });
    }

    // Pindah garis biru jika kartu diklik
    allPricingCards.forEach(card => {
        card.addEventListener("click", () => {
            setActivePricingCard(card.dataset.type);
        });
    });

    // Pindah garis biru, pilih radio button, & scroll ke Order saat tombol diklik
    document.querySelectorAll(".select-pkg-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const selectedType = btn.dataset.type;
            setActivePricingCard(selectedType);

            const radio = document.querySelector(`input[name="websiteType"][value="${selectedType}"]`);
            if (radio) radio.checked = true;
            document.getElementById("order").scrollIntoView({ behavior: "smooth" });
        });
    });

    // Sinkronkan garis biru jika pilihan diubah lewat radio button di form Order
    document.querySelectorAll('input[name="websiteType"]').forEach(radio => {
        radio.addEventListener("change", (e) => {
            setActivePricingCard(e.target.value);
        });
    });

    // 4. Render Kalender 2 Bulan & Sinkronisasi ke Dropdown Form
    const calendarsWrapper = document.getElementById("calendarsWrapper");
    const deadlineSelect = document.getElementById("deadlineDate");
    const monthNames = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];
    const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    function formatDateISO(year, month, day) {
        const m = String(month + 1).padStart(2, "0");
        const d = String(day).padStart(2, "0");
        return `${year}-${m}-${d}`;
    }

    function formatDateReadable(year, month, day) {
        return `${day} ${monthNames[month]} ${year}`;
    }

    // Generate bulan berjalan (offset 0) dan bulan depan (offset 1)
    for (let offset = 0; offset < 2; offset++) {
        const targetDate = new Date(today.getFullYear(), today.getMonth() + offset, 1);
        const year = targetDate.getFullYear();
        const month = targetDate.getMonth();
        const firstDayIndex = targetDate.getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const calBox = document.createElement("div");
        calBox.className = "calendar-box";
        calBox.innerHTML = `<h3>${monthNames[month]} ${year}</h3>`;

        const calGrid = document.createElement("div");
        calGrid.className = "calendar-grid";

        // Header nama hari
        dayNames.forEach(d => {
            const dayHeader = document.createElement("div");
            dayHeader.className = "day-name";
            dayHeader.textContent = d;
            calGrid.appendChild(dayHeader);
        });

        // Sel kosong sebelum tanggal 1
        for (let i = 0; i < firstDayIndex; i++) {
            const emptyCell = document.createElement("div");
            emptyCell.className = "day-cell empty";
            calGrid.appendChild(emptyCell);
        }

        // Loop setiap tanggal di bulan tersebut
        for (let day = 1; day <= daysInMonth; day++) {
            const currentCellDate = new Date(year, month, day);
            const isoStr = formatDateISO(year, month, day);
            const readableStr = formatDateReadable(year, month, day);
            const isBooked = SITE_DATA.bookedDates.includes(isoStr);
            const isPast = currentCellDate < today;

            const cell = document.createElement("div");
            cell.className = "day-cell";
            cell.textContent = day;

            // Tambahkan ke dropdown form
            const option = document.createElement("option");
            option.value = readableStr;

            if (isPast) {
                cell.classList.add("past");
                cell.title = "Tanggal sudah lewat";
            } else if (isBooked) {
                cell.classList.add("full");
                cell.title = "Kuota Penuh";
                option.textContent = `${readableStr} (Kuota Penuh)`;
                option.disabled = true;
                deadlineSelect.appendChild(option);
            } else {
                cell.classList.add("available");
                cell.title = "Slot Tersedia - Klik untuk pilih";
                option.textContent = `${readableStr} - Slot Tersedia`;
                deadlineSelect.appendChild(option);

                // Klik tanggal hijau di kalender langsung memilihnya di form
                cell.addEventListener("click", () => {
                    deadlineSelect.value = readableStr;
                    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
                });
            }

            calGrid.appendChild(cell);
        }

        calBox.appendChild(calGrid);
        calendarsWrapper.appendChild(calBox);
    }

    // 5. Penanganan Submit Form & Integrasi WhatsApp
    const orderForm = document.getElementById("orderForm");
    const orderSummary = document.getElementById("orderSummary");
    const summaryDetails = document.getElementById("summaryDetails");
    const waButton = document.getElementById("waButton");

    orderForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("clientName").value.trim();
        const deadline = deadlineSelect.value;
        const websiteTypeEl = document.querySelector('input[name="websiteType"]:checked');
        const notes = document.getElementById("notes").value.trim();

        if (!name || !deadline || !websiteTypeEl) {
            alert("Mohon lengkapi Nama, Tanggal Deadline, dan Opsi Website.");
            return;
        }

        const websiteType = websiteTypeEl.value;
        const noteText = notes ? notes : "Tidak ada catatan tambahan";

        // Tampilkan ringkasan pesanan di halaman
        summaryDetails.innerHTML = `
            <p><strong>Nama Pemesan:</strong> ${name}</p>
            <p><strong>Opsi Website:</strong> ${websiteType}</p>
            <p><strong>Tanggal Deadline:</strong> ${deadline}</p>
            <p><strong>Catatan:</strong> ${noteText}</p>
        `;

        // Buat format pesan WhatsApp otomatis
        const rawMessage = `Halo, saya ${name}, ingin memesan ${websiteType} dengan deadline tanggal ${deadline}.\n\nCatatan tambahan: ${noteText}\n\nMohon info lanjutannya.`;
        const encodedMessage = encodeURIComponent(rawMessage);
        const waUrl = `https://wa.me/${SITE_DATA.whatsappNumber}?text=${encodedMessage}`;

        waButton.href = waUrl;
        orderSummary.classList.remove("hidden");
        orderSummary.scrollIntoView({ behavior: "smooth" });
    });
});