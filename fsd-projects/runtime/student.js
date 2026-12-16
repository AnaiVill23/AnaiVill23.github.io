var currentLevelIndex = 0;
var currentLevel = LEVELS[currentLevelIndex];

function moveScenery() {
// TODO 2: Move background scenery based on current level speed

for (var i = 0; i < scenery.building.instances.length; i++) {
var buildingInstance = scenery.building.instances[i];

buildingInstance.x += buildingInstance.speedX - currentLevel.speed;

if (buildingInstance.x + buildingInstance.width < 0) {
buildingInstance.x = scenery.building.loopWidth;
}
}

for (var i = 0; i < scenery.lamp.instances.length; i++) {
var lampInstance = scenery.lamp.instances[i];

lampInstance.x += lampInstance.speedX - currentLevel.speed;

if (lampInstance.x + lampInstance.width < 0) {
lampInstance.x = scenery.lamp.loopWidth;
}
}
}

function generateLevel() {
// TODO 3: Generate the current level's game objects

  for (var i = 0; i < currentLevel.gameObjects.length; i++) {
    var currentObject = currentLevel.gameObjects[i];

    create(currentObject);
  }
}

function create(obj) {
// TODO 4: Create a game object based on its type and kind

  if (obj.type === "obstacle") {
    makeObstacle(obj);
  } else if (obj.type === "enemy") {
    makeEnemy(obj);
  } else if (obj.type === "powerup") {
    makePowerup(obj);
  } else if (obj.type === "goal") {
    makeGoal(obj);
  } else if (obj.type === "platform") {
    makePlatform(obj);
  }
}

function filterObjects(type) {
// TODO 5: Return only the game objects of the specified type

var matches = [];

for (var i = 0; i < gameObjects.length; i++) {
if (gameObjects[i].type === type) {
matches.push(gameObjects[i]);
}
}

return matches;
}

function moveGameObjects(objectList) {
// TODO 6: Move all game objects of a single type based on speeds

for (var i = 0; i < objectList.length; i++) {
var obj = objectList[i];

obj.x += obj.speedX - currentLevel.speed;

if (
typeof obj.speedY === "number" &&
obj.speedY !== 0 &&
typeof obj.minY === "number" &&
typeof obj.maxY === "number"
) {
if (obj.directionY === undefined) {
obj.directionY = 1;
}

obj.y += obj.speedY * obj.directionY;

if (obj.y <= obj.minY) {
obj.y = obj.minY;
obj.directionY = 1;
} else if (obj.y >= obj.maxY) {
obj.y = obj.maxY;
obj.directionY = -1;
}
}
}
}

function depleteFuel() {
health = Math.max(0, health - 0.01 * (currentLevelIndex + 1));

if (health === 0 && currentAnimationType !== animationTypes.frontDeath) {
currentAnimationType = animationTypes.frontDeath;
frameIndex = 0;
player.speedY = 0;
}
}

function handleProjectileCollisions() {
// TODO 8: Handle collisions between projectiles and enemies

for (var i = 0; i < gameObjects.length; i++) {
var currentObject = gameObjects[i];

if (currentObject.toRemove) {
continue;
}

for (var j = 0; j < projectiles.length; j++) {
var currentProjectile = projectiles[j];

if (
!currentProjectile.toRemove &&
isCollidingWithProjectile(currentObject, currentProjectile)
) {
handleProjectileObjectCollision(j, i);
break;
}
}
}
}

function handleHallebotGenericCollisions() {
// TODO 9: Handle collisions between Hallebot and game objects

for (var i = 0; i < gameObjects.length; i++) {
var currentObject = gameObjects[i];

if (currentObject.type === "platform") {
continue;
}

if (currentObject.type === "goal") {
continue;
}

if (currentObject.toRemove) {
continue;
}

if (isGenericCollision(currentObject)) {
handleHallebotGenericCollision(i);

if (health <= 0 && currentAnimationType !== animationTypes.frontDeath) {
currentAnimationType = animationTypes.frontDeath;
frameIndex = 0;
player.speedY = 0;
}
}
}
}

function triggerLevelTransition() {
// TODO 10: Transition to the next level or show win screen

score += DEFAULT_VALUES.goal.flag.contactScoreChange;

projectiles = [];
gameObjects = [];

currentLevelIndex++;

if (currentLevelIndex >= LEVELS.length) {
player.winConditionMet = true;
} else {
currentLevel = LEVELS[currentLevelIndex];
generateLevel();
}
}