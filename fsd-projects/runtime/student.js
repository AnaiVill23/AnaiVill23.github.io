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
console.log(currentObject.type, currentObject.kind);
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
}
}

function handleProjectileCollisions() {
// TODO 8: Handle collisions between projectiles and enemies

var enemies = filterObjects("enemy");

for (var i = 0; i < projectiles.length; i++) {
var projectile = projectiles[i];

if (projectile.toRemove) {
continue;
}

for (var j = 0; j < enemies.length; j++) {
var enemy = enemies[j];

if (enemy.toRemove) {
continue;
}

if (isCollidingWithProjectile(enemy, projectile)) {
var enemyIndex = gameObjects.indexOf(enemy);

handleProjectileObjectCollision(i, enemyIndex);
break;
}
}
}
}

function handleHallebotGenericCollisions() {
// TODO 9: Handle collisions between Hallebot and game objects

for (var i = 0; i < gameObjects.length; i++) {
var gameObject = gameObjects[i];

if (
gameObject.type === "platform" ||
gameObject.type === "goal" ||
gameObject.toRemove
) {
continue;
}

if (isGenericCollision(gameObject)) {
handleHallebotGenericCollision(i);

if (health <= 0) {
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

currentLevelIndex++;

if (currentLevelIndex < LEVELS.length) {
currentLevel = LEVELS[currentLevelIndex];
generateLevel();
} else {
player.winConditionMet = true;
}
}