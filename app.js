
/* =========================================================
   SMART GROCERY LIST & PRICE TRACKER
   BIDYUTSCREATIONS
   English | Assamese | Hindi
   ========================================================= */


/* ===================== 1. DATABASE ===================== */

const groceryDatabase = [
    ["atta", "Atta", "আটা", "आटा"],
    ["arhar", "Arhar Dal", "অৰহৰ দাইল", "अरहर दाल"],
    ["apple", "Apple", "আপেল", "सेब"],
    ["almond", "Almond", "বাদাম", "बादाम"],
    ["banana", "Banana", "কল", "केला"],
    ["besan", "Besan", "বেচন", "बेसन"],
    ["bread", "Bread", "পাউৰুটি", "ब्रेड"],
    ["butter", "Butter", "মাখন", "मक्खन"],
    ["biscuit", "Biscuit", "বিস্কুট", "बिस्कुट"],
    ["beans", "Beans", "বীন", "बीन्स"],
    ["cabbage", "Cabbage", "বন্ধাকবি", "पत्तागोभी"],
    ["carrot", "Carrot", "গাজৰ", "गाजर"],
    ["cauliflower", "Cauliflower", "ফুলকবি", "फूलगोभी"],
    ["chana", "Chana Dal", "বুটৰ দাইল", "चना दाल"],
    ["chilli", "Green Chilli", "কেঁচা জলকীয়া", "हरी मिर्च"],
    ["coriander", "Coriander", "ধনীয়া", "धनिया"],
    ["cucumber", "Cucumber", "তিয়ঁহ", "खीरा"],
    ["coffee", "Coffee", "কফি", "कॉफी"],
    ["curd", "Curd", "দৈ", "दही"],
    ["dates", "Dates", "খেজুৰ", "खजूर"],
    ["detergent", "Detergent", "ডিটাৰজেণ্ট", "डिटर्जेंट"],
    ["dishwash", "Dishwash Liquid", "বাচন ধোৱা তৰল", "बर्तन धोने का लिक्विड"],
    ["eggs", "Eggs", "কণী", "अंडे"],
    ["elaichi", "Cardamom", "ইলাচি", "इलायची"],
    ["fish", "Fish", "মাছ", "मछली"],
    ["flour", "Maida", "ময়দা", "मैदा"],
    ["garlic", "Garlic", "নহৰু", "लहसुन"],
    ["ginger", "Ginger", "আদা", "अदरक"],
    ["ghee", "Ghee", "ঘিউ", "घी"],
    ["greenpeas", "Green Peas", "সেউজীয়া মটৰ", "हरी मटर"],
    ["honey", "Honey", "মৌ", "शहद"],
    ["horlicks", "Health Drink", "হেল্থ ড্ৰিংক", "हेल्थ ड्रिंक"],
    ["icecream", "Ice Cream", "আইচক্ৰীম", "आइसक्रीम"],
    ["jam", "Jam", "জাম", "जैम"],
    ["jaggery", "Jaggery", "গুড়", "गुड़"],
    ["juice", "Fruit Juice", "ফলৰ ৰস", "फलों का जूस"],
    ["ketchup", "Tomato Ketchup", "টমেটো কেচাপ", "टोमैटो केचप"],
    ["kitchen", "Kitchen Tissue", "কিচেন টিছু", "किचन टिश्यू"],
    ["ladyfinger", "Lady Finger", "ভেন্দি", "भिंडी"],
    ["lemon", "Lemon", "নেমু", "नींबू"],
    ["lentils", "Lentils", "দাইল", "दाल"],
    ["milk", "Milk", "গাখীৰ", "दूध"],
    ["masoor", "Masoor Dal", "মচুৰ দাইল", "मसूर दाल"],
    ["moong", "Moong Dal", "মগু দাইল", "मूंग दाल"],
    ["mustard", "Mustard Oil", "সৰিয়হৰ তেল", "सरसों का तेल"],
    ["matar", "Matar", "মটৰ", "मटर"],
    ["mushroom", "Mushroom", "ভেঁকুৰ", "मशरूम"],
    ["noodles", "Noodles", "নুডলছ", "नूडल्स"],
    ["namkeen", "Namkeen", "নমকিন", "नमकीन"],
    ["onion", "Onion", "পিয়াঁজ", "प्याज"],
    ["oil", "Cooking Oil", "ৰন্ধন তেল", "खाने का तेल"],
    ["oats", "Oats", "ওটছ", "ओट्स"],
    ["orange", "Orange", "কমলা", "संतरा"],
    ["potato", "Potato", "আলু", "आलू"],
    ["paneer", "Paneer", "পনীৰ", "पनीर"],
    ["poha", "Poha", "চিৰা", "पोहा"],
    ["peas", "Peas", "মটৰ", "मटर"],
    ["papaya", "Papaya", "অমিতা", "पपीता"],
    ["rice", "Rice", "চাউল", "चावल"],
    ["redchilli", "Red Chilli", "শুকান জলকীয়া", "लाल मिर्च"],
    ["rava", "Rava / Suji", "চুজি", "सूजी"],
    ["salt", "Salt", "নিমখ", "नमक"],
    ["sugar", "Sugar", "চেনি", "चीनी"],
    ["soap", "Bathing Soap", "গা ধোৱা চাবোন", "नहाने का साबुन"],
    ["shampoo", "Shampoo", "ছেম্পু", "शैम्पू"],
    ["spinach", "Spinach", "পালেং শাক", "पालक"],
    ["tea", "Tea", "চাহ", "चाय"],
    ["tomato", "Tomato", "বিলাহী", "टमाटर"],
    ["turmeric", "Turmeric Powder", "হালধিৰ গুড়ি", "हल्दी पाउडर"],
    ["toothpaste", "Toothpaste", "দাঁত মজা পেষ্ট", "टूथपेस्ट"],
    ["urad", "Urad Dal", "মাটিমাহ", "उड़द दाल"],
    ["vermicelli", "Vermicelli", "চেৱাই", "सेवई"],
    ["vegetables", "Mixed Vegetables", "মিশ্ৰিত পাচলি", "मिक्स सब्जियां"],
    ["washing", "Washing Powder", "কাপোৰ ধোৱা পাউডাৰ", "कपड़े धोने का पाउडर"],
    ["wheat", "Wheat", "ঘেঁহু", "गेहूं"],
    ["yoghurt", "Yoghurt", "দৈ", "दही"],
    ["yeast", "Yeast", "ইষ্ট", "यीस्ट"],
    ["zucchini", "Zucchini", "জুকিনি", "ज़ुकीनी"]
].map(([id, en, as, hi]) => ({
    id,
    names: { en, as, hi }
}));


/* ===================== 2. TRANSLATIONS ===================== */

const translations = {
    en: {
        title: "Smart Grocery List",
        subtitle: "Plan your shopping and track prices",
        selectLetter: "Select a letter",
        selectItems: "Select grocery items",
        customItem: "Add your own item",
        customPlaceholder: "Enter item name",
        add: "Add Item",
        myList: "My Grocery List",
        quantity: "Quantity",
        unit: "Choose Unit",
        previousPrice: "Previous Price",
        currentPrice: "Current Price",
        priceHelp: "Enter price per kg, litre or selected unit.",
        save: "Save Item",
        cancel: "Cancel",
        edit: "Edit",
        delete: "Delete",
        total: "Estimated Total",
        totalItems: "Total Items",
        purchased: "Purchased",
        clear: "Clear List",
        empty: "Your grocery list is empty.",
        print: "Print / Save PDF",
        share: "Share Grocery List",
        whatsapp: "Send via WhatsApp",
        enterName: "Enter an item name.",
        enterQuantity: "Enter a valid quantity.",
        enterPrice: "Enter a valid current price.",
        confirmClear: "Are you sure you want to clear the list?",
        previous: "Previous",
        current: "Current",
        amount: "Amount",
        pending: "Pending",
        units: ["kg", "g", "L", "ml", "Pieces", "Packets", "Dozen", "Bottles"],
        unitNames: ["Kilogram", "Gram", "Litre", "Millilitre", "Pieces", "Packets", "Dozen", "Bottles"]
    },

    as: {
        title: "স্মাৰ্ট গেলামালৰ তালিকা",
        subtitle: "বজাৰৰ পৰিকল্পনা কৰক আৰু মূল্যৰ হিচাপ ৰাখক",
        selectLetter: "এটা আখৰ বাছনি কৰক",
        selectItems: "সামগ্ৰী বাছনি কৰক",
        customItem: "নিজৰ সামগ্ৰী যোগ কৰক",
        customPlaceholder: "সামগ্ৰীৰ নাম লিখক",
        add: "যোগ কৰক",
        myList: "মোৰ বজাৰৰ তালিকা",
        quantity: "পৰিমাণ",
        unit: "একক বাছনি কৰক",
        previousPrice: "পূৰ্বৰ মূল্য",
        currentPrice: "বৰ্তমানৰ মূল্য",
        priceHelp: "প্ৰতি কেজি, লিটাৰ বা নিৰ্বাচিত এককৰ মূল্য লিখক।",
        save: "সংৰক্ষণ কৰক",
        cancel: "বাতিল",
        edit: "সম্পাদনা",
        delete: "মচি পেলাওক",
        total: "আনুমানিক মুঠ",
        totalItems: "মুঠ সামগ্ৰী",
        purchased: "কিনা হ'ল",
        clear: "তালিকা খালী কৰক",
        empty: "আপোনাৰ তালিকা খালী।",
        print: "প্ৰিণ্ট / PDF সংৰক্ষণ",
        share: "তালিকা শ্বেয়াৰ কৰক",
        whatsapp: "WhatsApp-ত পঠিয়াওক",
        enterName: "সামগ্ৰীৰ নাম লিখক।",
        enterQuantity: "শুদ্ধ পৰিমাণ লিখক।",
        enterPrice: "শুদ্ধ মূল্য লিখক।",
        confirmClear: "তালিকাখন খালী কৰিব বিচাৰে নেকি?",
        previous: "পূৰ্বৰ",
        current: "বৰ্তমান",
        amount: "মূল্য",
        pending: "বাকী",
        units: ["কেজি", "গ্ৰাম", "লিটাৰ", "মিলিলিটাৰ", "পিছ", "পেকেট", "ডজন", "বটল"],
        unitNames: ["কিলোগ্ৰাম", "গ্ৰাম", "লিটাৰ", "মিলিলিটাৰ", "পিছ", "পেকেট", "ডজন", "বটল"]
    },

    hi: {
        title: "स्मार्ट किराना सूची",
        subtitle: "खरीदारी की योजना बनाएं और कीमतों पर नज़र रखें",
        selectLetter: "एक अक्षर चुनें",
        selectItems: "किराने का सामान चुनें",
        customItem: "अपना सामान जोड़ें",
        customPlaceholder: "सामान का नाम लिखें",
        add: "सामान जोड़ें",
        myList: "मेरी किराना सूची",
        quantity: "मात्रा",
        unit: "इकाई चुनें",
        previousPrice: "पिछली कीमत",
        currentPrice: "वर्तमान कीमत",
        priceHelp: "प्रति किलो, लीटर या चुनी गई इकाई की कीमत लिखें।",
        save: "सहेजें",
        cancel: "रद्द करें",
        edit: "बदलें",
        delete: "हटाएं",
        total: "अनुमानित कुल",
        totalItems: "कुल सामान",
        purchased: "खरीदा गया",
        clear: "सूची साफ करें",
        empty: "आपकी किराना सूची खाली है।",
        print: "प्रिंट / PDF सेव करें",
        share: "किराना सूची शेयर करें",
        whatsapp: "WhatsApp पर भेजें",
        enterName: "सामान का नाम लिखें।",
        enterQuantity: "सही मात्रा लिखें।",
        enterPrice: "सही कीमत लिखें।",
        confirmClear: "क्या आप सूची साफ करना चाहते हैं?",
        previous: "पिछली",
        current: "वर्तमान",
        amount: "कीमत",
        pending: "बाकी",
        units: ["किलो", "ग्राम", "लीटर", "मिलीलीटर", "पीस", "पैकेट", "दर्जन", "बोतल"],
        unitNames: ["किलोग्राम", "ग्राम", "लीटर", "मिलीलीटर", "पीस", "पैकेट", "दर्जन", "बोतल"]
    }
};


/* ===================== 3. APP STATE ===================== */

let groceryList = [];
let selectedLanguage = "en";
let selectedLetter = "A";

const alphabetDatabase = {
    en: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),

    as: [
        "অ", "আ", "ই", "ঈ", "উ", "ঊ", "ঋ", "এ", "ঐ", "ও", "ঔ",
        "ক", "খ", "গ", "ঘ", "ঙ", "চ", "ছ", "জ", "ঝ", "ঞ",
        "ট", "ঠ", "ড", "ঢ", "ণ", "ত", "থ", "দ", "ধ", "ন",
        "প", "ফ", "ব", "ভ", "ম", "য", "ৰ", "ল", "ৱ", "শ", "ষ", "স", "হ"
    ],

    hi: [
        "अ", "आ", "इ", "ई", "उ", "ऊ", "ऋ", "ए", "ऐ", "ओ", "औ",
        "क", "ख", "ग", "घ", "ङ", "च", "छ", "ज", "झ", "ञ",
        "ट", "ठ", "ड", "ढ", "ण", "त", "थ", "द", "ध", "न",
        "प", "फ", "ब", "भ", "म", "य", "र", "ल", "व", "श", "ष", "स", "ह"
    ]
};

const $ = id => document.getElementById(id);

const alphabetContainer = $("alphabet");
const groceryItemsContainer = $("groceryItems");
const groceryListContainer = $("groceryList");
const languageSelect = $("language");

const grandTotalElement = $("grandTotal");
const totalItemsElement = $("totalItems");
const purchasedItemsElement = $("purchasedItems");

const customItemInput = $("customItem");
const addCustomItemButton = $("addCustomItem");
const clearListButton = $("clearList");

function t() {
    return translations[selectedLanguage] || translations.en;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[c]);
}

function formatMoney(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(Number(value) || 0);
}

function getItemName(item) {
    if (item.names) {
        return item.names[selectedLanguage] || item.names.en;
    }

    return item.name || "";
}


/* ===================== 4. STORAGE ===================== */

function saveData() {
    localStorage.setItem("bidyutGroceryList", JSON.stringify(groceryList));
}

function loadData() {
    try {
        const saved = localStorage.getItem("bidyutGroceryList");
        groceryList = saved ? JSON.parse(saved) : [];

        if (!Array.isArray(groceryList)) groceryList = [];
    } catch (error) {
        groceryList = [];
    }
}


/* ===================== 5. ALPHABET ===================== */

function renderAlphabet() {
    function renderAlphabet() {
    if (!alphabetContainer) return;

    alphabetContainer.innerHTML = "";

    const letters = alphabetDatabase[selectedLanguage] ||
        alphabetDatabase.en;

    letters.forEach(letter => {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = letter;
        button.className = "letter-button";

        if (letter === selectedLetter) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            selectedLetter = letter;
            renderAlphabet();
            renderGroceryItems();
        });

        alphabetContainer.appendChild(button);
    });
}
            renderAlphabet();
            renderGroceryItems();
        });

        alphabetContainer.appendChild(button);
    });
}


/* ===================== 6. GROCERY ITEMS ===================== */

function renderGroceryItems() {
    function renderGroceryItems() {
    if (!groceryItemsContainer) return;

    groceryItemsContainer.innerHTML = "";

    const items = groceryDatabase.filter(item => {
        const name = item.names[selectedLanguage] || item.names.en;

        return name.startsWith(selectedLetter);
    });

    if (!items.length) {
        groceryItemsContainer.innerHTML =
            `<p style="text-align:center;color:#777;padding:15px;">
                No items found under ${escapeHTML(selectedLetter)}.
            </p>`;
        return;
    }

    items.forEach(item => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "grocery-button";
        button.textContent = getItemName(item);

        button.addEventListener("click", () => {
            openItemForm(item);
        });

        groceryItemsContainer.appendChild(button);
    });
}


/* ===================== 7. QUANTITY PRESETS ===================== */

function getQuantityPresets(unitIndex) {
    switch (Number(unitIndex)) {
        case 0: return ["1", "2", "3", "5", "10", "25"];
        case 1: return ["50", "100", "200", "250", "500", "750", "1000"];
        case 2: return ["1", "2", "3", "5", "10", "20"];
        case 3: return ["50", "100", "200", "250", "500", "750", "1000"];
        default: return ["1", "2", "3", "5", "6", "12"];
    }
}


/* ===================== 8. UNIT CHOICE BUTTONS ===================== */

function getUnitGroup(unitIndex) {
    if ([0, 1].includes(Number(unitIndex))) return "weight";
    if ([2, 3].includes(Number(unitIndex))) return "volume";
    return "count";
}


/* ===================== 9. ADD / EDIT FORM ===================== */

function openItemForm(item, existingItem = null) {
    const language = t();

    const itemName = existingItem
        ? getItemName(existingItem)
        : getItemName(item);

    const selectedUnit = existingItem ? Number(existingItem.unitIndex) : 0;
    const selectedQuantity = existingItem ? existingItem.quantity : 1;

    const modal = document.createElement("div");
    modal.id = "groceryItemModal";

    modal.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,.65);
        display:flex;align-items:center;justify-content:center;
        padding:15px;z-index:99999;overflow-y:auto;
    `;

    const form = document.createElement("div");

    form.style.cssText = `
        background:white;color:#222;width:100%;max-width:440px;
        max-height:90vh;overflow-y:auto;padding:22px;
        border-radius:14px;box-shadow:0 5px 25px rgba(0,0,0,.25);
    `;

    const inputStyle = `
        width:100%;padding:11px;margin:7px 0 14px;
        border:1px solid #ccc;border-radius:7px;
        box-sizing:border-box;font-size:16px;
    `;

    form.innerHTML = `
        <h2>${existingItem ? language.edit : language.add}</h2>
        <h3 style="color:#176b45">${escapeHTML(itemName)}</h3>

        <label>${language.quantity}</label>
        <div id="quantityPresets" class="quantity-presets"></div>

        <input id="itemQuantity" type="number" min="0.01"
            step="any" value="${selectedQuantity}" style="${inputStyle}">

        <label>${language.unit}</label>

        <div id="unitChoiceButtons" class="unit-choice-container">
            ${language.unitNames.map((name, index) => `
                <button type="button"
                    class="unit-choice"
                    data-unit="${index}">
                    ${escapeHTML(language.units[index])}
                </button>
            `).join("")}
        </div>

        <p style="font-size:13px;color:#666">${language.priceHelp}</p>

        <label>${language.previousPrice} (₹)</label>
        <input id="itemPreviousPrice" type="number" min="0"
            step="0.01" placeholder="e.g. 90"
            value="${existingItem ? existingItem.previousPrice : ""}"
            style="${inputStyle}">

        <label>${language.currentPrice} (₹)</label>
        <input id="itemCurrentPrice" type="number" min="0"
            step="0.01" placeholder="e.g. 100"
            value="${existingItem ? existingItem.currentPrice : ""}"
            style="${inputStyle}">

        <div style="display:flex;gap:10px">
            <button type="button" id="saveGroceryItem"
                style="flex:1;background:#176b45;color:white;border:0;padding:13px;border-radius:8px;font-weight:bold;cursor:pointer">
                ${language.save}
            </button>

            <button type="button" id="cancelGroceryItem"
                style="flex:1;background:#e5e5e5;color:#333;border:0;padding:13px;border-radius:8px;cursor:pointer">
                ${language.cancel}
            </button>
        </div>
    `;

    modal.appendChild(form);
    document.body.appendChild(modal);

    const quantityInput = form.querySelector("#itemQuantity");
    const previousPriceInput = form.querySelector("#itemPreviousPrice");
    const currentPriceInput = form.querySelector("#itemCurrentPrice");
    const presetContainer = form.querySelector("#quantityPresets");
    const unitButtons = form.querySelectorAll(".unit-choice");

    let activeUnit = selectedUnit;

    function updateUnitButtons() {
        unitButtons.forEach(button => {
            button.classList.toggle(
                "active",
                Number(button.dataset.unit) === activeUnit
            );
        });
    }

    function updateQuantityPresets() {
        const values = getQuantityPresets(activeUnit);

        presetContainer.innerHTML = "";

        values.forEach(value => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "quantity-option";
            button.textContent = value;

            button.classList.toggle(
                "active",
                Number(quantityInput.value) === Number(value)
            );

            button.addEventListener("click", () => {
                quantityInput.value = value;

                presetContainer.querySelectorAll("button").forEach(p => {
                    p.classList.remove("active");
                });

                button.classList.add("active");
            });

            presetContainer.appendChild(button);
        });
    }

    unitButtons.forEach(button => {
        button.addEventListener("click", () => {
            const newUnit = Number(button.dataset.unit);

            if (newUnit === activeUnit) return;

            activeUnit = newUnit;

            // Weight and volume presets start at 1 kg/L or 500 g/ml.
            if ([1, 3].includes(activeUnit)) {
                quantityInput.value = 500;
            } else {
                quantityInput.value = 1;
            }

            updateUnitButtons();
            updateQuantityPresets();
        });
    });

    quantityInput.addEventListener("input", updateQuantityPresets);

    updateUnitButtons();
    updateQuantityPresets();

    form.querySelector("#cancelGroceryItem").addEventListener("click", () => {
        modal.remove();
    });

    modal.addEventListener("click", event => {
        if (event.target === modal) modal.remove();
    });

    form.querySelector("#saveGroceryItem").addEventListener("click", () => {
        const quantity = Number(quantityInput.value);
        const previousPrice = previousPriceInput.value.trim() === ""
            ? 0 : Number(previousPriceInput.value);
        const currentPrice = Number(currentPriceInput.value);

        if (!Number.isFinite(quantity) || quantity <= 0) {
            alert(language.enterQuantity);
            return;
        }

        if (
            currentPriceInput.value.trim() === "" ||
            !Number.isFinite(currentPrice) ||
            currentPrice < 0
        ) {
            alert(language.enterPrice);
            return;
        }

        if (!Number.isFinite(previousPrice) || previousPrice < 0) {
            alert(language.enterPrice);
            return;
        }

        const savedItem = {
            id: existingItem
                ? existingItem.id
                : (item.id || "custom-" + Date.now()),

            name: itemName,
            names: item.names || null,
            quantity,
            unitIndex: activeUnit,
            unit: language.units[activeUnit],
            previousPrice,
            currentPrice,
            purchased: existingItem ? existingItem.purchased : false
        };

        if (existingItem) {
            const index = groceryList.findIndex(x => x.id === existingItem.id);
            if (index !== -1) groceryList[index] = savedItem;
        } else {
            groceryList.push(savedItem);
        }

        saveData();
        renderGroceryList();
        modal.remove();
    });
}


/* ===================== 10. PRICE CALCULATION ===================== */

function getMultiplier(unitIndex) {
    if ([1, 3].includes(Number(unitIndex))) return 0.001;
    return 1;
}

function calculateItemTotal(item) {
    return Number(item.quantity) *
        getMultiplier(item.unitIndex) *
        Number(item.currentPrice);
}

function calculatePreviousTotal(item) {
    return Number(item.quantity) *
        getMultiplier(item.unitIndex) *
        Number(item.previousPrice);
}


/* ===================== 11. CUSTOM ITEM ===================== */

function addCustomItem() {
    const name = customItemInput.value.trim();

    if (!name) {
        alert(t().enterName);
        return;
    }

    customItemInput.value = "";

    openItemForm({
        id: "custom-" + Date.now(),
        name,
        names: null
    });
}

if (addCustomItemButton) {
    addCustomItemButton.addEventListener("click", addCustomItem);
}

if (customItemInput) {
    customItemInput.addEventListener("keydown", event => {
        if (event.key === "Enter") addCustomItem();
    });
}


/* ===================== 12. GROCERY LIST ===================== */

function renderGroceryList() {
    if (!groceryListContainer) return;

    groceryListContainer.innerHTML = "";

    let total = 0;
    let previousTotal = 0;
    let purchased = 0;

    if (!groceryList.length) {
        groceryListContainer.innerHTML =
            `<p style="text-align:center;padding:20px;color:#777">${t().empty}</p>`;
    }

    groceryList.forEach((item, index) => {
        const itemTotal = calculateItemTotal(item);
        total += itemTotal;
        previousTotal += calculatePreviousTotal(item);

        if (item.purchased) purchased++;

        const row = document.createElement("div");
        row.className = "grocery-row";

        row.style.cssText = `
            display:flex;flex-wrap:wrap;align-items:center;
            justify-content:space-between;gap:10px;
            padding:13px 8px;border-bottom:1px solid #e5e5e5;
        `;

        row.innerHTML = `
            <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:170px">
                <input type="checkbox" class="purchase-checkbox"
                    data-index="${index}" ${item.purchased ? "checked" : ""}
                    style="width:18px;height:18px">

                <div>
                    <strong style="${item.purchased ? "text-decoration:line-through;color:#888" : ""}">
                        ${escapeHTML(item.names ? getItemName(item) : item.name)}
                    </strong>
                    <div style="font-size:13px;color:#777;margin-top:4px">
                        ${item.quantity} ${escapeHTML(t().units[item.unitIndex] || item.unit)}
                    </div>
                </div>
            </div>

            <div style="min-width:105px">
                <strong>${formatMoney(itemTotal)}</strong>
                <div style="font-size:12px;color:#777">
                    ${t().current}: ${formatMoney(item.currentPrice)}
                </div>
            </div>

            <div style="display:flex;gap:6px">
                <button type="button" class="edit-item-button"
                    data-index="${index}">✏️</button>
                <button type="button" class="delete-item-button"
                    data-index="${index}">🗑️</button>
            </div>
        `;

        groceryListContainer.appendChild(row);
    });

    if (grandTotalElement) grandTotalElement.textContent = formatMoney(total);
    if (totalItemsElement) totalItemsElement.textContent = groceryList.length;
    if (purchasedItemsElement) purchasedItemsElement.textContent = purchased;

    const differenceElement = $("priceDifference");

    if (differenceElement) {
        const difference = total - previousTotal;
        differenceElement.textContent =
            (difference > 0 ? "+" : "") + formatMoney(difference);
    }

    groceryListContainer.querySelectorAll(".purchase-checkbox").forEach(box => {
        box.addEventListener("change", () => {
            const index = Number(box.dataset.index);
            groceryList[index].purchased = box.checked;
            saveData();
            renderGroceryList();
        });
    });

    groceryListContainer.querySelectorAll(".edit-item-button").forEach(button => {
        button.addEventListener("click", () => {
            const item = groceryList[Number(button.dataset.index)];
            openItemForm(item, item);
        });
    });

    groceryListContainer.querySelectorAll(".delete-item-button").forEach(button => {
        button.addEventListener("click", () => {
            groceryList.splice(Number(button.dataset.index), 1);
            saveData();
            renderGroceryList();
        });
    });
}


/* ===================== 13. CLEAR LIST ===================== */

if (clearListButton) {
    clearListButton.addEventListener("click", () => {
        if (!groceryList.length) return;

        if (confirm(t().confirmClear)) {
            groceryList = [];
            saveData();
            renderGroceryList();
        }
    });
}


/* ===================== 14. LANGUAGE ===================== */

function updatePageLanguage() {
    const language = t();

    if ($("appTitle")) $("appTitle").textContent = language.title;
    if ($("appSubtitle")) $("appSubtitle").textContent = language.subtitle;
    if ($("selectLetter")) $("selectLetter").textContent = language.selectLetter;
    if ($("selectItems")) $("selectItems").textContent = language.selectItems;
    if ($("customLabel")) $("customLabel").textContent = language.customItem;
    if ($("myListTitle")) $("myListTitle").textContent = language.myList;

    if (customItemInput) {
        customItemInput.placeholder = language.customPlaceholder;
    }

    if (clearListButton) clearListButton.textContent = language.clear;

    if ($("printList")) $("printList").textContent = "🖨️ " + language.print;
    if ($("shareList")) $("shareList").textContent = "📤 " + language.share;
    if ($("whatsappList")) $("whatsappList").textContent = "💬 " + language.whatsapp;

    renderAlphabet();
    renderGroceryItems();
    renderGroceryList();
}

if (languageSelect) {
    languageSelect.addEventListener("change", () => {
        selectedLanguage = translations[languageSelect.value]
    ? languageSelect.value : "en";

selectedLetter = alphabetDatabase[selectedLanguage][0];

updatePageLanguage();
    });
}


/* ===================== 15. SHARE MESSAGE ===================== */

function createGroceryMessage() {
    const language = t();

    let message = `🛒 ${language.myList}\nBIDYUTSCREATIONS\n\n`;

    if (!groceryList.length) return message + language.empty;

    groceryList.forEach((item, index) => {
        message += `${index + 1}. ${item.names ? getItemName(item) : item.name}\n`;
        message += `   ${language.quantity}: ${item.quantity} ${language.units[item.unitIndex]}\n`;
        message += `   ${language.currentPrice}: ${formatMoney(item.currentPrice)}\n`;
        message += `   ${language.amount}: ${formatMoney(calculateItemTotal(item))}\n`;
        message += `   ${item.purchased ? "✓ " + language.purchased : "○ " + language.pending}\n\n`;
    });

    const total = groceryList.reduce((sum, item) =>
        sum + calculateItemTotal(item), 0
    );

    message += `----------------------\n${language.total}: ${formatMoney(total)}\n`;
    message += "\nCreate • Inspire • Grow";

    return message;
}


/* ===================== 16. PRINT ===================== */

if ($("printList")) {
    $("printList").addEventListener("click", () => window.print());
}


/* ===================== 17. SHARE ===================== */

if ($("shareList")) {
    $("shareList").addEventListener("click", async () => {
        const message = createGroceryMessage();

        if (navigator.share) {
            try {
                await navigator.share({
                    title: t().myList,
                    text: message
                });
            } catch (error) {
                if (error.name !== "AbortError") {
                    alert("Sharing could not be completed.");
                }
            }
        } else {
            try {
                await navigator.clipboard.writeText(message);
                alert("Grocery list copied. Paste it wherever you want.");
            } catch (error) {
                window.prompt("Copy your grocery list:", message);
            }
        }
    });
}


/* ===================== 18. WHATSAPP ===================== */

if ($("whatsappList")) {
    $("whatsappList").addEventListener("click", () => {
        const message = encodeURIComponent(createGroceryMessage());
        window.open("https://wa.me/?text=" + message, "_blank");
    });
}


/* ===================== 19. INITIALIZE ===================== */

function initializeApp() {
    loadData();

    if (languageSelect && translations[languageSelect.value]) {
        selectedLanguage = languageSelect.value;
    }

    renderAlphabet();
    renderGroceryItems();
    renderGroceryList();
    updatePageLanguage();
}

initializeApp();
