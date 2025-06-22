import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, Box, Sphere } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";
import { hackathons } from "../data/hackathonData";

function HackathonNode({ hackathon, position, isActive, onClick }: {
  hackathon: any;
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

  const getHackathonColor = (position: string) => {
    if (position.includes('Winner') || position.includes('🥇')) return '#ffd700';
    if (position.includes('Runner Up') || position.includes('🥈')) return '#c0c0c0';
    if (position.includes('Top 10') || position.includes('🏅')) return '#cd7f32';
    if (position.includes('🏆')) return '#ff6b6b';
    return '#4ecdc4';
  };

  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.2}>
      <group position={position} onClick={onClick}>
        <Box ref={meshRef} args={[0.8, 0.8, 0.8]}>
          <meshStandardMaterial
            color={getHackathonColor(hackathon.position)}
            emissive={getHackathonColor(hackathon.position)}
            emissiveIntensity={isActive ? 0.3 : 0.1}
            transparent
            opacity={0.8}
          />
        </Box>
        {isActive && (
          <Sphere args={[1.2, 16, 16]}>
            <meshStandardMaterial
              color={getHackathonColor(hackathon.position)}
              transparent
              opacity={0.2}
            />
          </Sphere>
        )}
      </group>
    </Float>
  );
}

function Scene3D({ selectedHackathon, onHackathonSelect }: {
  selectedHackathon: number;
  onHackathonSelect: (index: number) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, -5, -5]} color="#ffd700" intensity={0.3} />

      {hackathons.map((hackathon, index) => {
        const angle = (index / hackathons.length) * Math.PI * 2;
        const radius = 3.5;
        const position: [number, number, number] = [
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.3,
          Math.sin(angle) * 0.8
        ];

        return (
          <HackathonNode
            key={index}
            hackathon={hackathon}
            position={position}
            isActive={selectedHackathon === index}
            onClick={() => onHackathonSelect(index)}
          />
        );
      })}
    </>
  );
}

export default function HackathonShowcase() {
  const [selectedHackathon, setSelectedHackathon] = useState(0);

  return (
    <div className="relative w-full h-screen flex items-center justify-center bg-gradient-to-b from-purple-900 to-black">
      {/* Section Header */}
      <div className="absolute top-20 left-0 right-0 z-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-white mb-4"
        >
          Hackathon Victories
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-gray-300"
        >
          Championship wins and innovative solutions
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
            selectedHackathon={selectedHackathon}
            onHackathonSelect={setSelectedHackathon}
          />
        </Canvas>
      </div>

      {/* Hackathon Details */}
      <div className="absolute bottom-20 left-0 right-0 z-20 px-6">
        <motion.div
          key={selectedHackathon}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto bg-black/80 backdrop-blur-md rounded-lg p-6 border border-purple-500/30"
        >
          <div className="grid md:grid-cols-3 gap-6">
            {/* Left Side - Hackathon Image (if available) */}
            {hackathons[selectedHackathon].image && (
              <div className="flex justify-center">
                <div className="relative">
                  <img 
                    src={hackathons[selectedHackathon].image} 
                    alt={hackathons[selectedHackathon].title}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-lg"></div>
                </div>
              </div>
            )}
            
            {/* Middle/Right - Hackathon Details */}
            <div className={`${hackathons[selectedHackathon].image ? 'md:col-span-2' : 'md:col-span-3'} space-y-4`}>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  {hackathons[selectedHackathon].title}
                </h3>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-semibold">
                    {hackathons[selectedHackathon].year}
                  </span>
                  <span className="px-3 py-1 bg-gold/20 text-yellow-300 rounded-full text-sm font-semibold">
                    {hackathons[selectedHackathon].position}
                  </span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-purple-300 font-semibold mb-2">Project: {hackathons[selectedHackathon].project}</h4>
                  <p className="text-gray-300 text-sm mb-3 leading-relaxed">
                    {hackathons[selectedHackathon].description}
                  </p>
                  
                  <div className="mb-3">
                    <h5 className="text-white font-semibold mb-2 text-sm">Theme:</h5>
                    <p className="text-purple-300 text-sm">{hackathons[selectedHackathon].theme}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h5 className="text-white font-semibold mb-2 text-sm">Key Features:</h5>
                    <ul className="text-gray-300 space-y-1 text-xs">
                      {hackathons[selectedHackathon].features.map((feature: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-purple-400 mr-2 mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-white font-semibold mb-2 text-sm">Technologies:</h5>
                    <div className="flex flex-wrap gap-1">
                      {hackathons[selectedHackathon].technologies.map((tech: string, index: number) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-gray-800/50 p-2 rounded">
                      <span className="text-gray-400">Participants:</span>
                      <div className="text-white font-semibold">{hackathons[selectedHackathon].participants}</div>
                    </div>
                    <div className="bg-gray-800/50 p-2 rounded">
                      <span className="text-gray-400">Duration:</span>
                      <div className="text-white font-semibold">{hackathons[selectedHackathon].duration}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Hackathon Counter */}
      <div className="absolute top-1/2 right-6 transform -translate-y-1/2 z-20 text-center">
        <div className="bg-black/60 backdrop-blur-md rounded-lg p-4 border border-purple-600">
          <div className="text-3xl font-bold text-purple-400">
            {selectedHackathon + 1}
          </div>
          <div className="text-sm text-gray-300">
            of {hackathons.length}
          </div>
        </div>
      </div>

      {/* Navigation dots */}
      <div className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 space-y-4">
        {hackathons.map((_, index) => (
          <button
            key={index}
            onClick={() => setSelectedHackathon(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              selectedHackathon === index
                ? 'bg-purple-400 scale-125'
                : 'bg-gray-600 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}