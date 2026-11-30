
/* ============================================================
   SMART GROCERY LIST & PRICE TRACKER
   BIDYUTSCREATIONS
   English | Assamese | Hindi
   ============================================================ */


/* ------------------------------------------------------------
   1. GROCERY DATABASE
   ------------------------------------------------------------ */

const groceryDatabase = [
    // A
    ["atta", "Atta", "আটা", "आटा"],
    ["arhar-dal", "Arhar Dal", "অৰহৰ দাইল", "अरहर दाल"],
    ["apple", "Apple", "আপেল", "सेब"],

    // B
    ["banana", "Banana", "কল", "केला"],
    ["besan", "Besan", "বেচন", "बेसन"],
    ["beans", "Beans", "বীন", "बीन्स"],
    ["bread", "Bread", "পাউৰুটি", "ब्रेड"],
    ["butter", "Butter", "মাখন", "मक्खन"],

    // C
    ["cabbage", "Cabbage", "বন্ধাকবি", "पत्तागोभी"],
    ["carrot", "Carrot", "গাজৰ", "गाजर"],
    ["cauliflower", "Cauliflower", "ফুলকবি", "फूलगोभी"],
    ["chana-dal", "Chana Dal", "বুটৰ দাইল", "चना दाल"],
    ["chilli", "Green Chilli", "কেঁচা জলকীয়া", "हरी मिर्च"],
    ["coconut", "Coconut", "নাৰিকল", "नारियल"],
    ["curd", "Curd", "দৈ", "दही"],

    // D
    ["dates", "Dates", "খেজুৰ", "खजूर"],
    ["detergent", "Detergent", "ডিটাৰজেণ্ট", "डिटर्जेंट"],

    // E
    ["egg", "Egg", "কণী", "अंडा"],

    // F
    ["fish", "Fish", "মাছ", "मछली"],
    ["flour", "Maida", "ময়দা", "मैदा"],

    // G
    ["garlic", "Garlic", "নহৰু", "लहसुन"],
    ["ginger", "Ginger", "আদা", "अदरक"],
    ["ghee", "Ghee", "ঘিউ", "घी"],
    ["green-peas", "Green Peas", "সেউজীয়া মটৰ", "हरी मटर"],

    // H
    ["honey", "Honey", "মৌ", "शहद"],

    // I
    ["idli-rice", "Idli Rice", "ইডলি চাউল", "इडली चावल"],

    // J
    ["jaggery", "Jaggery", "গুৰ", "गुड़"],

    // K
    ["kidney-beans", "Kidney Beans", "ৰাজমাহ", "राजमा"],

    // L
    ["lemon", "Lemon", "নেমু", "नींबू"],
    ["lentils", "Masoor Dal", "মচুৰ দাইল", "मसूर दाल"],

    // M
    ["milk", "Milk", "গাখীৰ", "दूध"],
    ["moong-dal", "Moong Dal", "মগু দাইল", "मूंग दाल"],
    ["mustard-oil", "Mustard Oil", "সৰিয়হৰ তেল", "सरसों का तेल"],

    // N
    ["noodles", "Noodles", "নুডলছ", "नूडल्स"],
    ["namkeen", "Namkeen", "নমকিন", "नमकीन"],

    // O
    ["onion", "Onion", "পিয়াঁজ", "प्याज"],
    ["orange", "Orange", "কমলা", "संतरा"],
    ["oil", "Cooking Oil", "ৰন্ধন তেল", "खाने का तेल"],

    // P
    ["potato", "Potato", "আলু", "आलू"],
    ["paneer", "Paneer", "পনীৰ", "पनीर"],
    ["papaya", "Papaya", "অমিতা", "पपीता"],
    ["peas", "Peas", "মটৰ", "मटर"],
    ["peanuts", "Peanuts", "বাদাম", "मूंगफली"],
    ["poha", "Poha", "চিৰা", "पोहा"],

    // R
    ["rice", "Rice", "চাউল", "चावल"],
    ["rajma", "Rajma", "ৰাজমাহ", "राजमा"],

    // S
    ["salt", "Salt", "নিমখ", "नमक"],
    ["sugar", "Sugar", "চেনি", "चीनी"],
    ["semolina", "Suji", "চুজি", "सूजी"],
    ["spinach", "Spinach", "পালেং শাক", "पालक"],
    ["soybean", "Soybean", "ছয়াবিন", "सोयाबीन"],
    ["soap", "Bath Soap", "গা ধোৱা চাবোন", "नहाने का साबुन"],
    ["shampoo", "Shampoo", "চেম্পু", "शैम्पू"],

    // T
    ["tea", "Tea", "চাহ", "चाय"],
    ["tomato", "Tomato", "বিলাহী", "टमाटर"],
    ["turmeric", "Turmeric", "হালধি", "हल्दी"],
    ["toor-dal", "Toor Dal", "তুৰ দাইল", "तूर दाल"],

    // V
    ["vermicelli", "Vermicelli", "চেৱৈ", "सेवई"],

    // W
    ["wheat", "Wheat", "ঘেঁহু", "गेहूं"],
    ["water-bottle", "Water Bottle", "পানীৰ বটল", "पानी की बोतल"],

    // Y
    ["yogurt", "Yogurt", "যোগাৰ্ট", "योगर्ट"]
].map(([id, en, as, hi]) => ({
    id,
    names: { en, as, hi }
}));


/* ------------------------------------------------------------
   2. LANGUAGE TRANSLATIONS
   ------------------------------------------------------------ */

const translations = {
    en: {
        appTitle: "Smart Grocery List",
        appSubtitle: "Plan your shopping. Track your prices.",
        selectLetter: "Browse Grocery Items",
        selectItems: "Select an item",
        customLabel: "Add your own item",
        customPlaceholder: "Enter item name",
        addCustom: "Add Item",
        myListTitle: "My Grocery List",
        emptyList: "Your grocery list is empty.",
        total: "Estimated Total",
        totalItems: "Total Items",
        purchased: "Purchased",
        clear: "Clear List",
        print: "Print / Save PDF",
        share: "Share Grocery List",
        whatsapp: "Send via WhatsApp",
        quantity: "Quantity",
        unit: "Unit",
        previousPrice: "Previous Price",
        currentPrice: "Current Price",
        save: "Add to List",
        update: "Update Item",
        cancel: "Cancel",
        edit: "Edit",
        delete: "Delete",
        noItems: "No items found for this letter.",
        added: "Item added successfully.",
        enterName: "Please enter an item name.",
        confirmClear: "Are you sure you want to clear the entire list?",
        priceDifference: "Price Difference",
        increase: "Increase",
        decrease: "Decrease",
        same: "No Change",
        selectQuantity: "Choose quantity",
        selectUnit: "Choose unit",
        item: "Item",
        status: "Status",
        kg: "Kilogram",
        g: "Gram",
        L: "Litre",
        ml: "Millilitre",
        Pieces: "Pieces",
        Packets: "Packets",
        Dozen: "Dozen",
        Bottles: "Bottles",
        bought: "Bought",
        pending: "Pending"
    },

    as: {
        appTitle: "স্মাৰ্ট গ্ৰোচাৰী লিষ্ট",
        appSubtitle: "বজাৰৰ তালিকা প্ৰস্তুত কৰক আৰু মূল্যৰ হিচাপ ৰাখক।",
        selectLetter: "সামগ্ৰীৰ আখৰ বাছনি কৰক",
        selectItems: "সামগ্ৰী বাছনি কৰক",
        customLabel: "নিজৰ সামগ্ৰী যোগ কৰক",
        customPlaceholder: "সামগ্ৰীৰ নাম লিখক",
        addCustom: "যোগ কৰক",
        myListTitle: "মোৰ বজাৰৰ তালিকা",
        emptyList: "আপোনাৰ বজাৰৰ তালিকা খালী।",
        total: "মুঠ আনুমানিক মূল্য",
        totalItems: "মুঠ সামগ্ৰী",
        purchased: "ক্ৰয় কৰা হৈছে",
        clear: "তালিকা খালী কৰক",
        print: "প্ৰিণ্ট / PDF সংৰক্ষণ",
        share: "তালিকা শ্বেয়াৰ কৰক",
        whatsapp: "WhatsApp-ত পঠিয়াওক",
        quantity: "পৰিমাণ",
        unit: "একক",
        previousPrice: "পূৰ্বৰ মূল্য",
        currentPrice: "বৰ্তমানৰ মূল্য",
        save: "তালিকাত যোগ কৰক",
        update: "সংশোধন কৰক",
        cancel: "বাতিল",
        edit: "সম্পাদনা",
        delete: "মচি পেলাওক",
        noItems: "এই আখৰেৰে কোনো সামগ্ৰী পোৱা নগ'ল।",
        added: "সামগ্ৰী সফলভাৱে যোগ কৰা হ'ল।",
        enterName: "অনুগ্ৰহ কৰি সামগ্ৰীৰ নাম লিখক।",
        confirmClear: "আপুনি সম্পূৰ্ণ তালিকাখন খালী কৰিব বিচাৰেনে?",
        priceDifference: "মূল্যৰ পাৰ্থক্য",
        increase: "বৃদ্ধি",
        decrease: "হ্ৰাস",
        same: "পৰিৱৰ্তন নাই",
        selectQuantity: "পৰিমাণ বাছনি কৰক",
        selectUnit: "একক বাছনি কৰক",
        item: "সামগ্ৰী",
        status: "স্থিতি",
        kg: "কিলোগ্ৰাম",
        g: "গ্ৰাম",
        L: "লিটাৰ",
        ml: "মিলিলিটাৰ",
        Pieces: "টা",
        Packets: "পেকেট",
        Dozen: "ডজন",
        Bottles: "বটল",
        bought: "ক্ৰয় কৰা হৈছে",
        pending: "বাকী আছে"
    },

    hi: {
        appTitle: "स्मार्ट किराना सूची",
        appSubtitle: "खरीदारी की योजना बनाएं और कीमतों पर नज़र रखें।",
        selectLetter: "अक्षर चुनकर सामान देखें",
        selectItems: "सामान चुनें",
        customLabel: "अपना सामान जोड़ें",
        customPlaceholder: "सामान का नाम लिखें",
        addCustom: "जोड़ें",
        myListTitle: "मेरी किराना सूची",
        emptyList: "आपकी किराना सूची खाली है।",
        total: "अनुमानित कुल राशि",
        totalItems: "कुल सामान",
        purchased: "खरीदा गया",
        clear: "सूची साफ़ करें",
        print: "प्रिंट / PDF सेव करें",
        share: "किराना सूची शेयर करें",
        whatsapp: "WhatsApp पर भेजें",
        quantity: "मात्रा",
        unit: "इकाई",
        previousPrice: "पिछली कीमत",
        currentPrice: "वर्तमान कीमत",
        save: "सूची में जोड़ें",
        update: "अपडेट करें",
        cancel: "रद्द करें",
        edit: "बदलें",
        delete: "हटाएं",
        noItems: "इस अक्षर से कोई सामान नहीं मिला।",
        added: "सामान सफलतापूर्वक जोड़ा गया।",
        enterName: "कृपया सामान का नाम लिखें।",
        confirmClear: "क्या आप पूरी सूची साफ़ करना चाहते हैं?",
        priceDifference: "कीमत में अंतर",
        increase: "बढ़ोतरी",
        decrease: "कमी",
        same: "कोई बदलाव नहीं",
        selectQuantity: "मात्रा चुनें",
        selectUnit: "इकाई चुनें",
        item: "सामान",
        status: "स्थिति",
        kg: "किलोग्राम",
        g: "ग्राम",
        L: "लीटर",
        ml: "मिलीलीटर",
        Pieces: "नग",
        Packets: "पैकेट",
        Dozen: "दर्जन",
        Bottles: "बोतल",
        bought: "खरीदा गया",
        pending: "बाकी"
    }
};


/* ------------------------------------------------------------
   3. LANGUAGE ALPHABETS
   ------------------------------------------------------------ */

const alphabetDatabase = {
    en: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),

    as: [
        "অ", "আ", "ই", "ঈ", "উ", "ঊ", "ঋ", "এ", "ঐ", "ও", "ঔ",
        "ক", "খ", "গ", "ঘ", "ঙ", "চ", "ছ", "জ", "ঝ", "ঞ",
        "ট", "ঠ", "ড", "ঢ", "ণ", "ত", "থ", "দ", "ধ", "ন",
        "প", "ফ", "ব", "ভ", "ম", "য", "ৰ", "ল", "ৱ",
        "শ", "ষ", "স", "হ"
    ],

    hi: [
        "अ", "आ", "इ", "ई", "उ", "ऊ", "ऋ", "ए", "ऐ", "ओ", "औ",
        "क", "ख", "ग", "घ", "ङ", "च", "छ", "ज", "झ", "ञ",
        "ट", "ठ", "ड", "ढ", "ण", "त", "थ", "द", "ध", "न",
        "प", "फ", "ब", "भ", "म", "य", "र", "ल", "व",
        "श", "ष", "स", "ह"
    ]
};


/* ------------------------------------------------------------
   4. QUANTITY AND UNIT OPTIONS
   ------------------------------------------------------------ */

const unitOptions = [
    "kg",
    "g",
    "L",
    "ml",
    "Pieces",
    "Packets",
    "Dozen",
    "Bottles"
];

const quantityPresets = {
    kg: [1, 2, 3, 5, 10, 25],
    g: [50, 100, 200, 250, 500, 750, 1000],
    L: [1, 2, 3, 5, 10, 20],
    ml: [50, 100, 200, 250, 500, 750, 1000],
    Pieces: [1, 2, 3, 5, 6, 12],
    Packets: [1, 2, 3, 5, 10, 20],
    Dozen: [1, 2, 3, 5],
    Bottles: [1, 2, 3, 5, 6, 12]
};


/* ------------------------------------------------------------
   5. APPLICATION STATE
   ------------------------------------------------------------ */

let selectedLanguage = "en";
let selectedLetter = "A";
let groceryList = [];

let editingItemId = null;

const STORAGE_KEY = "bidyutGroceryList";


/* ------------------------------------------------------------
   6. HTML ELEMENT REFERENCES
   ------------------------------------------------------------ */

const languageSelect = document.getElementById("language");
const alphabetContainer = document.getElementById("alphabet");
const groceryItemsContainer = document.getElementById("groceryItems");
const groceryListContainer = document.getElementById("groceryList");

const customItemInput = document.getElementById("customItem");
const addCustomItemButton = document.getElementById("addCustomItem");

const grandTotalElement = document.getElementById("grandTotal");
const totalItemsElement = document.getElementById("totalItems");
const purchasedItemsElement = document.getElementById("purchasedItems");

const clearListButton = document.getElementById("clearList");

const printButton = document.getElementById("printList");
const shareButton = document.getElementById("shareList");
const whatsappButton = document.getElementById("whatsappList");


/* ------------------------------------------------------------
   7. HELPER FUNCTIONS
   ------------------------------------------------------------ */

function t(key) {
    return translations[selectedLanguage]?.[key]
        || translations.en[key]
        || key;
}

function getItemName(item) {
    if (item.names) {
        return item.names[selectedLanguage] || item.names.en;
    }

    return item.name || "";
}

function formatCurrency(amount) {
    return new Intl.NumberFormat(
        selectedLanguage === "en" ? "en-IN" :
        selectedLanguage === "as" ? "en-IN" : "en-IN",
        {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        }
    ).format(Number(amount) || 0);
}

function generateId() {
    return "item_" + Date.now() + "_" +
        Math.random().toString(36).slice(2, 8);
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


/* ------------------------------------------------------------
   8. LOCAL STORAGE
   ------------------------------------------------------------ */

function saveData() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(groceryList)
        );
    } catch (error) {
        console.error("Could not save grocery list:", error);
    }
}

function loadData() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (savedData) {
            const parsedData = JSON.parse(savedData);

            groceryList = Array.isArray(parsedData)
                ? parsedData
                : [];
        }
    } catch (error) {
        console.error("Could not load grocery list:", error);
        groceryList = [];
    }
}


/* ------------------------------------------------------------
   9. UPDATE PAGE LANGUAGE
   ------------------------------------------------------------ */

function updatePageLanguage() {
    const elements = {
        appTitle: "appTitle",
        appSubtitle: "appSubtitle",
        selectLetter: "selectLetter",
        selectItems: "selectItems",
        customLabel: "customLabel",
        myListTitle: "myListTitle",
        clearList: "clear",
        printList: "print",
        shareList: "share",
        whatsappList: "whatsapp"
    };

    Object.entries(elements).forEach(([id, key]) => {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = t(key);
        }
    });

    if (customItemInput) {
        customItemInput.placeholder = t("customPlaceholder");
    }

    if (addCustomItemButton) {
        addCustomItemButton.textContent = t("addCustom");
    }

    renderAlphabet();
    renderGroceryItems();
    renderGroceryList();
}


/* ------------------------------------------------------------
   10. RENDER LANGUAGE-SPECIFIC ALPHABET
   ------------------------------------------------------------ */

function renderAlphabet() {
    if (!alphabetContainer) return;

    const letters = alphabetDatabase[selectedLanguage];

    alphabetContainer.innerHTML = "";

    letters.forEach(letter => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "letter-button";

        if (letter === selectedLetter) {
            button.classList.add("active");
        }

        button.textContent = letter;

        button.addEventListener("click", () => {
            selectedLetter = letter;
            renderAlphabet();
            renderGroceryItems();
        });

        alphabetContainer.appendChild(button);
    });
}


/* ------------------------------------------------------------
   11. RENDER GROCERY ITEMS
   ------------------------------------------------------------ */

function renderGroceryItems() {
    if (!groceryItemsContainer) return;

    groceryItemsContainer.innerHTML = "";

    const items = groceryDatabase.filter(item => {
        const name = getItemName(item);
        return name.startsWith(selectedLetter);
    });

    if (items.length === 0) {
        groceryItemsContainer.innerHTML =
            `<p class="no-items">${escapeHTML(t("noItems"))}</p>`;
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


/* ------------------------------------------------------------
   12. CREATE ITEM FORM
   ------------------------------------------------------------ */

function openItemForm(databaseItem = null, existingItem = null) {
    editingItemId = existingItem ? existingItem.id : null;

    const itemName = existingItem
        ? getItemName(existingItem)
        : databaseItem
            ? getItemName(databaseItem)
            : "";

    const currentUnit = existingItem?.unit || "kg";

    const modal = document.createElement("div");

    modal.id = "groceryItemModal";
    modal.className = "grocery-modal";

    modal.innerHTML = `
        <div class="grocery-modal-content">

            <h2>${escapeHTML(itemName)}</h2>

            <label>${escapeHTML(t("quantity"))}</label>

            <input
                type="number"
                id="itemQuantity"
                min="0.01"
                step="any"
                value="${existingItem?.quantity || (currentUnit === "g" || currentUnit === "ml" ? 500 : 1)}"
            >

            <label>${escapeHTML(t("unit"))}</label>

            <div class="unit-choice-container" id="unitChoices">
                ${unitOptions.map(unit => `
                    <button
                        type="button"
                        class="unit-choice ${unit === currentUnit ? "active" : ""}"
                        data-unit="${unit}"
                    >
                        ${escapeHTML(unit)}
                    </button>
                `).join("")}
            </div>

            <label>${escapeHTML(t("selectQuantity"))}</label>

            <div class="quantity-presets" id="quantityPresets"></div>

            <label>${escapeHTML(t("previousPrice"))}</label>

            <input
                type="number"
                id="previousPrice"
                min="0"
                step="0.01"
                placeholder="0.00"
                value="${existingItem?.previousPrice ?? ""}"
            >

            <label>${escapeHTML(t("currentPrice"))}</label>

            <input
                type="number"
                id="currentPrice"
                min="0"
                step="0.01"
                placeholder="0.00"
                value="${existingItem?.currentPrice ?? ""}"
            >

            <div class="modal-actions">

                <button type="button" id="saveGroceryItem">
                    ${escapeHTML(editingItemId ? t("update") : t("save"))}
                </button>

                <button type="button" id="cancelGroceryItem">
                    ${escapeHTML(t("cancel"))}
                </button>

            </div>

        </div>
    `;

    document.body.appendChild(modal);

    const quantityInput = modal.querySelector("#itemQuantity");
    const unitButtons = modal.querySelectorAll(".unit-choice");
    const presetsContainer = modal.querySelector("#quantityPresets");

    let selectedUnit = currentUnit;

    function renderQuantityPresets() {
        presetsContainer.innerHTML = "";

        const presets = quantityPresets[selectedUnit] || [1, 2, 3, 5];

        presets.forEach(quantity => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "quantity-option";
            button.textContent = quantity;

            if (Number(quantityInput.value) === quantity) {
                button.classList.add("active");
            }

            button.addEventListener("click", () => {
                quantityInput.value = quantity;

                presetsContainer.querySelectorAll("button").forEach(btn => {
                    btn.classList.remove("active");
                });

                button.classList.add("active");
            });

            presetsContainer.appendChild(button);
        });
    }

    function updateUnitButtons() {
        unitButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.unit === selectedUnit
            );
        });
    }

    unitButtons.forEach(button => {
        button.addEventListener("click", () => {
            const newUnit = button.dataset.unit;

            if (newUnit === selectedUnit) return;

            selectedUnit = newUnit;

            quantityInput.value =
                newUnit === "g" || newUnit === "ml" ? 500 : 1;

            updateUnitButtons();
            renderQuantityPresets();
        });
    });

    quantityInput.addEventListener("input", () => {
        presetsContainer.querySelectorAll("button").forEach(button => {
            button.classList.toggle(
                "active",
                Number(button.textContent) === Number(quantityInput.value)
            );
        });
    });

    renderQuantityPresets();

    modal.querySelector("#cancelGroceryItem").addEventListener("click", () => {
        modal.remove();
        editingItemId = null;
    });

    modal.querySelector("#saveGroceryItem").addEventListener("click", () => {
        const quantity = Number(quantityInput.value);
        const previousPrice = Number(
            modal.querySelector("#previousPrice").value
        ) || 0;

        const currentPrice = Number(
            modal.querySelector("#currentPrice").value
        ) || 0;

        if (!quantity || quantity <= 0) {
            alert(t("enterName"));
            quantityInput.focus();
            return;
        }

        let savedItem;

        if (existingItem) {
            savedItem = {
                ...existingItem,
                quantity,
                unit: selectedUnit,
                previousPrice,
                currentPrice
            };

            const index = groceryList.findIndex(
                item => item.id === existingItem.id
            );

            if (index !== -1) {
                groceryList[index] = savedItem;
            }
        } else {
            savedItem = {
                id: generateId(),
                databaseId: databaseItem?.id || null,
                names: databaseItem?.names || null,
                name: databaseItem ? null : itemName,
                quantity,
                unit: selectedUnit,
                previousPrice,
                currentPrice,
                purchased: false
            };

            groceryList.push(savedItem);
        }

        saveData();
        renderGroceryList();

        modal.remove();
        editingItemId = null;
    });
}


/* ------------------------------------------------------------
   13. CUSTOM ITEM
   ------------------------------------------------------------ */

function addCustomItem() {
    if (!customItemInput) return;

    const name = customItemInput.value.trim();

    if (!name) {
        alert(t("enterName"));
        customItemInput.focus();
        return;
    }

    openItemForm(null, {
        name,
        names: null,
        unit: "kg"
    });

    customItemInput.value = "";
}

if (addCustomItemButton) {
    addCustomItemButton.addEventListener("click", addCustomItem);
}

if (customItemInput) {
    customItemInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            addCustomItem();
        }
    });
}


/* ------------------------------------------------------------
   14. PRICE CALCULATION
   ------------------------------------------------------------ */

function getPriceMultiplier(unit) {
    if (unit === "g" || unit === "ml") {
        return 0.001;
    }

    return 1;
}

function calculateItemTotal(item) {
    const quantity = Number(item.quantity) || 0;
    const price = Number(item.currentPrice) || 0;

    return quantity * price * getPriceMultiplier(item.unit);
}

function calculatePreviousTotal(item) {
    const quantity = Number(item.quantity) || 0;
    const price = Number(item.previousPrice) || 0;

    return quantity * price * getPriceMultiplier(item.unit);
}


/* ------------------------------------------------------------
   15. RENDER GROCERY LIST
   ------------------------------------------------------------ */

function renderGroceryList() {
    if (!groceryListContainer) return;

    groceryListContainer.innerHTML = "";

    if (groceryList.length === 0) {
        groceryListContainer.innerHTML =
            `<p class="empty-list">${escapeHTML(t("emptyList"))}</p>`;
    }

    groceryList.forEach(item => {
        const name = getItemName(item);

        const total = calculateItemTotal(item);
        const previousTotal = calculatePreviousTotal(item);

        const difference = total - previousTotal;

        let priceStatus = t("same");

        if (difference > 0) {
            priceStatus = `${t("increase")}: ${formatCurrency(difference)}`;
        } else if (difference < 0) {
            priceStatus = `${t("decrease")}: ${formatCurrency(Math.abs(difference))}`;
        }

        const row = document.createElement("div");

        row.className = "grocery-list-item";

        row.innerHTML = `
            <div class="grocery-item-main">

                <label class="grocery-item-check">
                    <input
                        type="checkbox"
                        class="purchase-checkbox"
                        data-id="${escapeHTML(item.id)}"
                        ${item.purchased ? "checked" : ""}
                    >

                    <span class="${item.purchased ? "purchased-text" : ""}">
                        ${escapeHTML(name)}
                    </span>
                </label>

                <div class="grocery-item-details">
                    ${escapeHTML(String(item.quantity))} ${escapeHTML(item.unit)}
                    <span>×</span>
                    ${formatCurrency(item.currentPrice)}
                </div>

                <div class="grocery-item-total">
                    ${formatCurrency(total)}
                </div>

                <div class="price-difference">
                    ${escapeHTML(priceStatus)}
                </div>

            </div>

            <div class="grocery-item-actions">

                <button
                    type="button"
                    class="edit-item"
                    data-id="${escapeHTML(item.id)}"
                >
                    ✏️ ${escapeHTML(t("edit"))}
                </button>

                <button
                    type="button"
                    class="delete-item"
                    data-id="${escapeHTML(item.id)}"
                >
                    🗑️ ${escapeHTML(t("delete"))}
                </button>

            </div>
        `;

        groceryListContainer.appendChild(row);
    });

    updateTotals();
    attachListEvents();
}


/* ------------------------------------------------------------
   16. CHECKBOX, EDIT AND DELETE EVENTS
   ------------------------------------------------------------ */

function attachListEvents() {
    groceryListContainer
        .querySelectorAll(".purchase-checkbox")
        .forEach(checkbox => {

            checkbox.addEventListener("change", () => {
                const item = groceryList.find(
                    entry => entry.id === checkbox.dataset.id
                );

                if (item) {
                    item.purchased = checkbox.checked;
                    saveData();
                    renderGroceryList();
                }
            });
        });

    groceryListContainer
        .querySelectorAll(".edit-item")
        .forEach(button => {

            button.addEventListener("click", () => {
                const item = groceryList.find(
                    entry => entry.id === button.dataset.id
                );

                if (item) {
                    openItemForm(null, item);
                }
            });
        });

    groceryListContainer
        .querySelectorAll(".delete-item")
        .forEach(button => {

            button.addEventListener("click", () => {
                groceryList = groceryList.filter(
                    item => item.id !== button.dataset.id
                );

                saveData();
                renderGroceryList();
            });
        });
}


/* ------------------------------------------------------------
   17. UPDATE TOTALS
   ------------------------------------------------------------ */

function updateTotals() {
    const total = groceryList.reduce(
        (sum, item) => sum + calculateItemTotal(item),
        0
    );

    const purchasedCount = groceryList.filter(
        item => item.purchased
    ).length;

    if (grandTotalElement) {
        grandTotalElement.textContent = formatCurrency(total);
    }

    if (totalItemsElement) {
        totalItemsElement.textContent = groceryList.length;
    }

    if (purchasedItemsElement) {
        purchasedItemsElement.textContent = purchasedCount;
    }
}


/* ------------------------------------------------------------
   18. CLEAR LIST
   ------------------------------------------------------------ */

if (clearListButton) {
    clearListButton.addEventListener("click", () => {
        if (groceryList.length === 0) return;

        if (confirm(t("confirmClear"))) {
            groceryList = [];
            saveData();
            renderGroceryList();
        }
    });
}


/* ------------------------------------------------------------
   19. GENERATE SHARE TEXT
   ------------------------------------------------------------ */

function generateShareText() {
    const lines = [];

    lines.push(t("myListTitle"));
    lines.push("------------------------");

    groceryList.forEach((item, index) => {
        const name = getItemName(item);

        lines.push(
            `${index + 1}. ${item.purchased ? "✓ " : ""}${name}`
        );

        lines.push(
            `   ${item.quantity} ${item.unit} | ${formatCurrency(calculateItemTotal(item))}`
        );
    });

    const total = groceryList.reduce(
        (sum, item) => sum + calculateItemTotal(item),
        0
    );

    lines.push("------------------------");
    lines.push(`${t("total")}: ${formatCurrency(total)}`);
    lines.push("");
    lines.push("BIDYUTSCREATIONS");

    return lines.join("\n");
}


/* ------------------------------------------------------------
   20. MOBILE SHARE
   ------------------------------------------------------------ */

if (shareButton) {
    shareButton.addEventListener("click", async () => {
        if (groceryList.length === 0) {
            alert(t("emptyList"));
            return;
        }

        const shareText = generateShareText();

        if (navigator.share) {
            try {
                await navigator.share({
                    title: t("myListTitle"),
                    text: shareText
                });
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Share failed:", error);
                }
            }
        } else {
            try {
                await navigator.clipboard.writeText(shareText);
                alert("Grocery list copied. You can paste it anywhere.");
            } catch (error) {
                window.prompt("Copy your grocery list:", shareText);
            }
        }
    });
}


/* ------------------------------------------------------------
   21. WHATSAPP SHARE
   ------------------------------------------------------------ */

if (whatsappButton) {
    whatsappButton.addEventListener("click", () => {
        if (groceryList.length === 0) {
            alert(t("emptyList"));
            return;
        }

        const text = encodeURIComponent(generateShareText());

        const whatsappURL =
            "https://wa.me/?text=" + text;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
}


/* ------------------------------------------------------------
   22. PRINT / SAVE AS PDF
   ------------------------------------------------------------ */

if (printButton) {
    printButton.addEventListener("click", () => {
        if (groceryList.length === 0) {
            alert(t("emptyList"));
            return;
        }

        window.print();
    });
}


/* ------------------------------------------------------------
   23. LANGUAGE SELECTOR
   ------------------------------------------------------------ */

if (languageSelect) {
    languageSelect.addEventListener("change", () => {
        selectedLanguage = translations[languageSelect.value]
            ? languageSelect.value
            : "en";

        // Reset to the first letter of the selected language.
        selectedLetter = alphabetDatabase[selectedLanguage][0];

        updatePageLanguage();
    });
}


/* ------------------------------------------------------------
   24. INITIALIZE APPLICATION
   ------------------------------------------------------------ */

function initializeApp() {
    loadData();

    if (languageSelect) {
        selectedLanguage = translations[languageSelect.value]
            ? languageSelect.value
            : "en";
    }

    selectedLetter = alphabetDatabase[selectedLanguage][0];

    updatePageLanguage();
    renderGroceryList();
}

initializeApp();


/* ============================================================
   END OF SMART GROCERY LIST & PRICE TRACKER
   BIDYUTSCREATIONS
   ============================================================ */
