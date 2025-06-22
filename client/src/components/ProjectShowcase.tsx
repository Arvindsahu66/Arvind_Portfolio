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
            <div className="grid md:grid-cols-2 gap-6 items-start">
              {/* Left Side - Project Image (if available) */}
              {projects[selectedProject].image && (
                <div className="flex justify-center">
                  <div className="relative">
                    <img 
                      src={projects[selectedProject].image} 
                      alt={projects[selectedProject].title}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-lg"></div>
                  </div>
                </div>
              )}
              
              {/* Right Side - Project Details */}
              <div className={`${projects[selectedProject].image ? '' : 'md:col-span-2'} space-y-4`}>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    {projects[selectedProject].title}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm font-semibold">
                      {projects[selectedProject].category}
                    </span>
                    <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-semibold">
                      {projects[selectedProject].status}
                    </span>
                  </div>
                </div>

                {projects[selectedProject].platform && (
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">Platform:</span>
                    <span className="text-white font-semibold">{projects[selectedProject].platform}</span>
                  </div>
                )}

                {projects[selectedProject].steamLink && (
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">Steam:</span>
                    <a 
                      href={projects[selectedProject].steamLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 transition-colors underline"
                    >
                      View on Steam
                    </a>
                  </div>
                )}
                
                <p className="text-gray-300 leading-relaxed">
                  {projects[selectedProject].description}
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-white font-semibold mb-2 text-sm">Technologies:</h4>
                    <div className="flex flex-wrap gap-1">
                      {projects[selectedProject].technologies.map((tech: string, index: number) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-white font-semibold mb-2 text-sm">Key Features:</h4>
                    <ul className="text-gray-300 space-y-1 text-xs">
                      {projects[selectedProject].features.slice(0, 4).map((feature: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-cyan-400 mr-2 mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Visual Element (only if no image) */}
              {!projects[selectedProject].image && (
                <div className="h-64 bg-gradient-to-br from-cyan-800/20 to-blue-800/20 rounded-lg flex items-center justify-center border border-cyan-500/30">
                  <div className="text-center">
                    <div className="text-6xl mb-4">
                      {projects[selectedProject].category === 'Virtual Reality' && '🥽'}
                      {projects[selectedProject].category === 'Augmented Reality' && '📱'}
                      {projects[selectedProject].category === 'Mixed Reality' && '🌐'}
                      {projects[selectedProject].category === 'Educational XR' && '🎓'}
                      {projects[selectedProject].category === 'PC Gaming' && '🎮'}
                    </div>
                    <p className="text-gray-300 text-lg font-semibold">
                      {projects[selectedProject].category}
                    </p>
                  </div>
                </div>
              )}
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
