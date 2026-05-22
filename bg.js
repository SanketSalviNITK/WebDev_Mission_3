// ==========================================
// Three.js Animated Background Script
// ==========================================

// 1. Scene Setup
const scene = new THREE.Scene();

// 2. Camera Setup
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.z = 6; // Place camera away from object so the full geometry is visible.

// 3. Renderer Setup
const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true // Transparent background to let CSS jungle gradient show through
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// 4. Style Canvas as fixed Background
const canvas = renderer.domElement;
canvas.style.position = 'fixed';
canvas.style.top = '0';
canvas.style.left = '0';
canvas.style.width = '100%';
canvas.style.height = '100%';
canvas.style.zIndex = '-1'; // Behind interactive UI, but above z-index: -2 blobs
canvas.style.pointerEvents = 'none'; // No blocking of hover/clicks on glass UI

// Append renderer canvas to body
document.body.appendChild(canvas);

// 5. Geometry Setup (Torus Knot)
// Using high tubular/radial segments for smooth, high-fidelity premium curves
const geometry = new THREE.TorusKnotGeometry(1.5, 0.4, 150, 16);

// 6. Material Setup (Glowing Emerald Jungle style)
const material = new THREE.MeshStandardMaterial({
    color: 0x2ecc71,        // Neon green base color
    emissive: 0x0f341d,     // Emerald green emissive glow
    metalness: 0.85,        // Sleek metallic look
    roughness: 0.15,        // Highly reflective specular shine
});

// Create mesh and add to scene
const torusKnot = new THREE.Mesh(geometry, material);
scene.add(torusKnot);

// 7. Lighting Setup
// Soft global illumination
const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
scene.add(ambientLight);

// Primary point light placed near object to enhance metallic reflections and specular highlights
const primaryLight = new THREE.PointLight(0x7dbb7d, 2.5, 50);
primaryLight.position.set(5, 5, 4);
scene.add(primaryLight);

// Secondary colored fill light for deep neon jungle mood
const accentLight = new THREE.PointLight(0x2ecc71, 2, 50);
accentLight.position.set(-5, -5, 2);
scene.add(accentLight);

// 8. Animation Loop
const animate = () => {
    requestAnimationFrame(animate);

    // Slow, elegant continuous rotation
    torusKnot.rotation.x += 0.003;
    torusKnot.rotation.y += 0.0035;

    // Subtle floating breathing effect (gentle scaling over time)
    const time = Date.now() * 0.001;
    const pulse = 1 + Math.sin(time) * 0.05;
    torusKnot.scale.set(pulse, pulse, pulse);

    renderer.render(scene, camera);
};
animate();

// 9. Resize Handling
window.addEventListener('resize', () => {
    // Update camera aspect and bounds
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    // Scale renderer viewport size
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
