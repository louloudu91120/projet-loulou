// Football 3D Game - Main Game Logic

const canvas = document.getElementById('canvas');
const engine = new BABYLON.Engine(canvas, true);

let scene, camera, player, ball, stadium;
let score = 0;
let isJumping = false;
let playerSpeed = 0.2;
let jumpPower = 0.5;

// Create the scene
function createScene() {
    scene = new BABYLON.Scene(engine);
    scene.gravity = new BABYLON.Vector3(0, -0.9, 0);
    scene.collisionsEnabled = true;
    scene.ambientColor = new BABYLON.Color3(1, 1, 1);

    // Camera
    camera = new BABYLON.UniversalCamera('camera1', new BABYLON.Vector3(0, 5, -15));
    camera.attachControl(canvas, true);
    camera.inertia = 0.8;
    camera.angularSensibility = 1000;
    camera.keysUp = [];
    camera.keysDown = [];
    camera.keysLeft = [];
    camera.keysRight = [];

    // Lights
    const light1 = new BABYLON.HemisphericLight('light1', new BABYLON.Vector3(1, 1, 0), scene);
    light1.intensity = 0.9;

    const light2 = new BABYLON.PointLight('light2', new BABYLON.Vector3(0, 20, 0), scene);
    light2.intensity = 0.7;

    return scene;
}

// Create stadium/field
function createStadium() {
    // Ground
    const ground = BABYLON.MeshBuilder.CreateGround('ground', { width: 100, height: 150 }, scene);
    const groundMat = new BABYLON.StandardMaterial('groundMat', scene);
    groundMat.diffuse = new BABYLON.Color3(0.1, 0.6, 0.2); // Green grass
    ground.material = groundMat;
    ground.checkCollisions = true;

    // Field lines (simple boxes for visual effect)
    const fieldLines = BABYLON.MeshBuilder.CreateTube('fieldLines', {
        path: [
            new BABYLON.Vector3(-50, 0.01, -75),
            new BABYLON.Vector3(-50, 0.01, 75)
        ],
        radius: 0.5,
        updatable: false
    }, scene);
    const lineMat = new BABYLON.StandardMaterial('lineMat', scene);
    lineMat.diffuse = new BABYLON.Color3(1, 1, 1);
    fieldLines.material = lineMat;

    // Walls (boundaries)
    const wallMat = new BABYLON.StandardMaterial('wallMat', scene);
    wallMat.diffuse = new BABYLON.Color3(0.3, 0.3, 0.3);

    // Side walls
    const wall1 = BABYLON.MeshBuilder.CreateBox('wall1', { width: 2, height: 5, depth: 150 }, scene);
    wall1.position = new BABYLON.Vector3(-52, 2.5, 0);
    wall1.material = wallMat;
    wall1.checkCollisions = true;

    const wall2 = BABYLON.MeshBuilder.CreateBox('wall2', { width: 2, height: 5, depth: 150 }, scene);
    wall2.position = new BABYLON.Vector3(52, 2.5, 0);
    wall2.material = wallMat;
    wall2.checkCollisions = true;

    // Goal posts
    createGoal(new BABYLON.Vector3(0, 0, -70), 'goal1');
    createGoal(new BABYLON.Vector3(0, 0, 70), 'goal2');
}

// Create goal
function createGoal(position, name) {
    const goalGroup = new BABYLON.TransformNode(name, scene);
    goalGroup.position = position;

    const postMat = new BABYLON.StandardMaterial('postMat', scene);
    postMat.diffuse = new BABYLON.Color3(1, 1, 1);

    // Goal posts
    const post1 = BABYLON.MeshBuilder.CreateCylinder('post1', { height: 8, diameter: 0.3 }, scene);
    post1.position = new BABYLON.Vector3(-7, 4, 0);
    post1.parent = goalGroup;
    post1.material = postMat;

    const post2 = BABYLON.MeshBuilder.CreateCylinder('post2', { height: 8, diameter: 0.3 }, scene);
    post2.position = new BABYLON.Vector3(7, 4, 0);
    post2.parent = goalGroup;
    post2.material = postMat;

    // Crossbar
    const crossbar = BABYLON.MeshBuilder.CreateBox('crossbar', { width: 15, height: 0.3, depth: 0.3 }, scene);
    crossbar.position = new BABYLON.Vector3(0, 8, 0);
    crossbar.parent = goalGroup;
    crossbar.material = postMat;
}

// Create player
function createPlayer() {
    player = BABYLON.MeshBuilder.CreateCapsule('player', { height: 2, radius: 0.4 }, scene);
    player.position = new BABYLON.Vector3(0, 1, 0);
    player.checkCollisions = true;

    const playerMat = new BABYLON.StandardMaterial('playerMat', scene);
    playerMat.diffuse = new BABYLON.Color3(0, 0, 1); // Blue
    player.material = playerMat;

    return player;
}

// Create ball
function createBall() {
    ball = BABYLON.MeshBuilder.CreateSphere('ball', { diameter: 0.43, segments: 32 }, scene);
    ball.position = new BABYLON.Vector3(0, 2, 0);
    ball.checkCollisions = true;

    const ballMat = new BABYLON.StandardMaterial('ballMat', scene);
    ballMat.diffuse = new BABYLON.Color3(1, 1, 1);
    ball.material = ballMat;

    // Ball physics
    ball.velocity = new BABYLON.Vector3(0, 0, 0);
    ball.friction = 0.99; // Friction coefficient
    ball.mass = 1;

    return ball;
}

// Input handling
const keys = {};

window.addEventListener('keydown', (e) => {
    keys[e.key] = true;
});

window.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

canvas.addEventListener('click', () => {
    kickBall();
});

// Player movement
function updatePlayerMovement() {
    const direction = new BABYLON.Vector3(0, 0, 0);

    if (keys['w'] || keys['W']) direction.z += 1;
    if (keys['s'] || keys['S']) direction.z -= 1;
    if (keys['a'] || keys['A']) direction.x -= 1;
    if (keys['d'] || keys['D']) direction.x += 1;

    if (direction.length() > 0) {
        direction.normalize();
        player.position.addInPlace(direction.scale(playerSpeed));
    }

    // Jump
    if ((keys[' '] || keys['Spacebar']) && !isJumping) {
        player.velocity = new BABYLON.Vector3(0, jumpPower, 0);
        isJumping = true;
    }

    // Apply gravity to player
    if (player.position.y > 1) {
        player.velocity.y -= 0.05;
        player.position.addInPlace(player.velocity);
    } else if (player.position.y <= 1) {
        player.position.y = 1;
        isJumping = false;
        if (!player.velocity) player.velocity = new BABYLON.Vector3(0, 0, 0);
    }

    // Keep player in bounds
    player.position.x = BABYLON.Scalar.Clamp(player.position.x, -50, 50);
    player.position.z = BABYLON.Scalar.Clamp(player.position.z, -70, 70);

    // Update camera to follow player
    const playerHeadHeight = player.position.y + 1.5;
    camera.position = player.position.add(new BABYLON.Vector3(0, playerHeadHeight, -5));
}

// Ball physics
function updateBallPhysics() {
    // Apply gravity
    if (ball.velocity) {
        ball.velocity.y -= 0.05;
        ball.position.addInPlace(ball.velocity);
    }

    // Ground collision
    if (ball.position.y < 0.215) {
        ball.position.y = 0.215;
        if (ball.velocity) {
            ball.velocity.y *= -0.8; // Bounce
            ball.velocity.scaleInPlace(0.95); // Friction
        }
    }

    // Wall collisions
    if (ball.position.x < -50) {
        ball.position.x = -50;
        if (ball.velocity) ball.velocity.x *= -0.8;
    }
    if (ball.position.x > 50) {
        ball.position.x = 50;
        if (ball.velocity) ball.velocity.x *= -0.8;
    }

    // Ball bounds check
    if (ball.position.z < -75) {
        ball.position.z = -75;
        if (ball.velocity) ball.velocity.z *= -0.8;
    }
    if (ball.position.z > 75) {
        ball.position.z = 75;
        if (ball.velocity) ball.velocity.z *= -0.8;
    }

    // Slow down ball
    if (ball.velocity && ball.velocity.length() < 0.01) {
        ball.velocity = new BABYLON.Vector3(0, 0, 0);
    }
}

// Kick ball function
function kickBall() {
    const direction = camera.getDirection(BABYLON.Axis.Z);
    const kickForce = 0.3;
    
    if (!ball.velocity) ball.velocity = new BABYLON.Vector3(0, 0, 0);
    ball.velocity = direction.scale(kickForce);
    ball.velocity.y += 0.1; // Add lift

    // Check for goal
    if (Math.abs(ball.position.z) > 65) {
        if ((ball.position.z < -65 && ball.position.y < 8) && Math.abs(ball.position.x) < 7.5) {
            score += 1;
            resetBall();
        } else if ((ball.position.z > 65 && ball.position.y < 8) && Math.abs(ball.position.x) < 7.5) {
            score += 1;
            resetBall();
        }
    }
}

// Reset ball to center
function resetBall() {
    ball.position = new BABYLON.Vector3(0, 2, 0);
    ball.velocity = new BABYLON.Vector3(0, 0, 0);
}

// Update HUD
function updateHUD() {
    document.getElementById('score').innerText = score;
    document.getElementById('posX').innerText = Math.round(player.position.x * 10) / 10;
    document.getElementById('posY').innerText = Math.round(player.position.y * 10) / 10;
    document.getElementById('posZ').innerText = Math.round(player.position.z * 10) / 10;
}

// Initialize
function init() {
    createScene();
    createStadium();
    createPlayer();
    createBall();

    // Render loop
    engine.runRenderLoop(() => {
        updatePlayerMovement();
        updateBallPhysics();
        updateHUD();
        scene.render();
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        engine.resize();
    });
}

// Start the game
init();
