// === LEVELS DEFINITIONS ===
// Configure each level's speed and game objects below

const LEVELS = [
{
name: "Level 1",
speed: 3,
gameObjects: [
{ type: "platform", kind: "basicPlatform", x: 600, y: groundY - 30, speedY: 0.5, minY: groundY - 50, maxY: groundY - 10 },
{ type: "obstacle", kind: "spikes", x: 950, y: 320, speedY: 1, minY: 280, maxY: 350 },
{ type: "enemy", kind: "bug", x: 1400, y: groundY },
{ type: "powerup", kind: "healthUp", x: 1800, y: groundY - 120 },
{ type: "platform", kind: "basicPlatform", x: 2050, y: groundY - 90, speedY: 0.5, minY: groundY - 110, maxY: groundY - 70 },
{ type: "obstacle", kind: "spikes", x: 2400, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },
{ type: "enemy", kind: "bug", x: 2900, y: groundY },
{ type: "platform", kind: "basicPlatform", x: 3200, y: groundY - 70, speedY: 0.5, minY: groundY - 90, maxY: groundY - 50 },
{ type: "obstacle", kind: "spikes", x: 3550, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },
{ type: "powerup", kind: "healthUp", x: 3900, y: groundY - 110 },
{ type: "enemy", kind: "bug", x: 4300, y: groundY },

// Goal
{ type: "goal", kind: "flag", x: 5000, y: groundY },
],
},

{
name: "Level 2",
speed: 4,
gameObjects: [
// Obstacles
{ type: "obstacle", kind: "spikes", x: 700, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },
{ type: "obstacle", kind: "spikes", x: 1500, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },
{ type: "obstacle", kind: "spikes", x: 2300, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },
{ type: "obstacle", kind: "spikes", x: 4000, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },
{ type: "obstacle", kind: "spikes", x: 6100, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },
{ type: "enemy", kind: "bug", x: 1000, y: groundY },
{ type: "enemy", kind: "bug", x: 1800, y: groundY },
{ type: "enemy", kind: "bug", x: 2800, y: groundY },
{ type: "enemy", kind: "bug", x: 4700, y: groundY },
{ type: "enemy", kind: "bug", x: 6400, y: groundY },
{ type: "powerup", kind: "healthUp", x: 2200, y: groundY - 110 },
{ type: "powerup", kind: "healthUp", x: 4000, y: groundY - 100 },
{ type: "powerup", kind: "healthUp", x: 5200, y: groundY - 120 },
{ type: "platform", kind: "basicPlatform", x: 900, y: groundY - 80, speedY: 0.5, minY: groundY - 100, maxY: groundY - 60 },
{ type: "platform", kind: "basicPlatform", x: 2600, y: groundY - 100, speedY: 0.5, minY: groundY - 120, maxY: groundY - 80 },
{ type: "platform", kind: "basicPlatform", x: 3500, y: groundY - 80, speedY: 0.5, minY: groundY - 100, maxY: groundY - 60 },
{ type: "platform", kind: "basicPlatform", x: 5200, y: groundY - 90, speedY: 0.5, minY: groundY - 110, maxY: groundY - 70 },

// Goal
{ type: "goal", kind: "flag", x: 7600, y: groundY },
],
},

{
name: "Level 3: Final Challenge",
speed: 5,
gameObjects: [
{ type: "platform", kind: "basicPlatform", x: 800, y: groundY - 80, speedY: 0.5, minY: groundY - 100, maxY: groundY - 60 },
{ type: "obstacle", kind: "spikes", x: 1200, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },
{ type: "enemy", kind: "bug", x: 1700, y: groundY },
{ type: "powerup", kind: "healthUp", x: 2100, y: groundY - 110 },
{ type: "platform", kind: "basicPlatform", x: 2500, y: groundY - 100, speedY: 0.5, minY: groundY - 120, maxY: groundY - 80 },
{ type: "obstacle", kind: "spikes", x: 2900, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },
{ type: "enemy", kind: "bug", x: 3400, y: groundY },
{ type: "powerup", kind: "healthUp", x: 3800, y: groundY - 120 },
{ type: "platform", kind: "basicPlatform", x: 4200, y: groundY - 70, speedY: 0.5, minY: groundY - 90, maxY: groundY - 50 },
{ type: "obstacle", kind: "spikes", x: 4600, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },
{ type: "enemy", kind: "bug", x: 5100, y: groundY },
{ type: "powerup", kind: "healthUp", x: 5500, y: groundY - 100 },
{ type: "platform", kind: "basicPlatform", x: 5900, y: groundY - 90, speedY: 0.5, minY: groundY - 110, maxY: groundY - 70 },
{ type: "obstacle", kind: "spikes", x: 6300, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },
{ type: "enemy", kind: "bug", x: 6800, y: groundY },
{ type: "platform", kind: "basicPlatform", x: 7200, y: groundY - 110, speedY: 0.5, minY: groundY - 130, maxY: groundY - 90 },
{ type: "powerup", kind: "healthUp", x: 7600, y: groundY - 120 },
{ type: "obstacle", kind: "spikes", x: 8000, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },
{ type: "enemy", kind: "bug", x: 8500, y: groundY },
{ type: "obstacle", kind: "spikes", x: 9000, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },
{ type: "enemy", kind: "bug", x: 9500, y: groundY },
{ type: "obstacle", kind: "spikes", x: 10000, y: groundY, speedY: 1, minY: groundY - 70, maxY: groundY },

// Goal
{ type: "goal", kind: "flag", x: 10800, y: groundY },
],
},

// === END LEVELS DEFINITIONS ===
];