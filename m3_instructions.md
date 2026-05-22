You are an expert frontend and graphics engineer. Modify the existing portfolio website by integrating a Three.js animated background canvas behind the existing glassmorphism interface.

Objective

Update the current project so that the website keeps the existing UI and glassmorphism components intact while adding a fullscreen animated Three.js background layer.

The background must render a glowing rotating TORUS KNOT in 3D.

Required File Changes

You must modify the existing project to use the following structure:

index.html
bg.js

Do NOT create additional JS files unless absolutely necessary.

Step 1 — Modify index.html

Edit the existing index.html.

Inject the Three.js CDN before the closing </body> tag:

<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>

Then load the new script:

<script src="bg.js"></script>

Final order:

<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="bg.js"></script>
</body>

Keep all existing portfolio content unchanged.

Step 2 — Create bg.js

Create a new file:

bg.js

Inside this file initialize:

Scene

Create:

const scene = new THREE.Scene();
Camera

Use perspective camera:

PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
)

Place camera away from object so the full geometry is visible.

Renderer

Initialize renderer:

WebGLRenderer({
    antialias: true,
    alpha: true
})

Requirements:

Transparent background
Fullscreen rendering
Pixel ratio support
Resize handling

Renderer sizing:

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

Append renderer canvas to document body.

Step 3 — Canvas Styling Requirements

The generated canvas MUST behave as a background layer.

Apply:

position: fixed;
top: 0;
left: 0;
width: 100%;
height: 100%;
z-index: -1;
pointer-events: none;

Additional requirements:

Cover entire viewport
Remain fixed during scrolling
Never overlap interactive UI
Stay behind glass panels

Ensure existing portfolio remains visible.

Step 4 — Create 3D Object

Generate a TORUS KNOT geometry.

Example target:

THREE.TorusKnotGeometry(...)

Requirements:

High enough segments for smooth appearance
Centered in scene
Scaled appropriately
Step 5 — Material Styling

Use a glowing emerald green material.

Target visual:

Neon jungle glow

Suggested color:

#2ecc71

Material requirements:

Bright emissive look
Metallic appearance
Jungle-themed glow

Suggested material type:

MeshStandardMaterial

Use properties such as:

color
emissive
metalness
roughness
Step 6 — Lighting

Add lighting setup.

Include:

Ambient light

Soft global illumination.

Point light

Placed near object to enhance reflections.

Optional:

Secondary accent light
Colored glow light

Goal:

Glass UI + glowing object should visually match.

Step 7 — Animation Loop

Animate the torus knot continuously.

Rotation requirements:

rotation.x += small_increment;
rotation.y += small_increment;

Behavior:

Slow movement
Smooth animation
Elegant ambient motion

Target feel:

Floating futuristic jungle artifact

Use:

requestAnimationFrame(...)
Step 8 — Responsiveness

Handle resize events:

Update:

Camera aspect ratio
Projection matrix
Renderer size

Requirements:

window.addEventListener(
    "resize",
    ...
);

Must work on:

Desktop
Tablet
Mobile
Visual Integration Rules

Do NOT modify existing glassmorphism cards except where necessary.

Preserve:

About Me
Projects
Skills
Existing responsiveness
Existing jungle theme

Only enhance visuals.

Code Quality Requirements

Produce:

Clean comments
Modular sections
Readable formatting
Maintainable code

Suggested sections:

// Scene
// Camera
// Renderer
// Geometry
// Material
// Lights
// Animation
// Resize
Output Requirements

Generate:

Updated index.html
New bg.js

Return complete file contents only.

No explanations.

No markdown fences.

No commentary.

rewrite as a simple text. 

Modify the existing index.html file to add a Three.js animated background behind the current glassmorphism UI.

Requirements:

Keep the existing portfolio design and content unchanged.
Add the Three.js CDN before the closing </body> tag:
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="bg.js"></script>
Create a new file named bg.js.
In bg.js:
Create a Three.js scene
Create a perspective camera
Create a WebGL renderer with:
antialias: true
alpha: true
Set renderer size to full screen
Append the renderer canvas to the document body
Style the canvas as a fullscreen background using:
position: fixed;
top: 0;
left: 0;
width: 100%;
height: 100%;
z-index: -1;
pointer-events: none;

The canvas must stay behind all UI elements.

Add a rotating 3D Torus Knot object using THREE.TorusKnotGeometry().
Use a glowing emerald green material (#2ecc71) with MeshStandardMaterial.
Add:
Ambient light
Point light
Animate the object with slow continuous rotation using requestAnimationFrame().

Example:

rotation.x += small_value;
rotation.y += small_value;
Add window resize support:
Update camera aspect ratio
Update projection matrix
Resize renderer
Keep the animation responsive on desktop, tablet, and mobile.

Files required:

index.html
bg.js

Output only the updated index.html and bg.js contents.