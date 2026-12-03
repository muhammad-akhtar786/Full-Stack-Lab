const profiles = [
  {
    id: 1,
    name: "Ali Raza",
    role: "Front-End Developer",
    level: 85,
    isAvailable: true,
    skills: ["React", "CSS", "JavaScript", "Vite"],
    email: "ali.raza@example.com",
  },
  {
    id: 2,
    name: "Sara Khan",
    role: "Full-Stack Developer",
    level: 92,
    isAvailable: true,
    skills: ["React", "Node.js", "PostgreSQL", "TypeScript"],
    email: "sara.khan@example.com",
  },
  {
    id: 3,
    name: "Usman Tariq",
    role: "Back-End Developer",
    level: 74,
    isAvailable: false,
    skills: ["NestJS", "PostgreSQL", "Docker"],
    email: "usman.tariq@example.com",
  },
  {
    id: 4,
    name: "Ayesha Malik",
    role: "UI/UX Engineer",
    level: 78,
    isAvailable: true,
    // Intentionally omitting skills to demonstrate the default [] prop
    email: "ayesha.malik@example.com",
  },
  {
    id: 5,
    name: "Bilal Ahmed",
    role: "Junior Web Developer",
    level: 60,
    skills: ["HTML", "CSS", "JavaScript"],
    email: "bilal.ahmed@example.com",
  },
];

export default profiles;
