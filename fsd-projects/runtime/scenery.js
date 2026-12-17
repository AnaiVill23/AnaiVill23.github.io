const scenery = {
  moon: {
    imageUrl: "https://static.vecteezy.com/system/resources/previews/035/774/701/non_2x/yellow-fullmoon-with-craters-png.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "https://static.vecteezy.com/system/resources/previews/032/187/515/non_2x/gingerbread-house-holiday-food-hand-drawn-cartoon-style-illustration-ai-generated-free-png.png",
    loopWidth: 1400,
    instances: [
      { x: 400, y: groundY + groundHeight - 10, width: 200, height: 300, speedX: -1 },
      { x: 800, y: groundY + groundHeight - 10, width: 200, height: 250, speedX: -1 },
      { x: 1200, y: groundY + groundHeight - 10, width: 200, height: 350, speedX: -1 },
      { x: 1500, y: groundY + groundHeight - 10, width: 200, height: 300, speedX: -1 },
    ],
  },
  lamp: {
    imageUrl: "https://static.vecteezy.com/system/resources/previews/013/720/923/non_2x/christmas-candy-cane-free-png.png",
    loopWidth: 1400,
    instances: [
      { x: 700, width: 90, height: 180, speedX: -3 },
      { x: 1000, width: 90, height: 180, speedX: -3 },
      { x: 1000, width: 90, height: 180, speedX: -3 },
    ],
  },
};