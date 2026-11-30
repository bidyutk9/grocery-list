
/* =====================================================
   SMART GROCERY LIST & PRICE TRACKER
   BIDYUTSCREATIONS
   ===================================================== */

const groceryDatabase = {
    A: [
        ["Atta", "আটা", "आटा"],
        ["Arhar Dal", "অৰহৰ দাইল", "अरहर दाल"],
        ["Apple", "আপেল", "सेब"],
        ["Almond", "বাদাম", "बादाम"],
        ["Ajwain", "জোৱান", "अजवाइन"]
    ],
    B: [
        ["Besan", "বেচন", "बेसन"],
        ["Banana", "কল", "केला"],
        ["Bread", "পাউৰুটি", "ब्रेड"],
        ["Butter", "মাখন", "मक्खन"],
        ["Black Gram", "মাটি মাহ", "उड़द दाल"]
    ],
    C: [
        ["Chana Dal", "বুটৰ দাইল", "चना दाल"],
        ["Chilli", "জলকীয়া", "मिर्च"],
        ["Coffee", "কফি", "कॉफी"],
        ["Cumin", "জিৰা", "जीरा"],
        ["Coconut", "নাৰিকল", "नारियल"]
    ],
    D: [
        ["Detergent", "ডিটাৰজেণ্ট", "डिटर्जेंट"],
        ["Dalia", "দলিয়া", "दलिया"],
        ["Dates", "খেজুৰ", "खजूर"],
        ["Dishwash Liquid", "বাচন ধোৱা লিকুইড", "बर्तन धोने का लिक्विड"]
    ],
    E: [
        ["Egg", "কণী", "अंडा"],
        ["Elaichi", "ইলাচী", "इलायची"]
    ],
    F: [
        ["Flour", "ময়দা", "मैदा"],
        ["Fish", "মাছ", "मछली"],
        ["Fruit Juice", "ফলৰ ৰস", "फलों का रस"]
    ],
    G: [
        ["Ghee", "ঘিউ", "घी"],
        ["Garlic", "নহৰু", "लहसुन"],
        ["Ginger", "আদা", "अदरक"],
        ["Green Gram", "মগু মাহ", "मूंग दाल"]
    ],
    H: [
        ["Honey", "মৌ", "शहद"],
        ["Horlicks", "হৰলিক্স", "हॉर्लिक्स"]
    ],
    I: [
        ["Ice Cream", "আইচক্ৰীম", "आइसक्रीम"],
        ["Incense Sticks", "ধূপকাঠি", "अगरबत्ती"]
    ],
    J: [
        ["Jaggery", "গুড়", "गुड़"],
        ["Jam", "জাম", "जैम"]
    ],
    K: [
        ["Kabuli Chana", "বগা বুট", "काबुली चना"],
        ["Ketchup", "কেচাপ", "केचप"],
        ["Khichdi Mix", "খিচিৰি মিক্স", "खिचड़ी मिक्स"]
    ],
    L: [
        ["Lemon", "নেমু", "नींबू"],
        ["Lentils", "দাইল", "दाल"],
        ["Lai Xaak", "লাই শাক", "लाई साग"],
        ["Laundry Soap", "কাপোৰ ধোৱা চাবোন", "कपड़े धोने का साबुन"]
    ],
    M: [
        ["Masoor Dal", "মচুৰ দাইল", "मसूर दाल"],
        ["Moong Dal", "মগু দাইল", "मूंग दाल"],
        ["Mustard Oil", "মিঠাতেল", "सरसों का तेल"],
        ["Milk", "গাখীৰ", "दूध"],
        ["Maida", "ময়দা", "मैदा"],
        ["Matar", "মটৰ", "मटर"],
        ["Mushroom", "ভেঁকুৰ", "मशरूम"],
        ["Mati Mah", "মাটি মাহ", "उड़द दाल"]
    ],
    N: [
        ["Noodles", "নুডলছ", "नूडल्स"],
        ["Namkeen", "নমকিন", "नमकीन"]
    ],
    O: [
        ["Onion", "পিয়াঁজ", "प्याज"],
        ["Oil", "তেল", "तेल"],
        ["Oats", "ওটছ", "ओट्स"],
        ["Orange", "কমলা", "संतरा"]
    ],
    P: [
        ["Potato", "আলু", "आलू"],
        ["Paneer", "পনীৰ", "पनीर"],
        ["Poha", "চিৰা", "पोहा"],
        ["Peas", "মটৰ", "मटर"],
        ["Papaya", "অমিতা", "पपीता"],
        ["Puffed Rice", "মুৰি", "मुरमुरा"],
        ["Peanut", "বাদাম", "मूंगफली"]
    ],
    Q: [
        ["Quinoa", "কুইনোৱা", "क्विनोआ"]
    ],
    R: [
        ["Rice", "চাউল", "चावल"],
        ["Rava", "চুজি", "सूजी"],
        ["Rajma", "ৰাজমা", "राजमा"],
        ["Raisins", "কিচমিচ", "किशमिश"]
    ],
    S: [
        ["Sugar", "চেনি", "चीनी"],
        ["Salt", "নিমখ", "नमक"],
        ["Soap", "চাবোন", "साबुन"],
        ["Sooji", "চুজি", "सूजी"],
        ["Soybean", "ছয়াবিন", "सोयाबीन"],
        ["Spinach", "পালেং শাক", "पालक"],
        ["Sattu", "সাত্তু", "सत्तू"]
    ],
    T: [
        ["Tea", "চাহপাত", "चाय पत्ती"],
        ["Tomato", "বিলাহী", "टमाटर"],
        ["Turmeric", "হালধি", "हल्दी"],
        ["Toor Dal", "তুৰ দাইল", "तूर दाल"]
    ],
    U: [
        ["Urad Dal", "মাটি মাহ", "उड़द दाल"]
    ],
    V: [
        ["Vinegar", "ভিনেগাৰ", "सिरका"],
        ["Vermicelli", "সেৱাই", "सेवई"]
    ],
    W: [
        ["Wheat", "ঘেঁহু", "गेहूं"],
        ["Washing Powder", "কাপোৰ ধোৱা পাউডাৰ", "वॉशिंग पाउडर"]
    ],
    X: [
        ["Xylitol", "জাইলিটল", "जाइलिटोल"]
    ],
    Y: [
        ["Yoghurt", "দৈ", "दही"]
    ],
    Z: [
        ["Zucchini", "জুকিনি", "जुकिनी"]
    ]
};

// -----------------------------------------------------
// TRANSLATIONS
// -----------------------------------------------------

const translations = {
    en: {
        select: "Select Grocery Items",
        list: "My Grocery List",
        empty: "Your grocery list is empty.",
        add: "Add Item",
        custom: "Enter a custom grocery item",
        total: "Estimated Total",
        language: "Language",
        quantity: "Quantity",
        unit: "Unit",
        previous: "Previous Price",
        current: "Current Price",
        save: "Save Item",
        cancel: "Cancel",
        items: "Total Items",
        purchased: "Purchased",
        clear: "Clear Grocery List",
        noItems: "No items found for this letter.",
        confirmClear: "Are you sure you want to clear your grocery list?",
        price: "Price",
        edit: "Edit",
        delete: "Delete",
        units: ["kg", "g", "L", "ml", "Pieces", "Packets", "Dozen", "Bottles"]
    },
    as: {
        select: "সামগ্ৰীৰ তালিকা বাছনি কৰক",
        list: "মোৰ বজাৰৰ তালিকা",
        empty: "আপোনাৰ বজাৰৰ তালিকা খালী।",
        add: "যোগ কৰক",
        custom: "নতুন সামগ্ৰীৰ নাম লিখক",
        total: "মুঠ আনুমানিক খৰচ",
        language: "ভাষা",
        quantity: "পৰিমাণ",
        unit: "একক",
        previous: "পূৰ্বৰ মূল্য",
        current: "বৰ্তমানৰ মূল্য",
        save: "সংৰক্ষণ কৰক",
        cancel: "বাতিল",
        items: "মুঠ সামগ্ৰী",
        purchased: "কিনা হৈছে",
        clear: "তালিকা খালী কৰক",
        noItems: "এই আখৰেৰে কোনো সামগ্ৰী পোৱা নগ'ল।",
        confirmClear: "আপুনি নিশ্চিতনে যে তালিকাখন খালী কৰিব বিচাৰে?",
        price: "মূল্য",
        edit: "সম্পাদনা",
        delete: "আঁতৰাওক",
        units: ["কেজি", "গ্ৰাম", "লিটাৰ", "মিলিলিটাৰ", "পিছ", "পেকেট", "ডজন", "বটল"]
    },
    hi: {
        select: "किराने का सामान चुनें",
        list: "मेरी खरीदारी सूची",
        empty: "आपकी खरीदारी सूची खाली है।",
        add: "जोड़ें",
        custom: "नया सामान लिखें",
        total: "अनुमानित कुल खर्च",
        language: "भाषा",
        quantity: "मात्रा",
        unit: "इकाई",
        previous: "पिछली कीमत",
        current: "वर्तमान कीमत",
        save: "सामान सेव करें",
        cancel: "रद्द करें",
        items: "कुल सामान",
        purchased: "खरीदा गया",
        clear: "सूची साफ करें",
        noItems: "इस अक्षर से कोई सामान नहीं मिला।",
        confirmClear: "क्या आप पूरी सूची साफ करना चाहते हैं?",
        price: "कीमत",
        edit: "बदलें",
        delete: "हटाएं",
        units: ["किलो", "ग्राम", "लीटर", "मिलीलीटर", "पीस", "पैकेट", "दर्जन", "बोतल"]
    }
};

// -----------------------------------------------------
// APPLICATION STATE
// -----------------------------------------------------

let selectedLetter = "A";
let currentLanguage = "en";
let groceryList = [];

try {
    groceryList = JSON.parse(
        localStorage.getItem("bidyut_grocery_list")
    ) || [];
} catch (error) {
    groceryList = [];
}

let priceHistory = {};

try {
    priceHistory = JSON.parse(
        localStorage.getItem("bidyut_grocery_prices")
    ) || {};
} catch (error) {
    priceHistory = {};
}

// -----------------------------------------------------
// ELEMENT REFERENCES
// -----------------------------------------------------

const alphabet = document.getElementById("alphabet");
const groceryItems = document.getElementById("groceryItems");
const groceryListElement = document.getElementById("groceryList");
const customItemInput = document.getElementById("customItem");
const addCustomItemButton = document.getElementById("addCustomItem");
const languageSelect = document.getElementById("language");

const grandTotal = document.getElementById("grandTotal");
const totalItems = document.getElementById("totalItems");
const purchasedItems = document.getElementById("purchasedItems");

const selectHeading = document.getElementById("selectHeading");
const listHeading = document.getElementById("listHeading");
const clearButton = document.getElementById("clearList");

// -----------------------------------------------------
// SAVE DATA
// -----------------------------------------------------

function saveData() {
    localStorage.setItem(
        "bidyut_grocery_list",
        JSON.stringify(groceryList)
    );

    localStorage.setItem(
        "bidyut_grocery_prices",
        JSON.stringify(priceHistory)
    );
}

// -----------------------------------------------------
// ALPHABET BUTTONS
// -----------------------------------------------------

function renderAlphabet() {

    alphabet.innerHTML = "";

    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(letter => {

        const button = document.createElement("button");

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

        alphabet.appendChild(button);

    });
}

// -----------------------------------------------------
// DISPLAY GROCERY ITEMS
// -----------------------------------------------------

function getItemName(item) {
    return item[currentLanguage === "as" ? 1 :
        currentLanguage === "hi" ? 2 : 0];
}

function renderGroceryItems() {

    groceryItems.innerHTML = "";

    const items = groceryDatabase[selectedLetter] || [];

    if (!items.length) {
        groceryItems.textContent = translations[currentLanguage].noItems;
        return;
    }

    items.forEach(item => {

        const name = getItemName(item);

        const button = document.createElement("button");

        button.className = "grocery-button";

        const alreadyAdded = groceryList.some(
            entry => entry.name === item[0]
        );

        if (alreadyAdded) {
            button.classList.add("selected");
        }

        button.textContent = alreadyAdded ? "✓ " + name : "+ " + name;

        button.addEventListener("click", () => {

            openItemForm(item[0], name);

        });

        groceryItems.appendChild(button);

    });
}

// -----------------------------------------------------
// ITEM ENTRY FORM
// -----------------------------------------------------

function openItemForm(name, displayName) {

    if (groceryList.some(item => item.name === name)) {
        alert("This item is already in your list.");
        return;
    }

    const history = priceHistory[name] || {};

    const t = translations[currentLanguage];

    const modal = document.createElement("div");

    modal.id = "groceryModal";

    modal.style.cssText = `
        position:fixed;
        inset:0;
        background:rgba(0,0,0,.55);
        display:flex;
        justify-content:center;
        align-items:center;
        padding:15px;
        z-index:9999;
    `;

    const panel = document.createElement("div");

    panel.style.cssText = `
        background:white;
        width:100%;
        max-width:420px;
        padding:25px;
        border-radius:15px;
        max-height:90vh;
        overflow-y:auto;
    `;

    panel.innerHTML = `
        <h2 style="color:#176b45;margin-bottom:18px;">
            ${escapeHTML(displayName)}
        </h2>

        <label>${t.quantity}</label>

<div id="quantityPresets" class="quantity-presets">
    <button type="button" data-value="50">50</button>
    <button type="button" data-value="100">100</button>
    <button type="button" data-value="200">200</button>
    <button type="button" data-value="250">250</button>
    <button type="button" data-value="500">500</button>
    <button type="button" data-value="750">750</button>
    <button type="button" data-value="1000">1000</button>
</div>

<input id="itemQuantity" type="number"
    min="0.01" step="any" value="500"
    style="${inputStyle}">

        <label>${t.unit}</label>
        <select id="itemUnit" style="${inputStyle}">
            ${t.units.map((unit, index) =>
                `<option value="${index}">${unit}</option>`
            ).join("")}
        </select>

        <label>${t.previous}</label>
        <input id="itemPreviousPrice" type="number"
            min="0" step="0.01"
            value="${Number(history.price || 0)}"
            style="${inputStyle}">

        <label>${t.current}</label>
        <input id="itemCurrentPrice" type="number"
            min="0" step="0.01" value="${Number(history.price || 0)}"
            style="${inputStyle}">

        <div style="display:flex;gap:10px;margin-top:20px;">
            <button id="saveGroceryItem"
                style="${buttonStyle}">
                ${t.save}
            </button>

            <button id="cancelGroceryItem"
                style="${cancelStyle}">
                ${t.cancel}
            </button>
        </div>
    `;

    modal.appendChild(panel);

    document.body.appendChild(modal);

    document.getElementById("cancelGroceryItem")
        .addEventListener("click", () => modal.remove());

    document.getElementById("saveGroceryItem")
        .addEventListener("click", () => {

            const quantity = Number(
                document.getElementById("itemQuantity").value
            );

            const unitIndex = Number(
                document.getElementById("itemUnit").value
            );

            const previousPrice = Number(
                document.getElementById("itemPreviousPrice").value
            );

            const currentPrice = Number(
                document.getElementById("itemCurrentPrice").value
            );

            if (!Number.isFinite(quantity) || quantity <= 0) {
                alert("Please enter a valid quantity.");
                return;
            }

            if (
                !Number.isFinite(previousPrice) ||
                previousPrice < 0 ||
                !Number.isFinite(currentPrice) ||
                currentPrice < 0
            ) {
                alert("Please enter valid prices.");
                return;
            }

            const unit = t.units[unitIndex];

            groceryList.push({
                id: Date.now() + Math.random(),
                name: name,
                displayName: displayName,
                quantity: quantity,
                unit: unit,
                unitIndex: unitIndex,
                previousPrice: previousPrice,
                currentPrice: currentPrice,
                purchased: false
            });

            priceHistory[name] = {
                price: currentPrice
            };

            saveData();

            modal.remove();

            renderGroceryItems();
            renderGroceryList();

        });

}

const inputStyle = `
    display:block;
    width:100%;
    padding:11px;
    margin:7px 0 15px;
    border:1px solid #ddd;
    border-radius:8px;
    font-size:15px;
`;

const buttonStyle = `
    flex:1;
    padding:12px;
    background:#176b45;
    color:white;
    border:none;
    border-radius:8px;
    cursor:pointer;
    font-weight:bold;
`;

const cancelStyle = `
    flex:1;
    padding:12px;
    background:#eee;
    color:#333;
    border:none;
    border-radius:8px;
    cursor:pointer;
`;

// -----------------------------------------------------
// ESCAPE CUSTOM TEXT
// -----------------------------------------------------

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}

// -----------------------------------------------------
// ADD CUSTOM GROCERY
// -----------------------------------------------------

function addCustomItem() {

    const name = customItemInput.value.trim();

    if (!name) {
        alert("Please enter an item name.");
        return;
    }

    if (groceryList.some(item =>
        item.name.toLowerCase() === name.toLowerCase()
    )) {
        alert("This item is already in your list.");
        return;
    }

    openItemForm(name, name);

    customItemInput.value = "";

}

addCustomItemButton.addEventListener("click", addCustomItem);

customItemInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addCustomItem();
    }
});

// -----------------------------------------------------
// RENDER GROCERY LIST
// -----------------------------------------------------

function renderGroceryList() {

    groceryListElement.innerHTML = "";

    const t = translations[currentLanguage];

    if (!groceryList.length) {

        const message = document.createElement("p");

        message.className = "empty-message";
        message.textContent = t.empty;

        groceryListElement.appendChild(message);

    }

    groceryList.forEach(item => {

        const row = document.createElement("div");

        row.className = "grocery-row";

        if (item.purchased) {
            row.classList.add("purchased");
        }

        const info = document.createElement("div");

        info.className = "grocery-info";

        const title = document.createElement("strong");

        title.textContent = item.displayName || item.name;

        const details = document.createElement("small");

        const total = item.quantity * item.currentPrice;

        details.textContent =
            `${item.quantity} ${item.unit} × ₹${item.currentPrice.toFixed(2)} = ₹${total.toFixed(2)}`;

        info.appendChild(title);
        info.appendChild(details);

        const actions = document.createElement("div");

        actions.className = "grocery-actions";

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = item.purchased;
        checkbox.title = "Mark as purchased";

        checkbox.addEventListener("change", () => {

            item.purchased = checkbox.checked;

            saveData();
            renderGroceryList();

        });

        const editButton = document.createElement("button");

        editButton.textContent = t.edit;

        editButton.addEventListener("click", () => {
            editGroceryItem(item);
        });

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-button";
        deleteButton.textContent = t.delete;

        deleteButton.addEventListener("click", () => {

            groceryList = groceryList.filter(
                entry => entry.id !== item.id
            );

            saveData();
            renderGroceryItems();
            renderGroceryList();

        });

        actions.appendChild(checkbox);
        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        row.appendChild(info);
        row.appendChild(actions);

        groceryListElement.appendChild(row);

    });

    // Calculate total

    const total = groceryList.reduce(
        (sum, item) =>
            sum + (item.quantity * item.currentPrice),
        0
    );

    grandTotal.textContent = "₹" + total.toFixed(2);

    totalItems.textContent = groceryList.length;

    purchasedItems.textContent =
        groceryList.filter(item => item.purchased).length;

}

// -----------------------------------------------------
// EDIT ITEM
// -----------------------------------------------------

function editGroceryItem(item) {

    const t = translations[currentLanguage];

    const modal = document.createElement("div");

    modal.style.cssText = `
        position:fixed;
        inset:0;
        background:rgba(0,0,0,.55);
        display:flex;
        justify-content:center;
        align-items:center;
        padding:15px;
        z-index:9999;
    `;

    const panel = document.createElement("div");

    panel.style.cssText = `
        background:white;
        width:100%;
        max-width:420px;
        padding:25px;
        border-radius:15px;
    `;

    panel.innerHTML = `
        <h2 style="color:#176b45;margin-bottom:18px;">
            ${escapeHTML(item.displayName || item.name)}
        </h2>

        <label>${t.quantity}</label>
        <input id="editQuantity" type="number"
            min="0.01" step="any"
            value="${item.quantity}" style="${inputStyle}">

        <label>${t.previous}</label>
        <input id="editPreviousPrice" type="number"
            min="0" step="any"
            value="${item.previousPrice}" style="${inputStyle}">

        <label>${t.current}</label>
        <input id="editCurrentPrice" type="number"
            min="0" step="any"
            value="${item.currentPrice}" style="${inputStyle}">

        <div style="display:flex;gap:10px;margin-top:20px;">
            <button id="updateGroceryItem"
                style="${buttonStyle}">${t.save}</button>

            <button id="closeEdit"
                style="${cancelStyle}">${t.cancel}</button>
        </div>
    `;

    modal.appendChild(panel);
    document.body.appendChild(modal);

    document.getElementById("closeEdit")
        .addEventListener("click", () => modal.remove());

    document.getElementById("updateGroceryItem")
        .addEventListener("click", () => {

            const quantity = Number(
                document.getElementById("editQuantity").value
            );

            const previous = Number(
                document.getElementById("editPreviousPrice").value
            );

            const current = Number(
                document.getElementById("editCurrentPrice").value
            );

            if (
                !Number.isFinite(quantity) || quantity <= 0 ||
                !Number.isFinite(previous) || previous < 0 ||
                !Number.isFinite(current) || current < 0
            ) {
                alert("Please enter valid quantity and prices.");
                return;
            }

            item.quantity = quantity;
            item.previousPrice = previous;
            item.currentPrice = current;

            priceHistory[item.name] = {
                price: current
            };

            saveData();

            modal.remove();

            renderGroceryList();
            renderGroceryItems();

        });

}

// -----------------------------------------------------
// CLEAR LIST
// -----------------------------------------------------

clearButton.addEventListener("click", () => {

    if (!groceryList.length) {
        return;
    }

    if (confirm(translations[currentLanguage].confirmClear)) {

        groceryList = [];

        saveData();

        renderGroceryItems();
        renderGroceryList();

    }

});

// -----------------------------------------------------
// LANGUAGE SWITCHING
// -----------------------------------------------------

languageSelect.addEventListener("change", () => {

    currentLanguage = languageSelect.value;

    const t = translations[currentLanguage];

    selectHeading.textContent = t.select;
    listHeading.textContent = t.list;

    customItemInput.placeholder = t.custom;
    addCustomItemButton.textContent = "+ " + t.add;

    document.querySelector(".language-section label")
        .textContent = t.language;

    document.querySelector(".total-section span")
        .textContent = t.total;

    clearButton.textContent = t.clear;

    const summaryCard = clearButton.closest(".card");

    summaryCard.querySelectorAll("p")[0].childNodes[0].textContent =
        t.items + ": ";

    summaryCard.querySelectorAll("p")[1].childNodes[0].textContent =
        t.purchased + ": ";

    groceryList.forEach(item => {

        if (item.translations) {
            item.displayName = item.translations[
                currentLanguage === "as" ? 1 :
                currentLanguage === "hi" ? 2 : 0
            ];
        } else if (item.originalName) {
            item.displayName = item.originalName;
        }

    });

    renderAlphabet();
    renderGroceryItems();
    renderGroceryList();

});

// -----------------------------------------------------
// INITIALISE APPLICATION
// -----------------------------------------------------

function initializeApp() {

    // Remember custom item names independently
    groceryList.forEach(item => {
        if (!item.displayName) {
            item.displayName = item.name;
        }
    });

    renderAlphabet();
    renderGroceryItems();
    renderGroceryList();

}

initializeApp();

// =====================================================
// PRINT AND SHARE GROCERY LIST
// =====================================================

function createGroceryMessage() {

    if (groceryList.length === 0) {
        alert("Your grocery list is empty!");
        return "";
    }

    let message = "🛒 MY GROCERY SHOPPING LIST\n";
    message += "━━━━━━━━━━━━━━━━━━━━\n\n";

    groceryList.forEach((item, index) => {

        const itemTotal = item.quantity * item.currentPrice;

        message += `${index + 1}. ${item.displayName || item.name}\n`;

        message += `   Quantity: ${item.quantity} ${item.unit}\n`;

        message += `   Previous Price: ₹${Number(item.previousPrice).toFixed(2)}\n`;

        message += `   Current Price: ₹${Number(item.currentPrice).toFixed(2)}\n`;

        message += `   Total: ₹${itemTotal.toFixed(2)}\n`;

        message += item.purchased ? "   ✓ Purchased\n\n" : "   ☐ Pending\n\n";

    });

    const total = groceryList.reduce(
        (sum, item) => sum + item.quantity * item.currentPrice,
        0
    );

    message += "━━━━━━━━━━━━━━━━━━━━\n";
    message += `💰 ESTIMATED TOTAL: ₹${total.toFixed(2)}\n`;
    message += `📦 TOTAL ITEMS: ${groceryList.length}\n`;
    message += `✓ PURCHASED: ${groceryList.filter(item => item.purchased).length}\n`;
    message += "\nCreated with BIDYUTSCREATIONS";

    return message;
}


// PRINT / SAVE AS PDF

document.getElementById("printList").addEventListener("click", () => {

    if (!groceryList.length) {
        alert("Please add grocery items first.");
        return;
    }

    window.print();

});


// SHARE GROCERY LIST

document.getElementById("shareList").addEventListener("click", async () => {

    const message = createGroceryMessage();

    if (!message) return;

    if (navigator.share) {

        try {

            await navigator.share({
                title: "My Grocery Shopping List",
                text: message
            });

        } catch (error) {

            if (error.name !== "AbortError") {
                alert("Sharing was not completed.");
            }

        }

    } else {

        try {

            await navigator.clipboard.writeText(message);

            alert("Grocery list copied! You can now paste and send it.");

        } catch (error) {

            alert("Sharing is unavailable in this browser.");

        }

    }

});


// SEND THROUGH WHATSAPP

document.getElementById("whatsappList").addEventListener("click", () => {

    const message = createGroceryMessage();

    if (!message) return;

    const whatsappURL =
        "https://wa.me/?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});

