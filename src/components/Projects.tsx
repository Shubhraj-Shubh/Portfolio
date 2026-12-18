import { SectionTitle } from './ui/SectionTitle';
import { SectionBackground } from './ui/SectionBackground';
import { ProjectCard } from './ui/ProjectCard';
import {
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiTypescript,
  SiNextdotjs,
  SiMongodb,
  SiShadcnui,
  SiSocketdotio,
  SiCplusplus,
  SiJavascript,
  SiMaterialdesign,
  SiHtml5,
  SiCss3,
  SiExpress,
  SiPostgresql,
  SiJsonwebtokens,
  SiGit,
  SiGithub,
  SiVercel,
  SiRender,
  SiPostman,
  SiWebrtc,
  SiTwilio, 
  SiGooglegemini,
  SiPython,
  SiLangchain,
  SiFastapi,
  SiDocker,
} from 'react-icons/si';

// Define reusable tech stack icons & colors
const techStacks = {

  // Languages
  cpp: { icon: SiCplusplus, name: "C++", color: '#00599C' },
  javascript: { icon: SiJavascript, name: "JavaScript (ES6+)", color: '#F7DF1E' },
  typescript: { icon: SiTypescript, name: "TypeScript", color: '#3178C6' },

  // Frontend
  react: { icon: SiReact, name: "React.js", color: '#61DAFB' },
  next: { icon: SiNextdotjs, name: "Next.js", color: '#000000' },
  tailwind: { icon: SiTailwindcss, name: "Tailwind CSS", color: '#06B6D4' },
  materialui: { icon: SiMaterialdesign, name: "Material UI", color: '#007FFF' },
  shadcn: { icon: SiShadcnui, name: "ShadCN/UI", color: '#6366F1' },
  html: { icon: SiHtml5, name: "HTML5", color: '#E34F26' },
  css: { icon: SiCss3, name: "CSS3", color: '#1572B6' },

  // Backend & Databases
  node: { icon: SiNodedotjs, name: "Node.js", color: '#339933' },
  express: { icon: SiExpress, name: "Express.js", color: '#000000' },
  mongodb: { icon: SiMongodb, name: "MongoDB", color: '#47A248' },
  postgresql: { icon: SiPostgresql, name: "PostgreSQL", color: '#4169E1' },
  jwt: { icon: SiJsonwebtokens, name: "JWT", color: '#000000' },

  // Dev Tools & Platforms
  git: { icon: SiGit, name: "Git", color: '#F05032' },
  github: { icon: SiGithub, name: "GitHub", color: '#181717' },
  vercel: { icon: SiVercel, name: "Vercel", color: '#000000' },
  render: { icon: SiRender, name: "Render", color: '#46E3B7' },
  postman: { icon: SiPostman, name: "Postman", color: '#FF6C37' },

  // APIs & Real-time
  socket: { icon: SiSocketdotio, name: "Socket.io", color: '#010101' },
  webrtc: { icon: SiWebrtc, name: "WebRTC", color: '#333333' },
  twilio: { icon: SiTwilio, name: "Twilio API", color: '#F22F46' }, 
  gemini: { icon: SiGooglegemini, name: "Gemini API", color: '#4285F4' }, 

  // AI & runtime
  python: { icon: SiPython, name: "Python", color: '#3776AB' },
  langgraph: { icon: SiLangchain, name: "LangGraph", color: '#1C3C3C' },
  fastapi: { icon: SiFastapi, name: "FastAPI", color: '#009688' },
  docker: { icon: SiDocker, name: "Docker", color: '#2496ED' },

  
};

// Define projects data
const projects = [
  {
    title: 'TripMate',
    description:
      'AI trip planner and expense splitter. Five LangGraph specialists plan a trip in parallel and return a draft you approve or send back with feedback. The assistant can only propose ledger changes, never commit them: it has no mutating tools, and a write happens after a confirm click. Every expense updates a balance matrix, so the settlement view nets debts instead of listing every pairwise one.',
    image: '/assets/TripMate.png',
    link: 'https://trip-mate-azure-one.vercel.app',
    github: 'https://github.com/Shubhraj-Shubh/TripMate',
    techStack: [
      techStacks.langgraph,
      techStacks.python,
      techStacks.fastapi,
      techStacks.react,
      techStacks.mongodb,
      techStacks.vercel,
    ],
  },

  {
    title: 'MockMate AI',
    description:
      'AI mock interviewer. A LangGraph state machine runs the interview: DSA questions with code executed in an isolated sandbox against real test cases, complexity follow-ups, then a CV round that grills you on your own resume using a knowledge graph built from it. Every turn is checkpointed, so a reload does not lose the transcript.',
    image: '/assets/MockMate.png',
    github: 'https://github.com/Shubhraj-Shubh/MockMate-AI',
    techStack: [
      techStacks.langgraph,
      techStacks.python,
      techStacks.fastapi,
      techStacks.react,
      techStacks.mongodb,
      techStacks.docker,
    ],
  },

  {
    title: 'Smart Mess',
    description:
      'Mess management for Patel Hall, IIT Kharagpur, in daily use: 80,000+ entries and 15 lakh+ rupees recorded in stored transactions. Card scanning gives one plate per student, which closed proxy meals at large events. Admins handle menus, polls, feedback, fines and bulk onboarding.',
    image: '/assets/SmartMess.png',
    link: 'https://smart-mess.netlify.app',
    github: 'https://github.com/Shubhraj-Shubh/Smart-Mess',
    techStack: [
      techStacks.next,
      techStacks.typescript,
      techStacks.mongodb,
      techStacks.tailwind,
    ],
  },

  {
    title: 'Redis-like key-value store',
    description:
      'In-memory key-value store written in C++17 with no third-party libraries. A single-threaded poll() event loop over sockets, a TLV binary protocol, a hash table that resizes with progressive rehashing, sorted sets on a balanced binary search tree, and a min-heap for key expiry.',
    image: '/assets/RedisStore.png',
    github: 'https://github.com/Shubhraj-Shubh/Redis-Like-In-Memory-Key-Value-Store',
    techStack: [techStacks.cpp],
  },
];

export function Projects() {
  return (<SectionBackground>
    <section id="projects">
      <div className="container mx-auto px-8">
        <SectionTitle subtitle="Things I have built and still maintain, from an AI planner to a key-value store written from scratch">Projects</SectionTitle>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>

      </div>
    </section>
  </SectionBackground>
  );
}