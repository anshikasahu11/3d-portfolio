import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  quickcart,
  medier,
  brainboard,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Full-Stack Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Web Designer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Backend Development",
    icon: backend,
    iconBg: "#E6DEDD",

    points: [
      "Built and deployed RESTful APIs with Node.js/Express at IBM, handling real production traffic.",
      "Designed MongoDB schemas and indexes to solve real problems — like preventing double-booking with a compound unique index.",
      "Implemented JWT authentication and role-based access control across multiple projects.",
      "Set up and maintained CI/CD pipelines at IBM, automating build and deployment steps.",
    ],
  },
  {
    title: "Frontend Development",
    icon: reactjs,
    iconBg: "#383E56",

    points: [
      "Built responsive React interfaces with role-based dashboards for patients, doctors, and admins in Prescripto.",
      "Built API-driven UIs in QuickCart, rendering product listings dynamically from backend data.",
      "Styled all projects with Tailwind CSS using a mobile-first approach for consistent responsiveness.",
      "Optimized rendering and data flow between frontend state and backend APIs.",
    ],
  },
  {
    title: "Full Stack Development",
    icon: creator,
    iconBg: "#E6DEDD",

    points: [
      "Owned projects end-to-end — schema design, API routes, frontend integration, and deployment.",
      "Solved real backend problems like concurrency-safe booking and server-side filtering for scale.",
      "Designed extensible backend structures to support future features like orders and payments.",
      "Practiced backend architecture decisions outside of coursework, across multiple self-driven projects.",
    ],
  },
  {
    title: "Web Development",
    icon: web,
    iconBg: "#383E56",

    points: [
      "Built and shipped full-stack web applications from scratch, from database to deployed UI.",
      "Deployed applications on Vercel and Render with environment-based configuration.",
      "Debugged production issues via structured testing, reducing recurring bugs at IBM.",
      "Implemented input validation and error-handling middleware to prevent failures before production.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "NSQF-aligned PLC Programming certified with hands-on experience in industrial automation and control systems.",
    name: "PLC",
    designation: "Certification",
    company: "NSQF",
    image: "https://raw.githubusercontent.com/anshikasahu11/Midier/main/national.png",
  },
  {
    testimonial:
      "IBM-certified in Web Development with hands-on experience in building responsive, functional web applications.",
    name: "Web Devlopment",
    designation: "Certification",
    company: "IBM",
    image: "https://raw.githubusercontent.com/anshikasahu11/Midier/main/imb.png",
  },
  {
    testimonial:
      "CII Industry Training Program certified by AICTE, focused on industry readiness and professional skill development.",
    name: "CII",
    designation: "Certifiction",
    company: "ACITE",
    image: "https://raw.githubusercontent.com/anshikasahu11/Midier/refs/heads/main/cii%20logo.jfif",
  },
];

const projects = [
  {
    name: "QuickCart",
    description:
      "Web-based platform that lets users browse products, manage carts, and complete secure checkouts, offering a fast and reliable online shopping experience.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: quickcart,
    source_code_link: "https://github.com/anshikasahu11/QuickCart",
  },
  {
    name: "Prescripto",
    description:
      "Web application that enables users to book doctor appointments, check doctor availability, and manage their visits with a simple and clear interface.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "express",
        color: "pink-text-gradient",
      },
    ],
    image: medier,
    source_code_link: "https://github.com/anshikasahu11/doc.appointment",
  },
  {
    name: "BrainBoard",
    description:
      "Real-time collaborative workspace where developer teams write documents together, manage tasks on a Kanban board, share code snippets, and see who is online and editing, with search, notifications and an AI assistant, all in one place.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "socketio",
        color: "green-text-gradient",
      },
      {
        name: "jwt",
        color: "pink-text-gradient",
      },
    ],
    image: brainboard,
    source_code_link: "https://github.com/anshikasahu11/BrainBoard-",
  },
];

export { services, technologies, experiences, testimonials, projects };
