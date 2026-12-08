"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function FluidMotion3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Create the scene
    const scene = new THREE.Scene();

    const camera = new THREE.OrthographicCamera(
      -6, 6, 4, -4, 0.1, 100
    );
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    {/* Paso 52 renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );*/}

    container.appendChild(renderer.domElement);
    // Adjust camera and renderer to container dimensions
function resizeScene() {
  if (!container) return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  if (width === 0 || height === 0) return;

  const aspect = width / height;
  const verticalSize = 8;

  camera.left = -(verticalSize * aspect) / 2;
  camera.right = (verticalSize * aspect) / 2;
  camera.top = verticalSize / 2;
  camera.bottom = -verticalSize / 2;

  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
}

const resizeObserver = new ResizeObserver(resizeScene);

resizeObserver.observe(container);

resizeScene();

    // 2. Create particles
    const count = 350;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = 0;
    }
   {/*for (let i = 0; i < count; i++) {
  const vortex = i < count / 2
    ? { x: -1.5, y: 0 }
    : { x: 1.5, y: 0 };

  const angle = Math.random() * Math.PI * 2;

  // Distribute particles across concentric regions
  const radius = 0.4 + Math.random() * 1.4;

  positions[i * 3] =
    vortex.x + Math.cos(angle) * radius;

  positions[i * 3 + 1] =
    vortex.y + Math.sin(angle) * radius;

  positions[i * 3 + 2] = 0;
}*/}

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    // Particle colors
const colors = new Float32Array(count * 3);

const turquoise = new THREE.Color("#67E8F9");
const violet = new THREE.Color("#A78BFA");

for (let i = 0; i < count; i++) {
  const x = positions[i * 3];

  // Smooth transition between the two colors
  const blend = THREE.MathUtils.smoothstep(x, -2, 2);

  const color = turquoise.clone().lerp(violet, blend);

  colors[i * 3] = color.r;
  colors[i * 3 + 1] = color.g;
  colors[i * 3 + 2] = color.b;
}

geometry.setAttribute(
  "color",
  new THREE.BufferAttribute(colors, 3)
);

    {/*const material = new THREE.PointsMaterial({
      color: "#2DD4BF",
      size: 0.045,
      transparent: true,
      opacity: 0.9,
    });*/}
    const material = new THREE.PointsMaterial({
  //color: "#67E8F9",
  vertexColors: true,
  size: 2,
  sizeAttenuation: false,
  transparent: true,
  opacity: 1,
  depthWrite: false,
});

    const particles = new THREE.Points(
      geometry,
      material
    );

    scene.add(particles);
    // Store the last 15 positions of each particle
const trailLength = 15;

const histories = Array.from(
  { length: count },
  (_, i) =>
    Array.from({ length: trailLength }, () => [
      positions[i * 3],
      positions[i * 3 + 1],
      positions[i * 3 + 2],
    ])
);
const trailPositions = new Float32Array(
  count * (trailLength - 1) * 2 * 3
);

const trailColors = new Float32Array(
  trailPositions.length
);

const trailGeometry = new THREE.BufferGeometry();

trailGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(trailPositions, 3)
);

trailGeometry.setAttribute(
  "color",
  new THREE.BufferAttribute(trailColors, 3)
);

const trailMaterial = new THREE.LineBasicMaterial({
  vertexColors: true,
  transparent: true,
  opacity: 0.55,
  depthWrite: false,
});

const trails = new THREE.LineSegments(
  trailGeometry,
  trailMaterial
);

scene.add(trails);

    // 3. Animate the velocity field
    let frameId = 0;
    let time = 0;

    function animate() {
      time += 0.01;

      for (let i = 0; i < count; i++) {
        const index = i * 3;

        const x = positions[index];
        const y = positions[index + 1];

       {/*} const r2 = x * x + y * y + 0.5;

        const vx = 0.015 - (0.035 * y) / r2;
        const vy = (0.035 * x) / r2;*/}
        // Two counter-rotating vortices
const vortex1 = { x: -1.5, y: 0, strength: 0.08 };
const vortex2 = { x: 1.5, y: 0, strength: -0.08 };

function vortexVelocity(
  x: number,
  y: number,
  vortex: { x: number; y: number; strength: number }
) {
  const dx = x - vortex.x;
  const dy = y - vortex.y;

  // Regularized vortex core
  const r2 = dx * dx + dy * dy + 0.4;

  return {
    vx: (-vortex.strength * dy) / r2,
    vy: (vortex.strength * dx) / r2,
  };
}

const v1 = vortexVelocity(x, y, vortex1);
const v2 = vortexVelocity(x, y, vortex2);

// Superposition with uniform background flow
const vx = 0.012 + v1.vx + v2.vx;
const vy = v1.vy + v2.vy;

        positions[index] += vx;
        positions[index + 1] += vy;

        if (positions[index] > 6) {
          positions[index] = -6;
        }

        if (positions[index + 1] > 4) {
          positions[index + 1] = -4;
        }

        if (positions[index + 1] < -4) {
          positions[index + 1] = 4;
        }
      }
      let offset = 0;

for (let i = 0; i < count; i++) {
  const index = i * 3;

  const history = histories[i];

  const previous = history[history.length - 1];

  const dx = positions[index] - previous[0];
  const dy = positions[index + 1] - previous[1];

  // Avoid drawing lines across the screen when particles wrap
  if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
    history.length = 0;

    for (let j = 0; j < trailLength; j++) {
      history.push([
        positions[index],
        positions[index + 1],
        positions[index + 2],
      ]);
    }
  } else {
    history.shift();

    history.push([
      positions[index],
      positions[index + 1],
      positions[index + 2],
    ]);
  }

  for (let j = 0; j < trailLength - 1; j++) {
    const a = history[j];
    const b = history[j + 1];

    trailPositions.set(a, offset);
    trailPositions.set(b, offset + 3);

    const intensity = (j + 1) / trailLength;

   {/* Paso 32 for (const vertexOffset of [0, 3]) {
      trailColors[offset + vertexOffset] =
        0.15 * intensity;

      trailColors[offset + vertexOffset + 1] =
        0.83 * intensity;

      trailColors[offset + vertexOffset + 2] =
        0.75 * intensity;
    }*/}
    for (const vertexOffset of [0, 3]) {
  trailColors[offset + vertexOffset] =
    colors[i * 3] * intensity;

  trailColors[offset + vertexOffset + 1] =
    colors[i * 3 + 1] * intensity;

  trailColors[offset + vertexOffset + 2] =
    colors[i * 3 + 2] * intensity;
}

    offset += 6;
  }
}

trailGeometry.attributes.position.needsUpdate = true;
trailGeometry.attributes.color.needsUpdate = true;

      geometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);

      frameId = requestAnimationFrame(animate);
    }

    animate();

    // 4. Clean up resources
    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      trailGeometry.dispose();
trailMaterial.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-[400px] w-full"
      role="img"
      aria-label="Animated particles moving through a simplified fluid velocity field"
    />
  );
}