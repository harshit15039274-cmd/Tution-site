// 1. Core Scene Setup
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

// Camera setup optimized for mobile viewing angles
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Saves mobile battery / boosts frame rate
container.appendChild(renderer.domElement);

// 2. Add an Academic/Science style Geometric Structure
const geometry = new THREE.IcosahedronGeometry(2, 1);
const material = new THREE.MeshBasicMaterial({
    color: 0x00f2fe,
    wireframe: true // Gives it that modern, digital structure look
});
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// 3. Touch Coordinates Variables
let targetX = 0;
let targetY = 0;

// 4. Handle Touch Swiping Animation on Mobile Screens
window.addEventListener('touchmove', (event) => {
    const touch = event.touches[0];
    // Map coordinates to values between -0.5 and 0.5
    targetX = (touch.clientX / window.innerWidth) - 0.5;
    targetY = (touch.clientY / window.innerHeight) - 0.5;
});

// 5. Infinite Animation Render Loop
function animate() {
    requestAnimationFrame(animate);

    // Default spinning physics
    mesh.rotation.x += 0.002;
    mesh.rotation.y += 0.004;

    // Smoothly slide toward touch positions (Interpolation)
    mesh.position.x += (targetX * 2.5 - mesh.position.x) * 0.05;
    mesh.position.y += (-targetY * 2.5 - mesh.position.y) * 0.05;

    renderer.render(scene, camera);
}

// 6. Fix presentation automatically on mobile aspect ratio rotation
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Start the engine
animate();
