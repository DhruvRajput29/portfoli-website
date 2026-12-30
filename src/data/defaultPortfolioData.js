import initialProjects from "./Projects";
import initialUpcomingProjects from "./UpcomingProjects";

export const DEFAULT_PORTFOLIO_DATA = {
  projects: initialProjects.map((project) => ({
    ...project,
    isLive: project.isLive !== undefined ? project.isLive : true,
  })),

  upcomingProjects: initialUpcomingProjects.map((project) => ({
    ...project,
    status: project.status || "In Progress",
  })),

  skills: [
    { id: "html", name: "HTML", iconKey: "html" },
    { id: "css", name: "CSS", iconKey: "css" },
    { id: "javascript", name: "JavaScript", iconKey: "javascript" },
    { id: "react", name: "React", iconKey: "react" },
    { id: "nodejs", name: "Node.js", iconKey: "nodejs" },
    { id: "php", name: "PHP", iconKey: "php" },
    { id: "mysql", name: "MySQL", iconKey: "mysql" },
    { id: "git", name: "Git", iconKey: "git" },
    { id: "github", name: "GitHub", iconKey: "github" },
  ],

  about: {
    intro:
      "I am a BCA student passionate about creating responsive and modern web applications. I enjoy turning ideas into real-world projects using React, Node.js, PHP, and MySQL.",
    education:
      "Bachelor of Computer Applications (BCA)\nSutex College of Computer Application & Science",
    techSkills: [
      "React",
      "Node.js",
      "PHP",
      "JavaScript",
      "MySQL",
      "Git",
      "GitHub",
    ],
    goal:
      "Building high-quality projects, improving problem-solving skills, and securing a Full Stack Developer internship.",
    location: "📍 Surat, Gujarat, India",
  },

  resume: {
    url: "",
    description:
      "Interested in my work? View or download my latest resume to learn more about my education, technical skills, and projects.",
  },

  contact: {
    subtitle:
      "Feel free to connect with me through any of the platforms below.",
    items: [
      {
        id: "email",
        name: "dhruvrajput412@gmail.com",
        link: "https://mail.google.com/mail/?view=cm&fs=1&to=dhruvrajput412@gmail.com",
        type: "email",
      },
      {
        id: "github",
        name: "GitHub",
        link: "https://github.com/DhruvRajput29",
        type: "github",
      },
      {
        id: "linkedin",
        name: "LinkedIn",
        link: "https://www.linkedin.com/in/dhruv-rajput-29feb2006/",
        type: "linkedin",
      },
      {
        id: "whatsapp",
        name: "WhatsApp",
        link: "https://wa.me/918347155743",
        type: "whatsapp",
      },
    ],
  },
};
