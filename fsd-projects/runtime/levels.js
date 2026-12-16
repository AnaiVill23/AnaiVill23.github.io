// === LEVELS DEFINITIONS ===
// TODOs 7, 11, and 12 will require changes to this section

const LEVELS = [
{
name: "Level 1",
speed: 2,
gameObjects: [
{ type: "obstacle", kind: "spikes", x: 900, y: groundY },
{ type: "enemy", kind: "bug", x: 1300, y: groundY },
{ type: "powerup", kind: "healthUp", x: 2800, y: groundY - 100 },
{ type: "platform", kind: "basicPlatform", x: 600, y: groundY - 60 },
type: "platform",
kind: "basicPlatform"
x: 800,
y: groundY - 100
contactHealthcange: - 5 
},

// Goal
{ type: "goal", kind: "flag", x: 4000, y: groundY },
],
},

{
name: "Level 2",
speed: 3,
gameObjects: [
// Obstacles
{ type: "obstacle", kind: "spikes", x: 700, y: groundY },
{ type: "obstacle", kind: "spikes", x: 1500, y: groundY }
{ type: "enemy", kind: "bug", x: 1000, y: groundY },
{ type: "enemy", kind: "bug", x: 1800, y: groundY },
{ type: "powerup", kind: "healthUp", x: 4000, y: groundY - 100 },
{ type: "platform", kind: "basicPlatform", x: 2600, y: groundY - 100 },
{ type: "platform", kind: "basicPlatform", x: 3500, y: groundY - 80 },

// Goal
{ type: "goal", kind: "flag", x: 5500, y: groundY },
],
},

// === END LEVELS DEFINITIONS ===