const U = (id) => `https://images.unsplash.com/${id}?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=80&w=900`;
const P = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

export const IMG = {
  oil1: U("photo-1671493235081-5842463637cd"),
  oil2: U("photo-1671493228689-754b0f200c84"),
  oil3: U("photo-1671493234842-6e600f721982"),
  oil4: U("photo-1671493234254-15fc6c91aa87"),
  hair: P("17307533"),
  elixir: P("31401742"),
  balm: P("6815653"),
  tin: U("photo-1704819177156-0af385447fdf"),
  jarBox: P("7796224"),
  haldi: U("photo-1615485500834-bc10199bc727"),
  haldi2: P("6220710"),
  roots: U("photo-1606951444141-e5533feb55be"),
  herbs: P("5480036"),
};

export const CATEGORIES = ["All", "Pain Relief", "Herbal Oils", "Foot Care", "Joint Care", "Daily Wellness", "Combos"];

export const DEFAULT_PRODUCTS = [
  {
    id: "p1", name: "Vatari Pain Relief Taila", category: "Pain Relief", tag: "Instant Relief",
    price: 349, mrp: 499, stock: 40, rating: 4.7, reviews: 1284, bestSeller: true,
    image: IMG.oil1, images: [IMG.oil1, IMG.oil3, IMG.herbs],
    desc: "A warming classical oil for back, neck and muscle pain. Cooked slowly for 21 days in sesame base.",
    ingredients: ["Mahanarayan", "Nirgundi", "Gandhapura", "Til Taila"],
    howTo: "Warm 5–10 ml oil. Massage gently on the affected area for 10 minutes, twice daily. Follow with a warm compress for best results.",
    benefits: ["Eases Muscle Pain", "Warms Stiffness", "Non-Greasy"],
  },
  {
    id: "p2", name: "Sandhi Sudha Joint Balm", category: "Joint Care", tag: "Joint Relief",
    price: 299, mrp: 399, stock: 55, rating: 4.6, reviews: 842, bestSeller: true,
    image: IMG.balm, images: [IMG.balm, IMG.jarBox, IMG.roots],
    desc: "A fast-absorbing herbal balm for knee, elbow and shoulder joints. Made for daily movement.",
    ingredients: ["Shallaki", "Guggulu", "Kapur", "Pudina Satva"],
    howTo: "Apply a small quantity on the joint and rub in circular motions until absorbed. Use 2–3 times daily.",
    benefits: ["Better Mobility", "Reduces Swelling", "Cooling Action"],
  },
  {
    id: "p3", name: "Bhringraj Kesh Taila", category: "Herbal Oils", tag: "Hair Growth",
    price: 399, mrp: 549, stock: 60, rating: 4.8, reviews: 2110, bestSeller: true,
    image: IMG.hair, images: [IMG.hair, IMG.oil4, IMG.herbs],
    desc: "A deep-nourishing scalp oil that strengthens roots and calms the mind before sleep.",
    ingredients: ["Bhringraj", "Brahmi", "Amla", "Coconut Oil"],
    howTo: "Massage into scalp at night. Leave for at least 2 hours or overnight, then wash with a mild herbal shampoo. Use 3 times a week.",
    benefits: ["Stronger Roots", "Less Hairfall", "Calm Sleep"],
  },
  {
    id: "p4", name: "Padabhyanga Foot Butter", category: "Foot Care", tag: "Heel Repair",
    price: 249, mrp: 349, stock: 35, rating: 4.5, reviews: 516, bestSeller: false,
    image: IMG.tin, images: [IMG.tin, IMG.jarBox, IMG.balm],
    desc: "Rich kokum and ghee butter that softens cracked heels and soothes tired feet overnight.",
    ingredients: ["Kokum Butter", "Shata Dhauta Ghrita", "Camphor", "Neem"],
    howTo: "Wash and dry feet. Apply generously on heels and soles before bed, massage for 2 minutes and wear cotton socks.",
    benefits: ["Heals Cracks", "Deep Moisture", "Better Sleep"],
  },
  {
    id: "p5", name: "Kumkumadi Glow Elixir", category: "Herbal Oils", tag: "Natural Glow",
    price: 549, mrp: 799, stock: 25, rating: 4.7, reviews: 690, bestSeller: false,
    image: IMG.elixir, images: [IMG.elixir, IMG.oil2, IMG.roots],
    desc: "A saffron face oil for even tone and a soft, healthy glow. Lightweight for Indian skin.",
    ingredients: ["Kesar", "Manjistha", "Chandan", "Yashtimadhu"],
    howTo: "Take 2–3 drops on fingertips and press gently on clean, damp face at night.",
    benefits: ["Even Tone", "Fades Spots", "Lightweight"],
  },
  {
    id: "p6", name: "Haridra Immunity Churna", category: "Daily Wellness", tag: "Daily Immunity",
    price: 199, mrp: 299, stock: 80, rating: 4.6, reviews: 973, bestSeller: true,
    image: IMG.haldi, images: [IMG.haldi, IMG.haldi2, IMG.roots],
    desc: "Lakadong turmeric with black pepper and dry ginger for everyday immunity and digestion.",
    ingredients: ["Lakadong Haldi", "Kali Mirch", "Saunth", "Tulsi"],
    howTo: "Mix 1 teaspoon in warm milk or water. Take once daily after dinner.",
    benefits: ["Strong Immunity", "Good Digestion", "Anti-inflammatory"],
  },
  {
    id: "p7", name: "Joint Care Ritual Combo", category: "Combos", tag: "Complete Care",
    price: 599, mrp: 898, stock: 30, rating: 4.8, reviews: 412, bestSeller: true,
    image: IMG.oil2, images: [IMG.oil2, IMG.balm, IMG.oil1],
    desc: "Vatari Pain Relief Taila + Sandhi Sudha Joint Balm. Oil massage in the morning, balm on the go.",
    ingredients: ["Mahanarayan", "Shallaki", "Guggulu", "Nirgundi"],
    howTo: "Massage the oil every morning and apply the balm whenever pain returns during the day.",
    benefits: ["2-in-1 Ritual", "Faster Relief", "Save ₹299"],
  },
  {
    id: "p8", name: "Daily Wellness Combo", category: "Combos", tag: "Whole Body",
    price: 499, mrp: 747, stock: 30, rating: 4.6, reviews: 288, bestSeller: false,
    image: IMG.haldi2, images: [IMG.haldi2, IMG.tin, IMG.hair],
    desc: "Haridra Immunity Churna + Padabhyanga Foot Butter + Bhringraj travel mini. A full evening ritual.",
    ingredients: ["Haldi", "Kokum", "Bhringraj", "Tulsi"],
    howTo: "Churna after dinner, foot butter before bed, scalp oil 3 nights a week.",
    benefits: ["Night Ritual", "Immunity Boost", "Save ₹248"],
  },
];

export const DEFAULT_ANNOUNCEMENTS = [
  "Free Shipping on orders above ₹499",
  "Use code AROGYA10 for 10% OFF",
  "Made by Vaidyas at Utkarsh Arogya Centre, Nagpur",
];
