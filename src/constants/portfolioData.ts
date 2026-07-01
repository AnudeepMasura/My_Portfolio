import {
  Code2,
  Layers,
  Cpu,
  Cloud,
  Database,
  Wrench,
  Smartphone,
  Trophy,
  Dumbbell,
  Music,
  Gamepad2,
} from "lucide-react";

import project1 from "@/assets/images/project-1.jpg";
import project2 from "@/assets/images/project-2.jpg";

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const ROLES = [
  "React Native Developer",
  "Full-Stack Developer",
  "AI Enthusiast",
  "Mobile Engineer",
];

export const ROLE_PILLS = [
  {
    label: "React Native Developer",
    icon: Smartphone,
    hue: "from-rose-500/30 to-rose-500/0 border-rose-400/30",
  },
  {
    label: "Full-Stack Developer",
    icon: Layers,
    hue: "from-fuchsia-500/30 to-fuchsia-500/0 border-fuchsia-400/30",
  },
  {
    label: "AI Enthusiast",
    icon: Cpu,
    hue: "from-violet-500/30 to-violet-500/0 border-violet-400/30",
  },
];

export const STACK = [
  {
    icon: Smartphone,
    title: "Mobile",
    items: ["React Native", "Firebase", "REST APIs", "Navigation", "State Management"],
  },
  {
    icon: Layers,
    title: "Frontend",
    items: ["React", "Tailwind CSS", "JavaScript"],
  },
  {
    icon: Wrench,
    title: "Backend",
    items: ["Node.js", "Express.js", "Python", "FastAPI"],
  },
  {
    icon: Database,
    title: "Databases",
    items: ["MongoDB", "PostgreSQL", "SQL", "Firebase"],
  },
  {
    icon: Cloud,
    title: "Cloud & Tools",
    items: ["AWS", "Git", "GitHub", "Postman"],
  },
  {
    icon: Cpu,
    title: "AI / ML",
    items: ["Gemini AI", "Vertex AI", "Scikit-learn", "OpenCV", "LLMs"],
  },
  {
    icon: Code2,
    title: "Languages",
    items: ["Java", "Python", "C", "JavaScript"],
  },
];

export const PROJECTS = [
  {
    title: "Vital Agent",
    blurb:
      "Autonomous Health Risk Intelligence platform using real-time health analytics, Google Fit API, FastAPI, and Gemini AI for personalized wellness recommendations.",
    tags: ["Python", "FastAPI", "Google Fit API", "Vertex AI", "Gemini"],
    img: project1,
    year: "2025",
  },
  {
    title: "Waterbodies Encroachment Detection",
    blurb:
      "AI-based waterbody monitoring system using satellite imagery, NDWI indices, and Sentinel-2 data to detect encroachments with geospatial analysis.",
    tags: ["Python", "Google Earth Engine", "Sentinel-2", "NDWI", "OpenCV"],
    img: project2,
    year: "2025",
  },
];

export const EXPERIENCE = [
  {
    role: "Full Stack Developer Intern",
    company: "EvoRES Technology",
    period: "May 2026 — Present",
    desc: "Building production-ready full-stack web applications using React.js, Firebase, and JavaScript while leveraging AI-assisted development tools for rapid development, debugging, code reviews, and feature implementation.",
  },
  {
    role: "React Native Developer Intern",
    company: "CS Tech Solutions – Aeccentric",
    period: "Mar 2026 — May 2026",
    desc: "Developed cross-platform mobile applications for Android using React Native, integrating REST APIs, MongoDB, and AI features using LLMs. Implemented navigation flows and state management. Leveraged no-code/low-code automation tools to optimize development workflows, testing, and app deployment.",
  },
];

export const ACHIEVEMENTS = [
  {
    n: "🏆",
    l: "Guinness World Record",
    detail: "Contributor in GWR-recognized Agentathon 2025",
  },
  {
    n: "🚀",
    l: "National Hackathons",
    detail: "Participated in multiple national-level hackathons",
  },
  {
    n: "📜",
    l: "Full-Stack Certified",
    detail: "Completed Full-Stack Web Dev Bootcamp (Udemy)",
  },
];

export const CERTS = [
  "Guinness World Record — Agentathon 2025",
  "Full-Stack Web Development Bootcamp (Udemy)",
  "National-Level Hackathon Participant",
];

export const QUOTES = [
  {
    q: "Anudeep demonstrated exceptional problem-solving skills and quickly adapted to complex technical challenges during his internship.",
    a: "CS Tech Solutions",
    r: "React Native Internship",
  },
  {
    q: "His ability to integrate AI features and build scalable mobile apps from scratch made a huge impact on our product.",
    a: "Aeccentric Team",
    r: "Mobile Engineering",
  },
  {
    q: "A passionate developer who continuously seeks to learn and apply the latest technologies in real-world applications.",
    a: "EvoRES Technology",
    r: "Full Stack Internship",
  },
];

export const INTERESTS = [
  {
    icon: Gamepad2,
    title: "Competitive Programming",
    desc: "Sharpening problem-solving skills with Data Structures & Algorithms in Java — consistently pushing limits on LeetCode and competitive platforms.",
  },
  {
    icon: Dumbbell,
    title: "Sports & Fitness",
    desc: "Staying physically and mentally sharp through sports and fitness routines — discipline on the field translates into discipline in code.",
  },
  {
    icon: Music,
    title: "Music",
    desc: "Music fuels focus and creativity. From background beats while coding to discovering new genres — it's a constant companion.",
  },
];

export const TOOLS = [
  "VS Code",
  "GitHub",
  "Git",
  "Postman",
  "Firebase Console",
  "Android Studio",
  "Google Earth Engine",
  "Vertex AI Studio",
  "MongoDB Compass",
  "AWS Console",
  "Figma",
  "Notion",
];
