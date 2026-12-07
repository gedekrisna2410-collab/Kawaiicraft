const NOMOR_WA = "6281237595133";
const products = [{
        id: 1,
        name: "Bingkai photobooth Custom",
        category: "Handmade Craft",
        price: 15000,
        image: "gambar/bingkai2.jpeg",
        description: "bingkai unik berbahan dasar kain flanel (felt) berkualitas. Dihias dengan hiasan hati, bintang, dan kancing warna-warni yang menggemaskan. Bisa custom warna dan hiasan sesuai keinginanmu! Cocok untuk menyimpan hasil photobooth mu dengan teman ataupun pacar. Ukuran Klasik (Photostrip Vertikal): 18 x 7 cm.Ini adalah ukuran yang paling umum untuk bingkai photostrip memanjang ke bawah. Format ini biasanya memuat 3 hingga 4 foto berjejer, dan sering dicetak berpasangan pada kertas 18x7 cm agar tamu bisa mendapat dua strip sekaligus ",
        customLabel: "Pilih Warna Dasar",
        options: ["Biru Tosca", "Pink Pastel", "Kuning Ceria", "Ungu Lavender"]
    },
    {
        id: 2,
        name: "Poster",
        category: "Art Print",
        price: 10000,
        image: "gambar/POSTER1.jpeg",
        description: "Poster cetak berkualitas tinggi dengan desain estetik. Poster bergaya komik modern boleh custom sesuai keinginan. Cocok untuk menghiasi dinding kamar atau kamar kos agar lebih estetik. UKURAN POSTER : (A5/A4) Bisa custom ukuran sesuai keinginan.",
        customLabel: "Pilih Desain Poster",
        options: ["Wanted - Levi", "Spider-Man", "Wanted - Eren", "NARUTO", "CUSTOM"]
    }
];

function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

function renderProducts() {
    const grid = document.getElementById("product-grid");
    if (!grid) return;

    grid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <span class="product-price">${formatRupiah(product.price)}</span>
                <button class="product-btn" data-id="${product.id}">Lihat Detail</button>
            </div>
        </div>
    `).join("");

    grid.querySelectorAll(".product-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            openModal(Number(btn.dataset.id));
        });
    });

    grid.querySelectorAll(".product-card").forEach(card => {
        card.addEventListener("click", () => {
            openModal(Number(card.dataset.id));
        });
    });
}

function openModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const modal = document.getElementById("product-modal");
    const modalBody = document.getElementById("modal-body");

    // Membuat HTML untuk pilihan custom
    const optionsHtml = product.options.map(opt => `
        <button class="size-badge" data-option="${opt}">${opt}</button>
    `).join("");

    modalBody.innerHTML = `
        <div class="modal-product">
            <img src="${product.image}" alt="${product.name}" class="modal-product-image">
            <div class="modal-product-details">
                <span class="modal-category">${product.category}</span>
                <h2>${product.name}</h2>
                <span class="modal-price">${formatRupiah(product.price)}</span>
                <p class="modal-description">${product.description}</p>
                <div>
                    <strong>${product.customLabel}:</strong>
                    <div class="modal-sizes" id="size-selector">
                        ${optionsHtml}
                    </div>
                </div>
                <button class="modal-buy-btn" id="buy-btn" disabled>
                    Pilih Varian Dulu
                </button>
            </div>
        </div>
    `;

    const sizeButtons = modalBody.querySelectorAll(".size-badge");
    const buyBtn = modalBody.querySelector("#buy-btn");
    let selectedOption = null;

    sizeButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            sizeButtons.forEach(b => b.classList.remove("selected"));
            btn.classList.add("selected");
            selectedOption = btn.dataset.option;
            buyBtn.disabled = false;
            buyBtn.textContent = `Beli (${selectedOption}) via WhatsApp`;
        });
    });

    buyBtn.addEventListener("click", () => {
        if (!selectedOption) return;
        orderViaWhatsApp(product, selectedOption);
    });

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function orderViaWhatsApp(product, option) {
    const pesan =
        `Halo KawaiiCraft!\n\n` +
        `Saya ingin memesan produk ini:\n\n` +
        `Nama Produk : ${product.name}\n` +
        `Kategori    : ${product.category}\n` +
        `Varian      : ${option}\n` +
        `Harga       : ${formatRupiah(product.price)}\n\n` +
        `Apakah stoknya masih tersedia? Terima kasih.`;

    const url = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank");
}

function closeModal() {
    const modal = document.getElementById("product-modal");
    if (!modal) return;
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

function setupMobileMenu() {
    const openBtn = document.getElementById("menu-open-button");
    const closeBtn = document.getElementById("menu-close-button");
    const navLinks = document.querySelectorAll(".nav-link");

    if (openBtn) {
        openBtn.addEventListener("click", () => {
            document.body.classList.add("show-mobile-menu");
        });
    }
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            document.body.classList.remove("show-mobile-menu");
        });
    }
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            document.body.classList.remove("show-mobile-menu");
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    setupMobileMenu();

    const closeBtn = document.getElementById("close-modal");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    const modal = document.getElementById("product-modal");
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeModal();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });
});