import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Hero3D from "./components/Hero3D";
import ProjectShowcase from "./components/ProjectShowcase";
import AchievementTimeline from "./components/AchievementTimeline";
import HackathonShowcase from "./components/HackathonShowcase";
import SkillsVisualization from "./components/SkillsVisualization";
import ContactSection from "./components/ContactSection";
import Navigation from "./components/Navigation";
import LoadingScreen from "./components/LoadingScreen";
import InteractiveBackground from "./components/InteractiveBackground";
import { useScrollSection } from "./hooks/useScrollSection";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { currentSection, scrollToSection } = useScrollSection();

  useEffect(() => {
    // Hide loading screen after assets load
    const timer = setTimeout(() => {
      setIsLoading(false);
      const loadingScreen = document.getElementById('loading-screen');
      if (loadingScreen) {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
          loadingScreen.remove();
        }, 500);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative w-full h-full overflow-x-hidden">
        {/* Fixed Interactive Background */}
        <div className="fixed inset-0 z-0">
          <Canvas
            camera={{
              position: [0, 0, 10],
              fov: 45,
              near: 0.1,
              far: 1000
            }}
            gl={{
              antialias: true,
              powerPreference: "high-performance"
            }}
          >
            <Suspense fallback={null}>
              <InteractiveBackground />
            </Suspense>
          </Canvas>
        </div>

        {/* Navigation */}
        <Navigation 
          currentSection={currentSection} 
          onNavigate={scrollToSection}
        />

        {/* Main Content */}
        <main className="relative z-10">
          {/* Hero Section */}
          <section id="hero" className="min-h-screen relative">
            <Hero3D />
          </section>

          {/* Achievements Section */}
          <section id="achievements" className="min-h-screen relative">
            <AchievementTimeline />
          </section>

          {/* Hackathons Section */}
          <section id="hackathons" className="min-h-screen relative">
            <HackathonShowcase />
          </section>

          {/* Projects Section */}
          <section id="projects" className="min-h-screen relative">
            <ProjectShowcase />
          </section>

          {/* Skills Section */}
          <section id="skills" className="min-h-screen relative">
            <SkillsVisualization />
          </section>

          {/* Contact Section */}
          <section id="contact" className="min-h-screen relative">
            <ContactSection />
          </section>
        </main>
      </div>
    </QueryClientProvider>
  );
}

export default App;
