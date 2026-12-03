export const demoCommunities = [
  { id: "al-khail-heights", name: "Al Khail Heights", district: "Al Quoz 4", image: "/images/collection-4.webp", description: "A residential community in Al Quoz 4. Explore furnished apartment layouts and use the property enquiry to ask about facilities and access for a specific home." },
  { id: "al-khail-towers", name: "Al Khail Towers", district: "Al Quoz 4", image: "/images/collection-5.webp", description: "Discover sample apartment layouts for longer stays in the Al Quoz area. The team can confirm building details and current options when you enquire." },
];

export const demoAgents = [
  { id: "rental-team", name: "My Room rental team", initials: "MR", title: "Rental enquiries", description: "Send your preferred move-in date and stay details to help the rental team understand what you need." },
];

export const demoAmenities = [
  { id: "wifi", name: "Wi-Fi" }, { id: "kitchen", name: "Fitted kitchen" },
  { id: "parking", name: "Parking" }, { id: "washer", name: "Washer" },
  { id: "pool", name: "Pool access" }, { id: "gym", name: "Gym access" },
  { id: "workspace", name: "Workspace" }, { id: "balcony", name: "Balcony" },
];

export const demoHomes = [
  { slug: "sunlit-furnished-studio", title: "Sunlit Furnished Studio", approximateRent: 6100, bedrooms: 0, bathrooms: 1, capacity: 2, area: 580, images: [0, 3], amenities: ["wifi", "kitchen", "parking", "washer"], headline: "A light-filled base for everyday Dubai life.", description: "An open-plan example with a full kitchen, a comfortable sleeping area and a seat by the window. A practical option for one person or a couple settling into the city." },
  { slug: "quiet-one-bedroom-retreat", title: "Quiet One-Bedroom Retreat", approximateRent: 9000, bedrooms: 1, bathrooms: 2, capacity: 2, area: 1040, images: [1, 3], amenities: ["wifi", "kitchen", "parking", "washer", "balcony", "workspace"], headline: "Room to work, unwind and settle in.", description: "A separate living room and bedroom give this representative apartment an easy rhythm for longer stays. The balcony and dedicated work corner make the most of the layout." },
  { slug: "family-two-bedroom-apartment", title: "Family Two-Bedroom Apartment", approximateRent: 10900, bedrooms: 2, bathrooms: 2, capacity: 4, area: 1550, images: [2, 1, 3], amenities: ["wifi", "kitchen", "parking", "washer", "pool", "gym"], headline: "A generous layout for the whole family.", description: "An open dining area connects to the living room, with separate bedrooms for a quieter evening. Designed as a sample of a larger furnished home for an extended family stay." },
  { slug: "garden-view-studio", title: "Garden View Studio", approximateRent: 6900, bedrooms: 0, bathrooms: 1, capacity: 2, area: 620, images: [3, 0], amenities: ["wifi", "kitchen", "washer", "workspace"], headline: "A compact home with a quiet outlook.", description: "An illustrative studio with practical storage and a small work area. Ask the rental team for current layouts that suit your dates." },
  { slug: "balcony-one-bedroom", title: "Balcony One-Bedroom", approximateRent: 9400, bedrooms: 1, bathrooms: 2, capacity: 3, area: 980, images: [1, 0], amenities: ["wifi", "kitchen", "washer", "balcony", "gym"], headline: "An airy apartment with space outdoors.", description: "A furnished sample apartment with a separate bedroom, a well-sized lounge and outdoor seating. The floor area and rent are included to demonstrate how it compares with other homes." },
  { slug: "spacious-three-bedroom", title: "Spacious Three-Bedroom", approximateRent: 16900, bedrooms: 3, bathrooms: 3, capacity: 6, area: 1900, images: [2, 3, 1], amenities: ["wifi", "kitchen", "parking", "washer", "gym", "pool", "balcony"], headline: "A larger home for a longer stay.", description: "A family-oriented sample with three bedrooms and a kitchen with space to cook together. The generous living area makes it easy to spend time together or find a quiet corner." },
  { slug: "al-khail-corner-apartment", title: "Al Khail Corner Apartment", approximateRent: 12400, bedrooms: 2, bathrooms: 3, capacity: 4, area: 1620, images: [2, 3], amenities: ["wifi", "kitchen", "parking", "washer", "workspace"], headline: "Separate rooms and a bright dining space.", description: "A two-bedroom example with a connected lounge and dining area. Explore comparable homes to see how floor area and monthly costs vary." },
  {
    slug: "morning-light-studio", title: "Morning Light Studio", communityId: "al-khail-heights",
    approximateRent: 6400, bedrooms: 0, bathrooms: 1, capacity: 2, area: 520,
    images: [6], amenities: ["wifi", "kitchen", "washer"],
    headline: "A compact layout that makes the most of the light.",
    description: "A studio concept with a small dining table by the window and a kitchen along one wall. Its open layout makes a straightforward base for a solo stay or a couple.",
  },
  {
    slug: "olive-corner-studio", title: "Olive Corner Studio", communityId: "al-khail-towers",
    approximateRent: 6850, bedrooms: 0, bathrooms: 1, capacity: 2, area: 585,
    images: [7], amenities: ["wifi", "kitchen", "parking", "washer"],
    headline: "A calm corner with a window-side seat.",
    description: "Soft olive finishes and a lounge chair let you make two uses of one room. The layout is best suited to one or two people.",
  },
  {
    slug: "terracotta-studio", title: "Terracotta Studio", communityId: "al-khail-heights",
    approximateRent: 7250, bedrooms: 0, bathrooms: 1, capacity: 2, area: 640,
    images: [8], amenities: ["wifi", "kitchen", "washer", "workspace"],
    headline: "A place to work by the window and unwind after.",
    description: "This furnished studio concept pairs warm earthy finishes with a compact workspace. The fitted kitchen makes the layout practical for a longer stay.",
  },
  {
    slug: "sunroom-one-bedroom", title: "Sunroom One-Bedroom", communityId: "al-khail-heights",
    approximateRent: 8700, bedrooms: 1, bathrooms: 1, capacity: 2, area: 820,
    images: [9], amenities: ["wifi", "kitchen", "washer", "balcony"],
    headline: "A sunny lounge with a place to sit outside.",
    description: "A separate bedroom and a living area that opens towards a balcony. The layout gives couples a little more room to settle into a monthly stay.",
  },
  {
    slug: "blue-accent-one-bedroom", title: "Blue Accent One-Bedroom", communityId: "al-khail-towers",
    approximateRent: 9300, bedrooms: 1, bathrooms: 1, capacity: 2, area: 970,
    images: [10], amenities: ["wifi", "kitchen", "washer", "parking", "gym"],
    headline: "A comfortable lounge for low-key evenings.",
    description: "A furnished apartment concept with a separate bedroom, a generous sofa and a small dining space for meals at home.",
  },
  {
    slug: "window-desk-apartment", title: "Window Desk Apartment", communityId: "al-khail-heights",
    approximateRent: 9700, bedrooms: 1, bathrooms: 2, capacity: 2, area: 1015,
    images: [11], amenities: ["wifi", "kitchen", "parking", "washer", "workspace"],
    headline: "Make a workspace part of your Dubai stay.",
    description: "A desk by the window gives this one-bedroom concept a clear place for work. The lounge offers a separate space to take a break or spend the evening.",
  },
  {
    slug: "green-outlook-two-bedroom", title: "Green Outlook Two-Bedroom", communityId: "al-khail-heights",
    approximateRent: 11600, bedrooms: 2, bathrooms: 2, capacity: 4, area: 1450,
    images: [12], amenities: ["wifi", "kitchen", "washer", "parking", "pool"],
    headline: "Two bedrooms and a lounge for time together.",
    description: "An airy living area, two bedrooms and a fitted kitchen form a practical example for families or work colleagues sharing a stay.",
  },
  {
    slug: "round-table-two-bedroom", title: "Round Table Two-Bedroom", communityId: "al-khail-towers",
    approximateRent: 12200, bedrooms: 2, bathrooms: 2, capacity: 4, area: 1510,
    images: [13], amenities: ["wifi", "kitchen", "washer", "parking", "balcony"],
    headline: "An easy layout for meals and evenings at home.",
    description: "A round table anchors this apartment concept. Two separate bedrooms leave room for different routines during a longer stay.",
  },
  {
    slug: "skyline-lounge-two-bedroom", title: "Skyline Lounge Two-Bedroom", communityId: "al-khail-towers",
    approximateRent: 13500, bedrooms: 2, bathrooms: 3, capacity: 4, area: 1650,
    images: [14], amenities: ["wifi", "kitchen", "parking", "washer", "pool", "gym"],
    headline: "Extra lounge space for longer stays.",
    description: "The furnished apartment concept combines a wide living area with bedrooms that can be used independently. The open layout gives guests space to spend time together.",
  },
  {
    slug: "oak-dining-three-bedroom", title: "Oak Dining Three-Bedroom", communityId: "al-khail-heights",
    approximateRent: 15300, bedrooms: 3, bathrooms: 3, capacity: 6, area: 1775,
    images: [15], amenities: ["wifi", "kitchen", "parking", "washer", "workspace"],
    headline: "A family-sized dining table and three separate bedrooms.",
    description: "An example of a larger apartment where shared meals, work and everyday family routines can fit around one another.",
  },
  {
    slug: "courtyard-three-bedroom", title: "Courtyard Three-Bedroom", communityId: "al-khail-towers",
    approximateRent: 17700, bedrooms: 3, bathrooms: 3, capacity: 6, area: 2080,
    images: [16], amenities: ["wifi", "kitchen", "parking", "washer", "pool", "gym", "balcony"],
    headline: "A generous lounge framed by greenery.",
    description: "An illustrative family apartment with three bedrooms, an open living space and room to spread out. Compare its layout and monthly rate with smaller homes in the catalogue.",
  },
  {
    slug: "golden-hour-one-bedroom", title: "Golden Hour One-Bedroom", communityId: "al-khail-towers",
    approximateRent: 10200, bedrooms: 1, bathrooms: 2, capacity: 2, area: 1060,
    images: [17], amenities: ["wifi", "kitchen", "washer", "parking", "workspace", "balcony"],
    headline: "A quiet bedroom with space to start the day.",
    description: "This apartment concept places a small table beside the bedroom window and separates the sleeping area from the rest of the home.",
  },
];

export const photoAlts = [
  "Illustrative furnished studio with a Dubai skyline view",
  "Illustrative living room with an ivory sofa and balcony",
  "Illustrative furnished family apartment and dining area",
  "Illustrative bedroom with daylight and warm oak furnishings",
  "Illustrative residential buildings in Dubai",
  "Illustrative view of a Dubai residential neighbourhood",
  "Illustrative studio with a bed, small dining table and wide window",
  "Illustrative studio with olive walls and a lounge chair by the window",
  "Illustrative studio with terracotta textiles and a desk",
  "Illustrative living room with an ochre chair and a balcony",
  "Illustrative living room with a cream sofa and blue cushions",
  "Illustrative apartment with a desk and chair beside a bright window",
  "Illustrative apartment with a cream sofa, plants and an open kitchen",
  "Illustrative dining area with a round timber table beside a balcony",
  "Illustrative lounge with slate-blue sofas and wide city-facing windows",
  "Illustrative family living and dining area with warm timber furnishings",
  "Illustrative lounge with an amber sofa and planted terrace",
  "Illustrative bedroom and window-side table in warm evening light",
];
