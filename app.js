
/* ============================================================
   SMART GROCERY LIST & PRICE TRACKER
   BIDYUTSCREATIONS
   English | Assamese | Hindi
   Personal Database + Backup & Restore
============================================================ */


/* ===================== 1. BUILT-IN DATABASE ===================== */

const builtInGroceryDatabase = [
    ["atta","Atta","আটা","आटा"],
    ["arhar-dal","Arhar Dal","অৰহৰ দাইল","अरहर दाल"],
    ["apple","Apple","আপেল","सेब"],
    ["banana","Banana","কল","केला"],
    ["besan","Besan","বেচন","बेसन"],
    ["beans","Beans","বীন","बीन्स"],
    ["bread","Bread","পাউৰুটি","ब्रेड"],
    ["butter","Butter","মাখন","मक्खन"],
    ["cabbage","Cabbage","বন্ধাকবি","पत्तागोभी"],
    ["carrot","Carrot","গাজৰ","गाजर"],
    ["cauliflower","Cauliflower","ফুলকবি","फूलगोभी"],
    ["chana-dal","Chana Dal","বুটৰ দাইল","चना दाल"],
    ["chilli","Green Chilli","কেঁচা জলকীয়া","हरी मिर्च"],
    ["coconut","Coconut","নাৰিকল","नारियल"],
    ["curd","Curd","দৈ","दही"],
    ["dates","Dates","খেজুৰ","खजूर"],
    ["detergent","Detergent","ডিটাৰজেণ্ট","डिटर्जेंट"],
    ["egg","Egg","কণী","अंडा"],
    ["fish","Fish","মাছ","मछली"],
    ["flour","Maida","ময়দা","मैदा"],
    ["garlic","Garlic","নহৰু","लहसुन"],
    ["ginger","Ginger","আদা","अदरक"],
    ["ghee","Ghee","ঘিউ","घी"],
    ["green-peas","Green Peas","সেউজীয়া মটৰ","हरी मटर"],
    ["honey","Honey","মৌ","शहद"],
    ["idli-rice","Idli Rice","ইডলি চাউল","इडली चावल"],
    ["jaggery","Jaggery","গুৰ","गुड़"],
    ["kidney-beans","Kidney Beans","ৰাজমাহ","राजमा"],
    ["lemon","Lemon","নেমু","नींबू"],
    ["lentils","Masoor Dal","মচুৰ দাইল","मसूर दाल"],
    ["milk","Milk","গাখীৰ","दूध"],
    ["moong-dal","Moong Dal","মগু দাইল","मूंग दाल"],
    ["mustard-oil","Mustard Oil","সৰিয়হৰ তেল","सरसों का तेल"],
    ["noodles","Noodles","নুডলছ","नूडल्स"],
    ["namkeen","Namkeen","নমকিন","नमकीन"],
    ["onion","Onion","পিয়াঁজ","प्याज"],
    ["orange","Orange","কমলা","संतरा"],
    ["oil","Cooking Oil","ৰন্ধন তেল","खाने का तेल"],
    ["potato","Potato","আলু","आलू"],
    ["paneer","Paneer","পনীৰ","पनीर"],
    ["papaya","Papaya","অমিতা","पपीता"],
    ["peas","Peas","মটৰ","मटर"],
    ["peanuts","Peanuts","বাদাম","मूंगफली"],
    ["poha","Poha","চিৰা","पोहा"],
    ["rice","Rice","চাউল","चावल"],
    ["rajma","Rajma","ৰাজমাহ","राजमा"],
    ["salt","Salt","নিমখ","नमक"],
    ["sugar","Sugar","চেনি","चीनी"],
    ["semolina","Suji","চুজি","सूजी"],
    ["spinach","Spinach","পালেং শাক","पालक"],
    ["soybean","Soybean","ছয়াবিন","सोयाबीन"],
    ["soap","Bath Soap","গা ধোৱা চাবোন","नहाने का साबुन"],
    ["shampoo","Shampoo","চেম্পু","शैम्पू"],
    ["tea","Tea","চাহ","चाय"],
    ["tomato","Tomato","বিলাহী","टमाटर"],
    ["turmeric","Turmeric","হালধি","हल्दी"],
    ["toor-dal","Toor Dal","তুৰ দাইল","तूर दाल"],
    ["vermicelli","Vermicelli","চেৱৈ","सेवई"],
    ["wheat","Wheat","ঘেঁহু","गेहूं"],
    ["water-bottle","Water Bottle","পানীৰ বটল","पानी की बोतल"],
    ["yogurt","Yogurt","যোগাৰ্ট","योगर्ट"]
].map(([id,en,as,hi]) => ({
    id,
    names: {en,as,hi},
    defaultUnit: "kg",
    isCustom: false
}));

let groceryDatabase = [...builtInGroceryDatabase];
let personalDatabase = [];


/* ===================== 2. TRANSLATIONS ===================== */

const translations = {
    en: {
        appTitle:"Smart Grocery List",
        appSubtitle:"Plan your shopping. Track your expenses.",
        selectLetter:"Browse Grocery Items",
        selectItems:"Select an item",
        customLabel:"Add your own item",
        customPlaceholder:"Enter item name",
        addCustom:"Add Item",
        myListTitle:"My Grocery List",
        emptyList:"Your grocery list is empty.",
        total:"Estimated Total",
        totalItems:"Total Items",
        purchased:"Purchased",
        clear:"Clear List",
        print:"Print / Save PDF",
        share:"Share Grocery List",
        whatsapp:"Send via WhatsApp",
        quantity:"Quantity",
        unit:"Unit",
        currentPrice:"Current Price",
        save:"Add to List",
        update:"Update Item",
        cancel:"Cancel",
        edit:"Edit",
        delete:"Delete",
        noItems:"No items found for this letter.",
        enterName:"Please enter an item name.",
        invalidQuantity:"Please enter a valid quantity.",
        invalidPrice:"Please enter a valid price.",
        confirmClear:"Are you sure you want to clear the entire list?",
        kg:"Kilogram",
        g:"Gram",
        L:"Litre",
        ml:"Millilitre",
        Pieces:"Pieces",
        Packets:"Packets",
        Dozen:"Dozen",
        Bottles:"Bottles"
    },

    as: {
        appTitle:"স্মাৰ্ট গ্ৰোচাৰী লিষ্ট",
        appSubtitle:"বজাৰৰ তালিকা প্ৰস্তুত কৰক আৰু খৰচৰ হিচাপ ৰাখক।",
        selectLetter:"আখৰ অনুসৰি সামগ্ৰী বাছনি কৰক",
        selectItems:"সামগ্ৰী বাছনি কৰক",
        customLabel:"নিজৰ সামগ্ৰী যোগ কৰক",
        customPlaceholder:"সামগ্ৰীৰ নাম লিখক",
        addCustom:"যোগ কৰক",
        myListTitle:"মোৰ বজাৰৰ তালিকা",
        emptyList:"আপোনাৰ বজাৰৰ তালিকা খালী।",
        total:"মুঠ আনুমানিক মূল্য",
        totalItems:"মুঠ সামগ্ৰী",
        purchased:"ক্ৰয় কৰা হৈছে",
        clear:"তালিকা খালী কৰক",
        print:"প্ৰিণ্ট / PDF সংৰক্ষণ",
        share:"তালিকা শ্বেয়াৰ কৰক",
        whatsapp:"WhatsApp-ত পঠিয়াওক",
        quantity:"পৰিমাণ",
        unit:"একক",
        currentPrice:"বৰ্তমানৰ মূল্য",
        save:"তালিকাত যোগ কৰক",
        update:"সংশোধন কৰক",
        cancel:"বাতিল",
        edit:"সম্পাদনা",
        delete:"মচি পেলাওক",
        noItems:"এই আখৰেৰে কোনো সামগ্ৰী পোৱা নগ'ল।",
        enterName:"অনুগ্ৰহ কৰি সামগ্ৰীৰ নাম লিখক।",
        invalidQuantity:"অনুগ্ৰহ কৰি সঠিক পৰিমাণ লিখক।",
        invalidPrice:"অনুগ্ৰহ কৰি সঠিক মূল্য লিখক।",
        confirmClear:"আপুনি সম্পূৰ্ণ তালিকাখন খালী কৰিব বিচাৰেনে?",
        kg:"কিলোগ্ৰাম",
        g:"গ্ৰাম",
        L:"লিটাৰ",
        ml:"মিলিলিটাৰ",
        Pieces:"টা",
        Packets:"পেকেট",
        Dozen:"ডজন",
        Bottles:"বটল"
    },

    hi: {
        appTitle:"स्मार्ट किराना सूची",
        appSubtitle:"खरीदारी की योजना बनाएं और खर्च पर नज़र रखें।",
        selectLetter:"अक्षर से सामान चुनें",
        selectItems:"सामान चुनें",
        customLabel:"अपना सामान जोड़ें",
        customPlaceholder:"सामान का नाम लिखें",
        addCustom:"जोड़ें",
        myListTitle:"मेरी किराना सूची",
        emptyList:"आपकी किराना सूची खाली है।",
        total:"अनुमानित कुल राशि",
        totalItems:"कुल सामान",
        purchased:"खरीदा गया",
        clear:"सूची साफ़ करें",
        print:"प्रिंट / PDF सेव करें",
        share:"किराना सूची शेयर करें",
        whatsapp:"WhatsApp पर भेजें",
        quantity:"मात्रा",
        unit:"इकाई",
        currentPrice:"वर्तमान कीमत",
        save:"सूची में जोड़ें",
        update:"अपडेट करें",
        cancel:"रद्द करें",
        edit:"बदलें",
        delete:"हटाएं",
        noItems:"इस अक्षर से कोई सामान नहीं मिला।",
        enterName:"कृपया सामान का नाम लिखें।",
        invalidQuantity:"कृपया सही मात्रा दर्ज करें।",
        invalidPrice:"कृपया सही कीमत दर्ज करें।",
        confirmClear:"क्या आप पूरी सूची साफ़ करना चाहते हैं?",
        kg:"किलोग्राम",
        g:"ग्राम",
        L:"लीटर",
        ml:"मिलीलीटर",
        Pieces:"नग",
        Packets:"पैकेट",
        Dozen:"दर्जन",
        Bottles:"बोतल"
    }
};


/* ===================== 3. ALPHABETS ===================== */

const alphabetDatabase = {
    en:"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),

    as:[
        "অ","আ","ই","ঈ","উ","ঊ","ঋ","এ","ঐ","ও","ঔ",
        "ক","খ","গ","ঘ","ঙ","চ","ছ","জ","ঝ","ঞ",
        "ট","ঠ","ড","ঢ","ণ","ত","থ","দ","ধ","ন",
        "প","ফ","ব","ভ","ম","য","ৰ","ল","ৱ","শ","ষ","স","হ"
    ],

    hi:[
        "अ","आ","इ","ई","उ","ऊ","ऋ","ए","ऐ","ओ","औ",
        "क","ख","ग","घ","ङ","च","छ","ज","झ","ञ",
        "ट","ठ","ड","ढ","ण","त","थ","द","ध","न",
        "प","फ","ब","भ","म","य","र","ल","व","श","ष","स","ह"
    ]
};


/* ===================== 4. QUANTITY PRESETS ===================== */

const unitOptions = [
    "kg","g","L","ml","Pieces","Packets","Dozen","Bottles"
];

const quantityPresets = {
    kg:[1,2,3,5,10,25],
    g:[50,100,200,250,500,750,1000],
    L:[1,2,3,5,10,20],
    ml:[50,100,200,250,500,750,1000],
    Pieces:[1,2,3,5,6,12],
    Packets:[1,2,3,5,10,20],
    Dozen:[1,2,3,5],
    Bottles:[1,2,3,5,6,12]
};


/* ===================== 5. APPLICATION STATE ===================== */

let selectedLanguage = "en";
let selectedLetter = "A";
let groceryList = [];

const STORAGE_KEY = "bidyutGroceryList";
const DATABASE_KEY = "bidyutGroceryDatabase";
const BACKUP_VERSION = 1;


/* ===================== 6. ELEMENT REFERENCES ===================== */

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

const databaseItemEn = document.getElementById("databaseItemEn");
const databaseItemAs = document.getElementById("databaseItemAs");
const databaseItemHi = document.getElementById("databaseItemHi");
const databaseItemUnit = document.getElementById("databaseItemUnit");
const saveDatabaseItemButton = document.getElementById("saveDatabaseItem");
const personalDatabaseList = document.getElementById("personalDatabaseList");

const exportBackupButton = document.getElementById("exportBackup");
const importBackupButton = document.getElementById("importBackup");
const backupFileInput = document.getElementById("backupFileInput");
const restoreModeSelect = document.getElementById("restoreMode");


/* ===================== 7. HELPERS ===================== */

function t(key) {
    return translations[selectedLanguage]?.[key]
        || translations.en[key]
        || key;
}

function getItemName(item) {
    if (item.names) {
        return item.names[selectedLanguage] || item.names.en || "";
    }
    return item.name || "";
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&":"&amp;",
        "<":"&lt;",
        ">":"&gt;",
        '"':"&quot;",
        "'":"&#039;"
    })[char]);
}

function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
        style:"currency",
        currency:"INR",
        maximumFractionDigits:2
    }).format(Number(value) || 0);
}

function generateId() {
    return "grocery_" + Date.now() + "_" +
        Math.random().toString(36).slice(2,8);
}

function normalizeName(value) {
    return String(value || "").trim().toLocaleLowerCase();
}

function getDefaultNames(item) {
    if (item.names) {
        return {
            en: item.names.en || "",
            as: item.names.as || "",
            hi: item.names.hi || ""
        };
    }

    return {
        en: item.name || "",
        as: "",
        hi: ""
    };
}


/* ===================== 8. STORAGE ===================== */

function saveData() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(groceryList));
    } catch (error) {
        console.error("Grocery list storage error:", error);
        alert("Unable to save your grocery list in this browser.");
    }
}

function saveDatabase() {
    try {
        localStorage.setItem(DATABASE_KEY, JSON.stringify(personalDatabase));
        return true;
    } catch (error) {
        console.error("Database storage error:", error);
        alert("Unable to save your personal database in this browser.");
        return false;
    }
}

function loadData() {
    try {
        const savedList = localStorage.getItem(STORAGE_KEY);
        const parsedList = savedList ? JSON.parse(savedList) : [];

        groceryList = Array.isArray(parsedList)
            ? parsedList.map(item => ({
                ...item,
                id: item.id || generateId(),
                quantity: Number(item.quantity) || 1,
                unit: item.unit || "kg",
                currentPrice: Number(item.currentPrice) || 0,
                purchased: Boolean(item.purchased)
            }))
            : [];

    } catch (error) {
        console.error("Grocery list loading error:", error);
        groceryList = [];
    }

    try {
        const savedDatabase = localStorage.getItem(DATABASE_KEY);
        const parsedDatabase = savedDatabase ? JSON.parse(savedDatabase) : [];

        personalDatabase = Array.isArray(parsedDatabase)
            ? parsedDatabase.map(item => ({
                id: item.id || generateId(),
                names: getDefaultNames(item),
                defaultUnit: item.defaultUnit || "kg",
                isCustom: true
            })).filter(item => item.names.en.trim())
            : [];

    } catch (error) {
        console.error("Personal database loading error:", error);
        personalDatabase = [];
    }

    rebuildGroceryDatabase();
}

function rebuildGroceryDatabase() {
    groceryDatabase = [
        ...builtInGroceryDatabase,
        ...personalDatabase
    ];
}


/* ===================== 9. PAGE LANGUAGE ===================== */

function updatePageLanguage() {
    const pageText = {
        appTitle:"appTitle",
        appSubtitle:"appSubtitle",
        listHeading:"myListTitle",
        clearList:"clear",
        printList:"print",
        shareList:"share",
        whatsappList:"whatsapp"
    };

    Object.entries(pageText).forEach(([id,key]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = t(key);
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
    renderPersonalDatabase();
}


/* ===================== 10. ALPHABET ===================== */

function renderAlphabet() {
    if (!alphabetContainer) return;

    alphabetContainer.innerHTML = "";

    const letters = alphabetDatabase[selectedLanguage];

    letters.forEach(letter => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "letter-button";
        button.textContent = letter;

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


/* ===================== 11. GROCERY ITEMS ===================== */

function renderGroceryItems() {
    if (!groceryItemsContainer) return;

    groceryItemsContainer.innerHTML = "";

    const items = groceryDatabase.filter(item =>
        getItemName(item).startsWith(selectedLetter)
    );

    if (!items.length) {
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


/* ===================== 12. PERSONAL DATABASE ===================== */

function saveNewDatabaseItem() {
    if (!databaseItemEn || !databaseItemUnit) return;

    const en = databaseItemEn.value.trim();
    const as = databaseItemAs?.value.trim() || "";
    const hi = databaseItemHi?.value.trim() || "";
    const defaultUnit = databaseItemUnit.value || "kg";

    if (!en) {
        alert("Please enter the English item name.");
        databaseItemEn.focus();
        return;
    }

    const duplicate = groceryDatabase.some(item =>
        normalizeName(item.names?.en || item.name) === normalizeName(en)
    );

    if (duplicate) {
        alert("This item is already available in your grocery database.");
        return;
    }

    const newItem = {
        id: generateId(),
        names: {en, as, hi},
        defaultUnit,
        isCustom: true
    };

    personalDatabase.push(newItem);

    if (!saveDatabase()) {
        personalDatabase.pop();
        return;
    }

    rebuildGroceryDatabase();

    databaseItemEn.value = "";
    if (databaseItemAs) databaseItemAs.value = "";
    if (databaseItemHi) databaseItemHi.value = "";
    databaseItemUnit.value = "kg";

    selectedLetter = getItemName(newItem).charAt(0);

    renderAlphabet();
    renderGroceryItems();
    renderPersonalDatabase();

    alert("Item saved to your personal grocery database.");
}

if (saveDatabaseItemButton) {
    saveDatabaseItemButton.addEventListener("click", saveNewDatabaseItem);
}


/* ===================== 13. SHOW PERSONAL DATABASE ===================== */

function renderPersonalDatabase() {
    if (!personalDatabaseList) return;

    personalDatabaseList.innerHTML = "";

    if (!personalDatabase.length) {
        personalDatabaseList.innerHTML =
            '<p class="empty-list">No personal items saved yet.</p>';
        return;
    }

    const heading = document.createElement("h3");
    heading.textContent = "Saved Personal Items";
    personalDatabaseList.appendChild(heading);

    personalDatabase.forEach(item => {
        const row = document.createElement("div");
        row.className = "personal-database-item";

        const names = item.names || {};

        const details = document.createElement("div");
        details.className = "personal-database-details";

        const name = document.createElement("strong");
        name.textContent = names[selectedLanguage] || names.en || "";

        const translationsText = document.createElement("small");
        translationsText.textContent =
            [names.en, names.as, names.hi].filter(Boolean).join(" • ");

        const unit = document.createElement("small");
        unit.textContent = "Default unit: " + item.defaultUnit;

        details.append(name, translationsText, unit);

        const actions = document.createElement("div");
        actions.className = "personal-database-actions";

        const useButton = document.createElement("button");
        useButton.type = "button";
        useButton.textContent = "Add to List";
        useButton.addEventListener("click", () => openItemForm(item));

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
            if (!confirm("Delete this item from your personal database?")) {
                return;
            }

            personalDatabase = personalDatabase.filter(
                entry => entry.id !== item.id
            );

            if (saveDatabase()) {
                rebuildGroceryDatabase();
                renderPersonalDatabase();
                renderGroceryItems();
            }
        });

        actions.append(useButton, deleteButton);
        row.append(details, actions);
        personalDatabaseList.appendChild(row);
    });
}


/* ===================== 14. ITEM POPUP ===================== */

function openItemForm(databaseItem = null, existingItem = null) {
    const isEditing = Boolean(existingItem?.id);

    const itemName = existingItem
        ? getItemName(existingItem)
        : databaseItem
            ? getItemName(databaseItem)
            : "";

    const currentUnit =
        existingItem?.unit ||
        databaseItem?.defaultUnit ||
        "kg";

    document.getElementById("groceryItemModal")?.remove();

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
                value="${existingItem?.quantity ??
                    (currentUnit === "g" || currentUnit === "ml" ? 500 : 1)}"
            >

            <label>${escapeHTML(t("unit"))}</label>

            <div class="unit-options" id="unitChoices">
                ${unitOptions.map(unit => `
                    <button
                        type="button"
                        class="unit-choice ${unit === currentUnit ? "active" : ""}"
                        data-unit="${unit}"
                    >${escapeHTML(unit)}</button>
                `).join("")}
            </div>

            <label>${escapeHTML(t("quantity"))}</label>

            <div class="quantity-presets" id="quantityPresets"></div>

            <label>${escapeHTML(t("currentPrice"))}</label>

            <input
                type="number"
                id="currentPrice"
                min="0"
                step="0.01"
                placeholder="Enter price"
                value="${existingItem?.currentPrice ?? ""}"
            >

            <div class="modal-actions">

                <button type="button" id="saveGroceryItem">
                    ${escapeHTML(isEditing ? t("update") : t("save"))}
                </button>

                <button type="button" id="cancelGroceryItem">
                    ${escapeHTML(t("cancel"))}
                </button>

            </div>

        </div>
    `;

    document.body.appendChild(modal);

    const quantityInput = modal.querySelector("#itemQuantity");
    const priceInput = modal.querySelector("#currentPrice");
    const presetsContainer = modal.querySelector("#quantityPresets");
    const unitButtons = modal.querySelectorAll(".unit-choice");

    let selectedUnit = currentUnit;

    function renderPresets() {
        presetsContainer.innerHTML = "";

        const presets = quantityPresets[selectedUnit] || [1,2,3,5];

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

                presetsContainer.querySelectorAll("button")
                    .forEach(btn => btn.classList.remove("active"));

                button.classList.add("active");
            });

            presetsContainer.appendChild(button);
        });
    }

    unitButtons.forEach(button => {
        button.addEventListener("click", () => {
            selectedUnit = button.dataset.unit;

            unitButtons.forEach(btn => {
                btn.classList.toggle(
                    "active",
                    btn.dataset.unit === selectedUnit
                );
            });

            quantityInput.value =
                selectedUnit === "g" || selectedUnit === "ml" ? 500 : 1;

            renderPresets();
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

    renderPresets();

    modal.querySelector("#cancelGroceryItem")
        .addEventListener("click", () => modal.remove());

    modal.querySelector("#saveGroceryItem")
        .addEventListener("click", () => {
            const quantity = Number(quantityInput.value);
            const priceText = priceInput.value.trim();
            const currentPrice = Number(priceText);

            if (!Number.isFinite(quantity) || quantity <= 0) {
                alert(t("invalidQuantity"));
                quantityInput.focus();
                return;
            }

            if (
                priceText === "" ||
                !Number.isFinite(currentPrice) ||
                currentPrice < 0
            ) {
                alert(t("invalidPrice"));
                priceInput.focus();
                return;
            }

            if (isEditing) {
                const index = groceryList.findIndex(
                    item => item.id === existingItem.id
                );

                if (index !== -1) {
                    groceryList[index] = {
                        ...groceryList[index],
                        quantity,
                        unit: selectedUnit,
                        currentPrice
                    };
                }
            } else {
                groceryList.push({
                    id: generateId(),
                    databaseId: databaseItem?.id || null,
                    names: databaseItem?.names || null,
                    name: databaseItem ? null : itemName,
                    quantity,
                    unit: selectedUnit,
                    currentPrice,
                    purchased: false
                });
            }

            saveData();
            renderGroceryList();
            modal.remove();
        });
}


/* ===================== 15. QUICK CUSTOM ITEM ===================== */

function addCustomItem() {
    if (!customItemInput) return;

    const name = customItemInput.value.trim();

    if (!name) {
        alert(t("enterName"));
        customItemInput.focus();
        return;
    }

    customItemInput.value = "";

    openItemForm(null, {
        name,
        names: null,
        unit: "kg",
        quantity: 1,
        currentPrice: ""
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


/* ===================== 16. PRICE CALCULATIONS ===================== */

function getPriceMultiplier(unit) {
    return (unit === "g" || unit === "ml") ? 0.001 : 1;
}

function calculateItemTotal(item) {
    return (
        Number(item.quantity) *
        Number(item.currentPrice) *
        getPriceMultiplier(item.unit)
    );
}


/* ===================== 17. RENDER SHOPPING LIST ===================== */

function renderGroceryList() {
    if (!groceryListContainer) return;

    groceryListContainer.innerHTML = "";

    if (!groceryList.length) {
        groceryListContainer.innerHTML =
            `<p class="empty-list">${escapeHTML(t("emptyList"))}</p>`;
    }

    groceryList.forEach(item => {
        const row = document.createElement("div");
        row.className = "grocery-list-item";

        const name = getItemName(item);
        const total = calculateItemTotal(item);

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
                    ${escapeHTML(item.quantity)} ${escapeHTML(item.unit)}
                    × ${formatCurrency(item.currentPrice)}
                </div>

                <div class="grocery-item-total">
                    ${formatCurrency(total)}
                </div>

            </div>

            <div class="grocery-item-actions">

                <button
                    type="button"
                    class="edit-item"
                    data-id="${escapeHTML(item.id)}"
                >✏️ ${escapeHTML(t("edit"))}</button>

                <button
                    type="button"
                    class="delete-item"
                    data-id="${escapeHTML(item.id)}"
                >🗑️ ${escapeHTML(t("delete"))}</button>

            </div>
        `;

        groceryListContainer.appendChild(row);
    });

    attachListEvents();
    updateTotals();
}


/* ===================== 18. LIST EVENTS ===================== */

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

                if (item) openItemForm(null, item);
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


/* ===================== 19. TOTALS ===================== */

function updateTotals() {
    const total = groceryList.reduce(
        (sum,item) => sum + calculateItemTotal(item),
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


/* ===================== 20. CLEAR LIST ===================== */

if (clearListButton) {
    clearListButton.addEventListener("click", () => {
        if (!groceryList.length) return;

        if (confirm(t("confirmClear"))) {
            groceryList = [];
            saveData();
            renderGroceryList();
        }
    });
}


/* ===================== 21. SHARE TEXT ===================== */

function generateShareText() {
    const lines = [];

    lines.push(t("myListTitle"));
    lines.push("------------------------");

    groceryList.forEach((item,index) => {
        lines.push(
            `${index + 1}. ${item.purchased ? "✓ " : ""}${getItemName(item)}`
        );

        lines.push(
            `   ${item.quantity} ${item.unit} | ${formatCurrency(calculateItemTotal(item))}`
        );
    });

    const total = groceryList.reduce(
        (sum,item) => sum + calculateItemTotal(item),
        0
    );

    lines.push("------------------------");
    lines.push(`${t("total")}: ${formatCurrency(total)}`);
    lines.push("");
    lines.push("BIDYUTSCREATIONS");

    return lines.join("\n");
}


/* ===================== 22. MOBILE SHARE ===================== */

if (shareButton) {
    shareButton.addEventListener("click", async () => {
        if (!groceryList.length) {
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
                    console.error("Share error:", error);
                }
            }
        } else {
            try {
                await navigator.clipboard.writeText(shareText);
                alert("List copied. You can paste it anywhere.");
            } catch (error) {
                window.prompt("Copy your grocery list:", shareText);
            }
        }
    });
}


/* ===================== 23. WHATSAPP ===================== */

if (whatsappButton) {
    whatsappButton.addEventListener("click", () => {
        if (!groceryList.length) {
            alert(t("emptyList"));
            return;
        }

        const text = encodeURIComponent(generateShareText());

        window.open(
            "https://wa.me/?text=" + text,
            "_blank",
            "noopener,noreferrer"
        );
    });
}


/* ===================== 24. PRINT / PDF ===================== */

if (printButton) {
    printButton.addEventListener("click", () => {
        if (!groceryList.length) {
            alert(t("emptyList"));
            return;
        }

        window.print();
    });
}


/* ===================== 25. BACKUP EXPORT ===================== */

function exportBackup() {
    const backup = {
        app: "BIDYUTSCREATIONS Smart Grocery List",
        backupVersion: BACKUP_VERSION,
        exportedAt: new Date().toISOString(),
        personalDatabase,
        groceryList
    };

    const json = JSON.stringify(backup, null, 2);
    const blob = new Blob([json], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    const date = new Date().toISOString().slice(0,10);

    link.href = url;
    link.download = `bidyut-grocery-backup-${date}.json`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

if (exportBackupButton) {
    exportBackupButton.addEventListener("click", exportBackup);
}


/* ===================== 26. BACKUP VALIDATION ===================== */

function validateBackup(data) {
    if (!data || typeof data !== "object") {
        throw new Error("Invalid backup file.");
    }

    if (!Array.isArray(data.personalDatabase)) {
        throw new Error("The backup does not contain a valid personal database.");
    }

    if (!Array.isArray(data.groceryList)) {
        throw new Error("The backup does not contain a valid grocery list.");
    }

    const validDatabase = data.personalDatabase.every(item =>
        item &&
        typeof item === "object" &&
        item.names &&
        typeof item.names === "object" &&
        typeof item.names.en === "string" &&
        item.names.en.trim()
    );

    if (!validDatabase) {
        throw new Error("The backup contains an invalid database item.");
    }

    const validList = data.groceryList.every(item =>
        item &&
        typeof item === "object" &&
        typeof item.quantity !== "undefined" &&
        typeof item.currentPrice !== "undefined"
    );

    if (!validList) {
        throw new Error("The backup contains an invalid shopping-list item.");
    }

    return true;
}


/* ===================== 27. BACKUP RESTORE ===================== */

function mergeDatabaseItems(existing, imported) {
    const result = [...existing];

    imported.forEach(item => {
        const importedName = normalizeName(item.names.en);

        const alreadyExists = result.some(existingItem =>
            normalizeName(existingItem.names?.en) === importedName
        );

        if (!alreadyExists) {
            result.push({
                id: item.id || generateId(),
                names: {
                    en: item.names.en || "",
                    as: item.names.as || "",
                    hi: item.names.hi || ""
                },
                defaultUnit: item.defaultUnit || "kg",
                isCustom: true
            });
        }
    });

    return result;
}

function mergeGroceryItems(existing, imported) {
    const result = [...existing];
    const existingIds = new Set(result.map(item => item.id));

    imported.forEach(item => {
        // Skip an item already present in the current list.
        if (item.id && existingIds.has(item.id)) {
            return;
        }

        const copy = {
            ...item,
            id: item.id || generateId()
        };

        result.push(copy);
        existingIds.add(copy.id);
    });

    return result;
}

async function restoreBackupFile(file) {
    if (!file) return;

    try {
        const text = await file.text();
        const backup = JSON.parse(text);

        validateBackup(backup);

        const mode = restoreModeSelect?.value || "merge";

        if (mode === "replace") {
            const confirmed = confirm(
                "Replace mode will replace your current personal database and grocery list with the backup. Continue?"
            );

            if (!confirmed) return;

            personalDatabase = backup.personalDatabase.map(item => ({
                id: item.id || generateId(),
                names: {
                    en: item.names.en || "",
                    as: item.names.as || "",
                    hi: item.names.hi || ""
                },
                defaultUnit: item.defaultUnit || "kg",
                isCustom: true
            }));

            groceryList = backup.groceryList.map(item => ({
                ...item,
                id: generateId(),
                quantity: Number(item.quantity) || 1,
                unit: item.unit || "kg",
                currentPrice: Number(item.currentPrice) || 0,
                purchased: Boolean(item.purchased)
            }));

        } else {
            personalDatabase = mergeDatabaseItems(
                personalDatabase,
                backup.personalDatabase
            );

            groceryList = mergeGroceryItems(
                groceryList,
                backup.groceryList
            );
        }

        const databaseSaved = saveDatabase();

        if (!databaseSaved) {
            alert("The personal database could not be saved. Restore was stopped.");
            return;
        }

        saveData();
        rebuildGroceryDatabase();

        renderAlphabet();
        renderGroceryItems();
        renderGroceryList();
        renderPersonalDatabase();

        alert(
            mode === "replace"
                ? "Backup restored. Your previous personal data was replaced."
                : "Backup restored and merged with your existing data."
        );

    } catch (error) {
        console.error("Backup restore error:", error);
        alert("Unable to restore backup: " + error.message);
    } finally {
        if (backupFileInput) backupFileInput.value = "";
    }
}

if (importBackupButton && backupFileInput) {
    importBackupButton.addEventListener("click", () => {
        backupFileInput.click();
    });

    backupFileInput.addEventListener("change", event => {
        const file = event.target.files?.[0];

        if (file) {
            restoreBackupFile(file);
        }
    });
}


/* ===================== 28. LANGUAGE SELECTOR ===================== */

if (languageSelect) {
    languageSelect.addEventListener("change", function() {
        selectedLanguage = translations[this.value]
            ? this.value
            : "en";

        selectedLetter = alphabetDatabase[selectedLanguage][0];

        updatePageLanguage();
    });
}


/* ===================== 29. INITIALIZE ===================== */

function initializeApp() {
    loadData();

    if (languageSelect) {
        selectedLanguage = translations[languageSelect.value]
            ? languageSelect.value
            : "en";
    }

    selectedLetter = alphabetDatabase[selectedLanguage][0];

    updatePageLanguage();
}

initializeApp();


/* ============================================================
   END OF APP.JS
   BIDYUTSCREATIONS
============================================================ */
