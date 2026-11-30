/* =========================================================
   SMART GROCERY LIST & PRICE TRACKER
   BIDYUTSCREATIONS
   Languages: English, Assamese, Hindi
   ========================================================= */


/* ---------------------------------------------------------
   1. GROCERY DATABASE
   Each item contains English, Assamese and Hindi names.
   --------------------------------------------------------- */

const groceryDatabase = [
    { id: "atta", names: ["Atta", "আটা", "आटा"] },
    { id: "arhar-dal", names: ["Arhar Dal", "অৰহৰ দাইল", "अरहर दाल"] },
    { id: "apple", names: ["Apple", "আপেল", "सेब"] },
    { id: "almond", names: ["Almond", "বাদাম", "बादाम"] },
    { id: "banana", names: ["Banana", "কল", "केला"] },
    { id: "besan", names: ["Besan", "বেচন", "बेसन"] },
    { id: "bread", names: ["Bread", "পাউৰুটি", "ब्रेड"] },
    { id: "butter", names: ["Butter", "মাখন", "मक्खन"] },
    { id: "biscuit", names: ["Biscuit", "বিস্কুট", "बिस्कुट"] },
    { id: "beans", names: ["Beans", "বীন", "बीन्स"] },
    { id: "cabbage", names: ["Cabbage", "বন্ধাকবি", "पत्तागोभी"] },
    { id: "carrot", names: ["Carrot", "গাজৰ", "गाजर"] },
    { id: "cauliflower", names: ["Cauliflower", "ফুলকবি", "फूलगोभी"] },
    { id: "chana-dal", names: ["Chana Dal", "বুটৰ দাইল", "चना दाल"] },
    { id: "chilli", names: ["Green Chilli", "কেঁচা জলকীয়া", "हरी मिर्च"] },
    { id: "coriander", names: ["Coriander", "ধনীয়া", "धनिया"] },
    { id: "cucumber", names: ["Cucumber", "তিয়ঁহ", "खीरा"] },
    { id: "coffee", names: ["Coffee", "কফি", "कॉफी"] },
    { id: "curd", names: ["Curd", "দৈ", "दही"] },
    { id: "dates", names: ["Dates", "খেজুৰ", "खजूर"] },
    { id: "detergent", names: ["Detergent", "ডিটাৰজেণ্ট", "डिटर्जेंट"] },
    { id: "dishwash", names: ["Dishwash Liquid", "বাচন ধোৱা তৰল", "बर्तन धोने का लिक्विड"] },
    { id: "eggs", names: ["Eggs", "কণী", "अंडे"] },
    { id: "elaichi", names: ["Cardamom", "ইলাচি", "इलायची"] },
    { id: "fish", names: ["Fish", "মাছ", "मछली"] },
    { id: "flour", names: ["Maida", "ময়দা", "मैदा"] },
    { id: "garlic", names: ["Garlic", "নহৰু", "लहसुन"] },
    { id: "ginger", names: ["Ginger", "আদা", "अदरक"] },
    { id: "ghee", names: ["Ghee", "ঘিউ", "घी"] },
    { id: "green-peas", names: ["Green Peas", "সেউজীয়া মটৰ", "हरी मटर"] },
    { id: "honey", names: ["Honey", "মৌ", "शहद"] },
    { id: "horlicks", names: ["Health Drink", "হেল্থ ড্ৰিংক", "हेल्थ ड्रिंक"] },
    { id: "ice-cream", names: ["Ice Cream", "আইচক্ৰীম", "आइसक्रीम"] },
    { id: "jam", names: ["Jam", "জাম", "जैम"] },
    { id: "jaggery", names: ["Jaggery", "গুড়", "गुड़"] },
    { id: "juice", names: ["Fruit Juice", "ফলৰ ৰস", "फलों का जूस"] },
    { id: "ketchup", names: ["Tomato Ketchup", "টমেটো কেচাপ", "टोमैटो केचप"] },
    { id: "kitchen-towel", names: ["Kitchen Tissue", "কিচেন টিছু", "किचन टिश्यू"] },
    { id: "ladyfinger", names: ["Lady Finger", "ভেন্দি", "भिंडी"] },
    { id: "lemon", names: ["Lemon", "নেমু", "नींबू"] },
    { id: "lentils", names: ["Lentils", "দাইল", "दाल"] },
    { id: "milk", names: ["Milk", "গাখীৰ", "दूध"] },
    { id: "masoor-dal", names: ["Masoor Dal", "মচুৰ দাইল", "मसूर दाल"] },
    { id: "moong-dal", names: ["Moong Dal", "মগু দাইল", "मूंग दाल"] },
    { id: "mustard-oil", names: ["Mustard Oil", "সৰিয়হৰ তেল", "सरसों का तेल"] },
    { id: "matar", names: ["Matar", "মটৰ", "मटर"] },
    { id: "mushroom", names: ["Mushroom", "ভেঁকুৰ", "मशरूम"] },
    { id: "noodles", names: ["Noodles", "নুডলছ", "नूडल्स"] },
    { id: "namkeen", names: ["Namkeen", "নমকিন", "नमकीन"] },
    { id: "onion", names: ["Onion", "পিয়াঁজ", "प्याज"] },
    { id: "oil", names: ["Cooking Oil", "ৰন্ধন তেল", "खाने का तेल"] },
    { id: "oats", names: ["Oats", "ওটছ", "ओट्स"] },
    { id: "orange", names: ["Orange", "কমলা", "संतरा"] },
    { id: "potato", names: ["Potato", "আলু", "आलू"] },
    { id: "paneer", names: ["Paneer", "পনীৰ", "पनीर"] },
    { id: "poha", names: ["Poha", "চিৰা", "पोहा"] },
    { id: "peas", names: ["Peas", "মটৰ", "मटर"] },
    { id: "papaya", names: ["Papaya", "অমিতা", "पपीता"] },
    { id: "rice", names: ["Rice", "চাউল", "चावल"] },
    { id: "red-chilli", names: ["Red Chilli", "শুকান জলকীয়া", "लाल मिर्च"] },
    { id: "rava", names: ["Rava / Suji", "চুজি", "सूजी"] },
    { id: "salt", names: ["Salt", "নিমখ", "नमक"] },
    { id: "sugar", names: ["Sugar", "চেনি", "चीनी"] },
    { id: "soap", names: ["Bathing Soap", "গা ধোৱা চাবোন", "नहाने का साबुन"] },
    { id: "shampoo", names: ["Shampoo", "ছেম্পু", "शैम्पू"] },
    { id: "spinach", names: ["Spinach", "পালেং শাক", "पालक"] },
    { id: "tea", names: ["Tea", "চাহ", "चाय"] },
    { id: "tomato", names: ["Tomato", "বিলাহী", "टमाटर"] },
    { id: "turmeric", names: ["Turmeric Powder", "হালধিৰ গুড়ি", "हल्दी पाउडर"] },
    { id: "toothpaste", names: ["Toothpaste", "দাঁত মজা পেষ্ট", "टूथपेस्ट"] },
    { id: "urad-dal", names: ["Urad Dal", "মাটিমাহ", "उड़द दाल"] },
    { id: "vermicelli", names: ["Vermicelli", "চেৱাই", "सेवई"] },
    { id: "vegetables", names: ["Mixed Vegetables", "মিশ্ৰিত পাচলি", "मिक्स सब्जियां"] },
    { id: "washing-powder", names: ["Washing Powder", "কাপোৰ ধোৱা পাউডাৰ", "कपड़े धोने का पाउडर"] },
    { id: "wheat", names: ["Wheat", "ঘেঁহু", "गेहूं"] },
    { id: "yoghurt", names: ["Yoghurt", "দৈ", "दही"] },
    { id: "yeast", names: ["Yeast", "ইষ্ট", "यीस्ट"] },
    { id: "zucchini", names: ["Zucchini", "জুকিনি", "ज़ुकीनी"] }
];


/* ---------------------------------------------------------
   2. TRANSLATIONS
   --------------------------------------------------------- */

const translations = {
    en: {
        title: "Smart Grocery List",
        subtitle: "Plan your shopping and track prices",
        chooseLanguage: "Language",
        selectLetter: "Select a letter",
        selectItems: "Select grocery items",
        customItem: "Add your own item",
        customPlaceholder: "Enter item name",
        add: "Add Item",
        myList: "My Grocery List",
        quantity: "Quantity",
        unit: "Unit",
        previousPrice: "Previous price",
        currentPrice: "Current price",
        priceHelp: "Enter the price per kg, litre or selected unit.",
        save: "Add to List",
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
        item: "Item",
        amount: "Amount",
        savings: "Price Change",
        confirmClear: "Are you sure you want to clear your grocery list?",
        enterName: "Please enter an item name.",
        enterQuantity: "Please enter a valid quantity.",
        enterPrice: "Please enter a valid current price.",
        units: ["kg", "g", "L", "ml", "Pieces", "Packets", "Dozen", "Bottles"],
        previous: "Previous",
        current: "Current",
        perKg: "per kg",
        perLitre: "per litre",
        perUnit: "per selected unit",
        listDate: "Grocery List",
        pending: "Pending"
    },

    as: {
        title: "স্মাৰ্ট গেলামালৰ তালিকা",
        subtitle: "বজাৰৰ পৰিকল্পনা কৰক আৰু মূল্যৰ হিচাপ ৰাখক",
        chooseLanguage: "ভাষা",
        selectLetter: "এটা আখৰ বাছনি কৰক",
        selectItems: "গেলামালৰ সামগ্ৰী বাছনি কৰক",
        customItem: "নিজৰ সামগ্ৰী যোগ কৰক",
        customPlaceholder: "সামগ্ৰীৰ নাম লিখক",
        add: "যোগ কৰক",
        myList: "মোৰ বজাৰৰ তালিকা",
        quantity: "পৰিমাণ",
        unit: "একক",
        previousPrice: "পূৰ্বৰ মূল্য",
        currentPrice: "বৰ্তমানৰ মূল্য",
        priceHelp: "প্ৰতি কেজি, লিটাৰ বা নিৰ্বাচিত এককৰ মূল্য লিখক।",
        save: "তালিকাত যোগ কৰক",
        cancel: "বাতিল",
        edit: "সম্পাদনা",
        delete: "মচি পেলাওক",
        total: "আনুমানিক মুঠ",
        totalItems: "মুঠ সামগ্ৰী",
        purchased: "কিনা হ'ল",
        clear: "তালিকা খালী কৰক",
        empty: "আপোনাৰ বজাৰৰ তালিকা খালী।",
        print: "প্ৰিণ্ট / PDF সংৰক্ষণ",
        share: "তালিকা শ্বেয়াৰ কৰক",
        whatsapp: "WhatsApp-ত পঠিয়াওক",
        item: "সামগ্ৰী",
        amount: "মূল্য",
        savings: "মূল্যৰ পৰিৱৰ্তন",
        confirmClear: "আপুনি নিশ্চিতনে যে তালিকাখন খালী কৰিব বিচাৰে?",
        enterName: "সামগ্ৰীৰ নাম লিখক।",
        enterQuantity: "শুদ্ধ পৰিমাণ লিখক।",
        enterPrice: "শুদ্ধ বৰ্তমানৰ মূল্য লিখক।",
        units: ["কেজি", "গ্ৰাম", "লিটাৰ", "মিলিলিটাৰ", "পিছ", "পেকেট", "ডজন", "বটল"],
        previous: "পূৰ্বৰ",
        current: "বৰ্তমান",
        perKg: "প্ৰতি কেজি",
        perLitre: "প্ৰতি লিটাৰ",
        perUnit: "প্ৰতি নিৰ্বাচিত একক",
        listDate: "বজাৰৰ তালিকা",
        pending: "বাকী"
    },

    hi: {
        title: "स्मार्ट किराना सूची",
        subtitle: "खरीदारी की योजना बनाएं और कीमतों पर नज़र रखें",
        chooseLanguage: "भाषा",
        selectLetter: "एक अक्षर चुनें",
        selectItems: "किराने का सामान चुनें",
        customItem: "अपना सामान जोड़ें",
        customPlaceholder: "सामान का नाम लिखें",
        add: "सामान जोड़ें",
        myList: "मेरी किराना सूची",
        quantity: "मात्रा",
        unit: "इकाई",
        previousPrice: "पिछली कीमत",
        currentPrice: "वर्तमान कीमत",
        priceHelp: "प्रति किलो, लीटर या चुनी गई इकाई की कीमत लिखें।",
        save: "सूची में जोड़ें",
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
        item: "सामान",
        amount: "कीमत",
        savings: "कीमत में बदलाव",
        confirmClear: "क्या आप वाकई अपनी किराना सूची साफ करना चाहते हैं?",
        enterName: "कृपया सामान का नाम लिखें।",
        enterQuantity: "कृपया सही मात्रा लिखें।",
        enterPrice: "कृपया सही वर्तमान कीमत लिखें।",
        units: ["किलो", "ग्राम", "लीटर", "मिलीलीटर", "पीस", "पैकेट", "दर्जन", "बोतल"],
        previous: "पिछली",
        current: "वर्तमान",
        perKg: "प्रति किलो",
        perLitre: "प्रति लीटर",
        perUnit: "प्रति चुनी गई इकाई",
        listDate: "किराना सूची",
        pending: "बाकी"
    }
};


/* ---------------------------------------------------------
   3. APP DATA AND ELEMENTS
   --------------------------------------------------------- */

let groceryList = [];

let selectedLanguage = "en";
let selectedLetter = "A";

const alphabetContainer = document.getElementById("alphabet");
const groceryItemsContainer = document.getElementById("groceryItems");
const groceryListContainer = document.getElementById("groceryList");
const languageSelect = document.getElementById("language");

const grandTotalElement = document.getElementById("grandTotal");
const totalItemsElement = document.getElementById("totalItems");
const purchasedItemsElement = document.getElementById("purchasedItems");

const customItemInput = document.getElementById("customItem");
const addCustomItemButton = document.getElementById("addCustomItem");
const clearListButton = document.getElementById("clearList");

const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
});

function t() {
    return translations[selectedLanguage] || translations.en;
}

function formatMoney(amount) {
    return currencyFormatter.format(Number(amount) || 0);
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function getItemName(item) {
    if (item.names) {
        return item.names[["en", "as", "hi"].indexOf(selectedLanguage)] || item.names[0];
    }

    return item.name || "";
}

function saveData() {
    localStorage.setItem("bidyutGroceryList", JSON.stringify(groceryList));
}

function loadData() {
    try {
        const saved = localStorage.getItem("bidyutGroceryList");
        groceryList = saved ? JSON.parse(saved) : [];

        if (!Array.isArray(groceryList)) {
            groceryList = [];
        }
    } catch (error) {
        groceryList = [];
    }
}


/* ---------------------------------------------------------
   4. ALPHABET BUTTONS
   --------------------------------------------------------- */

function renderAlphabet() {
    if (!alphabetContainer) return;

    alphabetContainer.innerHTML = "";

    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(letter => {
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


/* ---------------------------------------------------------
   5. GROCERY ITEM BUTTONS
   --------------------------------------------------------- */

function renderGroceryItems() {
    if (!groceryItemsContainer) return;

    groceryItemsContainer.innerHTML = "";

    const matchingItems = groceryDatabase.filter(item => {
        return item.names[0].toUpperCase().startsWith(selectedLetter);
    });

    if (matchingItems.length === 0) {
        groceryItemsContainer.innerHTML =
            `<p>No items found under ${selectedLetter}.</p>`;
        return;
    }

    matchingItems.forEach(item => {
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


/* ---------------------------------------------------------
   6. QUANTITY PRESETS
   --------------------------------------------------------- */

function getQuantityPresets(unitIndex) {
    switch (Number(unitIndex)) {
        case 0:
            return ["1", "2", "3", "5", "10", "25"];

        case 1:
            return ["50", "100", "200", "250", "500", "750", "1000"];

        case 2:
            return ["1", "2", "3", "5", "10", "20"];

        case 3:
            return ["50", "100", "200", "250", "500", "750", "1000"];

        default:
            return ["1", "2", "3", "5", "6", "12"];
    }
}


/* ---------------------------------------------------------
   7. OPEN ADD / EDIT ITEM FORM
   --------------------------------------------------------- */

function openItemForm(item, existingItem = null) {
    const translationsForLanguage = t();

    const itemName = existingItem
        ? getItemName(existingItem)
        : getItemName(item);

    const selectedUnit = existingItem
        ? Number(existingItem.unitIndex)
        : 1;

    const selectedQuantity = existingItem
        ? existingItem.quantity
        : 500;

    const previousPrice = existingItem
        ? existingItem.previousPrice
        : "";

    const currentPrice = existingItem
        ? existingItem.currentPrice
        : "";

    const modal = document.createElement("div");
    modal.id = "groceryItemModal";

    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.65);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 15px;
        z-index: 99999;
        overflow-y: auto;
    `;

    const formBox = document.createElement("div");

    formBox.style.cssText = `
        background: white;
        color: #222;
        width: 100%;
        max-width: 430px;
        max-height: 90vh;
        overflow-y: auto;
        padding: 22px;
        border-radius: 14px;
        box-shadow: 0 5px 25px rgba(0,0,0,0.25);
    `;

    const inputStyle = `
        width: 100%;
        padding: 11px;
        margin: 7px 0 14px;
        border: 1px solid #ccc;
        border-radius: 7px;
        box-sizing: border-box;
        font-size: 16px;
    `;

    formBox.innerHTML = `
        <h2 style="margin-top:0;">${existingItem ? translationsForLanguage.edit : translationsForLanguage.add}</h2>

        <h3 style="color:#176b45;">${escapeHTML(itemName)}</h3>

        <label>${translationsForLanguage.quantity}</label>

        <div id="quantityPresets" class="quantity-presets"></div>

        <input
            id="itemQuantity"
            type="number"
            min="0.01"
            step="any"
            value="${escapeHTML(selectedQuantity)}"
            style="${inputStyle}"
        >

        <label>${translationsForLanguage.unit}</label>

        <select id="itemUnit" style="${inputStyle}">
            ${translationsForLanguage.units.map((unit, index) => `
                <option value="${index}" ${index === selectedUnit ? "selected" : ""}>
                    ${escapeHTML(unit)}
                </option>
            `).join("")}
        </select>

        <p style="font-size:13px;color:#666;margin-top:-5px;">
            ${translationsForLanguage.priceHelp}
        </p>

        <label>${translationsForLanguage.previousPrice} (₹)</label>

        <input
            id="itemPreviousPrice"
            type="number"
            min="0"
            step="0.01"
            placeholder="e.g. 90"
            value="${escapeHTML(previousPrice)}"
            style="${inputStyle}"
        >

        <label>${translationsForLanguage.currentPrice} (₹)</label>

        <input
            id="itemCurrentPrice"
            type="number"
            min="0"
            step="0.01"
            placeholder="e.g. 100"
            value="${escapeHTML(currentPrice)}"
            style="${inputStyle}"
        >

        <div style="display:flex;gap:10px;margin-top:10px;">
            <button
                type="button"
                id="saveGroceryItem"
                style="flex:1;background:#176b45;color:white;border:0;padding:13px;border-radius:8px;font-weight:bold;cursor:pointer;"
            >
                ${translationsForLanguage.save}
            </button>

            <button
                type="button"
                id="cancelGroceryItem"
                style="flex:1;background:#e5e5e5;color:#333;border:0;padding:13px;border-radius:8px;cursor:pointer;"
            >
                ${translationsForLanguage.cancel}
            </button>
        </div>
    `;

    modal.appendChild(formBox);
    document.body.appendChild(modal);

    const quantityInput = formBox.querySelector("#itemQuantity");
    const unitSelect = formBox.querySelector("#itemUnit");
    const presetContainer = formBox.querySelector("#quantityPresets");

    /*
       Render the quantity preset buttons.
       Event listeners are attached directly to every button.
    */

    function updateQuantityPresets() {
        const values = getQuantityPresets(unitSelect.value);

        presetContainer.innerHTML = "";

        values.forEach(value => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "quantity-option";
            button.textContent = value;

            if (Number(quantityInput.value) === Number(value)) {
                button.classList.add("active");
            }

            button.addEventListener("click", () => {
                quantityInput.value = value;

                presetContainer.querySelectorAll("button").forEach(preset => {
                    preset.classList.remove("active");
                });

                button.classList.add("active");
            });

            presetContainer.appendChild(button);
        });
    }

    /*
       When the unit changes, update the quantity and presets.
    */

    unitSelect.addEventListener("change", () => {
        if (Number(unitSelect.value) === 1 ||
            Number(unitSelect.value) === 3) {
            quantityInput.value = 500;
        } else {
            quantityInput.value = 1;
        }

        updateQuantityPresets();
    });

    quantityInput.addEventListener("input", () => {
        presetContainer.querySelectorAll("button").forEach(button => {
            button.classList.toggle(
                "active",
                Number(button.textContent) === Number(quantityInput.value)
            );
        });
    });

    updateQuantityPresets();

    /*
       Close the form.
    */

    formBox.querySelector("#cancelGroceryItem").addEventListener("click", () => {
        modal.remove();
    });

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.remove();
        }
    });

    /*
       Save the grocery item.
    */

    formBox.querySelector("#saveGroceryItem").addEventListener("click", () => {
        const quantity = Number(quantityInput.value);
        const unitIndex = Number(unitSelect.value);

        const oldPrice = Number(
            formBox.querySelector("#itemPreviousPrice").value
        );

        const newPrice = Number(
            formBox.querySelector("#itemCurrentPrice").value
        );

        if (!quantity || quantity <= 0) {
            alert(translationsForLanguage.enterQuantity);
            return;
        }

        if (
            formBox.querySelector("#itemCurrentPrice").value.trim() === "" ||
            !Number.isFinite(newPrice) ||
            newPrice < 0
        ) {
            alert(translationsForLanguage.enterPrice);
            return;
        }

        const savedItem = {
            id: existingItem ? existingItem.id : (
                item && item.id ? item.id : "custom-" + Date.now()
            ),

            name: itemName,

            names: item && item.names ? item.names : null,

            quantity: quantity,

            unitIndex: unitIndex,

            unit: translationsForLanguage.units[unitIndex],

            previousPrice: Number.isFinite(oldPrice) ? oldPrice : 0,

            currentPrice: newPrice,

            purchased: existingItem ? existingItem.purchased : false
        };

        if (existingItem) {
            const index = groceryList.findIndex(
                listItem => listItem.id === existingItem.id
            );

            if (index !== -1) {
                groceryList[index] = savedItem;
            }
        } else {
            groceryList.push(savedItem);
        }

        saveData();
        renderGroceryList();
        modal.remove();
    });
}


/* ---------------------------------------------------------
   8. PRICE CALCULATION
   Price is entered per kg, per litre or per selected unit.
   --------------------------------------------------------- */

function getQuantityMultiplier(unitIndex) {
    if (Number(unitIndex) === 1) return 1 / 1000; // grams
    if (Number(unitIndex) === 3) return 1 / 1000; // millilitres

    return 1;
}

function calculateItemTotal(item) {
    return (
        Number(item.quantity) *
        getQuantityMultiplier(item.unitIndex) *
        Number(item.currentPrice)
    );
}

function calculatePreviousTotal(item) {
    return (
        Number(item.quantity) *
        getQuantityMultiplier(item.unitIndex) *
        Number(item.previousPrice)
    );
}


/* ---------------------------------------------------------
   9. ADD CUSTOM ITEM
   --------------------------------------------------------- */

function addCustomItem() {
    if (!customItemInput) return;

    const name = customItemInput.value.trim();

    if (!name) {
        alert(t().enterName);
        return;
    }

    const customItem = {
        id: "custom-" + Date.now(),
        names: null,
        name: name
    };

    customItemInput.value = "";

    openItemForm(customItem);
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


/* ---------------------------------------------------------
   10. RENDER GROCERY LIST
   --------------------------------------------------------- */

function renderGroceryList() {
    if (!groceryListContainer) return;

    groceryListContainer.innerHTML = "";

    let grandTotal = 0;
    let totalPrevious = 0;
    let purchasedCount = 0;

    if (groceryList.length === 0) {
        groceryListContainer.innerHTML = `
            <p style="text-align:center;padding:20px;color:#777;">
                ${t().empty}
            </p>
        `;
    }

    groceryList.forEach((item, index) => {
        const itemTotal = calculateItemTotal(item);
        const previousTotal = calculatePreviousTotal(item);

        grandTotal += itemTotal;
        totalPrevious += previousTotal;

        if (item.purchased) {
            purchasedCount++;
        }

        const row = document.createElement("div");
        row.className = "grocery-row";

        row.style.cssText = `
            display:flex;
            flex-wrap:wrap;
            align-items:center;
            justify-content:space-between;
            gap:10px;
            padding:13px 8px;
            border-bottom:1px solid #e5e5e5;
        `;

        row.innerHTML = `
            <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:180px;">
                <input
                    type="checkbox"
                    class="purchase-checkbox"
                    data-index="${index}"
                    ${item.purchased ? "checked" : ""}
                    style="width:18px;height:18px;"
                >

                <div>
                    <strong style="${item.purchased ? "text-decoration:line-through;color:#888;" : ""}">
    ${escapeHTML(item.names ? getItemName(item) : item.name)}
</strong>

                    <div style="font-size:13px;color:#777;margin-top:4px;">
                        ${item.quantity} ${escapeHTML(item.unit)}
                    </div>
                </div>
            </div>

            <div style="min-width:105px;">
                <strong>${formatMoney(itemTotal)}</strong>

                <div style="font-size:12px;color:#777;">
                    ${t().current}: ${formatMoney(item.currentPrice)}
                </div>
            </div>

            <div style="display:flex;gap:6px;">
                <button
                    type="button"
                    class="edit-item-button"
                    data-index="${index}"
                    style="padding:7px 10px;border:0;border-radius:6px;background:#e8f5ed;color:#176b45;cursor:pointer;"
                >
                    ✏️
                </button>

                <button
                    type="button"
                    class="delete-item-button"
                    data-index="${index}"
                    style="padding:7px 10px;border:0;border-radius:6px;background:#fdeaea;color:#b42318;cursor:pointer;"
                >
                    🗑️
                </button>
            </div>
        `;

        groceryListContainer.appendChild(row);
    });

    /*
       Update totals.
    */

    if (grandTotalElement) {
        grandTotalElement.textContent = formatMoney(grandTotal);
    }

    if (totalItemsElement) {
        totalItemsElement.textContent = groceryList.length;
    }

    if (purchasedItemsElement) {
        purchasedItemsElement.textContent = purchasedCount;
    }

    /*
       Purchase checkbox.
    */

    groceryListContainer.querySelectorAll(".purchase-checkbox").forEach(box => {
        box.addEventListener("change", () => {
            const index = Number(box.dataset.index);

            groceryList[index].purchased = box.checked;

            saveData();
            renderGroceryList();
        });
    });

    /*
       Edit buttons.
    */

    groceryListContainer.querySelectorAll(".edit-item-button").forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);
            const item = groceryList[index];

            const sourceItem = {
                id: item.id,
                names: item.names,
                name: item.name
            };

            openItemForm(sourceItem, item);
        });
    });

    /*
       Delete buttons.
    */

    groceryListContainer.querySelectorAll(".delete-item-button").forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);

            groceryList.splice(index, 1);

            saveData();
            renderGroceryList();
        });
    });

    /*
       Optional price comparison display.
    */

    const savingsElement = document.getElementById("priceDifference");

    if (savingsElement) {
        const difference = grandTotal - totalPrevious;

        savingsElement.textContent =
            (difference > 0 ? "+" : "") + formatMoney(difference);

        savingsElement.style.color =
            difference > 0 ? "#c0392b" : "#176b45";
    }
}


/* ---------------------------------------------------------
   11. CLEAR LIST
   --------------------------------------------------------- */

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


/* ---------------------------------------------------------
   12. LANGUAGE SWITCHING
   --------------------------------------------------------- */

function updatePageLanguage() {
    const language = t();

    const titleElement = document.getElementById("appTitle");
    const subtitleElement = document.getElementById("appSubtitle");

    if (titleElement) {
        titleElement.textContent = language.title;
    }

    if (subtitleElement) {
        subtitleElement.textContent = language.subtitle;
    }

    const languageLabels = {
        selectLetter: "selectLetter",
        selectItems: "selectItems",
        customLabel: "customItem",
        myListTitle: "myList",
        clearList: "clear"
    };

    Object.entries(languageLabels).forEach(([elementId, translationKey]) => {
        const element = document.getElementById(elementId);

        if (element) {
            element.textContent = language[translationKey];
        }
    });

    if (customItemInput) {
        customItemInput.placeholder = language.customPlaceholder;
    }

    const printButton = document.getElementById("printList");
    const shareButton = document.getElementById("shareList");
    const whatsappButton = document.getElementById("whatsappList");

    if (printButton) printButton.textContent = "🖨️ " + language.print;
    if (shareButton) shareButton.textContent = "📤 " + language.share;
    if (whatsappButton) whatsappButton.textContent = "💬 " + language.whatsapp;

    renderAlphabet();
    renderGroceryItems();
    renderGroceryList();
}

if (languageSelect) {
    languageSelect.addEventListener("change", () => {
        selectedLanguage = languageSelect.value;

        if (!translations[selectedLanguage]) {
            selectedLanguage = "en";
        }

        updatePageLanguage();
    });
}


/* ---------------------------------------------------------
   13. SHARE MESSAGE
   --------------------------------------------------------- */

function createGroceryMessage() {
    const language = t();

    let message = `🛒 ${language.listDate}\n`;
    message += `BIDYUTSCREATIONS\n\n`;

    if (groceryList.length === 0) {
        message += language.empty;
        return message;
    }

    groceryList.forEach((item, index) => {
        const itemTotal = calculateItemTotal(item);

        message += `${index + 1}. ${item.name}\n`;
        message += `   ${language.quantity}: ${item.quantity} ${item.unit}\n`;
        message += `   ${language.currentPrice}: ${formatMoney(item.currentPrice)}\n`;
        message += `   ${language.amount}: ${formatMoney(itemTotal)}\n`;
        message += `   ${item.purchased ? "✓ " + language.purchased : "○ " + language.pending}\n\n`;
    });

    const total = groceryList.reduce(
        (sum, item) => sum + calculateItemTotal(item),
        0
    );

    message += `----------------------\n`;
    message += `${language.total}: ${formatMoney(total)}\n`;
    message += `\nCreate • Inspire • Grow\n`;

    return message;
}


/* ---------------------------------------------------------
   14. PRINT / SAVE PDF
   --------------------------------------------------------- */

const printButton = document.getElementById("printList");

if (printButton) {
    printButton.addEventListener("click", () => {
        window.print();
    });
}


/* ---------------------------------------------------------
   
/* ---------------------------------------------------------
   15. NATIVE MOBILE SHARE MENU
   --------------------------------------------------------- */

const shareButton = document.getElementById("shareList");

if (shareButton) {
    shareButton.addEventListener("click", async () => {

        const message = createGroceryMessage();

        // Use the device's native sharing panel
        if (navigator.share) {
            try {
                await navigator.share({
                    title: "Smart Grocery List",
                    text: message
                });

            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Sharing failed:", error);
                    showShareFallback(message);
                }
            }

        } else {
            showShareFallback(message);
        }
    });
}


/* ---------------------------------------------------------
   SHARE FALLBACK FOR UNSUPPORTED BROWSERS
   --------------------------------------------------------- */

function showShareFallback(message) {

    const modal = document.createElement("div");

    modal.style.cssText = `
        position:fixed;
        inset:0;
        background:rgba(0,0,0,0.6);
        display:flex;
        align-items:center;
        justify-content:center;
        padding:15px;
        z-index:100000;
    `;

    const box = document.createElement("div");

    box.style.cssText = `
        background:white;
        padding:22px;
        border-radius:14px;
        width:100%;
        max-width:380px;
        color:#222;
    `;

    box.innerHTML = `
        <h3>Share Grocery List</h3>

        <button id="shareWhatsApp"
            style="width:100%;padding:12px;margin:5px 0;background:#25D366;color:white;border:0;border-radius:8px;">
            WhatsApp
        </button>

        <button id="shareTelegram"
            style="width:100%;padding:12px;margin:5px 0;background:#229ED9;color:white;border:0;border-radius:8px;">
            Telegram
        </button>

        <button id="shareEmail"
            style="width:100%;padding:12px;margin:5px 0;background:#176b45;color:white;border:0;border-radius:8px;">
            Email
        </button>

        <button id="shareSMS"
            style="width:100%;padding:12px;margin:5px 0;background:#555;color:white;border:0;border-radius:8px;">
            SMS / Messages
        </button>

        <button id="copyGroceryList"
            style="width:100%;padding:12px;margin:5px 0;background:#444;color:white;border:0;border-radius:8px;">
            Copy Grocery List
        </button>

        <button id="closeShareModal"
            style="width:100%;padding:12px;margin-top:10px;background:#eee;border:0;border-radius:8px;">
            Cancel
        </button>
    `;

    modal.appendChild(box);
    document.body.appendChild(modal);

    const encoded = encodeURIComponent(message);

    box.querySelector("#shareWhatsApp").onclick = () => {
        window.open("https://wa.me/?text=" + encoded, "_blank");
    };

    box.querySelector("#shareTelegram").onclick = () => {
        window.open("https://t.me/share/url?url=&text=" + encoded, "_blank");
    };

    box.querySelector("#shareEmail").onclick = () => {
        window.location.href =
            "mailto:?subject=My Grocery List&body=" + encoded;
    };

    box.querySelector("#shareSMS").onclick = () => {
        window.location.href = "sms:?body=" + encoded;
    };

    box.querySelector("#copyGroceryList").onclick = async () => {
        try {
            await navigator.clipboard.writeText(message);
            alert("Grocery list copied!");
        } catch (error) {
            window.prompt("Copy your grocery list:", message);
        }
    };

    box.querySelector("#closeShareModal").onclick = () => {
        modal.remove();
    };

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.remove();
        }
    });
}

   --------------------------------------------------------- */

const shareButton = document.getElementById("shareList");

if (shareButton) {
    shareButton.addEventListener("click", async () => {
        const message = createGroceryMessage();

        if (navigator.share) {
            try {
                await navigator.share({
                    title: t().listDate,
                    text: message
                });
            } catch (error) {
                if (error.name !== "AbortError") {
                    alert("Sharing was not completed.");
                }
            }
        } else if (navigator.clipboard) {
            try {
                await navigator.clipboard.writeText(message);
                alert("Grocery list copied. You can now paste it anywhere.");
            } catch (error) {
                alert("Unable to copy the list in this browser.");
            }
        } else {
            window.prompt("Copy your grocery list:", message);
        }
    });
}


/* ---------------------------------------------------------
   16. WHATSAPP SHARE
   --------------------------------------------------------- */

const whatsappButton = document.getElementById("whatsappList");

if (whatsappButton) {
    whatsappButton.addEventListener("click", () => {
        const message = encodeURIComponent(createGroceryMessage());

        window.open(
            "https://wa.me/?text=" + message,
            "_blank"
        );
    });
}


/* ---------------------------------------------------------
   17. START APPLICATION
   --------------------------------------------------------- */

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
