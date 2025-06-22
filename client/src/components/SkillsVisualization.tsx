import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, Sphere, Torus, Box } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";
import { skills } from "../data/portfolioData";

function SkillOrb({ skill, position, onClick, isActive }: {
  skill: any;
  position: [number, number, number];
  onClick: () => void;
  isActive: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime + position[0]) * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      
      if (isActive || hovered) {
        meshRef.current.scale.setScalar(1.2);
      } else {
        meshRef.current.scale.setScalar(1);
      }
    }
  });

  const getSkillColor = (category: string) => {
    switch (category) {
      case 'XR & Game Engines': return '#ff6b6b';
      case 'Programming': return '#45b7d1';
      case 'Mobile App Development': return '#4ecdc4';
      case '3D Modelling & Animation': return '#96ceb4';
      case 'AI & Data Science': return '#a55eea';
      case 'Team Development': return '#feca57';
      default: return '#ffffff';
    }
  };

  return (
    <Float speed={1} rotationIntensity={0.5} floatIntensity={0.3}>
      <group position={position}>
        <Sphere
          ref={meshRef}
          args={[skill.level * 0.3 + 0.5, 32, 32]}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onClick={onClick}
        >
          <meshStandardMaterial
            color={getSkillColor(skill.category)}
            emissive={getSkillColor(skill.category)}
            emissiveIntensity={isActive ? 0.3 : 0.1}
            transparent
            opacity={0.8}
          />
        </Sphere>
        
        {(isActive || hovered) && (
          <Torus args={[skill.level * 0.3 + 0.8, 0.05, 16, 32]}>
            <meshStandardMaterial
              color={getSkillColor(skill.category)}
              emissive={getSkillColor(skill.category)}
              emissiveIntensity={0.5}
            />
          </Torus>
        )}
        
        <Text
          position={[0, skill.level * 0.3 + 1, 0]}
          fontSize={0.2}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {skill.name}
        </Text>
      </group>
    </Float>
  );
}

function Scene3D({ selectedSkill, onSkillSelect }: {
  selectedSkill: number;
  onSkillSelect: (index: number) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, -5, -5]} color="#4ecdc4" intensity={0.3} />

      {skills.map((skill, index) => {
        // Arrange skills in a 3D spiral
        const angle = (index / skills.length) * Math.PI * 4;
        const radius = 2 + Math.sin(index * 0.5) * 1;
        const height = (index - skills.length / 2) * 0.5;
        
        const position: [number, number, number] = [
          Math.cos(angle) * radius,
          height,
          Math.sin(angle) * radius
        ];

        return (
          <SkillOrb
            key={index}
            skill={skill}
            position={position}
            onClick={() => onSkillSelect(index)}
            isActive={selectedSkill === index}
          />
        );
      })}
    </>
  );
}

export default function SkillsVisualization() {
  const [selectedSkill, setSelectedSkill] = useState(0);

  return (
    <div className="relative w-full h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-indigo-900">
      {/* Section Header */}
      <div className="absolute top-20 left-0 right-0 z-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-white mb-4"
        >
          Technical Expertise
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-gray-300"
        >
          Interactive visualization of skills and technologies
        </motion.p>
      </div>

      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{
            position: [5, 2, 5],
            fov: 50,
            near: 0.1,
            far: 1000
          }}
        >
          <Scene3D
            selectedSkill={selectedSkill}
            onSkillSelect={setSelectedSkill}
          />
        </Canvas>
      </div>

      {/* Skill Details Panel */}
      <div className="absolute bottom-20 left-0 right-0 z-20 px-6">
        <motion.div
          key={selectedSkill}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto bg-black/80 backdrop-blur-md rounded-lg p-6 border border-indigo-500/30"
        >
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                {skills[selectedSkill].name}
              </h3>
              <p className="text-indigo-300 mb-4 font-semibold">
                {skills[selectedSkill].category}
              </p>
              <p className="text-gray-300 mb-4">
                {skills[selectedSkill].description}
              </p>
              
              {skills[selectedSkill].projects && (
                <div>
                  <h4 className="text-white font-semibold mb-2">Used in projects:</h4>
                  <div className="flex flex-wrap gap-2">
                    {skills[selectedSkill].projects.map((project: string, index: number) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm"
                      >
                        {project}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <h4 className="text-white font-semibold mb-2">Proficiency Level</h4>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <motion.div
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${skills[selectedSkill].level * 20}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                  />
                </div>
                <p className="text-gray-300 text-sm mt-2">
                  {skills[selectedSkill].level}/5 Expert Level
                </p>
              </div>
              
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <h4 className="text-white font-semibold mb-2">Experience</h4>
                <p className="text-gray-300">
                  {skills[selectedSkill].experience}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Skills Legend */}
      <div className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20">
        <div className="bg-black/60 backdrop-blur-md rounded-lg p-4 border border-gray-600">
          <h4 className="text-white font-semibold mb-3 text-sm">Categories</h4>
          <div className="space-y-2">
            {['XR & Game Engines', 'Programming', 'Mobile App Development', '3D Modelling & Animation', 'AI & Data Science', 'Team Development'].map((category, index) => {
              const colors = ['#ff6b6b', '#45b7d1', '#4ecdc4', '#96ceb4', '#a55eea', '#feca57'];
              return (
                <div key={index} className="flex items-center text-xs">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: colors[index] }}
                  />
                  <span className="text-gray-300">{category}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
