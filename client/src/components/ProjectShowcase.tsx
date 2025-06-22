import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, Box, OrbitControls } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";
import { projects } from "../data/portfolioData";

function ProjectCard3D({ project, position, isActive, onClick }: {
  project: any;
  position: [number, number, number];
  isActive: boolean;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      if (isActive) {
        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1;
        meshRef.current.scale.setScalar(1.1);
      } else {
        meshRef.current.scale.setScalar(1);
      }
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.5} floatIntensity={0.3}>
      <group position={position} onClick={onClick}>
        <Box ref={meshRef} args={[2, 1.5, 0.1]}>
          <meshStandardMaterial 
            color={isActive ? "#00d4ff" : "#2a2a2a"} 
            transparent
            opacity={0.8}
          />
        </Box>
        <Text
          position={[0, 0, 0.1]}
          fontSize={0.15}
          color="white"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.8}
        >
          {project.title}
        </Text>
      </group>
    </Float>
  );
}

function Scene3D({ selectedProject, onProjectSelect }: {
  selectedProject: number;
  onProjectSelect: (index: number) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, -5, -5]} color="#00d4ff" intensity={0.3} />

      {projects.map((project, index) => (
        <ProjectCard3D
          key={index}
          project={project}
          position={[(index - 1) * 3, 0, 0]}
          isActive={selectedProject === index}
          onClick={() => onProjectSelect(index)}
        />
      ))}

      <OrbitControls 
        enableZoom={false} 
        enablePan={true}
        autoRotate
        autoRotateSpeed={0.2}
      />
    </>
  );
}

export default function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState(0);

  return (
    <div className="relative w-full h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-black">
      {/* Section Header */}
      <div className="absolute top-20 left-0 right-0 z-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-white mb-4"
        >
          Featured Projects
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-gray-300"
        >
          Immersive XR experiences and award-winning games
        </motion.p>
      </div>

      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{
            position: [0, 0, 8],
            fov: 50,
            near: 0.1,
            far: 1000
          }}
        >
          <Scene3D
            selectedProject={selectedProject}
            onProjectSelect={setSelectedProject}
          />
        </Canvas>
      </div>

      {/* Project Details Panel */}
      <div className="absolute bottom-20 left-0 right-0 z-20 px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedProject}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto bg-black/80 backdrop-blur-md rounded-lg p-6 border border-cyan-500/30"
          >
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {projects[selectedProject].title}
                </h3>
                <p className="text-cyan-300 mb-4 font-semibold">
                  {projects[selectedProject].category}
                </p>
                <p className="text-gray-300 mb-4">
                  {projects[selectedProject].description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {projects[selectedProject].technologies.map((tech: string, index: number) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {projects[selectedProject].award && (
                  <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 p-3 rounded-lg border border-yellow-500/30">
                    <p className="text-yellow-300 font-semibold">
                      🏆 {projects[selectedProject].award}
                    </p>
                  </div>
                )}
              </div>
              <div className="space-y-4">
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <h4 className="text-white font-semibold mb-2">Key Features:</h4>
                  <ul className="text-gray-300 space-y-1">
                    {projects[selectedProject].features.map((feature: string, index: number) => (
                      <li key={index} className="flex items-center">
                        <span className="text-cyan-400 mr-2">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Project Navigation */}
      <div className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 space-y-4">
        {projects.map((_, index) => (
          <button
            key={index}
            onClick={() => setSelectedProject(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              selectedProject === index
                ? 'bg-cyan-400 scale-125'
                : 'bg-gray-600 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
