/**
 * Selected Projects configuration.
 * Replace `screenshot`, `liveUrl`, `githubUrl`, and `details` as assets and links become available.
 */

export const projectsSection = {
  heading: 'Selected Work',
  description: "A selection of projects, experiments, and digital products I've worked on.",
};

export const projects = [
  {
    id: 'gongo',
    number: '01',
    title: 'GONGO',
    category: 'Vehicle Rental Platform',
    description:
      'A vehicle rental platform focused on simplifying vehicle discovery and booking through a customer-facing experience and a dedicated partner application.',
    tags: ['React Native', 'Expo', 'Node.js', 'PostgreSQL', 'Supabase'],
    screenshot: '/Gongo.png',
    screenshotAlt: 'GONGO vehicle rental platform preview',
    liveUrl: 'https://gongobike.com',
    githubUrl: null, // e.g. 'https://github.com/your-username/gongo'
    details: {
      overview:
        'Designed around two core workflows: streamlined vehicle search and booking for renters, alongside fleet and availability management for partners.',
      highlights: [
        'Customer mobile experience for browsing and booking vehicles',
        'Dedicated partner application for inventory and booking management',
        'Relational backend powered by PostgreSQL and Supabase',
      ],
    },
  },
  {
    id: 'nexus-ai-coordinator',
    number: '02',
    title: 'Nexus — AI Project Coordination',
    category: 'AI & Team Productivity',
    description:
      'An AI-powered group project coordinator designed for student teams to organize deliverables, align responsibilities, and keep collaborative work on track.',
    tags: ['React', 'JavaScript', 'AI Integration', 'Tailwind CSS'],
    screenshot: '/Nexus.png',
    screenshotAlt: 'Nexus AI Project Coordination preview',
    liveUrl: 'https://group-project-coordinator-system.vercel.app/',
    githubUrl: null,
    details: {
      overview:
        'Helps student teams coordinate group projects with structured task breakdown, role alignment, and AI-assisted planning.',
      highlights: [
        'AI-assisted coordination for student project teams',
        'Centralized tracking for group milestones and responsibilities',
      ],
    },
  },
  {
    id: 'place-predict',
    number: '03',
    title: 'PlacePredict — AI Placement System',
    category: 'AI & Career Readiness',
    description:
      'An AI-powered placement prediction platform that evaluates student readiness, estimates placement probability, and highlights key strengths across CGPA, projects, communication, and aptitude.',
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'Machine Learning'],
    screenshot: '/placement.png',
    screenshotAlt: 'PlacePredict AI Placement System preview',
    liveUrl: 'https://placement-prediction-phi.vercel.app/',
    githubUrl: null,
    details: {
      overview:
        'Provides data-driven readiness insights so students can track their preparation and identify areas to improve before campus placements.',
      highlights: [
        'Placement probability estimation and readiness scoring',
        'Strength breakdown across CGPA, projects, communication, and aptitude',
      ],
    },
  },
  {
    id: 'smart-bhopal',
    number: '04',
    title: 'Smart Bhopal',
    category: 'Civic Technology',
    description:
      'A civic-tech project concept exploring digital solutions to improve access to urban services and local information.',
    tags: ['React', 'JavaScript', 'Tailwind CSS'],
    screenshot: '/Smart-bhopal.jpeg',
    screenshotAlt: 'Smart Bhopal civic technology concept preview',
    liveUrl: 'https://smart-bhopal.vercel.app/',
    githubUrl: null,
    details: {
      overview:
        'Explores how clean web interfaces can make local civic utilities, public information, and city services easier to navigate.',
      highlights: [
        'Accessible service discovery for residents',
        'Clean information architecture for local urban utilities',
      ],
    },
  },
  {
    id: 'pid-drone-simulator',
    number: '05',
    title: 'PID Drone Control Simulator',
    category: 'Interactive Simulation',
    description:
      'An interactive flight control simulator demonstrating how Proportional, Integral, and Derivative (PID) parameters stabilize a drone against wind and gusts.',
    tags: ['JavaScript', 'HTML5 Canvas', 'PID Control', 'Simulation'],
    screenshot: '/Drone.png',
    screenshotAlt: 'PID Drone Control Simulator preview',
    liveUrl: 'https://drone-sim-ten.vercel.app/',
    githubUrl: null,
    details: {
      overview:
        'Visualizes real-time drone stabilization with interactive canvas target placement, configurable drone mass and wind disturbances, and live telemetry graphs.',
      highlights: [
        'Tuning presets: No Control, P-Only, PD Control, and PID Tuned',
        'Real-time position error and control signal plotting',
        'Interactive target selection and environmental wind controls',
      ],
    },
  },
  {
    id: 'visarjan-ghat-watch',
    number: '06',
    title: 'Visarjan Ghat Watch',
    category: 'Environmental Intelligence',
    description:
      "An environmental intelligence platform analyzing historical water-quality data before, during, and after idol immersion around Bhopal's visarjan ghats.",
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'Data Visualization'],
    screenshot: '/VisarjanGhat.png',
    screenshotAlt: 'Visarjan Ghat Watch — Bhopal Water Intelligence preview',
    liveUrl: 'https://visarjan-ghat.vercel.app/',
    githubUrl: null,
    details: {
      overview:
        "Monitors and compares historical water-quality metrics across Bhopal's visarjan ghats to highlight environmental impact across immersion phases.",
      highlights: [
        'Before, during, and after immersion water-quality analysis',
        'Ghat-level environmental intelligence for Bhopal water bodies',
      ],
    },
  },
];
