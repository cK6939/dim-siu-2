/* ============================================================
   Island Alchemist — sample catalog data
   Placeholder items until live inventory is finalized.
   Each item: id, emoji (photo placeholder), category, size,
   grade, price (HK$), and bilingual names { en, zh }.
   ============================================================ */
const ITEMS = [
  {
    id: "tee-12m",
    emoji: "👕",
    tone: "sky",
    category: "tops",
    size: "6-12m",
    grade: "ln",
    price: 45,
    name: {
      en: "Cotton Short-Sleeve Tee Set (Top + Shorts)",
      zh: "純棉短袖套裝（上衣＋短褲）"
    }
  },
  {
    id: "dungarees-1-2y",
    emoji: "👖",
    tone: "butter",
    category: "bottoms",
    size: "1-2y",
    grade: "gu",
    price: 65,
    name: {
      en: "Denim Dungarees",
      zh: "牛仔吊帶褲"
    }
  },
  {
    id: "jacket-2-4y",
    emoji: "🧥",
    tone: "sage",
    category: "outerwear",
    size: "2-4y",
    grade: "ln",
    price: 120,
    name: {
      en: "Padded Winter Jacket",
      zh: "保暖羽棉外套"
    }
  },
  {
    id: "dress-2-4y",
    emoji: "👗",
    tone: "terra",
    category: "dresses",
    size: "2-4y",
    grade: "ln",
    price: 75,
    name: {
      en: "Floral Summer Dress",
      zh: "碎花夏日連衣裙"
    }
  },
  {
    id: "cardigan-4-6y",
    emoji: "🧶",
    tone: "butter",
    category: "outerwear",
    size: "4-6y",
    grade: "gu",
    price: 55,
    name: {
      en: "Knitted Cardigan",
      zh: "針織開襟外套"
    }
  },
  {
    id: "toys-stacker",
    emoji: "🧸",
    tone: "sage",
    category: "toys",
    size: "1-2y",
    grade: "gu",
    price: 50,
    name: {
      en: "Wooden Stacking Rings Toy",
      zh: "木製彩虹疊疊樂"
    }
  },
  {
    id: "boots-4-6y",
    emoji: "🥾",
    tone: "sky",
    category: "toys",
    size: "4-6y",
    grade: "pc",
    price: 60,
    name: {
      en: "Rain Boots for Splashy Days",
      zh: "雨天玩水雨靴"
    }
  },
  {
    id: "romper-0-6m",
    emoji: "🍼",
    tone: "terra",
    category: "tops",
    size: "0-6m",
    grade: "ln",
    price: 40,
    name: {
      en: "Soft Baby Romper",
      zh: "柔軟嬰兒連體衣"
    }
  }
];

/* Tone → soft pastel photo-placeholder backgrounds */
const TONES = {
  sky:   "linear-gradient(135deg, #B8D8EB 0%, #E3F1F8 100%)",
  sage:  "linear-gradient(135deg, #A8D5BA 0%, #E2F3E9 100%)",
  butter:"linear-gradient(135deg, #F9E4A7 0%, #FCF3D9 100%)",
  terra: "linear-gradient(135deg, #F4B8A8 0%, #FBE7E1 100%)"
};

const FREE_SHIPPING_THRESHOLD = 200; // HK$
const SHOP_EMAIL = "islandalchemisthk@gmail.com";
