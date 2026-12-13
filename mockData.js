// Luxury Hotel Initial Mock Data

export const HOTEL_CONFIG = {
  name: "Aura Grand Palace Resort & Spa",
  tagline: "Unrivaled Elegance & Coastal Luxury",
  stars: 5,
  phone: "+91 7061376124",
  email: "2006ashutoshkumar@gmail.com",
  address: "Teghra, Begusarai, Bihar - 851133, India",
  checkInTime: "15:00",
  checkOutTime: "11:00",
  taxRate: 0.12, // 12% luxury & hospitality tax
  serviceChargeRate: 0.05, // 5% resort service charge
};

export const INITIAL_ROOMS = [
  {
    id: "RM-101",
    number: "101",
    floor: 1,
    name: "Deluxe Oceanfront King",
    category: "Deluxe",
    bedType: "1 King Bed",
    maxGuests: 2,
    sizeSqFt: 520,
    pricePerNight: 280,
    status: "Available", // Available, Occupied, Reserved, Maintenance
    housekeeping: "Clean", // Clean, Needs Cleaning, In Progress
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.9,
    reviewCount: 48,
    amenities: ["Ocean View", "Private Balcony", "Marble Soaking Tub", "High-speed WiFi", "Smart Room Controls", "Nespresso Machine", "L'Occitane Toiletries"],
    description: "Awaken to majestic ocean sunrises in this impeccably curated King room, featuring a private glass terrace, Italian marble bathroom, and plush Egyptian cotton linens."
  },
  {
    id: "RM-102",
    number: "102",
    floor: 1,
    name: "Executive Garden Terrace Suite",
    category: "Suite",
    bedType: "1 King + 1 Sofa Bed",
    maxGuests: 3,
    sizeSqFt: 680,
    pricePerNight: 360,
    status: "Occupied",
    housekeeping: "Clean",
    currentGuest: "Sophia Martinez",
    currentBookingId: "BKG-7821",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.8,
    reviewCount: 36,
    amenities: ["Botanical Garden View", "Private Patio", "Separate Living Area", "Complimentary Mini-Bar", "Walk-in Rain Shower", "Espresso Bar"],
    description: "Nestled amidst lush Mediterranean gardens, this suite blends serene privacy with lavish living, featuring a dedicated lounge and sun-drenched courtyard."
  },
  {
    id: "RM-103",
    number: "103",
    floor: 1,
    name: "Superior Double Queen",
    category: "Superior",
    bedType: "2 Queen Beds",
    maxGuests: 4,
    sizeSqFt: 580,
    pricePerNight: 310,
    status: "Available",
    housekeeping: "Clean",
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.7,
    reviewCount: 52,
    amenities: ["Poolside Access", "Double Queen Beds", "Dual Marble Vanities", "55-inch 4K OLED TV", "High-speed WiFi", "Bathrobes & Slippers"],
    description: "Designed for families and friends traveling together, offering generous dual queen beds, bespoke art pieces, and quick strolls to our infinity lagoon pool."
  },
  {
    id: "RM-104",
    number: "104",
    floor: 1,
    name: "Courtyard Serenity Studio",
    category: "Standard",
    bedType: "1 Queen Bed",
    maxGuests: 2,
    sizeSqFt: 420,
    pricePerNight: 220,
    status: "Available",
    housekeeping: "Clean",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.6,
    reviewCount: 29,
    amenities: ["Courtyard Fountain View", "Ergonomic Work Desk", "Rainfall Shower", "Smart TV", "Mini Fridge"],
    description: "An intimate, quiet retreat overlooking the fountain courtyard. Ideal for discerning solo professionals or couples seeking refined tranquility."
  },
  {
    id: "RM-201",
    number: "201",
    floor: 2,
    name: "Royal Horizon Penthouse Suite",
    category: "Penthouse",
    bedType: "1 Grand California King",
    maxGuests: 3,
    sizeSqFt: 1100,
    pricePerNight: 780,
    status: "Reserved",
    housekeeping: "Clean",
    currentGuest: "Alexander Wright",
    currentBookingId: "BKG-7823",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 5.0,
    reviewCount: 31,
    amenities: ["Panoramic Oceanfront Terrace", "Private Jacuzzi", "Dedicated 24/7 Butler", "Fireplace", "Champagne Bar", "Walk-in Dressing Room", "Bose Sound System"],
    description: "The pinnacle of seaside grandeur. Spans over 1,100 square feet with panoramic floor-to-ceiling glass, custom fireplace, and round-the-clock dedicated butler service."
  },
  {
    id: "RM-202",
    number: "202",
    floor: 2,
    name: "Deluxe Ocean View King",
    category: "Deluxe",
    bedType: "1 King Bed",
    maxGuests: 2,
    sizeSqFt: 520,
    pricePerNight: 290,
    status: "Available",
    housekeeping: "Needs Cleaning",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.8,
    reviewCount: 41,
    amenities: ["Sunset Ocean View", "Private Balcony", "Jacuzzi Tub", "High-speed WiFi", "Plush Bathrobes"],
    description: "Second-floor vantage with captivating sea breezes and vibrant sunset colors. Includes high-end sound isolation and decadent bedding."
  },
  {
    id: "RM-203",
    number: "203",
    floor: 2,
    name: "Imperial Presidential Villa",
    category: "Presidential",
    bedType: "2 King Beds + Living Quarters",
    maxGuests: 6,
    sizeSqFt: 1800,
    pricePerNight: 1250,
    status: "Occupied",
    housekeeping: "Clean",
    currentGuest: "Lord & Lady Sterling",
    currentBookingId: "BKG-7822",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 5.0,
    reviewCount: 19,
    amenities: ["Private Heated Plunge Pool", "Dual Master Suites", "Full Chef Pantry", "Private Elevator Access", "Rolls-Royce Chauffeur Included", "Wine Cellar"],
    description: "Our signature presidential residence hosting royal dignitaries and world leaders. Features private elevator access, a private infinity plunge pool, and dining table for eight."
  },
  {
    id: "RM-204",
    number: "204",
    floor: 2,
    name: "Azure Honeymoon Sanctuary",
    category: "Suite",
    bedType: "1 Canopied King Bed",
    maxGuests: 2,
    sizeSqFt: 720,
    pricePerNight: 520,
    status: "Available",
    housekeeping: "Clean",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.95,
    reviewCount: 27,
    amenities: ["Romantic Canopy Bed", "Couples Hydrotherapy Tub", "Rose Petal Turndown", "Private Cabana", "Champagne Upon Arrival"],
    description: "The dream destination for newlyweds and romantic getaways. Complete with mood lighting, silk draperies, and customized couples spa packages."
  },
  {
    id: "RM-301",
    number: "301",
    floor: 3,
    name: "Skyline Horizon Suite",
    category: "Suite",
    bedType: "1 King Bed",
    maxGuests: 2,
    sizeSqFt: 640,
    pricePerNight: 430,
    status: "Available",
    housekeeping: "Clean",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.85,
    reviewCount: 38,
    amenities: ["Panoramic Bay & Skyline View", "Wrap-around Balcony", "Walk-in Closet", "Nespresso Atelier", "Soundproofing"],
    description: "Perched on the top floor with high vaulted ceilings and sweeping panoramas of both the Pacific ocean and illuminated skyline."
  },
  {
    id: "RM-302",
    number: "302",
    floor: 3,
    name: "Heritage Classic King",
    category: "Standard",
    bedType: "1 King Bed",
    maxGuests: 2,
    sizeSqFt: 460,
    pricePerNight: 240,
    status: "Maintenance",
    housekeeping: "In Progress",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.7,
    reviewCount: 22,
    amenities: ["City View", "King Featherbed", "Marble Bathroom", "Smart Desk", "High-speed WiFi"],
    description: "Timeless mid-century aesthetics blended with state-of-the-art tech. (Currently under routine climate control inspection)."
  },
  {
    id: "RM-303",
    number: "303",
    floor: 3,
    name: "Grand Family Villa Suite",
    category: "Suite",
    bedType: "2 King Beds + 1 Daybed",
    maxGuests: 5,
    sizeSqFt: 980,
    pricePerNight: 580,
    status: "Available",
    housekeeping: "Clean",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.9,
    reviewCount: 44,
    amenities: ["2 Separate Bedrooms", "2 Full Bathrooms", "Full Kitchenette & Dining Area", "Kids Play Corner & Gaming Console", "Large Terrace"],
    description: "The ultimate family luxury vacation haven. Expansive multi-room layout ensuring privacy for parents and joyous entertainment for little ones."
  },
  {
    id: "RM-304",
    number: "304",
    floor: 3,
    name: "Aura Holistic Wellness Spa Suite",
    category: "Deluxe",
    bedType: "1 Ergonomic King Bed",
    maxGuests: 2,
    sizeSqFt: 620,
    pricePerNight: 410,
    status: "Reserved",
    housekeeping: "Clean",
    currentGuest: "Elena Rostov",
    currentBookingId: "BKG-7824",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.92,
    reviewCount: 35,
    amenities: ["In-room Steam Shower & Cedar Sauna", "Circadian Lighting", "Aromatherapy Diffusers", "Organic Herbal Tea Bar", "Yoga & Meditation Mat"],
    description: "Designed in collaboration with wellness doctors to detoxify your senses and rejuvenate body & spirit with private in-suite cedar sauna."
  }
];

export const INITIAL_BOOKINGS = [
  {
    id: "BKG-7821",
    guestName: "Sophia Martinez",
    email: "sophia.m@example.com",
    phone: "+1 (310) 555-0194",
    roomId: "RM-102",
    roomNumber: "102",
    roomName: "Executive Garden Terrace Suite",
    checkIn: "2026-10-03",
    checkOut: "2026-10-07",
    nights: 4,
    guestsCount: 2,
    roomRate: 360,
    roomTotal: 1440,
    addons: [
      { id: "add-1", name: "Daily Gourmet Buffet Breakfast (x2)", price: 280 },
      { id: "add-2", name: "Couples Aromatherapy Massage", price: 190 }
    ],
    tax: 229.2,
    serviceCharge: 95.5,
    grandTotal: 2234.7,
    status: "Checked-In",
    paymentStatus: "Paid",
    paymentMethod: "Credit Card (Visa •••• 4242)",
    specialRequests: "Anniversary celebration. Chilled champagne on arrival please.",
    createdAt: "2026-09-20T10:30:00Z"
  },
  {
    id: "BKG-7822",
    guestName: "Lord & Lady Sterling",
    email: "sterling.estates@vanguard.co.uk",
    phone: "+44 20 7946 0991",
    roomId: "RM-203",
    roomNumber: "203",
    roomName: "Imperial Presidential Villa",
    checkIn: "2026-10-01",
    checkOut: "2026-10-08",
    nights: 7,
    guestsCount: 4,
    roomRate: 1250,
    roomTotal: 8750,
    addons: [
      { id: "add-3", name: "Airport Rolls-Royce Chauffeur", price: 170 },
      { id: "add-4", name: "Private Sommelier Wine Tasting", price: 450 }
    ],
    tax: 1124.4,
    serviceCharge: 468.5,
    grandTotal: 10962.9,
    status: "Checked-In",
    paymentStatus: "Paid",
    paymentMethod: "American Express Centurion (•••• 1008)",
    specialRequests: "VIP Protocol. High privacy required.",
    createdAt: "2026-09-12T14:15:00Z"
  },
  {
    id: "BKG-7823",
    guestName: "Alexander Wright",
    email: "alex.wright@techventures.io",
    phone: "+1 (415) 555-8832",
    roomId: "RM-201",
    roomNumber: "201",
    roomName: "Royal Horizon Penthouse Suite",
    checkIn: "2026-10-05",
    checkOut: "2026-10-09",
    nights: 4,
    guestsCount: 2,
    roomRate: 780,
    roomTotal: 3120,
    addons: [
      { id: "add-5", name: "Late Check-out (4:00 PM)", price: 60 }
    ],
    tax: 381.6,
    serviceCharge: 159.0,
    grandTotal: 3720.6,
    status: "Confirmed",
    paymentStatus: "Paid",
    paymentMethod: "Apple Pay",
    specialRequests: "Late check-in anticipated around 9:00 PM due to flight schedule.",
    createdAt: "2026-09-28T18:40:00Z"
  },
  {
    id: "BKG-7824",
    guestName: "Elena Rostov",
    email: "elena.rostov@globalarts.org",
    phone: "+1 (212) 555-3940",
    roomId: "RM-304",
    roomNumber: "304",
    roomName: "Aura Holistic Wellness Spa Suite",
    checkIn: "2026-10-06",
    checkOut: "2026-10-10",
    nights: 4,
    guestsCount: 1,
    roomRate: 410,
    roomTotal: 1640,
    addons: [
      { id: "add-6", name: "Unlimited Daily Thermal Spa Pass", price: 200 }
    ],
    tax: 220.8,
    serviceCharge: 92.0,
    grandTotal: 2152.8,
    status: "Confirmed",
    paymentStatus: "Pending Balance",
    paymentMethod: "Pay at Check-In",
    specialRequests: "Non-feather allergy-free bedding requested.",
    createdAt: "2026-10-01T09:12:00Z"
  },
  {
    id: "BKG-7819",
    guestName: "David Miller",
    email: "david.miller@acme.com",
    phone: "+1 (617) 555-4421",
    roomId: "RM-101",
    roomNumber: "101",
    roomName: "Deluxe Oceanfront King",
    checkIn: "2026-09-29",
    checkOut: "2026-10-03",
    nights: 4,
    guestsCount: 2,
    roomRate: 280,
    roomTotal: 1120,
    addons: [],
    tax: 134.4,
    serviceCharge: 56.0,
    grandTotal: 1310.4,
    status: "Checked-Out",
    paymentStatus: "Paid",
    paymentMethod: "Mastercard (•••• 8901)",
    specialRequests: "Quiet room away from elevators.",
    createdAt: "2026-09-15T11:00:00Z"
  }
];

export const AVAILABLE_ADDONS = [
  {
    id: "add-bfast",
    name: "Artisan Buffet Breakfast",
    description: "Daily champagne & farm-to-table breakfast buffet at The Azure Terrace",
    price: 35,
    perPersonPerNight: true,
    icon: "Utensils"
  },
  {
    id: "add-transfer",
    name: "Luxury Airport Chauffeur",
    description: "Private round-trip Mercedes-Benz S-Class luxury transfer from airport",
    price: 95,
    perPersonPerNight: false,
    icon: "Car"
  },
  {
    id: "add-spa",
    name: "Signature 90-Min Couples Spa",
    description: "Deep tissue massage, volcanic hot stones & organic botanical oils",
    price: 195,
    perPersonPerNight: false,
    icon: "Sparkles"
  },
  {
    id: "add-latecheckout",
    name: "Guaranteed Late Check-Out (4 PM)",
    description: "Savor your departure day with extended room access until 4:00 PM",
    price: 60,
    perPersonPerNight: false,
    icon: "Clock"
  },
  {
    id: "add-champagne",
    name: "Veuve Clicquot & Artisan Truffles",
    description: "Chilled bottle on ice with chocolate hand-crafted truffles upon arrival",
    price: 120,
    perPersonPerNight: false,
    icon: "Wine"
  }
];

export const INITIAL_STAFF_TASKS = [
  {
    id: "TSK-301",
    title: "Sanitize & restock minibar for Room 202",
    room: "202",
    department: "Housekeeping",
    priority: "High",
    status: "In Progress",
    assignee: "Maria Santos",
    time: "10:15 AM",
    notes: "Guest departed at 9:30 AM. Deep linen replacement needed."
  },
  {
    id: "TSK-302",
    title: "Inspect AC cooling valve & thermostat",
    room: "302",
    department: "Maintenance",
    priority: "High",
    status: "Pending",
    assignee: "Carlos Vance",
    time: "11:00 AM",
    notes: "Room marked out of order until temperature sensor replaced."
  },
  {
    id: "TSK-303",
    title: "Deliver welcome Dom Pérignon & roses to Room 203",
    room: "203",
    department: "Concierge",
    priority: "Urgent",
    status: "Completed",
    assignee: "Julien Laurent",
    time: "09:00 AM",
    notes: "VIP guests Lord & Lady Sterling anniversary greeting."
  },
  {
    id: "TSK-304",
    title: "Luggage porter service for Room 102",
    room: "102",
    department: "Front Desk",
    priority: "Normal",
    status: "Completed",
    assignee: "David Park",
    time: "10:45 AM",
    notes: "Assisted guest with luggage delivery."
  },
  {
    id: "TSK-305",
    title: "Restock pool cabana towels & refreshments",
    room: "Cabanas",
    department: "Housekeeping",
    priority: "Normal",
    status: "Pending",
    assignee: "Elena Kim",
    time: "12:30 PM",
    notes: "Ensure infused cucumber water dispensers are refreshed."
  }
];

export const INITIAL_REVIEWS = [
  {
    id: "REV-1",
    author: "Eleanor & James Vance",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    date: "September 2026",
    stayedRoom: "Royal Horizon Penthouse Suite",
    text: "From the moment the private chauffeur picked us up, the experience was transcendent. The butler Julien catered to every whim effortlessly. Truly the best luxury resort."
  },
  {
    id: "REV-2",
    author: "Marcus Brody",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    date: "September 2026",
    stayedRoom: "Deluxe Oceanfront King",
    text: "Waking up to the unobstructed ocean view with a freshly brewed Nespresso on the terrace was sheer heaven. The spa treatments are extraordinary."
  },
  {
    id: "REV-3",
    author: "Camille Dupont",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    date: "August 2026",
    stayedRoom: "Executive Garden Terrace Suite",
    text: "Immaculate cleanliness, serene gardens, Michelin-grade gastronomy at The Azure, and the most attentive front desk staff you will ever encounter."
  }
];

export const HOTEL_AMENITIES = [
  {
    title: "Michelin-Starred Dining",
    desc: "Exquisite culinary journeys crafted by World Chef of the Year recipient Marco Delacroix at our ocean-facing restaurant.",
    image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80",
    icon: "UtensilsCrossed",
    hours: "6:30 AM - 11:00 PM"
  },
  {
    title: "Infinity Horizon Pool & Private Beach",
    desc: "Heated saltwater infinity lagoon seamlessly meeting the horizon, featuring private luxury cabanas & poolside mixology.",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
    icon: "Waves",
    hours: "7:00 AM - 10:00 PM"
  },
  {
    title: "Aura Crystal Spa & Wellness Sanctuary",
    desc: "Holistic hydrotherapy circuits, cedar saunas, Himalayan salt caves, and personalized bespoke aesthetic treatments.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    icon: "Sparkles",
    hours: "8:00 AM - 9:00 PM"
  },
  {
    title: "Private Marina & Yacht Charters",
    desc: "Step aboard our custom 65-foot yacht for private sunset cruises, coastal excursions, and water adventures.",
    image: "https://images.unsplash.com/photo-1569263979104-865ab7cd8d17?auto=format&fit=crop&w=800&q=80",
    icon: "Compass",
    hours: "Upon Reservation"
  }
];

export const CURRENCY_CONFIG = {
  USD: { symbol: "$", rate: 1, name: "US Dollar (USD)" },
  EUR: { symbol: "€", rate: 0.92, name: "Euro (EUR)" },
  GBP: { symbol: "£", rate: 0.79, name: "British Pound (GBP)" },
  INR: { symbol: "₹", rate: 84.2, name: "Indian Rupee (INR)" }
};
