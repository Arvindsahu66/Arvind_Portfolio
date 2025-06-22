export const projects = [
  {
    title: "Immersive VR Adventure Game",
    category: "Virtual Reality",
    description: "Award-winning VR game that secured the FICCI BAF Award 2025. Features immersive storytelling, advanced physics interactions, and photorealistic environments.",
    technologies: ["Unity 3D", "C#", "Oculus SDK", "SteamVR", "Blender", "Photon Networking"],
    features: [
      "Full VR locomotion and interaction system",
      "Physics-based puzzle mechanics",
      "Multiplayer cooperative gameplay",
      "Advanced haptic feedback integration",
      "Procedural environment generation"
    ],
    award: "FICCI BAF Award 2025 Winner",
    duration: "8 months",
    status: "Published"
  },
  {
    title: "AR Mobile Learning Platform",
    category: "Augmented Reality",
    description: "Educational AR application that transforms textbook learning into interactive 3D experiences. Used by over 10,000 students across India.",
    technologies: ["Unity 3D", "ARCore", "ARKit", "C#", "Firebase", "Vuforia"],
    features: [
      "Marker-based and markerless AR tracking",
      "3D model visualization and animations",
      "Interactive quizzes and assessments",
      "Progress tracking and analytics",
      "Multi-language support"
    ],
    duration: "6 months",
    status: "Live in Production"
  },
  {
    title: "Real-time Strategy Mobile Game",
    category: "Mobile Gaming",
    description: "Cross-platform RTS game with innovative touch controls and AI-driven opponents. Featured at IEEE technology showcase.",
    technologies: ["Unreal Engine 4", "C++", "Blueprint", "Firebase", "Agora SDK"],
    features: [
      "Real-time multiplayer battles",
      "Advanced AI opponent system",
      "Custom touch gesture controls",
      "In-app purchase integration",
      "Cloud save functionality"
    ],
    showcase: "IEEE Technology Event 2024",
    duration: "10 months",
    status: "Beta Testing"
  },
  {
    title: "Mixed Reality Training Simulator",
    category: "Mixed Reality",
    description: "Industrial training simulator combining physical and digital elements for enhanced learning outcomes. Deployed in manufacturing facilities.",
    technologies: ["HoloLens 2", "Unity 3D", "C#", "Azure Spatial Anchors", "MRTK"],
    features: [
      "Hand tracking and gesture recognition",
      "Spatial mapping and anchoring",
      "Voice command integration",
      "Real-time collaboration tools",
      "Performance analytics dashboard"
    ],
    duration: "12 months",
    status: "Enterprise Deployment"
  }
];

export const achievements = [
  {
    title: "FICCI BAF Award 2025",
    year: "2025",
    type: "award",
    category: "XR Innovation Excellence",
    description: "Prestigious national award recognizing groundbreaking achievements in Extended Reality (XR) technology. Won for developing an immersive VR game that showcases Mahakumbh in Virtual Reality, combining cultural heritage with cutting-edge technology. The project demonstrates exceptional technical innovation in VR storytelling, spatial computing, and interactive experiences.",
    icon: "🏆",
    organization: "Federation of Indian Chambers of Commerce & Industry (FICCI)",
    impact: "National recognition as a leading XR innovator in India",
    image: "/ficci-baf-award.png",
    details: [
      "Competed against 500+ participants nationwide",
      "Judged by industry experts and FICCI board members",
      "Recognized for technical excellence in VR development",
      "Featured Mahakumbh cultural experience in immersive VR",
      "Demonstrated advanced spatial computing capabilities",
      "Showcased innovative interaction mechanics and user experience"
    ],
    technologies: ["Unity 3D", "VR SDK", "Spatial Computing", "3D Modeling", "Interactive Design"]
  },
  {
    title: "TechCrunch Disrupt Hackathon",
    year: "2024",
    type: "hackathon",
    category: "1st Place Winner",
    description: "Built a revolutionary AR shopping experience in 48 hours, winning the grand prize among 500+ participants.",
    icon: "🥇",
    organization: "TechCrunch",
    impact: "Led to startup funding opportunity"
  },
  {
    title: "Google Developer Challenge",
    year: "2024",
    type: "hackathon",
    category: "Best Mobile Game",
    description: "Created an innovative educational game using AI and AR technologies, securing top position in mobile category.",
    icon: "📱",
    organization: "Google Developers",
    impact: "Featured in Google Play Store"
  },
  {
    title: "IEEE Technology Showcase",
    year: "2024",
    type: "presentation",
    category: "Featured Prototype",
    description: "Presented RTS mobile game prototype to industry leaders and received outstanding feedback on innovation.",
    icon: "🎮",
    organization: "IEEE Computer Society",
    impact: "Industry networking and recognition"
  },
  {
    title: "Microsoft HoloLens Challenge",
    year: "2023",
    type: "hackathon",
    category: "2nd Place Winner",
    description: "Developed mixed reality training application for industrial use, showcasing advanced spatial computing skills.",
    icon: "🥈",
    organization: "Microsoft",
    impact: "Partnership opportunity with enterprise clients"
  },
  {
    title: "Unity Innovation Awards",
    year: "2023",
    type: "hackathon",
    category: "Technical Excellence",
    description: "Recognized for exceptional use of Unity's latest features in VR development and optimization techniques.",
    icon: "⚡",
    organization: "Unity Technologies",
    impact: "Unity developer community recognition"
  }
];

export const skills = [
  {
    name: "Unity 3D",
    category: "Game Development",
    level: 5,
    experience: "5+ years",
    description: "Expert-level proficiency in Unity game engine, including advanced features, optimization, and cross-platform deployment.",
    projects: ["VR Adventure Game", "AR Learning Platform", "MR Training Simulator"]
  },
  {
    name: "Unreal Engine",
    category: "Game Development", 
    level: 4,
    experience: "3+ years",
    description: "Advanced skills in Unreal Engine development, Blueprint scripting, and C++ programming for high-performance games.",
    projects: ["RTS Mobile Game", "Racing Simulator"]
  },
  {
    name: "C# Programming",
    category: "Programming",
    level: 5,
    experience: "6+ years",
    description: "Mastery of C# for game development, including advanced OOP concepts, design patterns, and performance optimization.",
    projects: ["VR Adventure Game", "AR Learning Platform", "MR Training Simulator"]
  },
  {
    name: "C++ Programming",
    category: "Programming",
    level: 4,
    experience: "4+ years", 
    description: "Strong foundation in C++ for game engine programming, memory management, and performance-critical applications.",
    projects: ["RTS Mobile Game", "Custom Game Engine"]
  },
  {
    name: "VR Development",
    category: "XR Technologies",
    level: 5,
    experience: "4+ years",
    description: "Specialized in VR application development including Oculus, SteamVR, and custom interaction systems.",
    projects: ["VR Adventure Game", "VR Training Modules"]
  },
  {
    name: "AR Development", 
    category: "XR Technologies",
    level: 4,
    experience: "3+ years",
    description: "Proficient in AR development using ARCore, ARKit, and Vuforia for mobile and wearable platforms.",
    projects: ["AR Learning Platform", "AR Shopping Experience"]
  },
  {
    name: "Mixed Reality",
    category: "XR Technologies",
    level: 4,
    experience: "2+ years",
    description: "Experience with HoloLens development, spatial computing, and mixed reality user interactions.",
    projects: ["MR Training Simulator", "Spatial Collaboration Tools"]
  },
  {
    name: "Blender",
    category: "Tools & Platforms",
    level: 4,
    experience: "4+ years",
    description: "Advanced 3D modeling, animation, and rendering skills for game asset creation and optimization.",
    projects: ["VR Adventure Game", "AR Learning Platform", "Asset Pipeline"]
  },
  {
    name: "Mobile Development",
    category: "Tools & Platforms",
    level: 4,
    experience: "5+ years",
    description: "Cross-platform mobile game development with optimization for various devices and performance constraints.",
    projects: ["RTS Mobile Game", "AR Learning Platform"]
  },
  {
    name: "Agile Methodology",
    category: "Methodologies",
    level: 5,
    experience: "5+ years",
    description: "Extensive experience with Agile development practices, sprint planning, and collaborative team workflows.",
    projects: ["All Major Projects"]
  },
  {
    name: "Version Control",
    category: "Tools & Platforms",
    level: 5,
    experience: "6+ years",
    description: "Expert use of Git, Perforce, and Unity Collaborate for team-based development and asset management.",
    projects: ["All Projects"]
  },
  {
    name: "Networking",
    category: "Programming",
    level: 3,
    experience: "2+ years",
    description: "Multiplayer game networking, real-time synchronization, and client-server architecture implementation.",
    projects: ["RTS Mobile Game", "VR Adventure Game"]
  }
];
