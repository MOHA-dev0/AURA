import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';
import AuraSphere from './AuraSphere';

interface Scene3DProps {
  scrollProgress?: number;
}

const Scene3D = ({ scrollProgress = 0 }: Scene3DProps) => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#0a0a0f']} />
        
        {/* Lighting */}
        <ambientLight intensity={0.2} />
        <directionalLight position={[10, 10, 5]} intensity={0.5} color="#00d4ff" />
        <directionalLight position={[-10, -10, -5]} intensity={0.3} color="#a855f7" />
        <pointLight position={[0, 0, 5]} intensity={1} color="#00d4ff" />
        <spotLight
          position={[5, 5, 5]}
          angle={0.3}
          penumbra={1}
          intensity={0.5}
          color="#00d4ff"
        />

        <Suspense fallback={null}>
          <Float
            speed={1}
            rotationIntensity={0.2}
            floatIntensity={0.5}
          >
            <AuraSphere scrollProgress={scrollProgress} />
          </Float>
          <Environment preset="night" />
        </Suspense>

        {/* Fog for depth */}
        <fog attach="fog" args={['#0a0a0f', 5, 20]} />
      </Canvas>

      {/* Gradient overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background))_70%)]" />
      </div>
    </div>
  );
};

export default Scene3D;
