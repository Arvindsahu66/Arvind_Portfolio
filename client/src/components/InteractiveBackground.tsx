import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function StarField() {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Generate random star positions
  const positions = new Float32Array(5000 * 3);
  for (let i = 0; i < 5000; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 2000;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 2000;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 2000;
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={2}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
}

function FloatingParticles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const particleCount = 100;
  
  // Initialize particle positions
  const positions = useRef<THREE.Vector3[]>([]);
  const velocities = useRef<THREE.Vector3[]>([]);
  
  if (positions.current.length === 0) {
    for (let i = 0; i < particleCount; i++) {
      positions.current.push(new THREE.Vector3(
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 200
      ));
      velocities.current.push(new THREE.Vector3(
        (Math.random() - 0.5) * 0.1,
        (Math.random() - 0.5) * 0.1,
        (Math.random() - 0.5) * 0.1
      ));
    }
  }

  useFrame(() => {
    if (meshRef.current) {
      for (let i = 0; i < particleCount; i++) {
        // Update positions
        positions.current[i].add(velocities.current[i]);
        
        // Boundary checking
        if (Math.abs(positions.current[i].x) > 100) velocities.current[i].x *= -1;
        if (Math.abs(positions.current[i].y) > 100) velocities.current[i].y *= -1;
        if (Math.abs(positions.current[i].z) > 100) velocities.current[i].z *= -1;
        
        // Update instance matrix
        const matrix = new THREE.Matrix4();
        matrix.setPosition(positions.current[i]);
        meshRef.current.setMatrixAt(i, matrix);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, particleCount]}>
      <sphereGeometry args={[0.1, 8, 8]} />
      <meshBasicMaterial
        color="#00d4ff"
        transparent
        opacity={0.3}
      />
    </instancedMesh>
  );
}

function GeometricShapes() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Floating wireframe geometries */}
      <mesh position={[50, 30, -20]}>
        <icosahedronGeometry args={[5, 0]} />
        <meshBasicMaterial
          color="#4ecdc4"
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>
      
      <mesh position={[-40, -20, 30]}>
        <octahedronGeometry args={[4, 0]} />
        <meshBasicMaterial
          color="#ff6b6b"
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>
      
      <mesh position={[30, -40, -30]}>
        <dodecahedronGeometry args={[3, 0]} />
        <meshBasicMaterial
          color="#feca57"
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>
      
      <mesh position={[-30, 40, 20]}>
        <tetrahedronGeometry args={[6, 0]} />
        <meshBasicMaterial
          color="#a55eea"
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>
    </group>
  );
}

export default function InteractiveBackground() {
  return (
    <>
      {/* Ambient lighting */}
      <ambientLight intensity={0.1} />
      
      {/* Star field */}
      <StarField />
      
      {/* Floating particles */}
      <FloatingParticles />
      
      {/* Geometric shapes */}
      <GeometricShapes />
      
      {/* Gradient background */}
      <mesh position={[0, 0, -500]} scale={[2000, 2000, 1]}>
        <planeGeometry />
        <meshBasicMaterial
          color="#0a0a0a"
          transparent
          opacity={0.8}
        />
      </mesh>
    </>
  );
}
