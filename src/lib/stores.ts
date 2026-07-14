export type StoreProduct = {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  image?: string;
  description: string;
};

export type StoreDefinition = {
  slug: "electrical" | "electronics";
  name: string;
  tagline: string;
  categories: string[];
  brands: string[];
  products: StoreProduct[];
};

export const ELECTRICAL_STORE: StoreDefinition = {
  slug: "electrical",
  name: "Electrical Store",
  tagline: "Wiring, switches, fans, lights, inverters, solar — every electrical essential.",
  categories: [
    "Wires & Cables",
    "Switches & Sockets",
    "MCB & Distribution",
    "Fans",
    "Lights",
    "Inverters & Batteries",
    "Solar",
    "Motors & Pumps",
    "Tools",
  ],
  brands: ["Havells", "Polycab", "Finolex", "Anchor", "Bajaj", "Luminous", "V-Guard", "Legrand"],
  products: [
    { id: "el-1", name: "Polycab 2.5 sq mm House Wire (90m)", category: "Wires & Cables", brand: "Polycab", price: 2450, description: "FR PVC insulated copper wire, ISI marked." },
    { id: "el-2", name: "Finolex 4 sq mm Copper Wire (90m)", category: "Wires & Cables", brand: "Finolex", price: 3890, description: "Heavy-duty copper conductor, 1100V grade." },
    { id: "el-3", name: "Anchor Roma Modular Switch 6A", category: "Switches & Sockets", brand: "Anchor", price: 65, description: "One-way modular switch, white." },
    { id: "el-4", name: "Legrand Myrius 16A Socket", category: "Switches & Sockets", brand: "Legrand", price: 240, description: "3-pin universal socket with shutter." },
    { id: "el-5", name: "Havells 32A Single Pole MCB", category: "MCB & Distribution", brand: "Havells", price: 210, description: "C-curve, 10kA breaking capacity." },
    { id: "el-6", name: "Legrand 8-Way Distribution Board", category: "MCB & Distribution", brand: "Legrand", price: 1650, description: "SPN metal DB with door." },
    { id: "el-7", name: "Havells Nicola 1200mm Ceiling Fan", category: "Fans", brand: "Havells", price: 3299, description: "3-blade decorative ceiling fan." },
    { id: "el-8", name: "Bajaj Frore 400mm Table Fan", category: "Fans", brand: "Bajaj", price: 2199, description: "High-speed table fan, 3 blade." },
    { id: "el-9", name: "Philips 9W LED Bulb (Pack of 4)", category: "Lights", brand: "Havells", price: 499, description: "Cool daylight, B22 base, 6500K." },
    { id: "el-10", name: "Havells 20W LED Batten", category: "Lights", brand: "Havells", price: 649, description: "2ft slim LED batten, cool white." },
    { id: "el-11", name: "Luminous Zelio+ 1100 Inverter", category: "Inverters & Batteries", brand: "Luminous", price: 6499, description: "Pure sine wave home inverter, 900VA." },
    { id: "el-12", name: "Luminous RC 18000 150Ah Battery", category: "Inverters & Batteries", brand: "Luminous", price: 14999, description: "Tall tubular inverter battery." },
    { id: "el-13", name: "Luminous 165W Solar Panel", category: "Solar", brand: "Luminous", price: 5199, description: "Polycrystalline solar panel." },
    { id: "el-14", name: "V-Guard 1HP Monoblock Pump", category: "Motors & Pumps", brand: "V-Guard", price: 5499, description: "Self-priming water pump." },
    { id: "el-15", name: "Havells Combi Pliers 8-inch", category: "Tools", brand: "Havells", price: 349, description: "Insulated handle, hardened steel." },
    { id: "el-16", name: "Anchor Wire Stripper", category: "Tools", brand: "Anchor", price: 199, description: "Automatic wire stripper for electricians." },
  ],
};

export const ELECTRONICS_STORE: StoreDefinition = {
  slug: "electronics",
  name: "Electronics Store",
  tagline: "Mobiles, laptops, TVs, CCTV, appliances and components — shop with confidence.",
  categories: [
    "Mobiles",
    "Laptops",
    "Televisions",
    "CCTV & Security",
    "Storage",
    "Appliances",
    "Mobile Accessories",
    "Laptop Accessories",
    "Audio",
  ],
  brands: ["Samsung", "Xiaomi", "Realme", "HP", "Lenovo", "Dell", "Sony", "LG", "boAt", "Hikvision", "WD", "Kingston"],
  products: [
    { id: "en-1", name: "Samsung Galaxy M15 5G (6/128GB)", category: "Mobiles", brand: "Samsung", price: 12499, description: "6.5\" sAMOLED, 50MP camera, 6000mAh." },
    { id: "en-2", name: "Xiaomi Redmi Note 13 (8/128GB)", category: "Mobiles", brand: "Xiaomi", price: 17999, description: "AMOLED 120Hz, 108MP camera." },
    { id: "en-3", name: "Realme Narzo 70 Pro 5G", category: "Mobiles", brand: "Realme", price: 19999, description: "Dimensity 7050, Sony IMX camera." },
    { id: "en-4", name: "HP 15s Ryzen 5 Laptop", category: "Laptops", brand: "HP", price: 44999, description: "15.6\" FHD, 16GB RAM, 512GB SSD." },
    { id: "en-5", name: "Lenovo IdeaPad Slim 3 i5", category: "Laptops", brand: "Lenovo", price: 52999, description: "12th Gen Intel, 16GB, 512GB SSD." },
    { id: "en-6", name: "Dell Inspiron 15 i3 Laptop", category: "Laptops", brand: "Dell", price: 38999, description: "8GB RAM, 512GB SSD, Windows 11." },
    { id: "en-7", name: "Sony Bravia 43\" 4K Google TV", category: "Televisions", brand: "Sony", price: 46999, description: "4K HDR, Google TV, Dolby Vision." },
    { id: "en-8", name: "LG 43\" FHD Smart TV", category: "Televisions", brand: "LG", price: 27499, description: "webOS, AI Sound, 2 HDMI." },
    { id: "en-9", name: "Hikvision 2MP CCTV Dome", category: "CCTV & Security", brand: "Hikvision", price: 1299, description: "1080p, IR night vision, indoor." },
    { id: "en-10", name: "Hikvision 4-Ch DVR + 4 Cams Kit", category: "CCTV & Security", brand: "Hikvision", price: 8999, description: "Full HD security kit for home/shop." },
    { id: "en-11", name: "WD Blue 1TB SATA SSD", category: "Storage", brand: "WD", price: 6499, description: "560MB/s read, 3D NAND." },
    { id: "en-12", name: "Kingston Fury 16GB DDR4 3200", category: "Storage", brand: "Kingston", price: 3199, description: "Desktop RAM, CL16." },
    { id: "en-13", name: "LG 7kg Semi Automatic Washer", category: "Appliances", brand: "LG", price: 11499, description: "Roller Jet Pulsator, wind jet dry." },
    { id: "en-14", name: "Samsung 253L Double Door Fridge", category: "Appliances", brand: "Samsung", price: 24999, description: "Digital Inverter, 3-star." },
    { id: "en-15", name: "boAt Rockerz 450 Headphones", category: "Audio", brand: "boAt", price: 1499, description: "Bluetooth on-ear, 15h playback." },
    { id: "en-16", name: "boAt Airdopes 141 TWS", category: "Audio", brand: "boAt", price: 1199, description: "42h playback, ENx mic." },
    { id: "en-17", name: "Samsung 25W Type-C Charger", category: "Mobile Accessories", brand: "Samsung", price: 1299, description: "Super Fast Charging, PD compatible." },
    { id: "en-18", name: "HP 65W USB-C Laptop Adapter", category: "Laptop Accessories", brand: "HP", price: 2499, description: "Universal Type-C fast charger." },
  ],
};

export const STORES = {
  electrical: ELECTRICAL_STORE,
  electronics: ELECTRONICS_STORE,
} as const;
