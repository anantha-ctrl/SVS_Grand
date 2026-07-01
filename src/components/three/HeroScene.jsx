import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Float,
  Sparkles,
  MeshDistortMaterial,
  Icosahedron,
  AdaptiveDpr,
} from '@react-three/drei';
import * as THREE from 'three';

// A living glass orb that reacts to the pointer — the hero centrepiece.
function Orb() {
  const group = useRef();
  const inner = useRef();

  useFrame((state, delta) => {
    const { x, y } = state.pointer;
    if (group.current) {
      // ease toward pointer for a soft parallax reaction
      group.current.rotation.y += (x * 0.6 - group.current.rotation.y) * 0.04;
      group.current.rotation.x += (-y * 0.4 - group.current.rotation.x) * 0.04;
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.25;
      inner.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group ref={group}>
      {/* Outer glass shell */}
      <Icosahedron args={[1.35, 12]}>
        <MeshDistortMaterial
          color="#1976D2"
          transparent
          opacity={0.55}
          roughness={0.05}
          metalness={0.2}
          distort={0.32}
          speed={1.6}
        />
      </Icosahedron>

      {/* Gold wireframe core */}
      <Icosahedron ref={inner} args={[0.85, 1]}>
        <meshStandardMaterial
          color="#D4AF37"
          emissive="#D4AF37"
          emissiveIntensity={0.6}
          wireframe
          transparent
          opacity={0.85}
        />
      </Icosahedron>

      {/* glowing heart */}
      <mesh>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshBasicMaterial color="#E7C868" toneMapped={false} />
      </mesh>

      <Sparkles count={40} scale={4} size={3} speed={0.4} color="#E7C868" opacity={0.8} />
    </group>
  );
}

function Rig() {
  useFrame((state) => {
    // subtle camera drift toward pointer for depth
    state.camera.position.x += (state.pointer.x * 0.5 - state.camera.position.x) * 0.03;
    state.camera.position.y += (state.pointer.y * 0.5 - state.camera.position.y) * 0.03;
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
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={2.4} color="#3B92E6" />
        <pointLight position={[-5, -3, 2]} intensity={1.8} color="#D4AF37" />
        <spotLight position={[0, 6, 4]} angle={0.4} penumbra={1} intensity={2} color="#ffffff" />

        <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.1}>
          <Orb />
        </Float>

        <Rig />
        <AdaptiveDpr pixelated />
      </Suspense>
    </Canvas>
  );
}

// warm the color space
THREE.ColorManagement.enabled = true;
