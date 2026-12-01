
/* ============================================================
   SMART GROCERY LIST & PRICE TRACKER
   BIDYUTSCREATIONS
   Create • Inspire • Grow
   English | Assamese | Hindi
   Phonetic Typing | Voice Input
============================================================ */


/* ===================== 1. BUILT-IN DATABASE ===================== */

// Format: [unique ID, English, Assamese, Hindi]

const builtInGroceryDatabase = [

    // BASIC GROCERY
    ["atta","Atta","আটা","आटा"],
    ["arhar-dal","Arhar Dal","ৰহৰ দাইল","अरहर दाल"],
    ["besan","Besan","বেচন","बेसन"],
    ["black-chana","Black Chana","ক'লা বুট","काला चना"],
    ["white-chana","White Chana","বগা বুট","काबुली चना"],
    ["chana-dal","Chana Dal","বুটৰ দাইল","चना दाल"],
    ["corn-flour","Corn Flour","কৰ্ণ ফ্ল'ৰ","कॉर्न फ्लोर"],
    ["cornflakes","Cornflakes","কৰ্ণফ্লেক্স","कॉर्नफ्लेक्स"],
    ["flour","Maida","ময়দা","मैदा"],
    ["idli-rice","Idli Rice","ইডলি চাউল","इडली चावल"],
    ["lentils","Masoor Dal","মচুৰ দাইল","मसूर दाल"],
    ["masoor-whole","Whole Masoor","গোটা মচুৰ","साबुत मसूर"],
    ["moong-dal","Moong Dal","মগু দাইল","मूंग दाल"],
    ["oats","Oats","ওটছ","ओट्स"],
    ["rice","Rice","চাউল","चावल"],
    ["sattu","Sattu","সত্তু","सत्तू"],
    ["semolina","Suji","চুজি","सूजी"],
    ["soybean","Soybean","ছয়াবিন","सोयाबीन"],
    ["toor-dal","Toor Dal","তুৰ দাইল","तूर दाल"],
    ["urad-dal","Urad Dal","মাটি মাহৰ দাইল","उड़द दाल"],
    ["wheat","Wheat","ঘেঁহু","गेहूं"],
    ["rajma","Rajma","ৰাজমাহ","राजमा"],

    // VEGETABLES
    ["beans","Beans","বীন","बीन्स"],
    ["beetroot","Beetroot","বীট","चुकंदर"],
    ["bitter-gourd","Bitter Gourd","কেৰেলা","करेला"],
    ["bottle-gourd","Bottle Gourd","জাতিলাও","लौकी"],
    ["brinjal","Brinjal","বেঙেনা","बैंगन"],
    ["broccoli","Broccoli","ব্ৰকলি","ब्रोकली"],
    ["cabbage","Cabbage","বন্ধাকবি","पत्तागोभी"],
    ["capsicum","Capsicum","কেপচিকাম","शिमला मिर्च"],
    ["carrot","Carrot","গাজৰ","गाजर"],
    ["cauliflower","Cauliflower","ফুলকবি","फूलगोभी"],
    ["chilli","Green Chilli","কেঁচা জলকীয়া","हरी मिर्च"],
    ["cucumber","Cucumber","তিয়ঁহ","खीरा"],
    ["drumstick","Drumstick","মৰিঙা","सहजन"],
    ["garlic","Garlic","নহৰু","लहसुन"],
    ["ginger","Ginger","আদা","अदरक"],
    ["green-peas","Green Peas","সেউজীয়া মটৰ","हरी मटर"],
    ["ladies-finger","Ladies Finger","ভেণ্ডি","भिंडी"],
    ["mushroom","Mushroom","ভেঁকুৰ","मशरूम"],
    ["onion","Onion","পিয়াঁজ","प्याज"],
    ["potato","Potato","আলু","आलू"],
    ["pumpkin","Pumpkin","ৰঙালাও","कद्दू"],
    ["radish","Radish","মূলা","मूली"],
    ["ridge-gourd","Ridge Gourd","জিকা","तुरई"],
    ["spinach","Spinach","পালেং শাক","पालक"],
    ["spring-onion","Spring Onion","পিয়াঁজৰ পাত","हरा प्याज"],
    ["sweet-potato","Sweet Potato","মিঠা আলু","शकरकंद"],
    ["tomato","Tomato","বিলাহী","टमाटर"],
    ["coriander-leaves","Coriander Leaves","ধনীয়া পাত","हरा धनिया"],
    ["curry-leaves","Curry Leaves","তেজপাত","करी पत्ता"],
    ["mint","Mint Leaves","পদিনা পাত","पुदीना"],
    ["peas","Peas","মটৰ","मटर"],

    // FRUITS
    ["apple","Apple","আপেল","सेब"],
    ["banana","Banana","কল","केला"],
    ["coconut","Coconut","নাৰিকল","नारियल"],
    ["dates","Dates","খেজুৰ","खजूर"],
    ["grapes","Grapes","আঙুৰ","अंगूर"],
    ["guava","Guava","মধুৰিআম","अमरूद"],
    ["jackfruit","Jackfruit","কঁঠাল","कटहल"],
    ["lemon","Lemon","নেমু","नींबू"],
    ["litchi","Litchi","লিচু","लीची"],
    ["mango","Mango","আম","आम"],
    ["muskmelon","Muskmelon","খৰমুজ","खरबूजा"],
    ["orange","Orange","কমলা","संतरा"],
    ["papaya","Papaya","অমিতা","पपीता"],
    ["pineapple","Pineapple","মাটিকঁঠাল","अनानास"],
    ["pomegranate","Pomegranate","ডালিম","अनार"],
    ["watermelon","Watermelon","তৰমুজ","तरबूज"],

    // SPICES AND MASALA
    ["bay-leaf","Bay Leaf","তেজপাত","तेज पत्ता"],
    ["black-pepper","Black Pepper","জালুক","काली मिर्च"],
    ["cardamom","Cardamom","ইলাচি","इलायची"],
    ["cinnamon","Cinnamon","ডালচেনি","दालचीनी"],
    ["cloves","Cloves","লং","लौंग"],
    ["coriander-seeds","Coriander Seeds","ধনীয়া","धनिया"],
    ["coriander-powder","Coriander Powder","ধনীয়া গুড়ি","धनिया पाउडर"],
    ["cumin","Cumin Seeds","জিৰা","जीरा"],
    ["cumin-powder","Cumin Powder","জিৰা গুড়ি","जीरा पाउडर"],
    ["fenugreek","Fenugreek Seeds","মেথি","मेथी"],
    ["garam-masala","Garam Masala","গৰম মচলা","गरम मसाला"],
    ["mustard-seeds","Mustard Seeds","সৰিয়হ","सरसों"],
    ["red-chilli-powder","Red Chilli Powder","জলকীয়া গুড়ি","लाल मिर्च पाउडर"],
    ["turmeric","Turmeric","হালধি","हल्दी"],

    // DAIRY AND FOOD PRODUCTS
    ["butter","Butter","মাখন","मक्खन"],
    ["cheese","Cheese","চীজ","चीज"],
    ["condensed-milk","Condensed Milk","ঘন গাখীৰ","कंडेंस्ड मिल्क"],
    ["cream","Cream","ক্ৰীম","क्रीम"],
    ["egg","Egg","কণী","अंडा"],
    ["fish","Fish","মাছ","मछली"],
    ["ghee","Ghee","ঘিউ","घी"],
    ["meat","Meat","মাংস","मांस"],
    ["milk","Milk","গাখীৰ","दूध"],
    ["paneer","Paneer","পনীৰ","पनीर"],
    ["purobi-curd","Purobi Curd","পূৰবী দৈ","पूरबी दही"],
    ["purobi-milk","Purobi Milk","পূৰবী গাখীৰ","पूरबी दूध"],
    ["tofu","Tofu","টোফু","टोफू"],
    ["soy-milk","Soy Milk","ছয়াবিনৰ গাখীৰ","सोया दूध"],
    ["yogurt","Yogurt","যোগাৰ্ট","योगर्ट"],

    // OIL, SUGAR AND OTHER ITEMS
    ["badam","Badam","বাদাম","बादाम"],
    ["papad","Papad","পাপৰ","पापड़"],
    ["honey","Honey","মৌ","शहद"],
    ["mustard-oil","Mustard Oil","সৰিয়হৰ তেল","सरसों का तेल"],
    ["namkeen","Namkeen","নমকিন","नमकीन"],
    ["noodles","Noodles","নুডলছ","नूडल्स"],
    ["oil","Cooking Oil","ৰন্ধন তেল","खाने का तेल"],
    ["peanuts","Peanuts","বাদাম","मूंगफली"],
    ["refined-oil","Refined Oil","মিঠা তেল","रिफाइंड तेल"],
    ["salt","Salt","নিমখ","नमक"],
    ["sugar","Sugar","চেনি","चीनी"],
    ["vermicelli","Vermicelli","চেৱৈ","सेवई"],

    // BEVERAGES
    ["coffee","Coffee","কফি","कॉफी"],
    ["coca-cola","Coca-Cola","কোকা-কোলা","कोका-कोला"],
    ["pepsi","Pepsi","পেপচি","पेप्सी"],
    ["tea","Tea","চাহ","चाय"],
    ["water-bottle","Water Bottle","পানীৰ বটল","पानी की बोतल"],

    // ASSAMESE AND REGIONAL ITEMS
    ["akhoi","Popped Rice","আখৈ","लाई"],
    ["doi","Doi","দৈ","दही"],
    ["gur","Gur","গুৰ","गुड़"],
    ["muri","Puffed Rice","মুড়ি","मुरमुरा"],
    ["pitha","Pitha","পিঠা","पीठा"],
    ["sira","Chira","চিৰা","चिउड़ा"],
    ["til","Sesame Seeds","তিল","तिल"],

    // HOUSEHOLD ITEMS
    ["colgate","Colgate Toothpaste","কলগেট","कोलगेट"],
    ["detergent","Detergent","ডিটাৰজেণ্ট","डिटर्जेंट"],
    ["dishwash-liquid","Dishwash Liquid","বাচন ধোৱা তৰল","बर्तन धोने का लिक्विड"],
    ["floor-cleaner","Floor Cleaner","মজিয়া চাফা কৰা তৰল","फ्लोर क्लीनर"],
    ["shampoo","Shampoo","চেম্পু","शैम्पू"],
    ["soap","Bath Soap","গা ধোৱা চাবোন","नहाने का साबुन"],
    ["tissue-paper","Tissue Paper","টিছ্যু পেপাৰ","टिश्यू पेपर"],
    ["toilet-cleaner","Toilet Cleaner","টয়লেট ক্লিনাৰ","टॉयलेट क्लीनर"],
    ["toothbrush","Toothbrush","দাঁত ঘঁহা ব্ৰাছ","टूथब्रश"],
    ["washing-powder","Washing Powder","কাপোৰ ধোৱা পাউডাৰ","कपड़े धोने का पाउडर"]

].map(([id,en,as,hi]) => ({
    id,
    names:{en,as,hi},
    defaultUnit:"kg",
    isCustom:false
}));


// Keep one database entry per unique ID.

const groceryDatabase = Array.from(
    new Map(
        builtInGroceryDatabase.map(item => [item.id,item])
    ).values()
);


/* ===================== 2. TRANSLATIONS ===================== */

const translations = {
    en:{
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
        currentPrice:"Price",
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
        priceKg:"Price per kilogram (₹)",
        priceLitre:"Price per litre (₹)",
        priceEach:"Price per piece / packet / bottle (₹)",
        hintKg:"Enter the price for 1 kilogram.",
        hintLitre:"Enter the price for 1 litre.",
        hintEach:"Enter the price for one individual item.",
        calculatedCost:"Calculated item cost",
        enterPrice:"Enter quantity and price",
        kg:"Kilogram",
        g:"Gram",
        L:"Litre",
        ml:"Millilitre",
        Pieces:"Pieces",
        Packets:"Packets",
        Dozen:"Dozen",
        Bottles:"Bottles",
        listening:"Listening...",
        voiceReady:"Speak the grocery item.",
        voiceUnsupported:"Voice input is not supported. Please use Google Chrome.",
        voiceRecognised:"Recognised",
        voiceFailed:"Voice input failed. Please try again.",
        copied:"List copied. You can paste it anywhere.",
        phoneticHint:"Type using English letters to write in Assamese or Hindi."
    },

    as:{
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
        currentPrice:"মূল্য",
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
        priceKg:"প্ৰতি কিলোগ্ৰামৰ মূল্য (₹)",
        priceLitre:"প্ৰতি লিটাৰৰ মূল্য (₹)",
        priceEach:"প্ৰতি সামগ্ৰী / পেকেট / বটলৰ মূল্য (₹)",
        hintKg:"১ কিলোগ্ৰামৰ মূল্য লিখক।",
        hintLitre:"১ লিটাৰৰ মূল্য লিখক।",
        hintEach:"এটা সামগ্ৰীৰ মূল্য লিখক।",
        calculatedCost:"হিচাপ কৰা সামগ্ৰীৰ মূল্য",
        enterPrice:"পৰিমাণ আৰু মূল্য লিখক",
        kg:"কিলোগ্ৰাম",
        g:"গ্ৰাম",
        L:"লিটাৰ",
        ml:"মিলিলিটাৰ",
        Pieces:"টা",
        Packets:"পেকেট",
        Dozen:"ডজন",
        Bottles:"বটল",
        listening:"শুনা হৈছে...",
        voiceReady:"সামগ্ৰীৰ নাম কওক।",
        voiceUnsupported:"এই ব্ৰাউজাৰত Voice Input উপলব্ধ নহয়। Google Chrome ব্যৱহাৰ কৰক।",
        voiceRecognised:"চিনাক্ত কৰা হৈছে",
        voiceFailed:"Voice Input-ত সমস্যা হৈছে। পুনৰ চেষ্টা কৰক।",
        copied:"তালিকাখন কপি কৰা হৈছে। এতিয়া যিকোনো ঠাইত পেষ্ট কৰিব পাৰিব।",
        phoneticHint:"ইংৰাজী আখৰেৰে টাইপ কৰি অসমীয়াত বা হিন্দীত লিখক।"
    },

    hi:{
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
        currentPrice:"कीमत",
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
        priceKg:"प्रति किलोग्राम कीमत (₹)",
        priceLitre:"प्रति लीटर कीमत (₹)",
        priceEach:"प्रति पीस / पैकेट / बोतल कीमत (₹)",
        hintKg:"1 किलोग्राम की कीमत दर्ज करें।",
        hintLitre:"1 लीटर की कीमत दर्ज करें।",
        hintEach:"एक सामान की कीमत दर्ज करें।",
        calculatedCost:"गणना की गई कीमत",
        enterPrice:"मात्रा और कीमत दर्ज करें",
        kg:"किलोग्राम",
        g:"ग्राम",
        L:"लीटर",
        ml:"मिलीलीटर",
        Pieces:"नग",
        Packets:"पैकेट",
        Dozen:"दर्जन",
        Bottles:"बोतल",
        listening:"सुन रहा है...",
        voiceReady:"सामान का नाम बोलें।",
        voiceUnsupported:"इस ब्राउज़र में Voice Input उपलब्ध नहीं है। Google Chrome का उपयोग करें।",
        voiceRecognised:"पहचाना गया",
        voiceFailed:"Voice Input काम नहीं कर रहा है। कृपया फिर कोशिश करें।",
        copied:"सूची कॉपी हो गई है। अब आप इसे कहीं भी पेस्ट कर सकते हैं।",
        phoneticHint:"अंग्रेज़ी अक्षरों में टाइप करके हिन्दी या असमिया लिखें।"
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

let languageSelect;
let alphabetContainer;
let groceryItemsContainer;
let groceryListContainer;
let customItemInput;
let addCustomItemButton;
let grandTotalElement;
let totalItemsElement;
let purchasedItemsElement;
let clearListButton;
let printButton;
let shareButton;
let whatsappButton;
let voiceInputButton;
let voiceStatus;

let sanscriptPromise = null;


/* ===================== 6. HELPERS ===================== */

function t(key) {
    return translations[selectedLanguage]?.[key]
        ?? translations.en[key]
        ?? key;
}

function getItemName(item) {

    // A manually edited name takes priority over database translations.
    if (item?.name) {
        return item.name;
    }

    if (item?.names && typeof item.names === "object") {
        return item.names[selectedLanguage]
            || item.names.en
            || "";
    }

    return "";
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

    const number = Number(value);
    const amount = Number.isFinite(number) ? number : 0;

    return new Intl.NumberFormat("en-IN", {
        style:"currency",
        currency:"INR",
        minimumFractionDigits:2,
        maximumFractionDigits:2
    }).format(amount);
}

function generateId() {
    return "grocery_" + Date.now() + "_" +
        Math.random().toString(36).slice(2,8);
}

function normalizeName(value) {
    return String(value ?? "").trim().toLocaleLowerCase();
}


/* ===================== 7. PHONETIC TYPING ENGINE ===================== */

// Load Sanscript automatically. No extra HTML script tag is required.

function loadSanscript() {

    if (window.Sanscript && typeof window.Sanscript.t === "function") {
        return Promise.resolve(window.Sanscript);
    }

    if (sanscriptPromise) {
        return sanscriptPromise;
    }

    sanscriptPromise = new Promise((resolve, reject) => {

        const script = document.createElement("script");

        script.src =
            "https://cdn.jsdelivr.net/npm/@indic-transliteration/sanscript@1.3.3/sanscript.js";

        script.async = true;

        script.onload = () => {

            if (window.Sanscript && typeof window.Sanscript.t === "function") {
                resolve(window.Sanscript);
            } else {
                reject(new Error("Sanscript loaded but its API was not found."));
            }
        };

        script.onerror = () => {
            reject(new Error("Unable to load the transliteration library."));
        };

        document.head.appendChild(script);
    });

    return sanscriptPromise;
}


function transliterateText(romanText) {

    if (selectedLanguage === "en") {
        return romanText;
    }

    if (!window.Sanscript || typeof window.Sanscript.t !== "function") {
        return romanText;
    }

    const targetScript =
        selectedLanguage === "as" ? "assamese" : "devanagari";

    try {

        let result = window.Sanscript.t(
            romanText,
            "itrans",
            targetScript,
            {
                syncope: selectedLanguage === "hi"
            }
        );

        // Remove an unwanted halant at the end of a word.
        if (selectedLanguage === "as") {
            result = result.replace(/্(?=$|[\s.,!?'-])/g, "");
        }

        if (selectedLanguage === "hi") {
            result = result.replace(/्(?=$|[\s.,!?'-])/g, "");
        }

        return result;

    } catch (error) {

        console.error("Transliteration error:", error);

        return romanText;
    }
}


// Attach phonetic typing to an input field.

function enablePhoneticTyping(input) {

    if (!input || input.dataset.phoneticReady === "true") {
        return;
    }

    input.dataset.phoneticReady = "true";

    let romanBuffer = "";
    let lastRenderedValue = "";


    input.addEventListener("focus", () => {

        // Keep existing Roman text if it is already present.
        const currentValue = input.value;

        romanBuffer = /^[\x00-\x7F]*$/.test(currentValue)
            ? currentValue
            : "";

        lastRenderedValue = currentValue;
    });


    function renderPhoneticText() {

        // Do not convert English typing.
        if (selectedLanguage === "en") {
            input.value = romanBuffer;
            lastRenderedValue = input.value;
            return;
        }

        const converted = transliterateText(romanBuffer);

        input.value = converted;
        lastRenderedValue = converted;

        input.setSelectionRange(
            input.value.length,
            input.value.length
        );
    }


    function prepareRomanBuffer() {

        // If the user selected all text, start a new word.
        if (
            input.selectionStart === 0 &&
            input.selectionEnd === input.value.length
        ) {
            romanBuffer = "";
            return;
        }

        // If the input was changed externally, rebuild the buffer
        // only when the current value is ordinary Roman text.
        if (input.value !== lastRenderedValue) {

            if (/^[\x00-\x7F]*$/.test(input.value)) {
                romanBuffer = input.value;
            } else {
                romanBuffer = "";
            }
        }
    }


    input.addEventListener("keydown", event => {

        if (selectedLanguage === "en") {
            return;
        }

        // Allow browser shortcuts and navigation keys.
        if (
            event.ctrlKey ||
            event.metaKey ||
            event.altKey ||
            event.key === "Tab" ||
            event.key === "Enter" ||
            event.key.startsWith("Arrow") ||
            event.key === "Home" ||
            event.key === "End"
        ) {
            return;
        }

        if (event.key === "Backspace" || event.key === "Delete") {

            event.preventDefault();

            prepareRomanBuffer();

            if (
                input.selectionStart === 0 &&
                input.selectionEnd === input.value.length
            ) {
                romanBuffer = "";
            } else {
                romanBuffer = romanBuffer.slice(
                    0,
                    event.key === "Backspace"
                        ? -1
                        : Math.max(0, romanBuffer.length - 1)
                );
            }

            renderPhoneticText();
            return;
        }

        // Accept English letters, numbers, spaces and common punctuation.
        if (
            event.key.length === 1 &&
            /^[a-zA-Z0-9 .,!?'-]$/.test(event.key)
        ) {

            event.preventDefault();

            prepareRomanBuffer();

            romanBuffer += event.key;

            // Wait for the library if it has not loaded yet.
            loadSanscript()
                .then(renderPhoneticText)
                .catch(error => {
                    console.error("Phonetic typing unavailable:", error);
                    setVoiceStatus(
                        "Phonetic typing could not load. Check your internet connection."
                    );
                });
        }
    });


    input.addEventListener("paste", event => {

        if (selectedLanguage === "en") {
            return;
        }

        event.preventDefault();

        const pastedText =
            event.clipboardData.getData("text");

        prepareRomanBuffer();

        romanBuffer += pastedText;

        loadSanscript()
            .then(renderPhoneticText)
            .catch(error => {
                console.error("Paste transliteration error:", error);
            });
    });


    // Start loading the library when the input is first prepared.
    loadSanscript().catch(error => {
        console.error("Sanscript loading error:", error);
    });
}


/* ===================== 8. STORAGE ===================== */

function saveData() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(groceryList)
        );

    } catch (error) {

        console.error("Storage error:", error);

        alert("Unable to save your grocery list in this browser.");
    }
}


function loadData() {

    try {

        const savedList = localStorage.getItem(STORAGE_KEY);

        const parsedList = savedList
            ? JSON.parse(savedList)
            : [];

        groceryList = Array.isArray(parsedList)
            ? parsedList
                .filter(item => item && typeof item === "object")
                .map(item => ({

                    ...item,

                    id:item.id || generateId(),

                    quantity:
                        Number.isFinite(Number(item.quantity)) &&
                        Number(item.quantity) > 0
                            ? Number(item.quantity)
                            : 1,

                    unit:unitOptions.includes(item.unit)
                        ? item.unit
                        : "kg",

                    currentPrice:
                        Number.isFinite(Number(item.currentPrice))
                            ? Number(item.currentPrice)
                            : 0,

                    purchased:Boolean(item.purchased)
                }))
            : [];

        saveData();

    } catch (error) {

        console.error("Loading error:", error);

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

        if (element) {
            element.textContent = t(key);
        }
    });


    const customLabel = document.getElementById("customLabel");

    if (customLabel) {
        customLabel.textContent = t("customLabel");
    }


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

    const letters =
        alphabetDatabase[selectedLanguage] || alphabetDatabase.en;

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

    const items = groceryDatabase.filter(item => {

        const name = getItemName(item);

        return name.toLocaleLowerCase().startsWith(
            selectedLetter.toLocaleLowerCase()
        );
    });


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


/* ===================== 12. PRICE CALCULATIONS ===================== */

// kg and g prices are entered per kilogram.
// L and ml prices are entered per litre.
// Pieces, Packets and Bottles are priced individually.
// One Dozen = 12 items.

function getPriceMultiplier(unit) {

    if (unit === "g" || unit === "ml") return 0.001;

    if (unit === "Dozen") return 12;

    return 1;
}


function calculateItemTotal(item) {

    const quantity = Number(item.quantity);
    const price = Number(item.currentPrice);

    if (
        !Number.isFinite(quantity) ||
        !Number.isFinite(price)
    ) {
        return 0;
    }

    const total =
        quantity * price * getPriceMultiplier(item.unit);

    return Math.round((total + Number.EPSILON) * 100) / 100;
}


/* ===================== 13. ITEM POPUP ===================== */

function openItemForm(
    databaseItem = null,
    existingItem = null,
    customName = ""
) {

    const isEditing = Boolean(existingItem?.id);

    const itemName = isEditing
        ? getItemName(existingItem)
        : databaseItem
            ? getItemName(databaseItem)
            : customName;


    const currentUnit = unitOptions.includes(existingItem?.unit)
        ? existingItem.unit
        : databaseItem?.defaultUnit || "kg";


    document.getElementById("groceryItemModal")?.remove();


    const modal = document.createElement("div");

    modal.id = "groceryItemModal";
    modal.className = "grocery-modal";


    modal.innerHTML = `

        <div class="grocery-modal-content">

            <label for="itemNameInput">Item Name</label>

            <input
                type="text"
                id="itemNameInput"
                value="${escapeHTML(itemName)}"
                autocomplete="off"
            >

            <label>${escapeHTML(t("quantity"))}</label>

            <input
                type="number"
                id="itemQuantity"
                min="0.01"
                step="any"
                value="${escapeHTML(existingItem?.quantity ?? 1)}"
            >

            <label>${escapeHTML(t("unit"))}</label>

            <div class="unit-options" id="unitChoices">

                ${unitOptions.map(unit => `

                    <button
                        type="button"
                        class="unit-choice ${unit === currentUnit ? "active" : ""}"
                        data-unit="${escapeHTML(unit)}"
                    >
                        ${escapeHTML(t(unit))}
                    </button>

                `).join("")}

            </div>


            <label>${escapeHTML(t("quantity"))}</label>

            <div class="quantity-presets" id="quantityPresets"></div>


            <div class="price-entry-box">

                <label id="unitPriceLabel"></label>

                <input
                    type="number"
                    id="currentPrice"
                    min="0"
                    step="any"
                    placeholder="${escapeHTML(t("currentPrice"))}"
                    value="${
                        existingItem && Number(existingItem.currentPrice) > 0
                            ? escapeHTML(existingItem.currentPrice)
                            : ""
                    }"
                >

                <small id="unitPriceHint"></small>

            </div>


            <div class="price-summary">

                <strong>${escapeHTML(t("calculatedCost"))}:</strong>

                <div id="calculatedItemTotal">₹0.00</div>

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


    const itemNameInput = modal.querySelector("#itemNameInput");
    const quantityInput = modal.querySelector("#itemQuantity");
    const priceInput = modal.querySelector("#currentPrice");

    const presetsContainer = modal.querySelector("#quantityPresets");

    const unitPriceLabel = modal.querySelector("#unitPriceLabel");
    const unitPriceHint = modal.querySelector("#unitPriceHint");
    const totalDisplay = modal.querySelector("#calculatedItemTotal");

    const unitButtons = modal.querySelectorAll(".unit-choice");


    // Enable Assamese and Hindi phonetic typing in the item-name field.
    enablePhoneticTyping(itemNameInput);


    let selectedUnit = currentUnit;


    function getUnitCategory(unit) {

        if (["kg","g"].includes(unit)) return "weight";

        if (["L","ml"].includes(unit)) return "liquid";

        return "each";
    }


    function updatePriceLabel() {

        const category = getUnitCategory(selectedUnit);

        if (category === "weight") {

            unitPriceLabel.textContent = t("priceKg");
            unitPriceHint.textContent = t("hintKg");

        } else if (category === "liquid") {

            unitPriceLabel.textContent = t("priceLitre");
            unitPriceHint.textContent = t("hintLitre");

        } else {

            unitPriceLabel.textContent = t("priceEach");
            unitPriceHint.textContent = t("hintEach");
        }
    }


    function calculateTotal() {

        const quantity = Number(quantityInput.value);
        const priceText = priceInput.value.trim();
        const rate = Number(priceText);

        if (
            !Number.isFinite(quantity) ||
            quantity <= 0 ||
            priceText === "" ||
            !Number.isFinite(rate) ||
            rate < 0
        ) {
            return null;
        }

        const total =
            quantity * rate * getPriceMultiplier(selectedUnit);

        return Math.round((total + Number.EPSILON) * 100) / 100;
    }


    function updateCalculations() {

        const total = calculateTotal();

        totalDisplay.textContent =
            total === null
                ? t("enterPrice")
                : formatCurrency(total);
    }


    function renderPresets() {

        presetsContainer.innerHTML = "";

        const presets =
            quantityPresets[selectedUnit] || [1,2,3,5];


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

                updateCalculations();
            });


            presetsContainer.appendChild(button);
        });
    }


    unitButtons.forEach(button => {

        button.addEventListener("click", () => {

            const previousCategory = getUnitCategory(selectedUnit);

            selectedUnit = button.dataset.unit;

            const newCategory = getUnitCategory(selectedUnit);


            unitButtons.forEach(btn => {

                btn.classList.toggle(
                    "active",
                    btn.dataset.unit === selectedUnit
                );
            });


            quantityInput.value =
                selectedUnit === "g" || selectedUnit === "ml"
                    ? 500
                    : 1;


            if (previousCategory !== newCategory) {
                priceInput.value = "";
            }


            updatePriceLabel();
            renderPresets();
            updateCalculations();
        });
    });


    quantityInput.addEventListener("input", () => {

        presetsContainer.querySelectorAll("button")
            .forEach(button => {

                button.classList.toggle(
                    "active",
                    Number(button.textContent) ===
                    Number(quantityInput.value)
                );
            });

        updateCalculations();
    });


    priceInput.addEventListener("input", updateCalculations);


    modal.querySelector("#cancelGroceryItem")
        .addEventListener("click", () => {
            modal.remove();
        });


    modal.querySelector("#saveGroceryItem")
        .addEventListener("click", () => {

            const finalName = itemNameInput.value.trim();

            const quantity = Number(quantityInput.value);

            const priceText = priceInput.value.trim();

            const unitPrice = Number(priceText);


            if (!finalName) {

                alert(t("enterName"));

                itemNameInput.focus();

                return;
            }


            if (
                !Number.isFinite(quantity) ||
                quantity <= 0
            ) {

                alert(t("invalidQuantity"));

                quantityInput.focus();

                return;
            }


            if (
                priceText === "" ||
                !Number.isFinite(unitPrice) ||
                unitPrice <= 0
            ) {

                alert(t("invalidPrice"));

                priceInput.focus();

                return;
            }


            // Preserve database translations when the name is unchanged.
            const originalNames =
                existingItem?.names ||
                databaseItem?.names ||
                null;

            const nameChanged =
                normalizeName(finalName) !== normalizeName(itemName);

            const savedNames =
                nameChanged ? null : originalNames;

            const savedName =
                savedNames ? null : finalName;


            if (isEditing) {

                const index = groceryList.findIndex(
                    item => item.id === existingItem.id
                );

                if (index !== -1) {

                    groceryList[index] = {

                        ...groceryList[index],

                        names:savedNames,
                        name:savedName,

                        quantity,
                        unit:selectedUnit,
                        currentPrice:unitPrice
                    };
                }

            } else {

                groceryList.push({

                    id:generateId(),

                    databaseId:databaseItem?.id || null,

                    names:savedNames,
                    name:savedName,

                    quantity,
                    unit:selectedUnit,
                    currentPrice:unitPrice,

                    purchased:false
                });
            }


            saveData();

            renderGroceryList();

            modal.remove();
        });


    updatePriceLabel();

    renderPresets();

    updateCalculations();
}


/* ===================== 14. CUSTOM ITEM ===================== */

function addCustomItem() {

    if (!customItemInput) return;

    const name = customItemInput.value.trim();


    if (!name) {

        alert(t("enterName"));

        customItemInput.focus();

        return;
    }


    customItemInput.value = "";

    openItemForm(null, null, name);
}


/* ===================== 15. VOICE INPUT ===================== */

const SpeechRecognitionAPI =
    window.SpeechRecognition || window.webkitSpeechRecognition;

let speechRecognition = null;
let isListening = false;


const speechLanguages = {
    en:"en-IN",
    as:"as-IN",
    hi:"hi-IN"
};


function setVoiceStatus(message) {

    if (voiceStatus) {
        voiceStatus.textContent = message;
    }
}


function startVoiceInput() {

    if (!SpeechRecognitionAPI) {

        setVoiceStatus(t("voiceUnsupported"));

        return;
    }


    if (isListening && speechRecognition) {

        speechRecognition.stop();

        return;
    }


    speechRecognition = new SpeechRecognitionAPI();

    speechRecognition.lang =
        speechLanguages[selectedLanguage] || "en-IN";

    speechRecognition.continuous = false;
    speechRecognition.interimResults = false;
    speechRecognition.maxAlternatives = 1;


    speechRecognition.onstart = () => {

        isListening = true;

        if (voiceInputButton) {

            voiceInputButton.classList.add("listening");

            voiceInputButton.textContent =
                "🔴 " + t("listening");
        }

        setVoiceStatus(t("voiceReady"));
    };


    speechRecognition.onresult = resultEvent => {

        const transcript =
            resultEvent.results?.[0]?.[0]?.transcript?.trim();


        if (transcript && customItemInput) {

            customItemInput.value = transcript;

            customItemInput.focus();

            setVoiceStatus(
                t("voiceRecognised") + ": " + transcript
            );

        } else {

            setVoiceStatus(t("voiceFailed"));
        }
    };


    speechRecognition.onerror = errorEvent => {

        const messages = {

            "not-allowed":
                "Microphone permission was denied. Please allow microphone access.",

            "service-not-allowed":
                "Speech recognition service is unavailable.",

            "no-speech":
                "No speech detected. Please try again.",

            "audio-capture":
                "No microphone was detected.",

            "network":
                "A network error occurred during voice recognition."
        };


        setVoiceStatus(
            messages[errorEvent.error] || t("voiceFailed")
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

        setVoiceStatus(t("voiceFailed"));

        console.error("Voice recognition error:", error);
    }
}


/* ===================== 16. RENDER SHOPPING LIST ===================== */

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

                    ${escapeHTML(item.quantity)}
                    ${escapeHTML(t(item.unit))}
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


    attachListEvents();

    updateTotals();
}


/* ===================== 17. LIST EVENTS ===================== */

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


/* ===================== 18. TOTALS ===================== */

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


/* ===================== 19. CLEAR LIST ===================== */

function clearGroceryList() {

    if (!groceryList.length) return;


    if (confirm(t("confirmClear"))) {

        groceryList = [];

        saveData();

        renderGroceryList();
    }
}


/* ===================== 20. SHARE TEXT ===================== */

function generateShareText() {

    const lines = [];


    lines.push(t("myListTitle"));

    lines.push("------------------------");


    groceryList.forEach((item,index) => {

        lines.push(
            `${index + 1}. ${item.purchased ? "✓ " : ""}${getItemName(item)}`
        );

        lines.push(
            `   ${item.quantity} ${t(item.unit)} | ${formatCurrency(calculateItemTotal(item))}`
        );
    });


    const total = groceryList.reduce(
        (sum,item) => sum + calculateItemTotal(item),
        0
    );


    lines.push("------------------------");

    lines.push(
        `${t("total")}: ${formatCurrency(total)}`
    );

    lines.push("");

    lines.push("BIDYUTSCREATIONS");

    lines.push("Create • Inspire • Grow");


    return lines.join("\n");
}


/* ===================== 21. MOBILE SHARE ===================== */

async function shareGroceryList() {

    if (!groceryList.length) {

        alert(t("emptyList"));

        return;
    }


    const shareText = generateShareText();


    if (navigator.share) {

        try {

            await navigator.share({

                title:t("myListTitle"),

                text:shareText
            });

        } catch (error) {

            if (error.name !== "AbortError") {
                console.error("Share error:", error);
            }
        }

    } else {

        try {

            await navigator.clipboard.writeText(shareText);

            alert(t("copied"));

        } catch (error) {

            window.prompt(
                "Copy your grocery list:",
                shareText
            );
        }
    }
}


/* ===================== 22. WHATSAPP ===================== */

function sendWhatsAppList() {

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
}


/* ===================== 23. PRINT / PDF ===================== */

function printGroceryList() {

    if (!groceryList.length) {

        alert(t("emptyList"));

        return;
    }


    window.print();
}


/* ===================== 24. EVENT INITIALIZATION ===================== */

function attachApplicationEvents() {

    if (addCustomItemButton) {

        addCustomItemButton.addEventListener(
            "click",
            addCustomItem
        );
    }


    if (customItemInput) {

        customItemInput.addEventListener("keydown", keyEvent => {

            if (keyEvent.key === "Enter") {

                keyEvent.preventDefault();

                addCustomItem();
            }
        });

        // Enable phonetic typing in the custom grocery input.
        enablePhoneticTyping(customItemInput);
    }


    if (voiceInputButton) {

        voiceInputButton.addEventListener(
            "click",
            startVoiceInput
        );
    }


    if (clearListButton) {

        clearListButton.addEventListener(
            "click",
            clearGroceryList
        );
    }


    if (shareButton) {

        shareButton.addEventListener(
            "click",
            shareGroceryList
        );
    }


    if (whatsappButton) {

        whatsappButton.addEventListener(
            "click",
            sendWhatsAppList
        );
    }


    if (printButton) {

        printButton.addEventListener(
            "click",
            printGroceryList
        );
    }


    if (languageSelect) {

        languageSelect.addEventListener("change", () => {

            selectedLanguage = translations[languageSelect.value]
                ? languageSelect.value
                : "en";


            selectedLetter =
                alphabetDatabase[selectedLanguage][0];


            updatePageLanguage();
        });
    }
}


/* ===================== 25. INITIALIZATION ===================== */

function initializeApp() {

    // Get HTML elements only after the page has loaded.

    languageSelect = document.getElementById("language");

    alphabetContainer = document.getElementById("alphabet");

    groceryItemsContainer = document.getElementById("groceryItems");

    groceryListContainer = document.getElementById("groceryList");


    customItemInput = document.getElementById("customItem");

    addCustomItemButton = document.getElementById("addCustomItem");


    grandTotalElement = document.getElementById("grandTotal");

    totalItemsElement = document.getElementById("totalItems");

    purchasedItemsElement = document.getElementById("purchasedItems");


    clearListButton = document.getElementById("clearList");

    printButton = document.getElementById("printList");

    shareButton = document.getElementById("shareList");

    whatsappButton = document.getElementById("whatsappList");


    voiceInputButton = document.getElementById("voiceInput");

    voiceStatus = document.getElementById("voiceStatus");


    // Load previously saved shopping list.

    loadData();


    // Read the selected language.

    if (languageSelect && translations[languageSelect.value]) {

        selectedLanguage = languageSelect.value;

    } else {

        selectedLanguage = "en";
    }


    selectedLetter =
        alphabetDatabase[selectedLanguage][0];


    // Attach all application buttons and controls.

    attachApplicationEvents();


    // Display the application.

    updatePageLanguage();


    // Start loading the phonetic typing library.

    loadSanscript()
        .then(() => {
            console.log("Phonetic typing library loaded successfully.");
        })
        .catch(error => {
            console.error("Phonetic typing library could not load:", error);
        });


    console.log(
        "BIDYUTSCREATIONS Grocery App initialized successfully."
    );
}


// Run safely whether app.js is loaded in the head or at the end of body.

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeApp
    );

} else {

    initializeApp();
}


/* ============================================================
   END OF APP.JS
   BIDYUTSCREATIONS
   Create • Inspire • Grow
============================================================ */
