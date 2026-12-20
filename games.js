// Add another object to games and put its files in games/<slug>/.
const studio = {
  name: "Sky Runner Games",
  email: "u.bilalumar@gmail.com"
};

const games = [
  {
    slug: "sky-runner",
    name: "Sky Runner 2D",
    genre: "Endless runner",
    packageId: "com.skyrunner2d.game",
    description: "Time your jumps, dodge cacti and chase a new best score. Choose Relaxed, Classic or Rush, then collect coins to unlock new runners and landscapes.",
    screenshots: [
      { file: "mountains.png", label: "Mountain Valley", alt: "The cat jumps over spikes beneath a mountain sunset" },
      { file: "desert.png", label: "Amber Dunes", alt: "The cat leaps toward a coin and a desert cactus" },
      { file: "snow.png", label: "Snow Valley", alt: "The cat runs through falling snow toward a rock" }
    ]
  },
  {
    slug: "diner-rush",
    name: "Diner Rush: Cooking Game",
    genre: "Cooking & time management",
    packageId: "com.minirestaurant.dinerrush",
    description: "Grill burgers, simmer pasta and serve eleven dishes before your customers lose patience. Juggle orders across four cooking stations and spend your earnings on kitchen upgrades.",
    screenshots: [
      { file: "order.png", label: "First order", alt: "A customer waits at the service window for a classic burger" },
      { file: "prep.png", label: "Burger prep", alt: "A bun and lettuce sit on the prep board beside the grill" },
      { file: "grill.png", label: "On the grill", alt: "The chef cooks a burger patty while the order timer counts down" }
    ]
  }
];
