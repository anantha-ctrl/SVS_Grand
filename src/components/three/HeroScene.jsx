import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, MeshDistortMaterial, Icosahedron, AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';

// Draw the SVS GRAND emblem onto a canvas → used as the coin face texture.
function makeLogoTexture() {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;

  // navy disc
  ctx.fillStyle = '#0E1B33';
  ctx.beginPath();
  ctx.arc(cx, cx, 250, 0, Math.PI * 2);
  ctx.fill();

  // radial sheen
  const grad = ctx.createRadialGradient(cx, cx - 60, 20, cx, cx, 250);
  grad.addColorStop(0, 'rgba(25,118,210,0.35)');
  grad.addColorStop(1, 'rgba(8,19,33,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cx, 250, 0, Math.PI * 2);
  ctx.fill();

  // gold rings
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, cx, 236, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cx, 214, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // SVS
  ctx.fillStyle = '#D4AF37';
  ctx.font = '600 150px "Playfair Display", Georgia, serif';
  ctx.fillText('SVS', cx, 212);

  // GRAND
  ctx.fillStyle = '#ffffff';
  ctx.font = '500 46px "Jost", Arial, sans-serif';
  if ('letterSpacing' in ctx) ctx.letterSpacing = '16px';
  ctx.fillText('GRAND', cx + 8, 300);
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';

  // star crest
  ctx.fillStyle = '#D4AF37';
  const drawStar = (x, y, spikes, outer, inner) => {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(x, y - outer);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(x + Math.cos(rot) * outer, y + Math.sin(rot) * outer);
      rot += step;
      ctx.lineTo(x + Math.cos(rot) * inner, y + Math.sin(rot) * inner);
      rot += step;
    }
    ctx.lineTo(x, y - outer);
    ctx.closePath();
    ctx.fill();
  };
  drawStar(cx, 372, 5, 26, 11);

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;

  // redraw once fonts are ready for crisp serif type
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      // re-run drawing with loaded fonts
      ctx.clearRect(0, 0, size, size);
      makeLogoTextureInto(ctx, size);
      tex.needsUpdate = true;
    });
  }
  return tex;
}

// extracted redraw so we can repaint after fonts load
function makeLogoTextureInto(ctx, size) {
  const cx = size / 2;
  ctx.fillStyle = '#0E1B33';
  ctx.beginPath();
  ctx.arc(cx, cx, 250, 0, Math.PI * 2);
  ctx.fill();
  const grad = ctx.createRadialGradient(cx, cx - 60, 20, cx, cx, 250);
  grad.addColorStop(0, 'rgba(25,118,210,0.35)');
  grad.addColorStop(1, 'rgba(8,19,33,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cx, 250, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, cx, 236, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cx, 214, 0, Math.PI * 2);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#D4AF37';
  ctx.font = '600 150px "Playfair Display", Georgia, serif';
  ctx.fillText('SVS', cx, 212);
  ctx.fillStyle = '#ffffff';
  ctx.font = '500 46px "Jost", Arial, sans-serif';
  if ('letterSpacing' in ctx) ctx.letterSpacing = '16px';
  ctx.fillText('GRAND', cx + 8, 300);
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  ctx.fillStyle = '#D4AF37';
  let rot = (Math.PI / 2) * 3;
  const spikes = 5;
  const step = Math.PI / spikes;
  const x = cx;
  const y = 372;
  const outer = 26;
  const inner = 11;
  ctx.beginPath();
  ctx.moveTo(x, y - outer);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(x + Math.cos(rot) * outer, y + Math.sin(rot) * outer);
    rot += step;
    ctx.lineTo(x + Math.cos(rot) * inner, y + Math.sin(rot) * inner);
    rot += step;
  }
  ctx.closePath();
  ctx.fill();
}

// The rotating 3D SVS GRAND logo coin — the hero centrepiece.
function LogoCoin() {
  const group = useRef();
  const texture = useMemo(() => makeLogoTexture(), []);

  useFrame((state, delta) => {
    if (!group.current) return;
    // steady premium spin + easing toward pointer
    group.current.rotation.y += delta * 0.5;
    const { x, y } = state.pointer;
    group.current.rotation.x += (-y * 0.35 - group.current.rotation.x) * 0.05;
    group.current.position.x += (x * 0.15 - group.current.position.x) * 0.05;
  });

  return (
    <group ref={group}>
      {/* coin: faces point at the camera, then it flips on Y */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[1.25, 1.25, 0.16, 72]} />
        {/* side (gold metal), top cap (logo), bottom cap (logo) */}
        <meshStandardMaterial attach="material-0" color="#D4AF37" metalness={1} roughness={0.28} />
        <meshStandardMaterial
          attach="material-1"
          map={texture}
          metalness={0.55}
          roughness={0.35}
          emissive="#1976D2"
          emissiveIntensity={0.12}
        />
        <meshStandardMaterial
          attach="material-2"
          map={texture}
          metalness={0.55}
          roughness={0.35}
          emissive="#1976D2"
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* thin gold halo ring around the coin */}
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[1.45, 0.018, 16, 100]} />
        <meshStandardMaterial color="#E7C868" emissive="#D4AF37" emissiveIntensity={0.8} metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

// Faint glass sphere + sparkles behind the coin for depth.
function Ambiance() {
  return (
    <group>
      <Icosahedron args={[1.9, 8]}>
        <MeshDistortMaterial
          color="#1976D2"
          transparent
          opacity={0.14}
          roughness={0.1}
          metalness={0.1}
          distort={0.28}
          speed={1.2}
        />
      </Icosahedron>
      <Sparkles count={45} scale={5} size={3.2} speed={0.4} color="#E7C868" opacity={0.85} />
    </group>
  );
}

function Rig() {
  useFrame((state) => {
    state.camera.position.x += (state.pointer.x * 0.4 - state.camera.position.x) * 0.03;
    state.camera.position.y += (state.pointer.y * 0.4 - state.camera.position.y) * 0.03;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 5], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.75} />
        <pointLight position={[5, 5, 5]} intensity={2.6} color="#ffffff" />
        <pointLight position={[-5, -3, 3]} intensity={2} color="#D4AF37" />
        <pointLight position={[0, 3, 5]} intensity={1.6} color="#3B92E6" />
        <spotLight position={[0, 6, 4]} angle={0.4} penumbra={1} intensity={2} color="#ffffff" />

        <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.9}>
          <LogoCoin />
          <Ambiance />
        </Float>

        <Rig />
        <AdaptiveDpr pixelated />
      </Suspense>
    </Canvas>
  );
}

THREE.ColorManagement.enabled = true;
