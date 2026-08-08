export type CatalogueItem = {
  slug: string;
  name: string;
  category: "Animals" | "Birds" | "Honey" | "Pineapples";
  group: string;
  size: string;
  unit: string;
  status: string;
  price: number;
  image: string;
  description: string;
  minOrder?: number;
};

export const categories = [
  {
    slug: "pineapples",
    name: "Pineapples",
    label: "Fresh from the field",
    image:
      "https://images.unsplash.com/photo-1490885578174-acda8905c2c6?auto=format&fit=crop&w=1200&q=85",
    description:
      "Fresh fruit sorted by size and grade for homes, retailers and wholesale buyers.",
  },
  {
    slug: "animals",
    name: "Animals & Birds",
    label: "Raised with care",
    image:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=85",
    description:
      "Browse cattle, goats, sheep, poultry and other farm birds by group and size.",
  },
  {
    slug: "honey",
    name: "Honey",
    label: "Harvested by nature",
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=1200&q=85",
    description:
      "Natural honey in practical pack sizes for households and bulk supply.",
  },
];

export const animalGroups = [
  {
    slug: "cows",
    name: "Cattle",
    count: 4,
    image:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=900&q=85",
    copy: "Calves, growing cattle and mature animals",
  },
  {
    slug: "goats",
    name: "Goats",
    count: 4,
    image:
      "https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&w=900&q=85",
    copy: "Young, medium and mature goats",
  },
  {
    slug: "sheep",
    name: "Sheep",
    count: 3,
    image:
      "https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&w=900&q=85",
    copy: "Farm sheep in multiple growth stages",
  },
  {
    slug: "chickens",
    name: "Chickens",
    count: 4,
    image:
      "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=900&q=85",
    copy: "Chicks, growers, layers and mature birds",
  },
  {
    slug: "ducks",
    name: "Ducks",
    count: 3,
    image:
      "https://images.unsplash.com/photo-1555852095-64e7428df0fa?auto=format&fit=crop&w=900&q=85",
    copy: "Young and mature farm ducks",
  },
  {
    slug: "turkeys",
    name: "Turkeys",
    count: 3,
    image:
      "https://images.unsplash.com/photo-1570543978731-9c4f06a5c374?auto=format&fit=crop&w=900&q=85",
    copy: "Growing and mature turkey birds",
  },
];

export const products: CatalogueItem[] = [
  {
    slug: "young-calf",
    name: "Young Calf",
    category: "Animals",
    group: "cows",
    size: "Small",
    unit: "per animal",
    status: "On enquiry",
    price: 320,
    image:
      "https://images.unsplash.com/photo-1545468258-576dbac5faa9?auto=format&fit=crop&w=900&q=85",
    description:
      "Young farm calf. Age, sex and health information confirmed before sale.",
  },
  {
    slug: "growing-cow",
    name: "Growing Cattle",
    category: "Animals",
    group: "cows",
    size: "Medium",
    unit: "per animal",
    status: "Limited",
    price: 580,
    image:
      "https://images.unsplash.com/photo-1561043394-9f7d16d9ae37?auto=format&fit=crop&w=900&q=85",
    description:
      "Growing cattle suitable for buyers seeking a mid-size animal.",
  },
  {
    slug: "mature-cow",
    name: "Mature Cow",
    category: "Animals",
    group: "cows",
    size: "Large",
    unit: "per animal",
    status: "On enquiry",
    price: 890,
    image:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=900&q=85",
    description: "Mature farm cow. Individual details supplied on enquiry.",
  },
  {
    slug: "large-bull",
    name: "Large Bull",
    category: "Animals",
    group: "cows",
    size: "Extra large",
    unit: "per animal",
    status: "Seasonal",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=900&q=85",
    description:
      "Large mature bull, subject to individual availability and assessment.",
  },
  {
    slug: "young-goat",
    name: "Young Goat",
    category: "Animals",
    group: "goats",
    size: "Small",
    unit: "per animal",
    status: "Available",
    price: 72,
    image:
      "https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&w=900&q=85",
    description:
      "Young goat with specific age and condition confirmed by the farm.",
  },
  {
    slug: "medium-goat",
    name: "Growing Goat",
    category: "Animals",
    group: "goats",
    size: "Medium",
    unit: "per animal",
    status: "Available",
    price: 105,
    image:
      "https://images.unsplash.com/photo-1533318087102-b3ad366ed041?auto=format&fit=crop&w=900&q=85",
    description: "Medium-size growing goat for individual or grouped orders.",
  },
  {
    slug: "mature-doe",
    name: "Mature Doe",
    category: "Animals",
    group: "goats",
    size: "Large",
    unit: "per animal",
    status: "On enquiry",
    price: 145,
    image:
      "https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&w=900&q=85",
    description:
      "Mature female goat. Reproductive and health information confirmed directly.",
  },
  {
    slug: "large-buck",
    name: "Large Buck",
    category: "Animals",
    group: "goats",
    size: "Extra large",
    unit: "per animal",
    status: "Limited",
    price: 190,
    image:
      "https://images.unsplash.com/photo-1533318087102-b3ad366ed041?auto=format&fit=crop&w=900&q=85",
    description: "Large mature male goat sold subject to farm confirmation.",
  },
  {
    slug: "young-sheep",
    name: "Young Sheep",
    category: "Animals",
    group: "sheep",
    size: "Small",
    unit: "per animal",
    status: "Available",
    price: 80,
    image:
      "https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&w=900&q=85",
    description: "Young farm sheep; exact attributes confirmed before order.",
  },
  {
    slug: "mature-ewe",
    name: "Mature Ewe",
    category: "Animals",
    group: "sheep",
    size: "Large",
    unit: "per animal",
    status: "On enquiry",
    price: 150,
    image:
      "https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&w=900&q=85",
    description: "Mature ewe available individually or as part of a group.",
  },
  {
    slug: "mature-ram",
    name: "Mature Ram",
    category: "Animals",
    group: "sheep",
    size: "Large",
    unit: "per animal",
    status: "Limited",
    price: 185,
    image:
      "https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&w=900&q=85",
    description: "Mature ram, with details supplied for each available animal.",
  },
  {
    slug: "day-old-chicks",
    name: "Day-old Chicks",
    category: "Birds",
    group: "chickens",
    size: "Very small",
    unit: "per chick",
    status: "Pre-order",
    price: 2,
    image:
      "https://images.unsplash.com/photo-1569396327972-623de74f9e84?auto=format&fit=crop&w=900&q=85",
    description: "Day-old chicks available through scheduled batches.",
    minOrder: 20,
  },
  {
    slug: "grower-chickens",
    name: "Grower Chickens",
    category: "Birds",
    group: "chickens",
    size: "Medium",
    unit: "per bird",
    status: "Available",
    price: 8,
    image:
      "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=900&q=85",
    description: "Growing farm chickens with batch age confirmed on enquiry.",
    minOrder: 5,
  },
  {
    slug: "laying-hens",
    name: "Laying Hens",
    category: "Birds",
    group: "chickens",
    size: "Mature",
    unit: "per bird",
    status: "On enquiry",
    price: 14,
    image:
      "https://images.unsplash.com/photo-1563281577-a7be47e20db9?auto=format&fit=crop&w=900&q=85",
    description:
      "Mature hens; production stage and availability confirmed by the farm.",
  },
  {
    slug: "farm-cockerel",
    name: "Farm Cockerel",
    category: "Birds",
    group: "chickens",
    size: "Large",
    unit: "per bird",
    status: "Available",
    price: 18,
    image:
      "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=900&q=85",
    description: "Large farm cockerel sold individually or in grouped orders.",
  },
  {
    slug: "ducklings",
    name: "Ducklings",
    category: "Birds",
    group: "ducks",
    size: "Small",
    unit: "per bird",
    status: "Pre-order",
    price: 5,
    image:
      "https://images.unsplash.com/photo-1555852095-64e7428df0fa?auto=format&fit=crop&w=900&q=85",
    description: "Young ducklings available according to hatch cycles.",
    minOrder: 5,
  },
  {
    slug: "growing-ducks",
    name: "Growing Ducks",
    category: "Birds",
    group: "ducks",
    size: "Medium",
    unit: "per bird",
    status: "Available",
    price: 12,
    image:
      "https://images.unsplash.com/photo-1555852095-64e7428df0fa?auto=format&fit=crop&w=900&q=85",
    description: "Medium-sized ducks with batch details supplied on enquiry.",
  },
  {
    slug: "mature-ducks",
    name: "Mature Ducks",
    category: "Birds",
    group: "ducks",
    size: "Large",
    unit: "per bird",
    status: "On enquiry",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1555852095-64e7428df0fa?auto=format&fit=crop&w=900&q=85",
    description: "Mature farm ducks for individual or bulk purchase.",
  },
  {
    slug: "turkey-poults",
    name: "Turkey Poults",
    category: "Birds",
    group: "turkeys",
    size: "Small",
    unit: "per bird",
    status: "Pre-order",
    price: 9,
    image:
      "https://images.unsplash.com/photo-1570543978731-9c4f06a5c374?auto=format&fit=crop&w=900&q=85",
    description: "Young turkey poults available through scheduled batches.",
  },
  {
    slug: "growing-turkey",
    name: "Growing Turkey",
    category: "Birds",
    group: "turkeys",
    size: "Medium",
    unit: "per bird",
    status: "Limited",
    price: 28,
    image:
      "https://images.unsplash.com/photo-1570543978731-9c4f06a5c374?auto=format&fit=crop&w=900&q=85",
    description: "Growing turkey with age and size confirmed before purchase.",
  },
  {
    slug: "mature-turkey",
    name: "Mature Turkey",
    category: "Birds",
    group: "turkeys",
    size: "Large",
    unit: "per bird",
    status: "Seasonal",
    price: 48,
    image:
      "https://images.unsplash.com/photo-1570543978731-9c4f06a5c374?auto=format&fit=crop&w=900&q=85",
    description: "Mature turkey supplied based on seasonal availability.",
  },
  {
    slug: "honey-250g",
    name: "Natural Honey · 250g",
    category: "Honey",
    group: "natural-honey",
    size: "250 g jar",
    unit: "per jar",
    status: "Available",
    price: 5,
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=900&q=85",
    description: "Convenient small jar for household use.",
  },
  {
    slug: "honey-500g",
    name: "Natural Honey · 500g",
    category: "Honey",
    group: "natural-honey",
    size: "500 g jar",
    unit: "per jar",
    status: "Available",
    price: 9,
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=900&q=85",
    description: "Everyday family-size jar of natural honey.",
  },
  {
    slug: "honey-1kg",
    name: "Natural Honey · 1kg",
    category: "Honey",
    group: "natural-honey",
    size: "1 kg jar",
    unit: "per jar",
    status: "Available",
    price: 16,
    image:
      "https://images.unsplash.com/photo-1471943311424-646960669fbc?auto=format&fit=crop&w=900&q=85",
    description: "Larger honey pack for regular household or hospitality use.",
  },
  {
    slug: "honey-5kg",
    name: "Bulk Honey · 5kg",
    category: "Honey",
    group: "bulk-honey",
    size: "5 kg container",
    unit: "per container",
    status: "On enquiry",
    price: 70,
    image:
      "https://images.unsplash.com/photo-1473973266408-ed4e27abdd47?auto=format&fit=crop&w=900&q=85",
    description: "Bulk container for commercial kitchens and resellers.",
    minOrder: 2,
  },
  {
    slug: "pineapple-small",
    name: "Small Pineapples",
    category: "Pineapples",
    group: "fresh-pineapple",
    size: "Small",
    unit: "per fruit",
    status: "Seasonal",
    price: 1.2,
    image:
      "https://images.unsplash.com/photo-1490885578174-acda8905c2c6?auto=format&fit=crop&w=900&q=85",
    description: "Smaller fresh fruit, sorted for convenient portions.",
    minOrder: 10,
  },
  {
    slug: "pineapple-medium",
    name: "Medium Pineapples",
    category: "Pineapples",
    group: "fresh-pineapple",
    size: "Medium",
    unit: "per fruit",
    status: "Seasonal",
    price: 1.8,
    image:
      "https://images.unsplash.com/photo-1550828520-4cb496926fc9?auto=format&fit=crop&w=900&q=85",
    description:
      "Versatile medium-grade fruit for household and retail buyers.",
    minOrder: 10,
  },
  {
    slug: "pineapple-large",
    name: "Large Pineapples",
    category: "Pineapples",
    group: "fresh-pineapple",
    size: "Large",
    unit: "per fruit",
    status: "Seasonal",
    price: 2.5,
    image:
      "https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?auto=format&fit=crop&w=900&q=85",
    description:
      "Large selected fruit suited to hospitality and premium display.",
    minOrder: 10,
  },
  {
    slug: "pineapple-crate",
    name: "Wholesale Pineapple Crate",
    category: "Pineapples",
    group: "wholesale-pineapple",
    size: "Mixed grade",
    unit: "per crate",
    status: "Pre-order",
    price: 32,
    image:
      "https://images.unsplash.com/photo-1490885578174-acda8905c2c6?auto=format&fit=crop&w=900&q=85",
    description:
      "Mixed-size crate prepared for retailers and wholesale partners.",
    minOrder: 3,
  },
];

export const formatDemoPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: process.env.NEXT_PUBLIC_DEFAULT_CURRENCY || "SSP",
    maximumFractionDigits: 0,
  }).format((process.env.NEXT_PUBLIC_DEFAULT_CURRENCY || "SSP") === "SSP" ? price * 1000 : price);
export const nav = [
  ["Home", "/"],
  ["Our Farm", "/our-farm"],
  ["Products", "/products"],
  ["Pineapples", "/pineapples"],
  ["Animals", "/animals"],
  ["Honey", "/honey"],
  ["Gallery", "/gallery"],
  ["About", "/about"],
] as const;
