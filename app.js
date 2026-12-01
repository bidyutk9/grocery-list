
/* ============================================================
   SMART GROCERY LIST & PRICE TRACKER
   BIDYUTSCREATIONS
   Create • Inspire • Grow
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
["yogurt","Yogurt","যোগাৰ্ট","योगर्ट"],

/* VEGETABLES */
["bitter-gourd","Bitter Gourd","কেৰেলা","करेला"],
["bottle-gourd","Bottle Gourd","জাতিলাও","लौकी"],
["brinjal","Brinjal","বেঙেনা","बैंगन"],
["broccoli","Broccoli","ব্ৰকলি","ब्रोकली"],
["capsicum","Capsicum","কেপচিকাম","शिमला मिर्च"],
["cucumber","Cucumber","তিয়ঁহ","खीरा"],
["drumstick","Drumstick","সজিনা","सहजन"],
["ladies-finger","Ladies Finger","ভেণ্ডি","भिंडी"],
["mushroom","Mushroom","ভেঁকুৰ","मशरूम"],
["pumpkin","Pumpkin","ৰঙালাও","कद्दू"],
["radish","Radish","মূলা","मूली"],
["ridge-gourd","Ridge Gourd","জিকা","तुरई"],
["sweet-potato","Sweet Potato","মিঠা আলু","शकरकंद"],
["yam","Yam","কচু","जिमीकंद"],
["beetroot","Beetroot","বীট","चुकंदर"],
["coriander-leaves","Coriander Leaves","ধনিয়া পাত","हरा धनिया"],
["curry-leaves","Curry Leaves","নিমখীয়া পাত","करी पत्ता"],
["mint","Mint Leaves","পদিনা","पुदीना"],
["spring-onion","Spring Onion","পিয়াঁজৰ পাত","हरा प्याज"],

/* FRUITS */
["grapes","Grapes","আঙুৰ","अंगूर"],
["guava","Guava","মধুৰি","अमरूद"],
["jackfruit","Jackfruit","কঁঠাল","कटहल"],
["litchi","Litchi","লিচু","लीची"],
["mango","Mango","আম","आम"],
["pineapple","Pineapple","মাটিকঠাল","अनानास"],
["pomegranate","Pomegranate","ডালিম","अनार"],
["watermelon","Watermelon","তিয়ঁহীয়া","तरबूज"],
["muskmelon","Muskmelon","খৰমুজ","खरबूजा"],
["kiwi","Kiwi","কিউই","कीवी"],
["strawberry","Strawberry","ষ্ট্ৰবেৰী","स्ट्रॉबेरी"],

/* SPICES */
["cumin","Cumin Seeds","জিৰা","जीरा"],
["coriander-seeds","Coriander Seeds","ধনিয়া","धनिया"],
["mustard-seeds","Mustard Seeds","সৰিয়হ","सरसों"],
["fenugreek","Fenugreek Seeds","মেথি","मेथी"],
["black-pepper","Black Pepper","জালুক","काली मिर्च"],
["cardamom","Cardamom","ইলাচি","इलायची"],
["cinnamon","Cinnamon","ডালচেনি","दालचीनी"],
["cloves","Cloves","লং","लौंग"],
["bay-leaf","Bay Leaf","তেজপাত","तेज पत्ता"],
["red-chilli-powder","Red Chilli Powder","জলকীয়া গুড়ি","लाल मिर्च पाउडर"],
["coriander-powder","Coriander Powder","ধনিয়া গুড়ি","धनिया पाउडर"],
["cumin-powder","Cumin Powder","জিৰা গুড়ি","जीरा पाउडर"],
["garam-masala","Garam Masala","গৰম মচলা","गरम मसाला"],

/* PULSES AND GRAINS */
["urad-dal","Urad Dal","মাটি মাহৰ দাইল","उड़द दाल"],
["black-chana","Black Chickpeas","ক'লা বুট","काला चना"],
["white-chana","White Chickpeas","বগা বুট","काबुली चना"],
["masoor-whole","Whole Masoor","গোটা মচুৰ","साबुत मसूर"],
["black-eyed-peas","Black-Eyed Peas","লোবিয়া","लोबिया"],
["ragi","Ragi","মাণ্ডিয়া","रागी"],
["oats","Oats","ওটছ","ओट्स"],
["corn-flour","Corn Flour","মাকৈৰ গুড়ি","मक्के का आटा"],
["sattu","Sattu","সাত্তু","सत्तू"],

/* DAIRY AND OTHER FOOD */
["cheese","Cheese","চীজ","चीज़"],
["cream","Fresh Cream","ক্ৰীম","क्रीम"],
["condensed-milk","Condensed Milk","ঘন গাখীৰ","कंडेंस्ड मिल्क"],
["tofu","Tofu","টোফু","टोफू"],
["soy-milk","Soy Milk","ছয়াবিনৰ গাখীৰ","सोया दूध"],
["cornflakes","Cornflakes","কৰ্ণফ্লেক্স","कॉर्नफ्लेक्स"],
["peanut-butter","Peanut Butter","বাদামৰ মাখন","पीनट बटर"],

/* HOUSEHOLD ESSENTIALS */
["dishwash-liquid","Dishwashing Liquid","বাচন ধোৱা তৰল","बर्तन धोने का लिक्विड"],
["floor-cleaner","Floor Cleaner","মজিয়া পৰিষ্কাৰক","फ्लोर क्लीनर"],
["toothpaste","Toothpaste","দাঁত মাজা পেষ্ট","टूथपेस्ट"],
["toothbrush","Toothbrush","দাঁত মাজা ব্ৰাছ","टूथब्रश"],
["washing-powder","Washing Powder","কাপোৰ ধোৱা গুড়ি","कपड़े धोने का पाउडर"],
["tissue-paper","Tissue Paper","টিছ্যু পেপাৰ","टिश्यू पेपर"],
["toilet-cleaner","Toilet Cleaner","শৌচাগাৰ পৰিষ্কাৰক","टॉयलेट क्लीनर"]
].map(([id,en,as,hi]) => ({
    id,
    names: {en,as,hi},
    defaultUnit: "kg",
    isCustom: false
}));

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
    const amount = Math.round(
        (Number(value) + Number.EPSILON) * 100
    ) / 100;

    return new Intl.NumberFormat("en-IN", {
        style:"currency",
        currency:"INR",
        minimumFractionDigits:2,
        maximumFractionDigits:2
    }).format(Number.isFinite(amount) ? amount : 0);
}

function generateId() {
    return "grocery_" + Date.now() + "_" +
        Math.random().toString(36).slice(2,8);
}

function normalizeName(value) {
    return String(value || "").trim().toLocaleLowerCase();
}

/* ===================== PHONETIC TYPING ===================== */

const phoneticMaps = {
    as: {
        vowels: {
            aa:["আ","া"], ii:["ঈ","ী"], ee:["ঈ","ী"],
            uu:["ঊ","ূ"], oo:["ঊ","ূ"],
            ai:["ঐ","ৈ"], oi:["ঐ","ৈ"],
            au:["ঔ","ৌ"], ou:["ঔ","ৌ"],
            a:["অ",""], i:["ই","ি"], e:["এ","ে"],
            u:["উ","ু"], o:["ও","ো"], ri:["ঋ","ৃ"]
        },
        consonants: {
            kh:"খ", gh:"ঘ", ng:"ঙ", chh:"ছ", ch:"চ",
            jh:"ঝ", ny:"ঞ", Th:"ঠ", th:"থ", Dh:"ঢ",
            dh:"ধ", bh:"ভ", ph:"ফ", sh:"শ", Sh:"ষ",
            k:"ক", g:"গ", c:"চ", j:"জ",
            T:"ট", D:"ড", N:"ণ", t:"ত", d:"দ",
            n:"ন", p:"প", b:"ব", m:"ম", y:"য",
            r:"ৰ", l:"ল", w:"ৱ", v:"ৱ", s:"স", h:"হ",
            x:"ক্ষ"
        },
        virama:"্"
    },

    hi: {
        vowels: {
            aa:["आ","ा"], ii:["ई","ी"], ee:["ई","ी"],
            uu:["ऊ","ू"], oo:["ऊ","ू"],
            ai:["ऐ","ै"], oi:["ऐ","ै"],
            au:["औ","ौ"], ou:["औ","ौ"],
            a:["अ",""], i:["इ","ि"], e:["ए","े"],
            u:["उ","ु"], o:["ओ","ो"], ri:["ऋ","ृ"]
        },
        consonants: {
            kh:"ख", gh:"घ", ng:"ङ", chh:"छ", ch:"च",
            jh:"झ", ny:"ञ", Th:"ठ", th:"थ", Dh:"ढ",
            dh:"ध", bh:"भ", ph:"फ", sh:"श", Sh:"ष",
            k:"क", g:"ग", c:"च", j:"ज",
            T:"ट", D:"ड", N:"ण", t:"त", d:"द",
            n:"न", p:"प", b:"ब", m:"म", y:"य",
            r:"र", l:"ल", w:"व", v:"व", s:"स", h:"ह",
            x:"क्ष"
        },
        virama:"्"
    }
};

function transliterateWord(word, language) {

    const map = phoneticMaps[language];

    if (!map || !word) return word;

    // Already written in an Indic script? Leave it unchanged.
    if (/[\u0900-\u0DFF]/.test(word)) return word;

    const input = word.toLowerCase();
    const vowelKeys = Object.keys(map.vowels)
        .sort((a,b) => b.length - a.length);

    const consonantKeys = Object.keys(map.consonants)
        .sort((a,b) => b.length - a.length);

    const tokens = [];

    let position = 0;

    while (position < input.length) {

        let matched = false;

        for (const key of vowelKeys) {
            if (input.startsWith(key, position)) {
                tokens.push({type:"vowel", key});
                position += key.length;
                matched = true;
                break;
            }
        }

        if (matched) continue;

        for (const key of consonantKeys) {
            if (input.startsWith(key.toLowerCase(), position)) {
                tokens.push({type:"consonant", key});
                position += key.length;
                matched = true;
                break;
            }
        }

        if (matched) continue;

        tokens.push({type:"other", value:input[position]});
        position++;
    }

    let output = "";

    for (let i = 0; i < tokens.length; i++) {

        const current = tokens[i];
        const next = tokens[i + 1];

        if (current.type === "vowel") {

            const vowel = map.vowels[current.key];

            const previous = tokens[i - 1];

            if (previous && previous.type === "consonant") {
                output += vowel[1];
            } else {
                output += vowel[0];
            }

        } else if (current.type === "consonant") {

            output += map.consonants[current.key];

            if (next && next.type === "consonant") {
                output += map.virama;
            }

        } else {

            output += current.value;
        }
    }

    return output;
}

function transliterateText(value, language) {

    if (language === "en") return value;

    return value.replace(/[a-zA-Z]+/g, word =>
        transliterateWord(word, language)
    );
}

function convertLastTypedWord(input) {

    if (!input || selectedLanguage === "en") return;

    const cursor = input.selectionStart;

    if (cursor === null || cursor === undefined) return;

    const beforeCursor = input.value.slice(0, cursor);
    const wordMatch = beforeCursor.match(/[a-zA-Z]+$/);

    if (!wordMatch) return;

    const romanWord = wordMatch[0];

    const converted = transliterateWord(
        romanWord,
        selectedLanguage
    );

    const start = cursor - romanWord.length;

    input.setRangeText(
        converted,
        start,
        cursor,
        "end"
    );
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


/* ===================== 12. PRICE MULTIPLIERS ===================== */

function getPriceMultiplier(unit) {
    if (unit === "g" || unit === "ml") return 0.001;
    if (unit === "Dozen") return 12;
    return 1;
}

function calculateItemTotal(item) {
    const quantity = Number(item.quantity);
    const price = Number(item.currentPrice);

    const total = quantity * price * getPriceMultiplier(item.unit);

    return Math.round((total + Number.EPSILON) * 100) / 100;
}


/* ===================== 13. ITEM POPUP ===================== */

function openItemForm(databaseItem = null, existingItem = null) {

    const isEditing = Boolean(existingItem?.id);

    const itemName = existingItem
        ? getItemName(existingItem)
        : databaseItem
            ? getItemName(databaseItem)
            : "";

    const currentUnit = existingItem?.unit ||
        databaseItem?.defaultUnit || "kg";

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
                value="${existingItem?.quantity ?? 1}"
            >

            <label>${escapeHTML(t("unit"))}</label>

            <div class="unit-options" id="unitChoices">
                ${unitOptions.map(unit => `
                    <button
                        type="button"
                        class="unit-choice ${unit === currentUnit ? "active" : ""}"
                        data-unit="${unit}"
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
                    placeholder="Enter actual price"
                    value="${existingItem && Number(existingItem.currentPrice) > 0
                        ? escapeHTML(existingItem.currentPrice)
                        : ""}"
                >

                <small id="unitPriceHint"></small>

            </div>

            <div class="price-summary">

                <strong>${escapeHTML(t("calculatedCost"))}:</strong>

                <div id="calculatedItemTotal">
                    ₹0.00
                </div>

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

    const unitPriceLabel = modal.querySelector("#unitPriceLabel");
    const unitPriceHint = modal.querySelector("#unitPriceHint");
    const totalDisplay = modal.querySelector("#calculatedItemTotal");

    const unitButtons = modal.querySelectorAll(".unit-choice");

    let selectedUnit = currentUnit;


    /* ---------- PRICE LABEL ---------- */

    function updatePriceLabel() {

        if (selectedUnit === "kg" || selectedUnit === "g") {
            unitPriceLabel.textContent = t("priceKg");
            unitPriceHint.textContent = t("hintKg");

        } else if (selectedUnit === "L" || selectedUnit === "ml") {
            unitPriceLabel.textContent = t("priceLitre");
            unitPriceHint.textContent = t("hintLitre");

        } else {
            unitPriceLabel.textContent = t("priceEach");
            unitPriceHint.textContent = t("hintEach");
        }
    }


    /* ---------- CALCULATE ITEM COST ---------- */

    function calculateTotal() {

        const quantity = Number(quantityInput.value);
        const rate = Number(priceInput.value);

        if (
            !Number.isFinite(quantity) ||
            quantity <= 0 ||
            !Number.isFinite(rate) ||
            rate < 0 ||
            priceInput.value.trim() === ""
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


    /* ---------- QUANTITY PRESETS ---------- */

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

                updateCalculations();
            });

            presetsContainer.appendChild(button);
        });
    }


    /* ---------- UNIT SELECTION ---------- */

    unitButtons.forEach(button => {

        button.addEventListener("click", () => {

            const previousUnit = selectedUnit;
            selectedUnit = button.dataset.unit;

            unitButtons.forEach(btn => {
                btn.classList.toggle(
                    "active",
                    btn.dataset.unit === selectedUnit
                );
            });

            // Set a suitable starting quantity for the selected unit.
            if (
                selectedUnit === "g" ||
                selectedUnit === "ml"
            ) {
                quantityInput.value = 500;
            } else {
                quantityInput.value = 1;
            }

            // Keep the entered price when switching between
            // kg and g, or between litres and millilitres.
            // Clear it when changing to a different price category.
            const previousCategory =
                ["kg","g"].includes(previousUnit) ? "weight" :
                ["L","ml"].includes(previousUnit) ? "liquid" : "each";

            const newCategory =
                ["kg","g"].includes(selectedUnit) ? "weight" :
                ["L","ml"].includes(selectedUnit) ? "liquid" : "each";

            if (previousCategory !== newCategory) {
                priceInput.value = "";
            }

            updatePriceLabel();
            renderPresets();
            updateCalculations();
        });
    });


    /* ---------- INPUT EVENTS ---------- */

    quantityInput.addEventListener("input", () => {

        presetsContainer.querySelectorAll("button").forEach(button => {

            button.classList.toggle(
                "active",
                Number(button.textContent) === Number(quantityInput.value)
            );

        });

        updateCalculations();
    });

    priceInput.addEventListener("input", updateCalculations);


    /* ---------- CANCEL ---------- */

    modal.querySelector("#cancelGroceryItem")
        .addEventListener("click", () => {
            modal.remove();
        });


    /* ---------- SAVE ITEM ---------- */

    modal.querySelector("#saveGroceryItem")
        .addEventListener("click", () => {

            const quantity = Number(quantityInput.value);
            const priceText = priceInput.value.trim();
            const unitPrice = Number(priceText);

            if (!Number.isFinite(quantity) || quantity <= 0) {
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


    /* ---------- INITIAL MODAL DISPLAY ---------- */

    updatePriceLabel();
    renderPresets();
    updateCalculations();
}



/* ===================== 14. QUICK CUSTOM ITEM ===================== */


/* ===================== 14. QUICK CUSTOM ITEM ===================== */

function addCustomItem() {

    if (!customItemInput) return;

    const name = transliterateText(
        customItemInput.value.trim(),
        selectedLanguage
    );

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

    // Convert the previous word after a space is entered.
    customItemInput.addEventListener("input", function(event) {

        if (selectedLanguage === "en") return;

        if (event.inputType !== "insertText") return;

        if (event.data !== " ") return;

        const cursor = this.selectionStart;
        const textBefore = this.value.slice(0, cursor);

        const match = textBefore.match(/([a-zA-Z]+) $/);

        if (!match) return;

        const originalWord = match[1];

        const convertedWord = transliterateWord(
            originalWord,
            selectedLanguage
        );

        const start = cursor - originalWord.length - 1;
        const end = cursor - 1;

        this.setRangeText(
            convertedWord,
            start,
            end,
            "end"
        );
    });

    customItemInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            event.preventDefault();
            addCustomItem();
        }
    });
}


/* ===================== 15. VOICE INPUT ===================== */

const SpeechRecognition =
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

    speechRecognition.lang =
        speechLanguages[selectedLanguage] || "en-IN";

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

        const transcript =
            event.results?.[0]?.[0]?.transcript?.trim();

        if (transcript && customItemInput) {

            customItemInput.value = transcript;
            customItemInput.focus();

            setVoiceStatus(
                "Recognised: " + transcript + ". Press Add to List."
            );

        } else {

            setVoiceStatus(
                "Sorry, no item was recognised. Please try again."
            );
        }
    };

    speechRecognition.onerror = event => {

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
            messages[event.error] ||
            "Voice input failed. Please try again."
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

        setVoiceStatus(
            "Unable to start voice input. Please try again."
        );

        console.error("Voice recognition error:", error);
    }
}

if (voiceInputButton) {
    voiceInputButton.addEventListener("click", startVoiceInput);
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
                    ${escapeHTML(t(item.unit) || item.unit)}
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
            `   ${item.quantity} ${t(item.unit) || item.unit} | ${formatCurrency(calculateItemTotal(item))}`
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


/* ===================== 21. MOBILE SHARE ===================== */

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

                alert("List copied. You can paste it anywhere.");

            } catch (error) {

                window.prompt("Copy your grocery list:", shareText);
            }
        }
    });
}


/* ===================== 22. WHATSAPP ===================== */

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


/* ===================== 23. PRINT / PDF ===================== */

if (printButton) {

    printButton.addEventListener("click", () => {

        if (!groceryList.length) {
            alert(t("emptyList"));
            return;
        }

        window.print();
    });
}


/* ===================== 24. LANGUAGE SELECTOR ===================== */

if (languageSelect) {

    languageSelect.addEventListener("change", function() {

        selectedLanguage = translations[this.value]
            ? this.value
            : "en";

        selectedLetter =
            alphabetDatabase[selectedLanguage][0];

        updatePageLanguage();
    });
}


/* ===================== 25. INITIALIZE ===================== */

function initializeApp() {

    loadData();

    if (languageSelect) {

        selectedLanguage = translations[languageSelect.value]
            ? languageSelect.value
            : "en";
    }

    selectedLetter =
        alphabetDatabase[selectedLanguage][0];

    updatePageLanguage();
}

initializeApp();


/* ============================================================
   END OF APP.JS
   BIDYUTSCREATIONS
============================================================ */
