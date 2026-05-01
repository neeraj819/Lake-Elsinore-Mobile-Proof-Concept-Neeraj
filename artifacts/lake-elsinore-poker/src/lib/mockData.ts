export const waitlistData = [
  { id: "1-2-nlh", game: "1/2 NL Hold'em", waiting: 12, eta: 25, activeTables: 4 },
  { id: "2-5-nlh", game: "2/5 NL Hold'em", waiting: 5, eta: 15, activeTables: 2 },
  { id: "5-10-nlh", game: "5/10 NL Hold'em", waiting: 2, eta: 45, activeTables: 1 },
  { id: "plo", game: "5/5 PLO", waiting: 8, eta: 35, activeTables: 1 },
  { id: "limit", game: "4/8 Limit", waiting: 1, eta: 5, activeTables: 2 },
];

export type TableCategory = "poker" | "specialty";

export type TableEntry = {
  id: string;
  number: number;
  game: string;
  seatsOpen: number;
  players: number;
  status: "Open" | "Full" | "Starting Soon";
  maxSeats: number;
  category: TableCategory;
};

export const tablesData: TableEntry[] = [
  // Poker room
  { id: "t1", number: 1, game: "1/2 NL Hold'em", seatsOpen: 0, players: 9, status: "Full", maxSeats: 9, category: "poker" },
  { id: "t2", number: 2, game: "1/2 NL Hold'em", seatsOpen: 2, players: 7, status: "Open", maxSeats: 9, category: "poker" },
  { id: "t3", number: 3, game: "2/5 NL Hold'em", seatsOpen: 0, players: 9, status: "Full", maxSeats: 9, category: "poker" },
  { id: "t4", number: 4, game: "5/5 PLO", seatsOpen: 1, players: 8, status: "Open", maxSeats: 9, category: "poker" },
  { id: "t5", number: 5, game: "Tournament", seatsOpen: 0, players: 9, status: "Full", maxSeats: 9, category: "poker" },
  { id: "t6", number: 6, game: "1/2 NL Hold'em", seatsOpen: 9, players: 0, status: "Starting Soon", maxSeats: 9, category: "poker" },
  // Specialty / house-banked games
  { id: "t7", number: 7, game: "Ultimate Texas Hold'em", seatsOpen: 3, players: 4, status: "Open", maxSeats: 7, category: "specialty" },
  { id: "t8", number: 8, game: "Blazing 7s Blackjack", seatsOpen: 0, players: 7, status: "Full", maxSeats: 7, category: "specialty" },
  { id: "t9", number: 9, game: "Let It Ride", seatsOpen: 2, players: 5, status: "Open", maxSeats: 7, category: "specialty" },
  { id: "t10", number: 10, game: "Spanish 21", seatsOpen: 1, players: 6, status: "Open", maxSeats: 7, category: "specialty" },
  { id: "t11", number: 11, game: "Crazy 4 Poker", seatsOpen: 7, players: 0, status: "Starting Soon", maxSeats: 7, category: "specialty" },
  { id: "t12", number: 12, game: "Three Card Poker", seatsOpen: 4, players: 3, status: "Open", maxSeats: 7, category: "specialty" },
];

export const tournamentsData = [
  { id: "tr1", title: "Daily No Limit Hold'em", date: "Today, 10:00 AM", buyIn: "$60", chips: "10,000", levels: "15 min", prizePool: "$2,500 Est." },
  { id: "tr2", title: "Friday Night Deep Stack", date: "Friday, 6:00 PM", buyIn: "$150", chips: "25,000", levels: "20 min", prizePool: "$10,000 GTD" },
  { id: "tr3", title: "Sunday Bounty", date: "Sunday, 12:00 PM", buyIn: "$100", chips: "15,000", levels: "20 min", prizePool: "$5,000 Est." },
];

export type FoodTag = "popular" | "spicy" | "veg" | "gf" | "new";

export type FoodItem = {
  id: string;
  category: string;
  name: string;
  description: string;
  price: number;
  prepTime?: string;
  tags?: FoodTag[];
};

export const foodMenu: FoodItem[] = [
  // STARTERS
  { id: "f1", category: "Starters", name: "Chicken Tenders", description: "Hand-breaded, with fries and house ranch", price: 11, prepTime: "10 min", tags: ["popular"] },
  { id: "f2", category: "Starters", name: "Mozzarella Sticks", description: "Crispy panko crust, marinara dipping sauce", price: 9, prepTime: "8 min", tags: ["veg"] },
  { id: "f3", category: "Starters", name: "Buffalo Wings", description: "Eight wings tossed in spicy buffalo, blue cheese", price: 13, prepTime: "12 min", tags: ["spicy", "popular"] },
  { id: "f4", category: "Starters", name: "Loaded Nachos", description: "House chips, melted cheddar, jalapeños, sour cream", price: 12, prepTime: "10 min", tags: ["veg"] },
  { id: "f5", category: "Starters", name: "Pretzel Bites", description: "Warm bavarian pretzels, beer cheese dip", price: 8, prepTime: "6 min", tags: ["veg", "new"] },

  // SANDWICHES & WRAPS
  { id: "f6", category: "Sandwiches", name: "Club Sandwich", description: "Turkey, bacon, lettuce, tomato on toasted sourdough", price: 14, prepTime: "8 min", tags: ["popular"] },
  { id: "f7", category: "Sandwiches", name: "BLT", description: "Thick-cut bacon, butter lettuce, vine tomato, garlic aioli", price: 12, prepTime: "6 min" },
  { id: "f8", category: "Sandwiches", name: "Philly Cheesesteak", description: "Shaved ribeye, peppers, onions, provolone on a hoagie", price: 16, prepTime: "10 min", tags: ["popular"] },
  { id: "f9", category: "Sandwiches", name: "Buffalo Chicken Wrap", description: "Crispy chicken, buffalo sauce, lettuce, ranch in a tortilla", price: 13, prepTime: "8 min", tags: ["spicy"] },
  { id: "f10", category: "Sandwiches", name: "Reuben", description: "Slow-roasted corned beef, kraut, swiss, rye, russian dressing", price: 15, prepTime: "9 min" },

  // BURGERS
  { id: "f11", category: "Burgers", name: "The Elsinore", description: "Half-pound angus, cheddar, bacon, brioche, hand-cut fries", price: 17, prepTime: "12 min", tags: ["popular"] },
  { id: "f12", category: "Burgers", name: "Smash Double", description: "Two thin patties, american cheese, pickles, special sauce", price: 15, prepTime: "10 min", tags: ["new"] },
  { id: "f13", category: "Burgers", name: "Spicy Jalapeño Burger", description: "Pepper jack, fried jalapeños, chipotle aioli, fries", price: 16, prepTime: "12 min", tags: ["spicy"] },
  { id: "f14", category: "Burgers", name: "Garden Burger", description: "House black bean patty, avocado, sprouts, multigrain bun", price: 14, prepTime: "10 min", tags: ["veg"] },

  // SALADS & BOWLS
  { id: "f15", category: "Salads", name: "Caesar Salad", description: "Romaine, parmesan, anchovy dressing, garlic croutons", price: 11, prepTime: "5 min", tags: ["veg"] },
  { id: "f16", category: "Salads", name: "Cobb Salad", description: "Greens, grilled chicken, bacon, egg, blue cheese, avocado", price: 15, prepTime: "7 min", tags: ["gf"] },
  { id: "f17", category: "Salads", name: "Ahi Poke Bowl", description: "Sushi-grade tuna, jasmine rice, avocado, edamame, ponzu", price: 18, prepTime: "8 min", tags: ["gf", "new"] },
  { id: "f18", category: "Salads", name: "Quinoa Power Bowl", description: "Quinoa, kale, roasted vegetables, tahini dressing", price: 13, prepTime: "6 min", tags: ["veg", "gf"] },

  // PIZZA & FLATBREADS
  { id: "f19", category: "Pizza", name: "Margherita Flatbread", description: "Fresh mozzarella, basil, san marzano tomato, olive oil", price: 14, prepTime: "12 min", tags: ["veg", "popular"] },
  { id: "f20", category: "Pizza", name: "Pepperoni Pizza", description: "Twelve-inch hand-tossed, double pepperoni, aged mozzarella", price: 16, prepTime: "14 min", tags: ["popular"] },
  { id: "f21", category: "Pizza", name: "BBQ Chicken Pizza", description: "Smoked chicken, red onion, cilantro, tangy bbq sauce", price: 17, prepTime: "14 min" },

  // SWEETS
  { id: "f22", category: "Sweets", name: "Warm Brownie Sundae", description: "House brownie, vanilla bean ice cream, hot fudge, whipped", price: 9, prepTime: "5 min", tags: ["popular", "veg"] },
  { id: "f23", category: "Sweets", name: "Cheesecake", description: "New York style, strawberry compote", price: 8, prepTime: "2 min", tags: ["veg"] },

  // DRINKS
  { id: "f24", category: "Drinks", name: "Fresh Brewed Coffee", description: "Locally roasted, free refills", price: 3, tags: ["popular"] },
  { id: "f25", category: "Drinks", name: "Espresso", description: "Double shot, locally roasted beans", price: 4 },
  { id: "f26", category: "Drinks", name: "Red Bull", description: "Original, sugar-free, or tropical", price: 5, tags: ["popular"] },
  { id: "f27", category: "Drinks", name: "Fiji Water", description: "500ml chilled bottle", price: 5 },
  { id: "f28", category: "Drinks", name: "Fountain Soda", description: "Coke, Diet Coke, Sprite, Dr Pepper · free refills", price: 4 },
  { id: "f29", category: "Drinks", name: "Iced Tea", description: "Fresh-brewed black, sweet or unsweetened", price: 4 },
  { id: "f30", category: "Drinks", name: "Fresh Squeezed Lemonade", description: "Real lemons, light cane sugar", price: 5, tags: ["new"] },
];

export const promotionsData = [
  { id: "p1", title: "High Hand Bonus", time: "12 PM - 4 PM Daily", eligibility: "All cash games", description: "$100 every 30 minutes for the highest hand." },
  { id: "p2", title: "Double Points", time: "2 AM - 6 AM", eligibility: "Platinum & Diamond Members", description: "Earn 2x rewards points during late night hours." },
  { id: "p3", title: "Play 4, Eat Free", time: "Anytime", eligibility: "All players", description: "Log 4 hours of live cash game play and earn a $15 food comp." },
];

export const alertsFeed = [
  { id: "a1", text: "2/5 NLH seat just opened at Table 3", time: "2m ago" },
  { id: "a2", text: "New PLO table forming - 3 seats left", time: "15m ago" },
  { id: "a3", text: "Friday Deep Stack registration closes in 20 mins", time: "1h ago" },
];
