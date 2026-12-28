/**
 * PetCare Data Store (JavaScript + JSON + localStorage)
 * Menggantikan PHP + MySQL agar bisa langsung di-deploy ke Vercel.
 */
(function (global) {
    const DB_KEY = "petcare_db_v1";
    const SESSION_KEY = "petcare_session_v1";

    const DEFAULT_SEED = {
        users: [
            {
                id: 1,
                nama: "Admin PetCare",
                email: "admin@petcare.com",
                password: "admin123",
                alamat: "Kantor Pusat PetCare Jakarta",
                no_hp: "081200000001",
                role: "admin"
            },
            {
                id: 2,
                nama: "Zafran",
                email: "zafran@email.com",
                password: "123456",
                alamat: "Jl. Raya Bogor No. 45, Depok",
                no_hp: "081234567890",
                role: "customer"
            }
        ],
        produk: [
            {
                id: 1,
                nama_produk: "Whiskas Adult Tuna",
                kategori: "Makanan",
                harga: 32000,
                stok: 20,
                deskripsi: "Makanan kucing dewasa rasa ikan tuna lezat kaya omega 3 & 6 untuk kesehatan bulu dan pencernaan.",
                ikon: "🐟"
            },
            {
                id: 2,
                nama_produk: "Royal Canin Mini",
                kategori: "Makanan",
                harga: 85000,
                stok: 15,
                deskripsi: "Nutrisi lengkap khusus anjing ras kecil (berat hingga 10 kg) untuk menjaga energi dan kesehatan gigi.",
                ikon: "🐶"
            },
            {
                id: 3,
                nama_produk: "Dental Bone",
                kategori: "Snack",
                harga: 28000,
                stok: 30,
                deskripsi: "Camilan pembersih karang gigi anjing dengan aroma alami yang disukai hewan peliharaan.",
                ikon: "🦴"
            },
            {
                id: 4,
                nama_produk: "Bola Kucing",
                kategori: "Mainan",
                harga: 18000,
                stok: 25,
                deskripsi: "Mainan bola interaktif dengan lonceng lembut untuk melatih kelincahan dan mengurangi stres kucing.",
                ikon: "🧶"
            },
            {
                id: 5,
                nama_produk: "Shampoo PetCare",
                kategori: "Perawatan",
                harga: 45000,
                stok: 12,
                deskripsi: "Sampo lembut anti-kutu dan jamur dengan ekstrak lidah buaya agar bulu halus, bersih, dan wangi.",
                ikon: "🧴"
            },
            {
                id: 6,
                nama_produk: "Kalung Anjing",
                kategori: "Aksesoris",
                harga: 35000,
                stok: 18,
                deskripsi: "Kalung nilon kuat dan nyaman dilengkapi gesper pengaman serta gantungan identitas hewan.",
                ikon: "🐕"
            }
        ],
        keranjang: [],
        pesanan: [],
        detail_pesanan: []
    };

    function getBasePath() {
        return global.PETCARE_BASE || "";
    }

    function escapeHtml(str) {
        if (str === null || str === undefined) return "";
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function formatRupiah(num) {
        const val = Number(num) || 0;
        return "Rp " + val.toLocaleString("id-ID");
    }

    function formatDate(iso) {
        if (!iso) return "-";
        const d = new Date(iso);
        if (isNaN(d.getTime())) return String(iso);
        return d.toLocaleString("id-ID", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    function nextId(list) {
        if (!Array.isArray(list) || list.length === 0) return 1;
        return Math.max.apply(null, list.map(item => Number(item.id) || 0)) + 1;
    }

    async function loadSeedFromJson() {
        try {
            const res = await fetch(getBasePath() + "data/seed.json", { cache: "no-store" });
            if (res.ok) {
                const json = await res.json();
                return json;
            }
        } catch (err) {
            // Fallback ke DEFAULT_SEED bila dibuka tanpa server HTTP
        }
        return JSON.parse(JSON.stringify(DEFAULT_SEED));
    }

    function getDB() {
        try {
            const raw = localStorage.getItem(DB_KEY);
            if (raw) {
                return JSON.parse(raw);
            }
        } catch (e) {
            // ignore
        }
        return null;
    }

    function saveDB(db) {
        localStorage.setItem(DB_KEY, JSON.stringify(db));
    }

    async function init() {
        let db = getDB();
        if (!db || !Array.isArray(db.produk) || !Array.isArray(db.users)) {
            db = await loadSeedFromJson();
            saveDB(db);
        }
        return db;
    }

    async function resetDB() {
        const seed = await loadSeedFromJson();
        saveDB(seed);
        return seed;
    }

    // Session / Auth
    function getSession() {
        try {
            const raw = localStorage.getItem(SESSION_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    function setSession(user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify({
            user_id: user.id,
            user_nama: user.nama,
            user_email: user.email,
            user_alamat: user.alamat || "",
            role: user.role
        }));
    }

    function clearSession() {
        localStorage.removeItem(SESSION_KEY);
    }

    function logout(redirectUrl) {
        clearSession();
        window.location.href = redirectUrl || (getBasePath() + "index.html");
    }

    function requireCustomer() {
        const sess = getSession();
        if (!sess || !sess.user_id) {
            window.location.href = getBasePath() + "login.html?auth=1";
            return null;
        }
        return sess;
    }

    function requireAdmin() {
        const sess = getSession();
        if (!sess || sess.role !== "admin") {
            window.location.href = "admin-login.html";
            return null;
        }
        return sess;
    }

    function loginCustomer(email, password) {
        const db = getDB();
        const user = db.users.find(
            u => u.email.toLowerCase() === email.trim().toLowerCase()
                && u.password === password
                && u.role === "customer"
        );
        if (user) {
            setSession(user);
            return { ok: true, user };
        }
        return { ok: false, error: "Email atau password customer tidak sesuai." };
    }

    function loginAdmin(email, password) {
        const db = getDB();
        const user = db.users.find(
            u => u.email.toLowerCase() === email.trim().toLowerCase()
                && u.password === password
                && u.role === "admin"
        );
        if (user) {
            setSession(user);
            return { ok: true, user };
        }
        return { ok: false, error: "Login admin gagal. Periksa email dan password." };
    }

    function registerCustomer(data) {
        const db = getDB();
        const emailLower = data.email.trim().toLowerCase();
        const exists = db.users.some(u => u.email.toLowerCase() === emailLower);
        if (exists) {
            return { ok: false, error: "Registrasi gagal. Email mungkin sudah terdaftar." };
        }
        const newUser = {
            id: nextId(db.users),
            nama: data.nama.trim(),
            email: data.email.trim(),
            password: data.password,
            no_hp: data.no_hp.trim(),
            alamat: data.alamat.trim(),
            role: "customer"
        };
        db.users.push(newUser);
        saveDB(db);
        return { ok: true, user: newUser };
    }

    // Produk CRUD
    function getProducts(kategori) {
        const db = getDB();
        let list = [...db.produk].sort((a, b) => a.id - b.id);
        if (kategori && kategori !== "Semua") {
            list = list.filter(p => p.kategori === kategori);
        }
        return list;
    }

    function getProductById(id) {
        const db = getDB();
        return db.produk.find(p => Number(p.id) === Number(id)) || null;
    }

    function addProduct(data) {
        const db = getDB();
        const newProduk = {
            id: nextId(db.produk),
            nama_produk: data.nama_produk.trim(),
            kategori: data.kategori,
            harga: Math.max(0, parseInt(data.harga, 10) || 0),
            stok: Math.max(0, parseInt(data.stok, 10) || 0),
            ikon: (data.ikon && data.ikon.trim()) ? data.ikon.trim() : "🐾",
            deskripsi: data.deskripsi.trim()
        };
        db.produk.push(newProduk);
        saveDB(db);
        return newProduk;
    }

    function updateProduct(id, data) {
        const db = getDB();
        const idx = db.produk.findIndex(p => Number(p.id) === Number(id));
        if (idx === -1) return null;
        db.produk[idx] = {
            ...db.produk[idx],
            nama_produk: data.nama_produk.trim(),
            kategori: data.kategori,
            harga: Math.max(0, parseInt(data.harga, 10) || 0),
            stok: Math.max(0, parseInt(data.stok, 10) || 0),
            ikon: (data.ikon && data.ikon.trim()) ? data.ikon.trim() : "🐾",
            deskripsi: data.deskripsi.trim()
        };
        saveDB(db);
        return db.produk[idx];
    }

    function deleteProduct(id) {
        const db = getDB();
        const pid = Number(id);
        db.produk = db.produk.filter(p => Number(p.id) !== pid);
        db.keranjang = db.keranjang.filter(k => Number(k.produk_id) !== pid);
        saveDB(db);
    }

    // Keranjang
    function getCart(userId) {
        const db = getDB();
        return db.keranjang
            .filter(k => Number(k.user_id) === Number(userId))
            .map(k => {
                const prod = db.produk.find(p => Number(p.id) === Number(k.produk_id));
                if (!prod) return null;
                const subtotal = Number(prod.harga) * Number(k.jumlah);
                return {
                    kid: k.id,
                    produk_id: prod.id,
                    nama_produk: prod.nama_produk,
                    ikon: prod.ikon,
                    harga: Number(prod.harga),
                    jumlah: Number(k.jumlah),
                    subtotal
                };
            })
            .filter(Boolean);
    }

    function addToCart(userId, productId, jumlah) {
        const db = getDB();
        const uid = Number(userId);
        const pid = Number(productId);
        const qty = Math.max(1, parseInt(jumlah, 10) || 1);

        const existing = db.keranjang.find(k => Number(k.user_id) === uid && Number(k.produk_id) === pid);
        if (existing) {
            existing.jumlah = Number(existing.jumlah) + qty;
        } else {
            db.keranjang.push({
                id: nextId(db.keranjang),
                user_id: uid,
                produk_id: pid,
                jumlah: qty
            });
        }
        saveDB(db);
    }

    function removeCartItem(userId, cartId) {
        const db = getDB();
        db.keranjang = db.keranjang.filter(
            k => !(Number(k.id) === Number(cartId) && Number(k.user_id) === Number(userId))
        );
        saveDB(db);
    }

    // Pesanan
    function createOrder(userId, alamatKirim, metodeBayar) {
        const db = getDB();
        const uid = Number(userId);
        const cartItems = getCart(uid);
        if (cartItems.length === 0) {
            return { ok: false, error: "Keranjang belanja kosong." };
        }

        const totalHarga = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
        const pesananId = nextId(db.pesanan);
        const newOrder = {
            id: pesananId,
            user_id: uid,
            tanggal: new Date().toISOString(),
            alamat_kirim: alamatKirim.trim(),
            metode_bayar: metodeBayar,
            total_harga: totalHarga,
            status: "Diproses"
        };
        db.pesanan.push(newOrder);

        cartItems.forEach(item => {
            db.detail_pesanan.push({
                id: nextId(db.detail_pesanan),
                pesanan_id: pesananId,
                produk_id: item.produk_id,
                jumlah: item.jumlah,
                subtotal: item.subtotal
            });
            const prod = db.produk.find(p => Number(p.id) === Number(item.produk_id));
            if (prod) {
                prod.stok = Math.max(0, Number(prod.stok) - Number(item.jumlah));
            }
        });

        db.keranjang = db.keranjang.filter(k => Number(k.user_id) !== uid);
        saveDB(db);
        return { ok: true, order: newOrder };
    }

    function getOrdersByUser(userId) {
        const db = getDB();
        return db.pesanan
            .filter(o => Number(o.user_id) === Number(userId))
            .sort((a, b) => b.id - a.id);
    }

    function getAllOrders() {
        const db = getDB();
        return db.pesanan
            .map(o => {
                const user = db.users.find(u => Number(u.id) === Number(o.user_id));
                return {
                    ...o,
                    nama: user ? user.nama : "Pelanggan"
                };
            })
            .sort((a, b) => b.id - a.id);
    }

    function updateOrderStatus(orderId, status) {
        const db = getDB();
        const order = db.pesanan.find(o => Number(o.id) === Number(orderId));
        if (order) {
            order.status = status;
            saveDB(db);
        }
    }

    function getAdminStats() {
        const db = getDB();
        return {
            totalProduk: db.produk.length,
            totalPesanan: db.pesanan.length,
            totalPendapatan: db.pesanan.reduce((sum, o) => sum + (Number(o.total_harga) || 0), 0),
            totalCustomer: db.users.filter(u => u.role === "customer").length
        };
    }

    // Shared UI helpers
    function renderCustomerNav(activePage) {
        const el = document.getElementById("navbar-root");
        if (!el) return;
        const sess = getSession();
        const cls = page => (activePage === page ? "active" : "");

        let authHtml = "";
        if (sess && sess.user_nama) {
            authHtml = `
                <span style="font-weight:700; color:var(--primary);">Halo, ${escapeHtml(sess.user_nama)}</span>
                <button type="button" class="btn btn-danger btn-sm" id="nav-logout-btn">Logout</button>
            `;
        } else {
            authHtml = `
                <a href="login.html" class="btn btn-outline btn-sm">Login</a>
                <a href="register.html" class="btn btn-primary btn-sm">Daftar</a>
            `;
        }

        el.innerHTML = `
            <nav class="navbar">
                <a href="index.html" class="brand">🐾 Pet<span>Care</span></a>
                <div class="nav-links">
                    <a href="index.html" class="${cls("index")}">Beranda</a>
                    <a href="produk.html" class="${cls("produk")}">Produk</a>
                    <a href="keranjang.html" class="${cls("keranjang")}">Keranjang</a>
                    <a href="pesanan.html" class="${cls("pesanan")}">Pesanan Saya</a>
                    ${authHtml}
                </div>
            </nav>
        `;

        const logoutBtn = document.getElementById("nav-logout-btn");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", () => logout("index.html"));
        }
    }

    function renderAdminNav(activePage) {
        const el = document.getElementById("navbar-root");
        if (!el) return;
        const cls = page => (activePage === page ? "active" : "");

        el.innerHTML = `
            <nav class="navbar">
                <a href="dashboard.html" class="brand">🐾 Pet<span>Care</span> Admin</a>
                <div class="nav-links">
                    <a href="dashboard.html" class="${cls("dashboard")}">Dashboard</a>
                    <a href="data-produk.html" class="${cls("produk")}">Data Produk</a>
                    <a href="data-pesanan.html" class="${cls("pesanan")}">Data Pesanan</a>
                    <a href="../index.html">Lihat Toko</a>
                    <button type="button" class="btn btn-danger btn-sm" id="admin-logout-btn">Logout</button>
                </div>
            </nav>
        `;

        const logoutBtn = document.getElementById("admin-logout-btn");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", () => logout("../index.html"));
        }
    }

    function handleQuickAddToCart(productId, qty) {
        const sess = getSession();
        if (!sess || !sess.user_id) {
            window.location.href = getBasePath() + "login.html?auth=1";
            return;
        }
        addToCart(sess.user_id, productId, qty || 1);
        window.location.href = getBasePath() + "keranjang.html?added=1";
    }

    global.PetCare = {
        init,
        resetDB,
        getDB,
        saveDB,
        getSession,
        clearSession,
        logout,
        requireCustomer,
        requireAdmin,
        loginCustomer,
        loginAdmin,
        registerCustomer,
        getProducts,
        getProductById,
        addProduct,
        updateProduct,
        deleteProduct,
        getCart,
        addToCart,
        removeCartItem,
        createOrder,
        getOrdersByUser,
        getAllOrders,
        updateOrderStatus,
        getAdminStats,
        formatRupiah,
        escapeHtml,
        formatDate,
        renderCustomerNav,
        renderAdminNav,
        handleQuickAddToCart
    };
})(window);
