import { GITHUB_USERNAME } from "./github";

export const projects = [
  {
    id: 1,
    title: "Online Exam Registration System",
    description:
      "A comprehensive web-based system that allows students to register for examinations online. Features include student authentication, exam scheduling, registration management, and admin dashboard for managing exam slots.",
    image: "/images/project-exam.jpg",
    technologies: ["HTML", "CSS", "JavaScript", "React", "MongoDB"],
    features: [
      "Student registration & login",
      "Exam schedule browsing",
      "Online exam registration",
      "Admin dashboard",
      "Email notifications",
    ],
    github: `https://github.com/${GITHUB_USERNAME}/exam-registration`,
    liveDemo: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Image Metadata Classification",
    description:
      "A Python-based project that extracts image metadata (EXIF data) and intelligently organizes images according to device information, geographical coordinates (longitude/latitude), and capture date.",
    image: "/images/project-metadata.jpg",
    technologies: ["Python", "Pillow", "ExifRead", "Geopy"],
    features: [
      "EXIF metadata extraction",
      "GPS coordinate parsing",
      "Device-based classification",
      "Location-based organization",
      "Batch processing support",
    ],
    github: `https://github.com/${GITHUB_USERNAME}/image-metadata-classifier`,
    liveDemo: "",
    featured: true,
  },
  {
    id: 3,
    title: "Personal Portfolio Website",
    description:
      "A modern, responsive portfolio website built with React and Tailwind CSS. Features dark/light mode, smooth animations, and a clean design that showcases projects, skills, and experience.",
    image: "/images/project-portfolio.jpg",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    features: [
      "Responsive design",
      "Dark/Light mode",
      "Smooth animations",
      "Contact form",
      "SEO optimized",
    ],
    github: `https://github.com/${GITHUB_USERNAME}/My-Portfolio`,
    liveDemo: "#",
    featured: true,
  },
  {
    id: 4,
    title: "Weather Dashboard App",
    description:
      "A weather dashboard application that provides real-time weather information, forecasts, and weather alerts for any location worldwide using a weather API.",
    image: "/images/project-weather.jpg",
    technologies: ["HTML", "CSS", "JavaScript", "REST API"],
    features: [
      "Real-time weather data",
      "5-day forecast",
      "Location search",
      "Weather alerts",
      "Responsive UI",
    ],
    github: `https://github.com/${GITHUB_USERNAME}/weather-dashboard`,
    liveDemo: "#",
    featured: false,
  },
  {
    id: 5,
    title: "To-Do Task Manager",
    description:
      "A fast, responsive mobile task management application built with Flutter and Dart. Helps users track, organize, and complete daily tasks with a streamlined UI.",
    image: "/images/project-todo.jpg",
    technologies: ["Flutter", "Dart", "Mobile", "State Management"],
    features: [
      "Task creation & deletion",
      "Interactive completion status",
      "Smooth mobile animations",
      "Persistent task storage",
    ],
    github: `https://github.com/${GITHUB_USERNAME}/To_Do`,
    liveDemo: "",
    featured: true,
  },
  {
    id: 6,
    title: "LeetCode & Competitive Programming",
    description:
      "A comprehensive repository of algorithmic problem solutions in Java and Python, focusing on optimal time and space complexity across diverse data structures.",
    image: "/images/project-dsa.jpg",
    technologies: ["Java", "Data Structures", "Algorithms", "Competitive Programming"],
    features: [
      "Extensive LeetCode solutions",
      "Time & space complexity analysis",
      "Arrays, Trees, Graphs, Dynamic Programming",
      "Interview prep algorithms",
    ],
    github: `https://github.com/${GITHUB_USERNAME}/Leetcode_Compeitive_Programing-`,
    liveDemo: "",
    featured: true,
  },
];
