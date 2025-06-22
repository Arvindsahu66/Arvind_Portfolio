import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, Cylinder, Sphere, OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";
import { achievements } from "../data/portfolioData";
import { Trophy3D } from "./Trophy3D";

function TimelineNode({ achievement, position, isActive, onClick }: {
  achievement: any;
  position: [number, number, number];
  isActive: boolean;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current && isActive) {
      meshRef.current.rotation.y = state.clock.elapsedTime;
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.1);
    }
  });

  const color = achievement.type === 'award' ? '#ffd700' : 
                achievement.type === 'hackathon' ? '#00d4ff' : '#ff6b6b';

  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.2}>
      <group position={position} onClick={onClick}>
        <Sphere ref={meshRef} args={[0.3, 16, 16]}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={isActive ? 0.3 : 0.1}
          />
        </Sphere>
        {isActive && (
          <Sphere args={[0.5, 16, 16]}>
            <meshStandardMaterial
              color={color}
              transparent
              opacity={0.2}
            />
          </Sphere>
        )}
      </group>
    </Float>
  );
}

function TimelineConnector({ start, end }: {
  start: [number, number, number];
  end: [number, number, number];
}) {
  const distance = Math.sqrt(
    Math.pow(end[0] - start[0], 2) +
    Math.pow(end[1] - start[1], 2) +
    Math.pow(end[2] - start[2], 2)
  );

  const midpoint: [number, number, number] = [
    (start[0] + end[0]) / 2,
    (start[1] + end[1]) / 2,
    (start[2] + end[2]) / 2
  ];

  return (
    <Cylinder
      args={[0.02, 0.02, distance, 8]}
      position={midpoint}
      rotation={[0, 0, Math.atan2(end[1] - start[1], end[0] - start[0])]}
    >
      <meshStandardMaterial color="#444444" />
    </Cylinder>
  );
}

function Scene3D({ selectedAchievement, onAchievementSelect }: {
  selectedAchievement: number;
  onAchievementSelect: (index: number) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, -5, -5]} color="#ffd700" intensity={0.3} />

      {/* Timeline nodes */}
      {achievements.map((achievement, index) => {
        const angle = (index / achievements.length) * Math.PI * 2;
        const radius = 3;
        const position: [number, number, number] = [
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.5,
          Math.sin(angle) * 0.5
        ];

        return (
          <TimelineNode
            key={index}
            achievement={achievement}
            position={position}
            isActive={selectedAchievement === index}
            onClick={() => onAchievementSelect(index)}
          />
        );
      })}

      {/* Connect timeline nodes */}
      {achievements.map((_, index) => {
        if (index === achievements.length - 1) return null;
        
        const angle1 = (index / achievements.length) * Math.PI * 2;
        const angle2 = ((index + 1) / achievements.length) * Math.PI * 2;
        const radius = 3;
        
        const start: [number, number, number] = [
          Math.cos(angle1) * radius,
          Math.sin(angle1) * radius * 0.5,
          Math.sin(angle1) * 0.5
        ];
        
        const end: [number, number, number] = [
          Math.cos(angle2) * radius,
          Math.sin(angle2) * radius * 0.5,
          Math.sin(angle2) * 0.5
        ];

        return (
          <TimelineConnector
            key={`connector-${index}`}
            start={start}
            end={end}
          />
        );
      })}
    </>
  );
}

export default function AchievementTimeline() {
  const [selectedAchievement, setSelectedAchievement] = useState(0);

  return (
    <div className="relative w-full h-screen flex items-center justify-center bg-gradient-to-b from-black to-gray-900">
      {/* Section Header */}
      <div className="absolute top-20 left-0 right-0 z-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-white mb-4"
        >
          Achievements & Recognition
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-gray-300"
        >
          Awards, hackathon victories, and milestone moments
        </motion.p>
      </div>

      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{
            position: [6, 3, 6],
            fov: 50,
            near: 0.1,
            far: 1000
          }}
        >
          <Scene3D
            selectedAchievement={selectedAchievement}
            onAchievementSelect={setSelectedAchievement}
          />
        </Canvas>
      </div>

      {/* Achievement Details */}
      <div className="absolute bottom-20 left-0 right-0 z-20 px-6">
        <motion.div
          key={selectedAchievement}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto bg-black/80 backdrop-blur-md rounded-lg p-6 border border-yellow-500/30"
        >
          <div className="grid md:grid-cols-2 gap-6 items-start">
            {/* Left Side - 3D Trophy or Award Image */}
            {achievements[selectedAchievement].title === "FICCI BAF Award 2025" ? (
              <div className="h-80 w-full">
                <Canvas
                  camera={{
                    position: [0, 2, 8],
                    fov: 45,
                    near: 0.1,
                    far: 1000
                  }}
                  gl={{
                    antialias: true,
                    alpha: true
                  }}
                >
                  <ambientLight intensity={0.4} />
                  <directionalLight position={[10, 10, 5]} intensity={1} />
                  <Trophy3D 
                    modelPath="/models/ficci-baf-award.glb"
                    scale={2.5}
                    position={[0, -1, 0]}
                    autoRotate={true}
                  />
                  <OrbitControls 
                    enableZoom={false} 
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={1}
                  />
                </Canvas>
              </div>
            ) : achievements[selectedAchievement].image ? (
              <div className="flex justify-center">
                <div className="relative">
                  <img 
                    src={achievements[selectedAchievement].image} 
                    alt={achievements[selectedAchievement].title}
                    className="w-80 h-80 object-contain rounded-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
                </div>
              </div>
            ) : null}
            
            {/* Right Side - Achievement Details */}
            <div className={`${achievements[selectedAchievement].image || achievements[selectedAchievement].title === "FICCI BAF Award 2025" ? '' : 'md:col-span-2'} text-center md:text-left`}>
              <div className="flex justify-center md:justify-start mb-4">
                <span className="text-4xl">
                  {achievements[selectedAchievement].icon}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                {achievements[selectedAchievement].title}
              </h3>
              <p className="text-yellow-300 mb-2 font-semibold">
                {achievements[selectedAchievement].year} • {achievements[selectedAchievement].organization}
              </p>
              <div className="inline-block px-4 py-2 bg-yellow-500/20 text-yellow-300 rounded-full text-sm font-semibold mb-4">
                {achievements[selectedAchievement].category}
              </div>
              <p className="text-gray-300 mb-4 leading-relaxed">
                {achievements[selectedAchievement].description}
              </p>
              
              {achievements[selectedAchievement].details && (
                <div className="mb-4">
                  <h4 className="text-white font-semibold mb-2">Key Achievements:</h4>
                  <ul className="text-gray-300 space-y-1 text-sm">
                    {achievements[selectedAchievement].details.map((detail: string, index: number) => (
                      <li key={index} className="flex items-start">
                        <span className="text-yellow-400 mr-2 mt-1">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {achievements[selectedAchievement].technologies && (
                <div>
                  <h4 className="text-white font-semibold mb-2">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {achievements[selectedAchievement].technologies.map((tech: string, index: number) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="mt-4 p-3 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-lg border border-yellow-500/20">
                <p className="text-yellow-300 font-semibold text-sm">
                  Impact: {achievements[selectedAchievement].impact}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Achievement Counter */}
      <div className="absolute top-1/2 right-6 transform -translate-y-1/2 z-20 text-center">
        <div className="bg-black/60 backdrop-blur-md rounded-lg p-4 border border-gray-600">
          <div className="text-3xl font-bold text-yellow-400">
            {selectedAchievement + 1}
          </div>
          <div className="text-sm text-gray-300">
            of {achievements.length}
          </div>
        </div>
      </div>
    </div>
  );
}
