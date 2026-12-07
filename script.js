
/* =========================
   PRODUCTS
========================= */

const products = [
    {
        id: 1,
        name: "هدفون بی‌سیم سونی",
        category: "digital",
        categoryName: "دیجیتال",
        price: 2850000,
        oldPrice: 3400000,
        discount: 16,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 2,
        name: "ساعت هوشمند",
        category: "digital",
        categoryName: "دیجیتال",
        price: 1950000,
        oldPrice: 2400000,
        discount: 19,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 3,
        name: "گوشی هوشمند",
        category: "mobile",
        categoryName: "موبایل",
        price: 18500000,
        oldPrice: 21000000,
        discount: 12,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
    },
    {
        id: 4,
        name: "دوربین عکاسی",
        category: "digital",
        categoryName: "دیجیتال",
        price: 12500000,
        oldPrice: 14000000,
        discount: 10,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
    },
    {
        id: 5,
        name: "کفش ورزشی",
        category: "fashion",
        categoryName: "پوشاک",
        price: 1750000,
        oldPrice: 2200000,
        discount: 20,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 6,
        name: "عینک آفتابی",
        category: "fashion",
        categoryName: "پوشاک",
        price: 850000,
        oldPrice: 1100000,
        discount: 22,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },
    {
        id: 7,
        name: "لپ تاپ",
        category: "digital",
        categoryName: "دیجیتال",
        price: 32500000,
        oldPrice: 35000000,
        discount: 7,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    },
    {
        id: 8,
        name: "اسپیکر بلوتوثی",
        category: "digital",
        categoryName: "دیجیتال",
        price: 1250000,
        oldPrice: 1500000,
        discount: 17,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        id: 9,
        name: "تی‌شرت اسپرت",
        category: "fashion",
        categoryName: "پوشاک",
        price: 650000,
        oldPrice: 800000,
        discount: 18,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 10,
        name: "چراغ رومیزی",
        category: "home",
        categoryName: "خانه و آشپزخانه",
        price: 950000,
        oldPrice: 1200000,
        discount: 20,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
    },
    {
        id: 11,
        name: "ماگ سرامیکی",
        category: "home",
        categoryName: "خانه و آشپزخانه",
        price: 280000,
        oldPrice: 350000,
        discount: 20,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600"
    },
    {
        id: 12,
        name: "کیف دستی",
        category: "fashion",
        categoryName: "پوشاک",
        price: 1450000,
        oldPrice: 1800000,
        discount: 19,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600"
    }
];

/* =========================
   PROVINCES AND CITIES
========================= */

const cities = {
    "آذربایجان شرقی": ["تبریز", "مراغه", "مرند", "میانه"],
    "آذربایجان غربی": ["ارومیه", "خوی", "مهاباد", "بوکان"],
    "اردبیل": ["اردبیل", "مشگین‌شهر", "پارس‌آباد"],
    "اصفهان": ["اصفهان", "کاشان", "نجف‌آباد", "خمینی‌شهر"],
    "البرز": ["کرج", "فردیس", "نظرآباد", "هشتگرد"],
    "ایلام": ["ایلام", "دهلران", "مهران"],
    "بوشهر": ["بوشهر", "برازجان", "گناوه"],
    "تهران": ["تهران", "اسلامشهر", "شهریار", "ری", "دماوند", "ورامین"],
    "چهارمحال و بختیاری": ["شهرکرد", "بروجن", "فارسان"],
    "خراسان جنوبی": ["بیرجند", "قائن", "طبس"],
    "خراسان رضوی": ["مشهد", "نیشابور", "سبزوار", "تربت حیدریه"],
    "خراسان شمالی": ["بجنورد", "شیروان", "اسفراین"],
    "خوزستان": ["اهواز", "آبادان", "دزفول", "خرمشهر"],
    "زنجان": ["زنجان", "ابهر", "خرمدره"],
    "سمنان": ["سمنان", "شاهرود", "دامغان", "گرمسار"],
    "سیستان و بلوچستان": ["زاهدان", "چابهار", "زابل", "ایرانشهر"],
    "فارس": ["شیراز", "مرودشت", "کازرون", "جهرم"],
    "قزوین": ["قزوین", "تاکستان", "الوند"],
    "قم": ["قم"],
    "کردستان": ["سنندج", "سقز", "مریوان", "بانه"],
    "کرمان": ["کرمان", "رفسنجان", "سیرجان", "جیرفت"],
    "کرمانشاه": ["کرمانشاه", "اسلام‌آباد غرب", "جوانرود"],
    "کهگیلویه و بویراحمد": ["یاسوج", "دوگنبدان", "دهدشت"],
    "گلستان": ["گرگان", "گنبد کاووس", "علی‌آباد کتول"],
    "گیلان": ["رشت", "بندر انزلی", "لاهیجان", "لنگرود"],
    "لرستان": ["خرم‌آباد", "بروجرد", "دورود"],
    "مازندران": ["ساری", "بابل", "آمل", "قائم‌شهر", "چالوس"],
    "مرکزی": ["اراک", "ساوه", "خمین"],
    "هرمزگان": ["بندرعباس", "قشم", "کیش", "میناب"],
    "همدان": ["همدان", "ملایر", "نهاوند"],
    "یزد": ["یزد", "میبد", "اردکان"]
};

/* =========================
   ELEMENTS AND STORAGE
========================= */

const $ = id => document.getElementById(id);

function readStorage(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }
}

let cart = readStorage("luxoraCart", []);
let users = readStorage("luxoraUsers", []);
let currentUser = readStorage("luxoraCurrentUser", null);

if (!Array.isArray(cart)) cart = [];
if (!Array.isArray(users)) users = [];

cart = cart.filter(item =>
    products.some(product => product.id === item.id) &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
);

if (
    currentUser &&
    !users.some(user => user.phone === currentUser.phone)
) {
    currentUser = null;
    localStorage.removeItem("luxoraCurrentUser");
}

let authMode = "login";

const productsGrid = $("productsGrid");
const cartPanel = $("cartPanel");
const overlay = $("overlay");
const cartItems = $("cartItems");
const toast = $("toast");

/* =========================
   GENERAL FUNCTIONS
========================= */

function formatPrice(price) {
    return price.toLocaleString("fa-IR") + " تومان";
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

/* =========================
   PRODUCT DISPLAY
========================= */

function renderProducts(list = products) {
    productsGrid.innerHTML = "";

    $("productCount").textContent =
        list.length.toLocaleString("fa-IR") + " محصول";

    $("emptyMessage").hidden = list.length !== 0;

    list.forEach(product => {
        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <span class="discount">
                    ${product.discount.toLocaleString("fa-IR")}٪ تخفیف
                </span>

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >
            </div>

            <div class="product-info">
                <div class="product-category">${product.categoryName}</div>

                <h3>${product.name}</h3>

                <div class="product-price">
                    <div>
                        <div class="price">${formatPrice(product.price)}</div>
                        <span class="old-price">${formatPrice(product.oldPrice)}</span>
                    </div>

                    <button class="add-cart" data-id="${product.id}">
                        افزودن +
                    </button>
                </div>
            </div>
        `;

        productsGrid.appendChild(card);
    });
}

/* =========================
   CATEGORY FILTER
========================= */

document.querySelectorAll(".category").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".category").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category;

        const filtered = category === "all"
            ? products
            : products.filter(item => item.category === category);

        renderProducts(filtered);
    });
});

/* =========================
   SEARCH
========================= */

function searchProducts() {
    const value = $("searchInput").value.trim().toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value) ||
        product.categoryName.toLowerCase().includes(value)
    );

    document.querySelectorAll(".category").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === "all"
        );
    });

    renderProducts(filtered);
}

$("searchBtn").addEventListener("click", searchProducts);

$("searchInput").addEventListener("input", searchProducts);

/* =========================
   CART
========================= */

function saveCart() {
    localStorage.setItem("luxoraCart", JSON.stringify(cart));
    updateCart();
}

function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    saveCart();
    showToast("محصول به سبد خرید اضافه شد");
}

productsGrid.addEventListener("click", event => {
    const button = event.target.closest(".add-cart");

    if (!button) return;

    addToCart(Number(button.dataset.id));
});

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();

    showToast("محصول حذف شد");
}

function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return;

        total += product.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="cart-item-info">
                <h4>${product.name}</h4>
                <p>${formatPrice(product.price)}</p>

                <div class="quantity">
                    <button data-action="increase" data-id="${product.id}">+</button>

                    <span>${item.quantity.toLocaleString("fa-IR")}</span>

                    <button data-action="decrease" data-id="${product.id}">−</button>

                    <button class="remove-item"
                        data-action="remove"
                        data-id="${product.id}">
                        حذف
                    </button>
                </div>
            </div>
        `;

        cartItems.appendChild(div);
    });

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-message">
                سبد خرید شما خالی است.
            </div>
        `;
    }

    $("cartCount").textContent = count.toLocaleString("fa-IR");
    $("cartTotal").textContent = formatPrice(total);
    $("checkoutTotal").textContent = formatPrice(total);

    $("checkoutBtn").disabled = cart.length === 0;

    localStorage.setItem("luxoraCart", JSON.stringify(cart));
}

cartItems.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "increase") changeQuantity(id, 1);
    if (action === "decrease") changeQuantity(id, -1);
    if (action === "remove") removeItem(id);
});

function openCart() {
    cartPanel.classList.add("open");
    overlay.classList.add("show");
}

function closeCart() {
    cartPanel.classList.remove("open");
    overlay.classList.remove("show");
}

$("cartBtn").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

/* =========================
   ACCOUNT SYSTEM
========================= */

function saveUsers() {
    localStorage.setItem("luxoraUsers", JSON.stringify(users));
}

function saveCurrentUser() {
    localStorage.setItem(
        "luxoraCurrentUser",
        JSON.stringify(currentUser)
    );
}

function updateAccountDisplay() {
    if (currentUser) {
        $("accountText").textContent = currentUser.name;
    } else {
        $("accountText").textContent = "ورود / ثبت‌نام";
    }
}

function setAuthMode(mode) {
    authMode = mode;

    const isRegister = mode === "register";

    $("authTitle").textContent = isRegister
        ? "ساخت حساب کاربری"
        : "ورود به حساب کاربری";

    $("authSubmit").textContent = isRegister
        ? "ثبت‌نام"
        : "ورود";

    $("nameField").hidden = !isRegister;

    $("userName").required = isRegister;

    $("loginTab").classList.toggle("active", !isRegister);
    $("registerTab").classList.toggle("active", isRegister);
}

function openAccount() {
    $("accountModal").classList.add("show");

    if (currentUser) {
        $("authSection").hidden = true;
        $("profileSection").hidden = false;

        $("profileName").textContent = currentUser.name;
        $("profilePhone").textContent = currentUser.phone;
    } else {
        $("authSection").hidden = false;
        $("profileSection").hidden = true;

        setAuthMode("login");
    }
}

function closeAccount() {
    $("accountModal").classList.remove("show");
}

$("accountBtn").addEventListener("click", openAccount);
$("closeAccount").addEventListener("click", closeAccount);

$("loginTab").addEventListener("click", () => {
    setAuthMode("login");
});

$("registerTab").addEventListener("click", () => {
    setAuthMode("register");
});

$("accountModal").addEventListener("click", event => {
    if (event.target === $("accountModal")) {
        closeAccount();
    }
});

$("accountForm").addEventListener("submit", event => {
    event.preventDefault();

    const phone = $("userPhone").value.trim();
    const password = $("userPassword").value;
    const name = $("userName").value.trim();

    if (!/^09\d{9}$/.test(phone)) {
        showToast("شماره موبایل معتبر نیست");
        return;
    }

    if (password.length < 6) {
        showToast("رمز عبور باید حداقل ۶ کاراکتر باشد");
        return;
    }

    if (authMode === "register") {

        if (name.length < 2) {
            showToast("نام خود را وارد کنید");
            return;
        }

        const existingUser = users.find(user => user.phone === phone);

        if (existingUser) {
            showToast("این شماره قبلاً ثبت‌نام کرده است");
            return;
        }

        const newUser = {
            name: name,
            phone: phone,
            password: password
        };

        users.push(newUser);

        saveUsers();

        currentUser = {
            name: newUser.name,
            phone: newUser.phone
        };

        saveCurrentUser();
        updateAccountDisplay();

        $("accountForm").reset();
        openAccount();

        showToast("حساب کاربری ساخته شد");

    } else {

        const user = users.find(item =>
            item.phone === phone &&
            item.password === password
        );

        if (!user) {
            showToast("شماره موبایل یا رمز عبور اشتباه است");
            return;
        }

        currentUser = {
            name: user.name,
            phone: user.phone
        };

        saveCurrentUser();
        updateAccountDisplay();

        $("accountForm").reset();
        openAccount();

        showToast("با موفقیت وارد شدید");
    }
});

// خروج از حساب

$("logoutBtn").addEventListener("click", () => {
    currentUser = null;

    localStorage.removeItem("luxoraCurrentUser");

    updateAccountDisplay();

    closeAccount();

    showToast("از حساب کاربری خارج شدید");
});

/* =========================
   PROVINCE AND CITY
========================= */

Object.keys(cities).sort((a, b) => a.localeCompare(b, "fa")).forEach(province => {
    const option = document.createElement("option");

    option.value = province;
    option.textContent = province;

    $("province").appendChild(option);
});

$("province").addEventListener("change", () => {
    const province = $("province").value;

    $("city").innerHTML = '<option value="">انتخاب شهر</option>';

    if (!province) {
        $("city").disabled = true;
        return;
    }

    cities[province].forEach(city => {
        const option = document.createElement("option");

        option.value = city;
        option.textContent = city;

        $("city").appendChild(option);
    });

    $("city").disabled = false;
});

/* =========================
   CHECKOUT
========================= */

$("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("سبد خرید شما خالی است");
        return;
    }

    if (!currentUser) {
        closeCart();
        openAccount();
        showToast("ابتدا وارد حساب کاربری شوید");
        return;
    }

    closeCart();

    $("fullName").value = currentUser.name;
    $("phone").value = currentUser.phone;

    $("checkoutModal").classList.add("show");
});

$("closeCheckout").addEventListener("click", () => {
    $("checkoutModal").classList.remove("show");
});

$("checkoutModal").addEventListener("click", event => {
    if (event.target === $("checkoutModal")) {
        $("checkoutModal").classList.remove("show");
    }
});

$("checkoutForm").addEventListener("submit", event => {
    event.preventDefault();

    if (!currentUser || cart.length === 0) {
        showToast("لطفاً دوباره وارد حساب خود شوید");
        return;
    }

    const order = {
        orderNumber: Date.now(),
        customer: {
            name: $("fullName").value.trim(),
            phone: $("phone").value.trim(),
            province: $("province").value,
            city: $("city").value,
            address: $("address").value.trim(),
            postalCode: $("postalCode").value.trim()
        },

        products: cart.map(item => {
            const product = products.find(p => p.id === item.id);

            return {
                name: product.name,
                price: product.price,
                quantity: item.quantity
            };
        }),

        total: cart.reduce((sum, item) => {
            const product = products.find(p => p.id === item.id);

            return sum + product.price * item.quantity;
        }, 0),

        date: new Date().toLocaleString("fa-IR")
    };

    let orders = readStorage("luxoraOrders", []);

    if (!Array.isArray(orders)) orders = [];

    orders.push(order);

    localStorage.setItem("luxoraOrders", JSON.stringify(orders));

    cart = [];

    saveCart();

    $("checkoutModal").classList.remove("show");

    event.target.reset();

    $("city").innerHTML =
        '<option value="">ابتدا استان را انتخاب کنید</option>';

    $("city").disabled = true;

    showToast("سفارش شما ثبت شد");
});

/* =========================
   INITIALIZATION
========================= */

renderProducts();
updateCart();
updateAccountDisplay();
