import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  OrbitControls,
  Stars,
  Float,
} from '@react-three/drei';

function Globe() {
  const globeRef = useRef();

  useFrame((state, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.12}
      floatIntensity={0.3}
    >
      <group ref={globeRef}>

        {/* Основ sphere */}
        <mesh>
          <sphereGeometry args={[1.5, 64, 64]} />

          <meshPhysicalMaterial
            color="#073b59"
            roughness={0.35}
            metalness={0.5}
            clearcoat={1}
            clearcoatRoughness={0.2}
          />
        </mesh>

        {/* Координатная сетка */}
        <mesh>
          <sphereGeometry args={[1.515, 32, 32]} />

          <meshBasicMaterial
            color="#37d6d0"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>

        {/* Внешнее свечение */}
        <mesh>
          <sphereGeometry args={[1.55, 64, 64]} />

          <meshBasicMaterial
            color="#19c6c0"
            wireframe
            transparent
            opacity={0.035}
          />
        </mesh>

      </group>
    </Float>
  );
}

export default function Globe3D() {
  return (
    <div className="globe-3d">

      <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 45,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
        }}
      >
        <ambientLight intensity={1.5} />

        <directionalLight
          position={[5, 3, 5]}
          intensity={2}
          color="#ffffff"
        />

        <pointLight
          position={[-3, -2, 3]}
          intensity={15}
          color="#18d8d0"
        />

        <Stars
          radius={80}
          depth={40}
          count={1000}
          factor={3}
          saturation={0}
          fade
          speed={0.5}
        />

        <Globe />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          rotateSpeed={0.6}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(Math.PI * 2) / 3}
        />

      </Canvas>

    </div>
  );
}