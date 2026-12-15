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
  }
];
