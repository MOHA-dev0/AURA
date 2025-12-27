import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface AuraSphereProps {
  scrollProgress?: number;
}

const AuraSphere = ({ scrollProgress = 0 }: AuraSphereProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const { mouse, viewport } = useThree();

  const baseColor = useMemo(() => new THREE.Color('#00d4ff'), []);
  const secondaryColor = useMemo(() => new THREE.Color('#a855f7'), []);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Mouse-reactive rotation
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        mouse.y * 0.3 + state.clock.elapsedTime * 0.1,
        0.05
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        mouse.x * 0.3 + state.clock.elapsedTime * 0.15,
        0.05
      );

      // Scale based on scroll
      const targetScale = 1 + scrollProgress * 0.5;
      meshRef.current.scale.setScalar(
        THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.05)
      );

      // Position based on mouse
      meshRef.current.position.x = THREE.MathUtils.lerp(
        meshRef.current.position.x,
        mouse.x * viewport.width * 0.1,
        0.02
      );
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        mouse.y * viewport.height * 0.1,
        0.02
      );
    }

    if (glowRef.current) {
      glowRef.current.rotation.x = state.clock.elapsedTime * 0.05;
      glowRef.current.rotation.y = state.clock.elapsedTime * 0.08;
      glowRef.current.scale.setScalar(1.5 + Math.sin(state.clock.elapsedTime) * 0.1);
    }
  });

  const distortAmount = 0.4 + scrollProgress * 0.3;
  const speed = 2 + scrollProgress * 2;

  return (
    <group>
      {/* Outer glow sphere */}
      <Sphere ref={glowRef} args={[2.5, 32, 32]}>
        <meshBasicMaterial
          color={baseColor}
          transparent
          opacity={0.03}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Main distorted sphere */}
      <Sphere ref={meshRef} args={[1.5, 128, 128]}>
        <MeshDistortMaterial
          color={baseColor}
          attach="material"
          distort={distortAmount}
          speed={speed}
          roughness={0.1}
          metalness={0.9}
          envMapIntensity={1}
          emissive={secondaryColor}
          emissiveIntensity={0.1 + scrollProgress * 0.2}
        />
      </Sphere>

      {/* Inner core */}
      <Sphere args={[0.5, 32, 32]}>
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.8}
        />
      </Sphere>

      {/* Ambient particles effect using points */}
      <Points scrollProgress={scrollProgress} />
    </group>
  );
};

const Points = ({ scrollProgress }: { scrollProgress: number }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const particleCount = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const radius = 2 + Math.random() * 2;
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#00d4ff"
        transparent
        opacity={0.6 + scrollProgress * 0.3}
        sizeAttenuation
      />
    </points>
  );
};

export default AuraSphere;
