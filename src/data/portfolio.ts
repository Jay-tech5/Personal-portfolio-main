/**
 * All visible portfolio copy lives in this file.
 * Change personal details, links, experience, projects, and skills here.
 * UI components only render this data.
 *
 * Before you publish, replace the placeholder email, GitHub, and LinkedIn URLs
 * with your real ones. Company logos in Experience can also be uploaded on the page.
 * Drop in a profile photo by setting `avatar` to "/avatar.jpg"
 * and adding that file to the public folder.
 * Set `live` on a project when a demo URL exists.
 * Set `stars` on a repository when you want the count shown.
 * Point `resumeUrl` at a PDF in public/ if you would rather download a file
 * than open the on-site resume.
 */

export interface ProfileLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "email" | "resume";
}

export interface ExperienceItem {
  id: string;
  company: string;
  title: string;
  duration: string;
  location: string;
  employmentType: string;
  current?: boolean;
  highlight?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Repository {
  name: string;
  description: string;
  language: string;
  url: string;
  stars?: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  github: string;
  live?: string;
  image?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Portfolio {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  banner: string;
  resumeUrl: string;
  socials: {
    github: string;
    linkedin: string;
    email: string;
  };
  highlights: string[];
  experience: ExperienceItem[];
  openSource: Repository[];
  projects: Project[];
  skills: SkillGroup[];
}

export const portfolio: Portfolio = {
  name: "Jay Dixit",
  role: "Full Stack Developer",
  bio: "I build full-stack web apps with React, Django, and Flask — REST APIs, real-time features, and responsive interfaces backed by MySQL and MongoDB.",
  avatar: "",
  banner: "/intro-bg.png",
  resumeUrl: "#resume",
  socials: {
    github: "",
    linkedin: "",
    email: "",
  },
  highlights: [
    "React.js",
    "JavaScript (ES6+)",
    "Python",
    "Django",
    "Flask",
    "MongoDB",
    "MySQL",
    "Git",
  ],
  experience: [
    {
      id: "deloitte",
      company: "Deloitte",
      title: "Data Analyst",
      employmentType: "Full-time",
      duration: "Present",
      location: "India",
      current: true,
      highlight: "Data Analysis and Business Insights",
      description:
        "Working as a Data Analyst at Deloitte, transforming raw data into clear reports, dashboards, and actionable business insights.",
      responsibilities: [
        "Analyzing data and identifying trends, patterns, and performance insights.",
        "Building reports and dashboards to support data-driven decisions.",
      ],
      technologies: ["Data Analysis", "SQL", "Python", "Power BI", "Excel"],
    },
    {
      id: "oasis-infobyte",
      company: "Oasis Infobyte",
      title: "Data Analyst",
      employmentType: "Internship",
      duration: "Jun 2025 – Jul 2025 · 2 mos",
      location: "India · Remote",
      highlight: "Sales Data Analysis Dashboard",
      description:
        "Developed an interactive sales dashboard using Power BI and Microsoft Excel to analyze sales.",
      responsibilities: [],
      technologies: ["SQL", "Python"],
    },
  ],
  openSource: [
    {
      name: "ecommerce-web-app",
      description:
        "React and Django storefront with Stripe checkout, REST APIs, and MySQL.",
      language: "Python",
      url: "",
    },
    {
      name: "realtime-chat",
      description:
        "One-to-one and group chat with Flask, Socket.IO, and MongoDB.",
      language: "Python",
      url: "",
    },
    {
      name: "task-management",
      description:
        "Priority-based tasks with server-side validation, caching, and a Flask API.",
      language: "Python",
      url: "",
    },
    {
      name: "job-portal",
      description:
        "Job posting, search, and application tracking with the Django ORM and pagination.",
      language: "Python",
      url: "",
    },
  ],
  projects: [
    {
      id: "ecommerce",
      name: "E-Commerce Web Application",
      description:
        "Full-stack store with React and Django, REST APIs, and Stripe payments. MySQL queries were tuned for faster product and order pages, with a responsive frontend and a modular architecture.",
      technologies: ["React.js", "Django", "MySQL", "Stripe"],
      github: "",
    },
    {
      id: "chat",
      name: "Real-Time Chat Application",
      description:
        "One-to-one and group chat with a React interface. The Flask backend uses Socket.IO for live messages, and MongoDB stores conversation history behind a responsive chat layout.",
      technologies: ["React.js", "Flask", "Socket.IO", "MongoDB"],
      github: "",
    },
    {
      id: "tasks",
      name: "Task Management Application",
      description:
        "Task management with multiple priority levels, MongoDB for persistence, server-side validation, and caching. The React UI stays usable on small screens and desktop.",
      technologies: ["React.js", "Flask", "MongoDB"],
      github: "",
    },
    {
      id: "jobs",
      name: "Job Portal Web Application",
      description:
        "Job posting, search, and application tracking with React and Django. Django ORM queries and pagination drive the listings, with form validation on a responsive UI.",
      technologies: ["React.js", "Django", "MySQL"],
      github: "",
    },
  ],
  skills: [
    {
      category: "Frontend",
      items: [
        "React.js",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Responsive Design",
      ],
    },
    {
      category: "Backend",
      items: ["Python", "Django", "Flask"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "MySQL"],
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "Postman", "VS Code"],
    },
  ],
};

export function profileLinks(data: Portfolio = portfolio): ProfileLink[] {
  const links: ProfileLink[] = [];
  if (data.socials.github) {
    links.push({ label: "GitHub", href: data.socials.github, icon: "github" });
  }
  if (data.socials.linkedin) {
    links.push({ label: "LinkedIn", href: data.socials.linkedin, icon: "linkedin" });
  }
  if (data.socials.email) {
    links.push({ label: "Email", href: `mailto:${data.socials.email}`, icon: "email" });
  }
  if (data.resumeUrl) {
    links.push({ label: "Resume", href: data.resumeUrl, icon: "resume" });
  }
  return links;
}
