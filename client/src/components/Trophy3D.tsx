import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Float, SpotLight } from "@react-three/drei";
import * as THREE from "three";

interface Trophy3DProps {
  modelPath: string;
  scale?: number;
  position?: [number, number, number];
  autoRotate?: boolean;
}

export function Trophy3D({ modelPath, scale = 1, position = [0, 0, 0], autoRotate = true }: Trophy3DProps) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  
  // Load the 3D model
  const { scene } = useGLTF(modelPath);
  
  useFrame((state) => {
    if (meshRef.current) {
      // Auto rotation
      if (autoRotate) {
        meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      }
      
      // Hover effect
      if (hovered) {
        meshRef.current.scale.setScalar(scale * 1.1);
        meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      } else {
        meshRef.current.scale.setScalar(scale);
        meshRef.current.position.y = position[1];
      }
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group
        ref={meshRef}
        position={position}
        scale={scale}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <primitive object={scene.clone()} />
        
        {/* Spotlights for dramatic lighting */}
        <SpotLight
          position={[5, 5, 5]}
          angle={0.3}
          penumbra={0.5}
          intensity={hovered ? 2 : 1}
          color="#ffd700"
          castShadow
        />
        <SpotLight
          position={[-5, 5, 5]}
          angle={0.3}
          penumbra={0.5}
          intensity={hovered ? 1.5 : 0.8}
          color="#ffffff"
        />
        
        {/* Ambient glow when hovered */}
        {hovered && (
          <pointLight
            position={[0, 2, 0]}
            intensity={0.5}
            color="#ffd700"
            distance={10}
          />
        )}
      </group>
    </Float>
  );
}

// Preload the model
useGLTF.preload("/models/ficci-baf-award.glb");