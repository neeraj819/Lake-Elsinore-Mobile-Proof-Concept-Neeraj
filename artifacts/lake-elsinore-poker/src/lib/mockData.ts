export const waitlistData = [
  { id: "1-2-nlh", game: "1/2 NL Hold'em", waiting: 12, eta: 25, activeTables: 4 },
  { id: "2-5-nlh", game: "2/5 NL Hold'em", waiting: 5, eta: 15, activeTables: 2 },
  { id: "5-10-nlh", game: "5/10 NL Hold'em", waiting: 2, eta: 45, activeTables: 1 },
  { id: "plo", game: "5/5 PLO", waiting: 8, eta: 35, activeTables: 1 },
  { id: "limit", game: "4/8 Limit", waiting: 1, eta: 5, activeTables: 2 },
];

export const tablesData = [
  { id: "t1", number: 1, game: "1/2 NL Hold'em", seatsOpen: 0, players: 9, status: "Full" },
  { id: "t2", number: 2, game: "1/2 NL Hold'em", seatsOpen: 2, players: 7, status: "Open" },
  { id: "t3", number: 3, game: "2/5 NL Hold'em", seatsOpen: 0, players: 9, status: "Full" },
  { id: "t4", number: 4, game: "5/5 PLO", seatsOpen: 1, players: 8, status: "Open" },
  { id: "t5", number: 5, game: "Tournament", seatsOpen: 0, players: 9, status: "Full" },
  { id: "t6", number: 6, game: "1/2 NL Hold'em", seatsOpen: 9, players: 0, status: "Starting Soon" },
];

export const tournamentsData = [
  { id: "tr1", title: "Daily No Limit Hold'em", date: "Today, 10:00 AM", buyIn: "$60", chips: "10,000", levels: "15 min", prizePool: "$2,500 Est." },
  { id: "tr2", title: "Friday Night Deep Stack", date: "Friday, 6:00 PM", buyIn: "$150", chips: "25,000", levels: "20 min", prizePool: "$10,000 GTD" },
  { id: "tr3", title: "Sunday Bounty", date: "Sunday, 12:00 PM", buyIn: "$100", chips: "15,000", levels: "20 min", prizePool: "$5,000 Est." },
];

export const foodMenu = [
  { id: "f1", category: "Sandwiches", name: "Club Sandwich", description: "Turkey, bacon, lettuce, tomato on sourdough", price: 14 },
  { id: "f2", category: "Sandwiches", name: "BLT", description: "Classic bacon, lettuce, tomato", price: 12 },
  { id: "f3", category: "Snacks", name: "Chicken Tenders", description: "With fries and ranch", price: 11 },
  { id: "f4", category: "Snacks", name: "Mozzarella Sticks", description: "Marinara sauce", price: 9 },
  { id: "f5", category: "Drinks", name: "Red Bull", description: "Energy Drink", price: 5 },
  { id: "f6", category: "Drinks", name: "Coffee", description: "Fresh brewed", price: 3 },
  { id: "f7", category: "Drinks", name: "Fiji Water", description: "Energy Drink", price: 5 },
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
