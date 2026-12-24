// Business types shown in the "Business solutions" section (Industry.tsx).
// To add one: put a 300x336 WebP photo in public/images/industries/ and add a
// row here. The columns share the list out automatically; no other change needed.
// Photo sources: public/images/industries/SOURCES.md

export type Industry = {
  id: string;
  name: string;
  image: string;
  alt: string;
};

export const industries: Industry[] = [
  { id: "kirana-store", name: "Kirana store", image: "/images/industries/kirana-store.webp", alt: "Shopkeeper checking stock in an Indian kirana store packed with groceries" },
  { id: "restaurant", name: "Restaurant", image: "/images/industries/restaurant.webp", alt: "Restaurant dining area with wooden tables and hanging lights" },
  { id: "bakery", name: "Bakery", image: "/images/industries/bakery.webp", alt: "Fresh bread and pastries in a bakery display" },
  { id: "sweet-shop", name: "Sweet shop", image: "/images/industries/sweet-shop.webp", alt: "Indian sweet shop counter stacked with trays of mithai" },
  { id: "tea-stall", name: "Tea stall", image: "/images/industries/tea-stall.webp", alt: "Tea seller pouring hot chai at a street tea stall" },
  { id: "clothing-store", name: "Clothing", image: "/images/industries/clothing-store.webp", alt: "Racks of colourful sarees and dresses in a clothing shop" },
  { id: "footwear-shop", name: "Footwear", image: "/images/industries/footwear-shop.webp", alt: "Shoe shop with sandals and shoes stacked on every shelf" },
  { id: "jewellery-shop", name: "Jewellery", image: "/images/industries/jewellery-shop.webp", alt: "Customer choosing gold bangles in a jewellery shop" },
  { id: "mobile-shop", name: "Mobile shop", image: "/images/industries/mobile-shop.webp", alt: "Mobile phone store with phones laid out on display tables" },
  { id: "electronics-store", name: "Electronics", image: "/images/industries/electronics-store.webp", alt: "Vendors and customers at electronics stalls in a busy market" },
  { id: "medical-store", name: "Medical store", image: "/images/industries/medical-store.webp", alt: "Pharmacist checking a medicine bottle in front of pharmacy shelves" },
  { id: "salon", name: "Salon", image: "/images/industries/salon.webp", alt: "Barber giving a customer a haircut in a salon" },
  { id: "hardware-shop", name: "Hardware", image: "/images/industries/hardware-shop.webp", alt: "Shopkeeper at work in a hardware shop full of tools and fittings" },
  { id: "paint-shop", name: "Paint shop", image: "/images/industries/paint-shop.webp", alt: "Paint buckets stacked in front of a colour chart wall in a paint shop" },
  { id: "auto-parts-shop", name: "Auto parts", image: "/images/industries/auto-parts-shop.webp", alt: "Shelves of engine and car spare parts in an auto parts store" },
  { id: "garage", name: "Garage", image: "/images/industries/garage.webp", alt: "Mechanic repairing an engine in a garage" },
  { id: "laundry", name: "Laundry", image: "/images/industries/laundry.webp", alt: "Laundry man pressing clothes with a charcoal iron at his stall" },
  { id: "wholesaler", name: "Wholesaler", image: "/images/industries/wholesaler.webp", alt: "Grain trader's shop with sacks of rice and pulses in an Indian market" },
  { id: "grocery-store", name: "Grocery store", image: "/images/industries/grocery-store.webp", alt: "Shopkeeper at the counter of a small Indian grocery store" },
  { id: "stationery-shop", name: "Stationery", image: "/images/industries/stationery-shop.webp", alt: "Stationery shop shelves stocked with notebooks and books" },
  { id: "furniture-store", name: "Furniture", image: "/images/industries/furniture-store.webp", alt: "Sofas, armchairs and tables in a furniture showroom" },
  { id: "supermarket", name: "Supermarket", image: "/images/industries/supermarket.webp", alt: "Supermarket aisles filled with packaged products" },
  { id: "cosmetic-store", name: "Cosmetics", image: "/images/industries/cosmetic-store.webp", alt: "Makeup products lined up on shelves in a cosmetics store" },
  { id: "electrical-shop", name: "Electrical", image: "/images/industries/electrical-shop.webp", alt: "Lights and lamps on display in an electrical shop" },
  { id: "florist", name: "Florist", image: "/images/industries/florist.webp", alt: "Flower seller surrounded by marigold garlands at a market" },
  { id: "gift-shop", name: "Gift shop", image: "/images/industries/gift-shop.webp", alt: "Gift shop counter with shelves of gifts and decor" },
  { id: "vegetable-shop", name: "Vegetable shop", image: "/images/industries/vegetable-shop.webp", alt: "Woman selling fresh tomatoes, onions and vegetables at her stall" },
];
