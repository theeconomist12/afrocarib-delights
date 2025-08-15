
import React, { useMemo, useState } from "react";

// ------------------------------------------------------------
// AfroCarib Delights – Full E‑Commerce React App (Single‑File Demo)
// - Responsive catalog (60+ products: hampers + individual items)
// - Categories, search, filters, sorting, pagination
// - Product detail pages, cart, mini‑cart, and mock checkout
// - Tailwind styling (no external CSS imports required in this environment)
// - Clean, warm aesthetic suitable for African & Caribbean brand
//
// Notes:
// • This is a front‑end demo. To accept real payments, connect Stripe/Shopify.
// • Replace PLACEHOLDER images with your own later.
// • You can export this component into a CRA/Vite project and add routing as needed.
// ------------------------------------------------------------

// -----------------------------
// Helpers & Mock Assets
// -----------------------------
const PLACEHOLDER_IMG =
  "https://images.unsplash.com/photo-1522431745718-6f433a7e2b33?q=80&w=1200&auto=format&fit=crop"; // Replace later

const formatPrice = (n) => `€${n.toFixed(2)}`;

const CATEGORIES = [
  { id: "hampers-africa", name: "Hampers – African" },
  { id: "hampers-caribbean", name: "Hampers – Caribbean" },
  { id: "hampers-mixed", name: "Hampers – Mixed" },
  { id: "staples", name: "Staples" },
  { id: "snacks", name: "Snacks" },
  { id: "spices", name: "Spices & Seasonings" },
  { id: "drinks", name: "Drinks & Teas" },
  { id: "beauty", name: "Beauty & Wellness" },
];

// Generate 72 demo products (12 per category where possible)
const seed = [
  // African Hampers
  { title: "Taste of Africa Hamper", cat: "hampers-africa", price: 69.9, tags: ["gift", "hamper"], desc: "Signature hamper with jollof spice, suya, chin chin, hibiscus tea, plantain chips.", img: PLACEHOLDER_IMG },
  { title: "Premium West African Hamper", cat: "hampers-africa", price: 99.9, tags: ["gift", "premium"], desc: "For special occasions: premium teas, artisanal snacks, shea butter.", img: PLACEHOLDER_IMG },
  { title: "Nigerian Party Pack", cat: "hampers-africa", price: 84.9, tags: ["jollof", "suya"], desc: "Party flavors—jollof kit, suya spice, plantain mix, chin chin.", img: PLACEHOLDER_IMG },
  { title: "Ghana Favourites Hamper", cat: "hampers-africa", price: 79.0, tags: ["ghana", "gift"], desc: "Shito pepper, gari, plantain chips, hibiscus, chocolate.", img: PLACEHOLDER_IMG },
  { title: "East African Delights", cat: "hampers-africa", price: 74.5, tags: ["east africa"], desc: "Chapati mix, pilau masala, chai, coconut treats.", img: PLACEHOLDER_IMG },
  { title: "Ramadan Blessings Hamper", cat: "hampers-africa", price: 89.0, tags: ["seasonal"], desc: "Dates, hibiscus, nuts, sweets, prayer beads.", img: PLACEHOLDER_IMG },
  { title: "Eid Celebration Hamper", cat: "hampers-africa", price: 95.0, tags: ["seasonal"], desc: "Festive sweets, premium teas, savoury snacks.", img: PLACEHOLDER_IMG },
  { title: "Christmas Feast Hamper", cat: "hampers-africa", price: 109.0, tags: ["seasonal", "xmas"], desc: "Holiday classics with African twist.", img: PLACEHOLDER_IMG },
  { title: "Mother’s Love Hamper", cat: "hampers-africa", price: 89.5, tags: ["gift"], desc: "Pamper set: teas, shea, snacks.", img: PLACEHOLDER_IMG },
  { title: "Student Survival Hamper (Africa)", cat: "hampers-africa", price: 59.0, tags: ["student"], desc: "Budget hamper: spices, noodles, snacks.", img: PLACEHOLDER_IMG },
  { title: "Wellness & Herbal Hamper", cat: "hampers-africa", price: 84.0, tags: ["wellness"], desc: "Moringa, hibiscus, baobab powders, honey.", img: PLACEHOLDER_IMG },
  { title: "Wedding Gift Hamper (African)", cat: "hampers-africa", price: 119.0, tags: ["wedding", "premium"], desc: "Luxury hamper for couples.", img: PLACEHOLDER_IMG },

  // Caribbean Hampers
  { title: "Caribbean Vibes Hamper", cat: "hampers-caribbean", price: 69.9, tags: ["gift"], desc: "Jerk marinade, ginger beer, plantain chips, tamarind balls.", img: PLACEHOLDER_IMG },
  { title: "Premium Island Feast", cat: "hampers-caribbean", price: 99.0, tags: ["premium"], desc: "Gourmet sauces, premium teas, coconut treats.", img: PLACEHOLDER_IMG },
  { title: "Spicy Jerk Lovers Hamper", cat: "hampers-caribbean", price: 79.0, tags: ["jerk", "spicy"], desc: "All things jerk: rubs, sauces, bbq glaze.", img: PLACEHOLDER_IMG },
  { title: "Carnival Snack Box", cat: "hampers-caribbean", price: 54.0, tags: ["snacks"], desc: "Party snacks: plantain chips, cocadas, tamarind, sweets.", img: PLACEHOLDER_IMG },
  { title: "Island Wellness Hamper", cat: "hampers-caribbean", price: 84.0, tags: ["wellness"], desc: "Herbal teas, sorrel, honey, dried fruits.", img: PLACEHOLDER_IMG },
  { title: "Christmas Caribbean Hamper", cat: "hampers-caribbean", price: 109.0, tags: ["seasonal"], desc: "Fruit cake mix, sorrel, festive snacks.", img: PLACEHOLDER_IMG },
  { title: "Mother’s Day Island Hamper", cat: "hampers-caribbean", price: 89.0, tags: ["gift"], desc: "Pamper and treats from the islands.", img: PLACEHOLDER_IMG },
  { title: "Student Snack Hamper (Caribbean)", cat: "hampers-caribbean", price: 49.0, tags: ["student"], desc: "Affordable snack bundle.", img: PLACEHOLDER_IMG },
  { title: "Wedding Gift Hamper (Caribbean)", cat: "hampers-caribbean", price: 119.0, tags: ["wedding"], desc: "Luxury duo set for couples.", img: PLACEHOLDER_IMG },
  { title: "Easter Island Hamper", cat: "hampers-caribbean", price: 95.0, tags: ["seasonal"], desc: "Easter treats and teas.", img: PLACEHOLDER_IMG },
  { title: "Back‑Home Classics Hamper", cat: "hampers-caribbean", price: 74.0, tags: ["classic"], desc: "Beloved island pantry essentials.", img: PLACEHOLDER_IMG },
  { title: "Corporate Island Gift", cat: "hampers-caribbean", price: 129.0, tags: ["corporate", "premium"], desc: "Branded gift hamper for teams.", img: PLACEHOLDER_IMG },

  // Mixed Hampers
  { title: "AfroCarib Mixed Celebration", cat: "hampers-mixed", price: 89.0, tags: ["mixed"], desc: "Best of Africa + Caribbean.", img: PLACEHOLDER_IMG },
  { title: "Spice Odyssey – AfroCarib", cat: "hampers-mixed", price: 79.0, tags: ["spice"], desc: "Cross‑continental spice journey.", img: PLACEHOLDER_IMG },
  { title: "Tea & Treats Fusion Box", cat: "hampers-mixed", price: 64.0, tags: ["tea"], desc: "Hibiscus, sorrel, biscuits, sweets.", img: PLACEHOLDER_IMG },
  { title: "Wellness Fusion Hamper", cat: "hampers-mixed", price: 92.0, tags: ["wellness"], desc: "Moringa, ginger, honey, fruits.", img: PLACEHOLDER_IMG },
  { title: "Student Fusion Bundle", cat: "hampers-mixed", price: 55.0, tags: ["student"], desc: "Budget‑friendly mix of staples and snacks.", img: PLACEHOLDER_IMG },
  { title: "Holiday Fusion Feast", cat: "hampers-mixed", price: 115.0, tags: ["seasonal"], desc: "Festive fusion favourites.", img: PLACEHOLDER_IMG },
  { title: "Corporate Fusion Gift", cat: "hampers-mixed", price: 139.0, tags: ["corporate"], desc: "Premium mixed hamper for teams.", img: PLACEHOLDER_IMG },
  { title: "Hearts & Home Hamper", cat: "hampers-mixed", price: 98.0, tags: ["gift"], desc: "Comforting favourites for loved ones.", img: PLACEHOLDER_IMG },
  { title: "Heritage Stories Hamper", cat: "hampers-mixed", price: 99.0, tags: ["heritage"], desc: "Curated items with cultural story cards.", img: PLACEHOLDER_IMG },
  { title: "Weekend Brunch Box", cat: "hampers-mixed", price: 59.0, tags: ["brunch"], desc: "Breakfast treats from both worlds.", img: PLACEHOLDER_IMG },
  { title: "Sweet Tooth Fusion Box", cat: "hampers-mixed", price: 62.0, tags: ["sweets"], desc: "Biscuits, candies, chocolates.", img: PLACEHOLDER_IMG },
  { title: "Island Meets Continent", cat: "hampers-mixed", price: 104.0, tags: ["mixed"], desc: "Showcase hamper for gifting.", img: PLACEHOLDER_IMG },

  // Staples (individual)
  { title: "Golden Sella Basmati 5kg", cat: "staples", price: 18.99, tags: ["rice"], desc: "Premium aged basmati for jollof and biryani.", img: PLACEHOLDER_IMG },
  { title: "Jasmine Rice 5kg", cat: "staples", price: 16.5, tags: ["rice"], desc: "Fragrant jasmine rice for everyday meals.", img: PLACEHOLDER_IMG },
  { title: "Yam (whole)", cat: "staples", price: 9.99, tags: ["yam"], desc: "Fresh tuber, great for pounded yam.", img: PLACEHOLDER_IMG },
  { title: "Gari (Cassava Granules) 2kg", cat: "staples", price: 6.99, tags: ["gari"], desc: "West African staple for eba and snacks.", img: PLACEHOLDER_IMG },
  { title: "Maize Meal 2kg", cat: "staples", price: 5.99, tags: ["maize"], desc: "Sadza, ugali, pap – versatile corn meal.", img: PLACEHOLDER_IMG },
  { title: "Beans – Black‑eyed 2kg", cat: "staples", price: 7.99, tags: ["beans"], desc: "Protein‑rich pantry essential.", img: PLACEHOLDER_IMG },
  { title: "Coconut Milk 400ml", cat: "staples", price: 1.99, tags: ["coconut"], desc: "Creamy coconut milk for curries and bakes.", img: PLACEHOLDER_IMG },
  { title: "Ackee (tinned)", cat: "staples", price: 7.5, tags: ["ackee"], desc: "Caribbean classic for ackee & saltfish.", img: PLACEHOLDER_IMG },
  { title: "Callaloo (tinned)", cat: "staples", price: 3.99, tags: ["callaloo"], desc: "Leafy greens staple for island cooking.", img: PLACEHOLDER_IMG },
  { title: "Pounded Yam Flour 4kg", cat: "staples", price: 24.9, tags: ["yam", "swallow"], desc: "Smooth pounded yam in minutes.", img: PLACEHOLDER_IMG },
  { title: "Plantain (ripe) 1kg", cat: "staples", price: 3.99, tags: ["plantain"], desc: "Sweet ripe plantains.", img: PLACEHOLDER_IMG },
  { title: "Cassava Flour 2kg", cat: "staples", price: 6.49, tags: ["cassava"], desc: "Gluten‑free flour for baking and swallows.", img: PLACEHOLDER_IMG },

  // Snacks
  { title: "Chin Chin 500g", cat: "snacks", price: 5.99, tags: ["snack"], desc: "Crispy fried pastry bits.", img: PLACEHOLDER_IMG },
  { title: "Plantain Chips – Spicy 200g", cat: "snacks", price: 2.79, tags: ["plantain", "chips"], desc: "Crunchy spicy chips.", img: PLACEHOLDER_IMG },
  { title: "Plantain Chips – Sweet 200g", cat: "snacks", price: 2.79, tags: ["plantain", "chips"], desc: "Sweet and crunchy.", img: PLACEHOLDER_IMG },
  { title: "Puff‑Puff Mix 500g", cat: "snacks", price: 3.99, tags: ["puff-puff"], desc: "Easy mix for fluffy doughnuts.", img: PLACEHOLDER_IMG },
  { title: "Bulla Cakes 300g", cat: "snacks", price: 3.49, tags: ["bulla"], desc: "Jamaican spiced cakes.", img: PLACEHOLDER_IMG },
  { title: "Coconut Drops 200g", cat: "snacks", price: 2.99, tags: ["coconut"], desc: "Sweet coconut treats.", img: PLACEHOLDER_IMG },
  { title: "Tamarind Balls 150g", cat: "snacks", price: 2.79, tags: ["tamarind"], desc: "Tangy sweet balls.", img: PLACEHOLDER_IMG },
  { title: "Kuli‑Kuli 200g", cat: "snacks", price: 3.49, tags: ["peanut"], desc: "Crunchy peanut snack.", img: PLACEHOLDER_IMG },
  { title: "Chin Chin – Chocolate 500g", cat: "snacks", price: 6.49, tags: ["snack"], desc: "Chocolate‑coated twist.", img: PLACEHOLDER_IMG },
  { title: "Cocadas 200g", cat: "snacks", price: 2.99, tags: ["coconut"], desc: "Chewy coconut macaroons.", img: PLACEHOLDER_IMG },
  { title: "Gizzard Skewer Jerky 80g", cat: "snacks", price: 4.99, tags: ["jerky"], desc: "High‑protein spicy bites.", img: PLACEHOLDER_IMG },
  { title: "Chin Chin – Cinnamon 500g", cat: "snacks", price: 6.49, tags: ["snack"], desc: "Cinnamon twist.", img: PLACEHOLDER_IMG },

  // Spices & Seasonings
  { title: "Suya Spice 100g", cat: "spices", price: 2.99, tags: ["suya"], desc: "Authentic peanut‑chilli blend.", img: PLACEHOLDER_IMG },
  { title: "Jerk Seasoning 120g", cat: "spices", price: 3.49, tags: ["jerk"], desc: "All‑purpose island seasoning.", img: PLACEHOLDER_IMG },
  { title: "Pilau Masala 80g", cat: "spices", price: 2.79, tags: ["pilau"], desc: "Fragrant East African blend.", img: PLACEHOLDER_IMG },
  { title: "Shito Pepper Sauce 200g", cat: "spices", price: 4.49, tags: ["shito"], desc: "Ghanaian hot sauce.", img: PLACEHOLDER_IMG },
  { title: "Berbere 80g", cat: "spices", price: 3.29, tags: ["berbere"], desc: "Ethiopian spice blend.", img: PLACEHOLDER_IMG },
  { title: "Harissa 80g", cat: "spices", price: 2.99, tags: ["harissa"], desc: "North African chilli paste.", img: PLACEHOLDER_IMG },
  { title: "Curry Powder – Caribbean 100g", cat: "spices", price: 2.79, tags: ["curry"], desc: "Classic island curry.", img: PLACEHOLDER_IMG },
  { title: "Pepper Soup Spice 80g", cat: "spices", price: 2.99, tags: ["pepper soup"], desc: "Comforting spice blend.", img: PLACEHOLDER_IMG },
  { title: "Jollof Spice 100g", cat: "spices", price: 2.99, tags: ["jollof"], desc: "Tomato‑based party favourite.", img: PLACEHOLDER_IMG },
  { title: "Dukkah 80g", cat: "spices", price: 3.29, tags: ["dukkah"], desc: "Nutty Egyptian blend.", img: PLACEHOLDER_IMG },
  { title: "Garam Masala – AfroCarib", cat: "spices", price: 2.49, tags: ["masala"], desc: "Fusion garam masala.", img: PLACEHOLDER_IMG },
  { title: "Piri Piri 80g", cat: "spices", price: 2.79, tags: ["piri piri"], desc: "Mozambique‑Portuguese kick.", img: PLACEHOLDER_IMG },

  // Drinks & Teas
  { title: "Hibiscus (Zobo) 100g", cat: "drinks", price: 3.99, tags: ["hibiscus"], desc: "Tangy dried hibiscus petals.", img: PLACEHOLDER_IMG },
  { title: "Sorrel Drink 1L", cat: "drinks", price: 3.49, tags: ["sorrel"], desc: "Festive spiced sorrel beverage.", img: PLACEHOLDER_IMG },
  { title: "Ginger Beer 330ml", cat: "drinks", price: 1.99, tags: ["ginger"], desc: "Fiery island classic.", img: PLACEHOLDER_IMG },
  { title: "Moringa Powder 200g", cat: "drinks", price: 6.49, tags: ["moringa"], desc: "Nutrient‑dense superfood.", img: PLACEHOLDER_IMG },
  { title: "Baobab Powder 200g", cat: "drinks", price: 7.49, tags: ["baobab"], desc: "Vitamin‑rich tangy powder.", img: PLACEHOLDER_IMG },
  { title: "African Coffee Blend 250g", cat: "drinks", price: 6.99, tags: ["coffee"], desc: "Rich roasted blend.", img: PLACEHOLDER_IMG },
  { title: "Chai Masala Tea 40 bags", cat: "drinks", price: 4.49, tags: ["chai"], desc: "Spiced black tea.", img: PLACEHOLDER_IMG },
  { title: "Zobo Syrup 500ml", cat: "drinks", price: 4.99, tags: ["hibiscus"], desc: "Ready‑to‑mix syrup.", img: PLACEHOLDER_IMG },
  { title: "Tropical Juice – Mango 1L", cat: "drinks", price: 2.49, tags: ["mango"], desc: "Sunny mango juice.", img: PLACEHOLDER_IMG },
  { title: "Malta Drink 330ml", cat: "drinks", price: 1.69, tags: ["malta"], desc: "Non‑alcoholic malt beverage.", img: PLACEHOLDER_IMG },
  { title: "African Cocoa 250g", cat: "drinks", price: 3.99, tags: ["cocoa"], desc: "Comforting hot cocoa.", img: PLACEHOLDER_IMG },
  { title: "Herbal Detox Blend 100g", cat: "drinks", price: 5.49, tags: ["herbal"], desc: "Refreshing herbal mix.", img: PLACEHOLDER_IMG },

  // Beauty & Wellness
  { title: "Raw Shea Butter 200g", cat: "beauty", price: 6.99, tags: ["shea"], desc: "Unrefined shea butter from West Africa.", img: PLACEHOLDER_IMG },
  { title: "Black Soap 200g", cat: "beauty", price: 4.49, tags: ["soap"], desc: "Traditional cleansing bar.", img: PLACEHOLDER_IMG },
  { title: "Coconut Oil 250ml", cat: "beauty", price: 3.99, tags: ["coconut"], desc: "Cold‑pressed multipurpose oil.", img: PLACEHOLDER_IMG },
  { title: "Moringa Capsules 60ct", cat: "beauty", price: 8.99, tags: ["moringa"], desc: "Daily wellness support.", img: PLACEHOLDER_IMG },
  { title: "Baobab Capsules 60ct", cat: "beauty", price: 9.49, tags: ["baobab"], desc: "Vitamin‑C rich supplement.", img: PLACEHOLDER_IMG },
  { title: "Neem Oil 100ml", cat: "beauty", price: 5.99, tags: ["neem"], desc: "Skin & hair care staple.", img: PLACEHOLDER_IMG },
  { title: "Argan Oil 100ml", cat: "beauty", price: 7.99, tags: ["argan"], desc: "Lightweight hair oil.", img: PLACEHOLDER_IMG },
  { title: "Hibiscus Hair Tea 50g", cat: "beauty", price: 4.49, tags: ["hibiscus"], desc: "Strengthening hair rinse.", img: PLACEHOLDER_IMG },
  { title: "African Loofah Sponge", cat: "beauty", price: 3.49, tags: ["loofah"], desc: "Exfoliating bath sponge.", img: PLACEHOLDER_IMG },
  { title: "Shea & Honey Lip Balm", cat: "beauty", price: 2.99, tags: ["lip"], desc: "Nourishing lip care.", img: PLACEHOLDER_IMG },
  { title: "Black Castor Oil 100ml", cat: "beauty", price: 6.49, tags: ["castor"], desc: "Thick hair oil.", img: PLACEHOLDER_IMG },
  { title: "Rose Water 250ml", cat: "beauty", price: 3.99, tags: ["rose"], desc: "Refreshing facial mist.", img: PLACEHOLDER_IMG },
];

const PRODUCTS = seed.map((p, i) => ({ id: i + 1, sku: `ACD-${(i + 1).toString().padStart(4, "0")}`, ...p }));

// -----------------------------
// UI Components
// -----------------------------
function Badge({ children }) {
  return (
    <span className="inline-block rounded-full border px-2 py-0.5 text-xs">{children}</span>
  );
}

function Button({ children, onClick, className = "", type = "button", disabled }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-2xl px-4 py-2 shadow-sm transition active:scale-[.98] disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  );
}

function Quantity({ value, setValue }) {
  return (
    <div className="flex items-center gap-2">
      <Button className="bg-neutral-100" onClick={() => setValue(Math.max(1, value - 1))}>−</Button>
      <span className="min-w-[2rem] text-center font-medium">{value}</span>
      <Button className="bg-neutral-100" onClick={() => setValue(value + 1)}>+</Button>
    </div>
  );
}

function ProductCard({ product, onView, onAdd }) {
  return (
    <div className="group relative flex flex-col rounded-2xl border bg-white p-3 shadow-sm hover:shadow-md">
      <div className="aspect-[4/3] overflow-hidden rounded-xl bg-neutral-100">
        <img src={product.img} alt={product.title} className="h-full w-full object-cover transition group-hover:scale-105"/>
      </div>
      <div className="mt-3 flex flex-col gap-1">
        <h3 className="line-clamp-2 text-sm font-semibold">{product.title}</h3>
        <div className="text-xs text-neutral-500">{CATEGORIES.find(c => c.id === product.cat)?.name}</div>
        <div className="flex flex-wrap gap-1 pt-1">{product.tags?.slice(0,3).map(t => <Badge key={t}>{t}</Badge>)}</div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-lg font-bold">{formatPrice(product.price)}</span>
          <div className="flex gap-2">
            <Button className="bg-amber-100" onClick={() => onView(product)}>View</Button>
            <Button className="bg-amber-500 text-white" onClick={() => onAdd(product)}>Add</Button>
          </div>
        </div>
      </div>
      <div className="absolute right-2 top-2 rounded-full bg-white/80 px-2 py-1 text-[10px] font-semibold shadow">{product.sku}</div>
    </div>
  );
}

function Drawer({ open, onClose, children, title }) {
  return (
    <div className={`fixed inset-0 z-50 ${open ? "pointer-events-auto" : "pointer-events-none"}`}>
      <div className={`absolute inset-0 bg-black/40 transition ${open ? "opacity-100" : "opacity-0"}`} onClick={onClose} />
      <div className={`absolute right-0 top-0 h-full w-full max-w-md transform bg-white p-4 shadow-xl transition ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-bold">{title}</h3>
          <Button className="bg-neutral-100" onClick={onClose}>Close</Button>
        </div>
        <div className="h-[calc(100%-3rem)] overflow-y-auto pr-1">{children}</div>
      </div>
    </div>
  );
}

// -----------------------------
// Main App
// -----------------------------
export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, 150]);
  const [activeProduct, setActiveProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]); // {id, qty}
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 12;

  const products = useMemo(() => {
    let list = PRODUCTS.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (category !== "all") list = list.filter(p => p.cat === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.tags?.some(t => t.toLowerCase().includes(q))
      );
    }
    switch (sort) {
      case "price-asc": list.sort((a,b) => a.price - b.price); break;
      case "price-desc": list.sort((a,b) => b.price - a.price); break;
      case "name": list.sort((a,b) => a.title.localeCompare(b.title)); break;
      default: /* featured */ list.sort((a,b) => a.id - b.id);
    }
    return list;
  }, [query, category, sort, priceRange]);

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const paged = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const cartItems = cart.map(ci => ({ qty: ci.qty, product: PRODUCTS.find(p => p.id === ci.id)! }));
  const cartSubtotal = cartItems.reduce((s, it) => s + it.qty * it.product.price, 0);

  function addToCart(product, qty = 1) {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { id: product.id, qty }];
    });
    setCartOpen(true);
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  function updateQty(id, qty) {
    if (qty < 1) return;
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  }

  function Checkout() {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [address, setAddress] = useState("");

    const placeOrder = () => {
      alert(`Thanks, ${name || "friend"}! This is a demo. Connect Stripe/Shopify to process payments.\n\nOrder total: ${formatPrice(cartSubtotal)}\nEmail: ${email}\nShip to: ${address}`);
    };

    return (
      <div className="space-y-3">
        <div className="grid gap-2">
          <label className="text-sm font-medium">Email</label>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" className="rounded-xl border p-2"/>
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Full Name</label>
          <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Full name" className="rounded-xl border p-2"/>
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Shipping Address</label>
          <textarea value={address} onChange={(e)=>setAddress(e.target.value)} placeholder="Address in Ireland" className="rounded-xl border p-2" rows={3}/>
        </div>
        <Button className="w-full bg-emerald-600 text-white" onClick={placeOrder}>Place Order (Demo)</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-amber-600" />
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">AfroCarib Delights</h1>
              <p className="text-xs text-neutral-500">Taste of Home, Delivered Anywhere in Ireland</p>
            </div>
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <input
              value={query}
              onChange={(e)=>{ setPage(1); setQuery(e.target.value); }}
              placeholder="Search products, spices, hampers…"
              className="w-80 rounded-2xl border p-2"
            />
            <Button className="bg-amber-500 text-white" onClick={()=>setPage(1)}>Search</Button>
          </div>
          <div className="flex items-center gap-2">
            <Button className="bg-neutral-100" onClick={()=>setCartOpen(true)}>Cart ({cart.reduce((s,i)=>s+i.qty,0)})</Button>
          </div>
        </div>
        <div className="mx-auto hidden max-w-7xl items-center gap-2 px-4 pb-3 md:flex">
          <nav className="flex flex-wrap gap-2">
            <button onClick={()=>{setCategory("all"); setPage(1);}} className={`rounded-full px-3 py-1 text-sm ${category==="all"?"bg-amber-200":"bg-neutral-100"}`}>All</button>
            {CATEGORIES.map(c => (
              <button key={c.id} onClick={()=>{setCategory(c.id); setPage(1);}} className={`rounded-full px-3 py-1 text-sm ${category===c.id?"bg-amber-200":"bg-neutral-100"}`}>{c.name}</button>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-6 rounded-3xl bg-gradient-to-r from-amber-100 to-orange-100 p-6 md:grid-cols-2 md:p-10">
          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold md:text-3xl">Hand‑Picked Hampers & Everyday Afro‑Caribbean Essentials</h2>
            <p className="text-neutral-700">Curated hampers for gifting and over 60 individual products — spices, snacks, staples, teas and wellness. Ethically sourced via Irish African & Caribbean shop partners. No physical store, nationwide delivery.</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Button className="bg-emerald-600 text-white" onClick={()=>{ setCategory("hampers-africa"); window.scrollTo({top: 520, behavior: "smooth"}); }}>Shop Hampers</Button>
              <Button className="bg-white" onClick={()=>{ setCategory("staples"); window.scrollTo({top: 520, behavior: "smooth"}); }}>Shop Groceries</Button>
            </div>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-2xl">
            <img src={PLACEHOLDER_IMG} alt="AfroCarib Hampers" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Controls */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border bg-white p-3 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <div className="md:hidden">
              <input
                value={query}
                onChange={(e)=>{ setPage(1); setQuery(e.target.value); }}
                placeholder="Search products…"
                className="w-72 rounded-2xl border p-2"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-neutral-600">Price</span>
              <input type="number" min={0} max={150} value={priceRange[0]} onChange={(e)=>{ const v = Number(e.target.value||0); setPriceRange([v, priceRange[1]]); setPage(1); }} className="w-20 rounded-xl border p-1 text-sm"/>
              <span>–</span>
              <input type="number" min={0} max={150} value={priceRange[1]} onChange={(e)=>{ const v = Number(e.target.value||0); setPriceRange([priceRange[0], v]); setPage(1); }} className="w-20 rounded-xl border p-1 text-sm"/>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-neutral-600">Sort</span>
              <select value={sort} onChange={(e)=>{ setSort(e.target.value); setPage(1); }} className="rounded-xl border p-2 text-sm">
                <option value="featured">Featured</option>
                <option value="name">Name (A–Z)</option>
                <option value="price-asc">Price (Low–High)</option>
                <option value="price-desc">Price (High–Low)</option>
              </select>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-neutral-600">Category</span>
            <select value={category} onChange={(e)=>{ setCategory(e.target.value); setPage(1); }} className="rounded-xl border p-2 text-sm">
              <option value="all">All</option>
              {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {paged.map(p => (
            <ProductCard key={p.id} product={p} onView={setActiveProduct} onAdd={(prod)=>addToCart(prod,1)} />
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <Button className="bg-white" disabled={page<=1} onClick={()=>setPage(p=>Math.max(1,p-1))}>Prev</Button>
          <span className="rounded-full bg-white px-4 py-2 text-sm">Page {page} / {totalPages}</span>
          <Button className="bg-white" disabled={page>=totalPages} onClick={()=>setPage(p=>Math.min(totalPages,p+1))}>Next</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-10 border-t bg-white/70">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 md:grid-cols-4">
          <div>
            <h4 className="font-bold">AfroCarib Delights</h4>
            <p className="text-sm text-neutral-600">Ethically sourced Afro‑Caribbean goods across Ireland. Partner‑powered, AI‑assisted, delivered to your door.</p>
          </div>
          <div>
            <h5 className="mb-2 font-semibold">Shop</h5>
            <ul className="space-y-1 text-sm text-neutral-700">
              {CATEGORIES.map(c => (
                <li key={c.id}><button onClick={()=>{ setCategory(c.id); window.scrollTo({top: 520, behavior: "smooth"}); }} className="underline-offset-2 hover:underline">{c.name}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="mb-2 font-semibold">Support</h5>
            <ul className="space-y-1 text-sm text-neutral-700">
              <li>Shipping & Delivery</li>
              <li>Refunds & Returns</li>
              <li>Allergens & Ingredients</li>
              <li>Contact: hello@afrocarib.ie</li>
            </ul>
          </div>
          <div>
            <h5 className="mb-2 font-semibold">Newsletter</h5>
            <div className="flex gap-2">
              <input placeholder="Your email" className="w-full rounded-2xl border p-2"/>
              <Button className="bg-amber-500 text-white">Join</Button>
            </div>
            <p className="pt-2 text-xs text-neutral-500">By subscribing you agree to receive emails from us.</p>
          </div>
        </div>
        <div className="border-t py-4 text-center text-xs text-neutral-500">© {new Date().getFullYear()} AfroCarib Delights. All rights reserved.</div>
      </footer>

      {/* Product Modal */}
      {activeProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={()=>setActiveProduct(null)} />
          <div className="relative z-10 w-full max-w-3xl rounded-3xl bg-white p-4 shadow-xl md:p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="overflow-hidden rounded-2xl">
                <img src={activeProduct.img} alt={activeProduct.title} className="h-full w-full object-cover"/>
              </div>
              <div>
                <h3 className="text-xl font-extrabold">{activeProduct.title}</h3>
                <p className="text-sm text-neutral-600">{CATEGORIES.find(c=>c.id===activeProduct.cat)?.name}</p>
                <div className="mt-2 flex flex-wrap gap-1">{activeProduct.tags?.map(t => <Badge key={t}>{t}</Badge>)}</div>
                <p className="mt-3 text-neutral-700">{activeProduct.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-2xl font-extrabold">{formatPrice(activeProduct.price)}</span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <Quantity value={1} setValue={()=>{}} />
                  <Button className="bg-amber-600 text-white" onClick={()=>{ addToCart(activeProduct, 1); }}>Add to cart</Button>
                  <Button className="bg-white" onClick={()=>setActiveProduct(null)}>Close</Button>
                </div>
                <div className="mt-4 text-xs text-neutral-500">SKU: {activeProduct.sku}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      <Drawer open={cartOpen} onClose={()=>setCartOpen(false)} title="Your Cart">
        {cartItems.length === 0 ? (
          <div className="py-10 text-center text-neutral-500">Your cart is empty.</div>
        ) : (
          <div className="space-y-4">
            {cartItems.map(({ product, qty }) => (
              <div key={product.id} className="flex gap-3 rounded-2xl border p-2">
                <img src={product.img} className="h-20 w-24 rounded-xl object-cover"/>
                <div className="flex flex-1 items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold">{product.title}</div>
                    <div className="text-xs text-neutral-500">{product.sku}</div>
                    <div className="mt-1 text-sm">{formatPrice(product.price)}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <Button className="bg-neutral-100" onClick={()=>updateQty(product.id, qty-1)}>−</Button>
                      <span className="min-w-[2rem] text-center">{qty}</span>
                      <Button className="bg-neutral-100" onClick={()=>updateQty(product.id, qty+1)}>+</Button>
                    </div>
                  </div>
                  <div className="text-right">
                    <Button className="bg-white" onClick={()=>removeFromCart(product.id)}>Remove</Button>
                  </div>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between border-t pt-4">
              <div className="text-lg font-bold">Subtotal</div>
              <div className="text-lg font-bold">{formatPrice(cartSubtotal)}</div>
            </div>
            <Checkout />
          </div>
        )}
      </Drawer>
    </div>
  );
}
