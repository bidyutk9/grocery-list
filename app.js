
/* ============================================================
   SMART GROCERY LIST & PRICE TRACKER
   BIDYUTSCREATIONS
   English | Assamese | Hindi
   Voice Input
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

const groceryDatabase = [...builtInGroceryDatabase];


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

/* ===================== SUGGESTED GROCERY PRICES ===================== */

// Approximate reference prices in INR.
// kg = price per kilogram
// L = price per litre
// each = price per piece / packet / bottle

const suggestedPriceRates = {
    atta:          { kg: 52 },
    "arhar-dal":   { kg: 180 },
    apple:         { kg: 160 },
    banana:        { kg: 60 },
    besan:         { kg: 100 },
    beans:         { kg: 80 },
    bread:         { each: 40 },
    butter:        { kg: 630 },
    cabbage:       { kg: 40 },
    carrot:        { kg: 60 },
    cauliflower:   { kg: 50 },
    "chana-dal":   { kg: 110 },
    chilli:        { kg: 80 },
    coconut:       { each: 40 },
    curd:          { kg: 90 },
    dates:         { kg: 220 },
    detergent:     { kg: 160 },
    egg:           { each: 8 },
    fish:          { kg: 250 },
    flour:         { kg: 45 },
    garlic:        { kg: 200 },
    ginger:        { kg: 100 },
    ghee:          { kg: 720, L: 750 },
    "green-peas":  { kg: 80 },
    honey:         { kg: 350 },
    "idli-rice":   { kg: 60 },
    jaggery:       { kg: 80 },
    "kidney-beans":{ kg: 140 },
    lemon:         { kg: 100 },
    lentils:       { kg: 100 },
    milk:          { kg: 62, L: 62 },
    "moong-dal":   { kg: 130 },
    "mustard-oil": { kg: 221, L: 242 },
    noodles:       { each: 15 },
    namkeen:       { kg: 180 },
    onion:         { kg: 60 },
    orange:        { kg: 80 },
    oil:           { kg: 190, L: 190 },
    potato:        { kg: 25 },
    paneer:        { kg: 400 },
    papaya:        { kg: 40 },
    peas:          { kg: 80 },
    peanuts:       { kg: 140 },
    poha:          { kg: 80 },
    rice:          { kg: 42 },
    rajma:         { kg: 140 },
    salt:          { kg: 30 },
    sugar:         { kg: 65 },
    semolina:      { kg: 55 },
    spinach:       { kg: 40 },
    soybean:       { kg: 120 },
    soap:          { each: 35 },
    shampoo:       { each: 180 },
    tea:           { kg: 300 },
    tomato:        { kg: 40 },
    turmeric:      { kg: 400 },
    "toor-dal":    { kg: 180 },
    vermicelli:    { kg: 80 },
    wheat:         { kg: 40 },
    "water-bottle":{ each: 20 },
    yogurt:        { kg: 100 }
};

/* ===================== ASSAM PRICE REFERENCE ===================== */

let priceReferenceData = null;

async function loadPriceReference() {
    try {
        const response = await fetch("./prices.json", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Price file could not be loaded.");
        }

        const data = await response.json();

        if (!data.prices || typeof data.prices !== "object") {
            throw new Error("Invalid price file format.");
        }

        Object.entries(data.prices).forEach(([itemId, rates]) => {
            if (!rates || typeof rates !== "object") return;

            const validRates = {};

            Object.entries(rates).forEach(([unit, value]) => {
                const price = Number(value);

                if (
                    ["kg", "L", "each"].includes(unit) &&
                    Number.isFinite(price) &&
                    price > 0
                ) {
                    validRates[unit] = price;
                }
            });

            if (Object.keys(validRates).length) {
                suggestedPriceRates[itemId] = {
                    ...(suggestedPriceRates[itemId] || {}),
                    ...validRates
                };
            }
        });

        priceReferenceData = data;

        console.log("Assam price reference loaded:", data);

    } catch (error) {
        console.warn(
            "Using built-in grocery price estimates:",
            error
        );
    }
}

function calculateSuggestedPrice(itemId, quantity, unit) {
    const rates = suggestedPriceRates[itemId];

    if (!rates) return null;

    let rate;
    let multiplier;

    if (unit === "kg") {
        rate = rates.kg;
        multiplier = quantity;
    } else if (unit === "g") {
        rate = rates.kg;
        multiplier = quantity / 1000;
    } else if (unit === "L") {
        rate = rates.L ?? rates.kg;
        multiplier = quantity;
    } else if (unit === "ml") {
        rate = rates.L ?? rates.kg;
        multiplier = quantity / 1000;
    } else {
        rate = rates.each;
        multiplier = unit === "Dozen"
            ? quantity * 12
            : quantity;
    }

    if (rate === undefined) return null;

    return Math.round(rate * multiplier * 100) / 100;
}
/* ===================== PRICE REFERENCE DISPLAY ===================== */

function updatePriceReferenceDisplay() {
    const priceText = document.getElementById("priceReferenceText");
    const updatedText = document.getElementById("priceReferenceUpdated");

    if (!priceText || !updatedText) return;

    if (priceReferenceData) {
        priceText.textContent =
            priceReferenceData.source || "Assam local market reference prices";

        if (priceReferenceData.lastUpdated) {
            updatedText.textContent =
                "Last updated: " + priceReferenceData.lastUpdated;
        } else {
            updatedText.textContent =
                "Reference date: Not yet provided";
        }
    } else {
        priceText.textContent =
            "Using built-in approximate price estimates.";

        updatedText.textContent =
            "Assam price reference file could not be loaded.";
    }
}

/* ===================== REFRESH PRICE REFERENCE ===================== */

async function refreshPriceReference() {
    const button = document.getElementById("refreshPricesButton");

    if (button) {
        button.disabled = true;
        button.textContent = "Refreshing...";
    }

    await loadPriceReference();
    updatePriceReferenceDisplay();

    if (button) {
        button.disabled = false;
        button.textContent = "Refresh Prices";
    }
}

const refreshPricesButton =
    document.getElementById("refreshPricesButton");

if (refreshPricesButton) {
    refreshPricesButton.addEventListener("click", refreshPriceReference);
}

/* ===================== 5. APPLICATION STATE ===================== */

let selectedLanguage = "en";
let selectedLetter = "A";
let groceryList = [];

const STORAGE_KEY = "bidyutGroceryList";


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

const voiceInputButton = document.getElementById("voiceInput");
const voiceStatus = document.getElementById("voiceStatus");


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

    const priceLabels = {
        en: {
            suggested: "Suggested price for selected quantity",
            price: "Your price for selected quantity",
            hint: "Approximate reference price. You can adjust it.",
            increase: "+ ₹1",
            decrease: "− ₹1",
            noSuggestion: "No suggested price available. Enter your price."
        },
        as: {
            suggested: "নিৰ্বাচিত পৰিমাণৰ আনুমানিক মূল্য",
            price: "নিৰ্বাচিত পৰিমাণৰ আপোনাৰ মূল্য",
            hint: "আনুমানিক মূল্য। আপুনি সলনি কৰিব পাৰে।",
            increase: "+ ₹1",
            decrease: "− ₹1",
            noSuggestion: "আনুমানিক মূল্য নাই। নিজৰ মূল্য লিখক।"
        },
        hi: {
            suggested: "चुनी गई मात्रा का अनुमानित मूल्य",
            price: "चुनी गई मात्रा की आपकी कीमत",
            hint: "यह अनुमानित कीमत है। आप इसे बदल सकते हैं।",
            increase: "+ ₹1",
            decrease: "− ₹1",
            noSuggestion: "अनुमानित कीमत उपलब्ध नहीं है। अपनी कीमत दर्ज करें।"
        }
    };

    const labels = priceLabels[selectedLanguage] || priceLabels.en;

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

            <div class="suggested-price-box">
                <label>${escapeHTML(labels.suggested)}</label>
                <div id="suggestedPriceDisplay">—</div>
                <small id="suggestedPriceHint">
                    ${escapeHTML(labels.hint)}
                </small>
            </div>

            <label>${escapeHTML(labels.price)}</label>

            <div class="price-adjustment">
                <button type="button" id="decreasePrice">
                    ${escapeHTML(labels.decrease)}
                </button>

                <input
                    type="number"
                    id="currentPrice"
                    min="0"
                    step="0.01"
                    placeholder="Enter price"
                >

                <button type="button" id="increasePrice">
                    ${escapeHTML(labels.increase)}
                </button>
            </div>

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
    const suggestedDisplay = modal.querySelector("#suggestedPriceDisplay");
    const suggestedHint = modal.querySelector("#suggestedPriceHint");

    let selectedUnit = currentUnit;
    let priceManuallyChanged = Boolean(existingItem);

    function getMultiplier(unit) {
        if (unit === "g" || unit === "ml") return 0.001;
        if (unit === "Dozen") return 12;
        return 1;
    }

    function getSuggestedTotal() {
        const quantity = Number(quantityInput.value);

        if (!Number.isFinite(quantity) || quantity <= 0) {
            return null;
        }

        if (!databaseItem?.id) return null;

        return calculateSuggestedPrice(
            databaseItem.id,
            quantity,
            selectedUnit
        );
    }

    function getExistingTotal() {
        if (!existingItem) return null;

        return Number(existingItem.currentPrice) *
            Number(quantityInput.value) *
            getMultiplier(selectedUnit);
    }

    function updateSuggestedPrice() {
        const suggested = getSuggestedTotal();

        if (suggested === null) {
            suggestedDisplay.textContent = "—";
            suggestedHint.textContent = labels.noSuggestion;
            return;
        }

        suggestedDisplay.textContent = formatCurrency(suggested);

        const rates = suggestedPriceRates[databaseItem.id];
        let unitRate;

        if (selectedUnit === "kg" || selectedUnit === "g") {
            unitRate = rates?.kg;
        } else if (selectedUnit === "L" || selectedUnit === "ml") {
            unitRate = rates?.L ?? rates?.kg;
        } else {
            unitRate = rates?.each;
        }

        suggestedHint.textContent =
            labels.hint + (unitRate !== undefined
                ? ` Reference rate: ${formatCurrency(unitRate)} / ${selectedUnit === "g" ? "kg" : selectedUnit === "ml" ? "L" : selectedUnit === "Dozen" ? "piece" : selectedUnit}.`
                : "");
    }

    function updatePriceFromSuggestion() {
        if (priceManuallyChanged) return;

        const suggested = getSuggestedTotal();

        if (suggested !== null) {
            priceInput.value = suggested.toFixed(2);
        } else if (existingItem) {
            const total = getExistingTotal();
            priceInput.value = total !== null ? total.toFixed(2) : "";
        } else {
            priceInput.value = "";
        }
    }

    function refreshPrice() {
        updateSuggestedPrice();
        updatePriceFromSuggestion();
    }

    function renderPresets() {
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

                presetsContainer.querySelectorAll("button")
                    .forEach(btn => btn.classList.remove("active"));

                button.classList.add("active");

                refreshPrice();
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

            priceManuallyChanged = false;

            renderPresets();
            refreshPrice();
        });
    });

    quantityInput.addEventListener("input", () => {
        presetsContainer.querySelectorAll("button").forEach(button => {
            button.classList.toggle(
                "active",
                Number(button.textContent) === Number(quantityInput.value)
            );
        });

        refreshPrice();
    });

    priceInput.addEventListener("input", () => {
        priceManuallyChanged = true;
    });

    modal.querySelector("#increasePrice").addEventListener("click", () => {
        const current = Number(priceInput.value) || 0;
        priceInput.value = (current + 1).toFixed(2);
        priceManuallyChanged = true;
    });

    modal.querySelector("#decreasePrice").addEventListener("click", () => {
        const current = Number(priceInput.value) || 0;
        priceInput.value = Math.max(0, current - 1).toFixed(2);
        priceManuallyChanged = true;
    });

    renderPresets();

    if (existingItem) {
        const total = getExistingTotal();
        priceInput.value = total !== null ? total.toFixed(2) : "";
    } else {
        refreshPrice();
    }

    modal.querySelector("#cancelGroceryItem")
        .addEventListener("click", () => modal.remove());

    modal.querySelector("#saveGroceryItem")
        .addEventListener("click", () => {
            const quantity = Number(quantityInput.value);
            const priceText = priceInput.value.trim();
            const totalPrice = Number(priceText);

            if (!Number.isFinite(quantity) || quantity <= 0) {
                alert(t("invalidQuantity"));
                quantityInput.focus();
                return;
            }

            if (
                priceText === "" ||
                !Number.isFinite(totalPrice) ||
                totalPrice < 0
            ) {
                alert(t("invalidPrice"));
                priceInput.focus();
                return;
            }

            const multiplier = getMultiplier(selectedUnit);

            // Store the price per kg, litre or piece.
            // The input itself represents the total for selected quantity.
            const unitPrice = totalPrice / (quantity * multiplier);

            if (isEditing) {
                const index = groceryList.findIndex(
                    item => item.id === existingItem.id
                );

                if (index !== -1) {
                    groceryList[index] = {
                        ...groceryList[index],
                        quantity,
                        unit: selectedUnit,
                        currentPrice: unitPrice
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
                    currentPrice: unitPrice,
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


/* ===================== 16. VOICE INPUT ===================== */

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

let speechRecognition = null;
let isListening = false;

const speechLanguages = {
    en: "en-IN",
    as: "as-IN",
    hi: "hi-IN"
};

function setVoiceStatus(message) {
    if (voiceStatus) {
        voiceStatus.textContent = message;
    }
}

function startVoiceInput() {
    if (!SpeechRecognition) {
        setVoiceStatus(
            "Voice input is not supported in this browser. Please use Google Chrome."
        );
        return;
    }

    if (isListening && speechRecognition) {
        speechRecognition.stop();
        return;
    }

    speechRecognition = new SpeechRecognition();
    speechRecognition.lang = speechLanguages[selectedLanguage] || "en-IN";
    speechRecognition.continuous = false;
    speechRecognition.interimResults = false;
    speechRecognition.maxAlternatives = 1;

    speechRecognition.onstart = () => {
        isListening = true;
        if (voiceInputButton) {
            voiceInputButton.classList.add("listening");
            voiceInputButton.textContent = "🔴 Listening...";
        }
        setVoiceStatus("Listening... Please speak the grocery item.");
    };

    speechRecognition.onresult = event => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim();

        if (transcript && customItemInput) {
            customItemInput.value = transcript;
            customItemInput.focus();
            setVoiceStatus("Recognised: " + transcript + ". Press Add to List.");
        } else {
            setVoiceStatus("Sorry, no item was recognised. Please try again.");
        }
    };

    speechRecognition.onerror = event => {
        const messages = {
            "not-allowed": "Microphone permission was denied. Please allow microphone access.",
            "service-not-allowed": "Speech recognition service is unavailable.",
            "no-speech": "No speech detected. Please try again.",
            "audio-capture": "No microphone was detected.",
            "network": "A network error occurred during voice recognition."
        };

        setVoiceStatus(
            messages[event.error] || "Voice input failed. Please try again."
        );
    };

    speechRecognition.onend = () => {
        isListening = false;
        if (voiceInputButton) {
            voiceInputButton.classList.remove("listening");
            voiceInputButton.textContent = "🎤 Voice";
        }
    };

    try {
        speechRecognition.start();
    } catch (error) {
        isListening = false;
        setVoiceStatus("Unable to start voice input. Please try again.");
        console.error("Voice recognition error:", error);
    }
}

if (voiceInputButton) {
    voiceInputButton.addEventListener("click", startVoiceInput);
}


/* ===================== 17. PRICE CALCULATIONS ===================== */

function getPriceMultiplier(unit) {
    if (unit === "g" || unit === "ml") return 0.001;
    if (unit === "Dozen") return 12;
    return 1;
}

function calculateItemTotal(item) {
    return (
        Number(item.quantity) *
        Number(item.currentPrice) *
        getPriceMultiplier(item.unit)
    );
}


/* ===================== 18. RENDER SHOPPING LIST ===================== */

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


/* ===================== 19. LIST EVENTS ===================== */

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


/* ===================== 20. TOTALS ===================== */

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


/* ===================== 21. CLEAR LIST ===================== */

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


/* ===================== 22. SHARE TEXT ===================== */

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


/* ===================== 23. MOBILE SHARE ===================== */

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


/* ===================== 24. WHATSAPP ===================== */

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


/* ===================== 25. PRINT / PDF ===================== */

if (printButton) {
    printButton.addEventListener("click", () => {
        if (!groceryList.length) {
            alert(t("emptyList"));
            return;
        }

        window.print();
    });
}


/* ===================== 26. LANGUAGE SELECTOR ===================== */

if (languageSelect) {
    languageSelect.addEventListener("change", function() {
        selectedLanguage = translations[this.value]
            ? this.value
            : "en";

        selectedLetter = alphabetDatabase[selectedLanguage][0];

        updatePageLanguage();
    });
}


/* ===================== 27. INITIALIZE ===================== */


async function initializeApp() {
    loadData();

    if (languageSelect) {
        selectedLanguage = translations[languageSelect.value]
            ? languageSelect.value
            : "en";
    }

    selectedLetter = alphabetDatabase[selectedLanguage][0];

    // Load Assam reference prices before displaying the app.
    await loadPriceReference();

updatePriceReferenceDisplay();

updatePageLanguage();
}

initializeApp();



/* ============================================================
   END OF APP.JS
   BIDYUTSCREATIONS
============================================================ */
