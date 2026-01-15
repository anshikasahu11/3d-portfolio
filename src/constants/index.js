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
  tripguide,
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
    title: "React.js Developer",
    icon: reactjs,
    iconBg: "#383E56",
    
    points: [
      "Developed responsive, scalable, and reusable UI components in React.js, improving code maintainability and reducing development time.",
      "Integrated REST APIs and optimized state management with React hooks/Redux, enabling smooth data flow and dynamic updates.",
      "Improved application performance through lazy loading, memoization, and efficient rendering strategies, cutting load times significantly.",
      "Deployed full-stack applications on platforms like Vercel/Netlify, ensuring reliability, accessibility, and seamless user experience.",
    ],
  },
  {
    title: "Backend Developer",
    icon: backend,
    iconBg: "#E6DEDD",
    
    points: [
      "Designed and developed robust backend systems using Node.js/Express, ensuring efficient server-side logic and API functionality.",
      "Built and integrated RESTful APIs and managed databases (MongoDB/MySQL/PostgreSQL) for reliable data storage and retrieval.",
      "Implemented authentication, authorization, and role-based access control for secure applications.",
      "Optimized server performance, handled error management, and deployed backend services on platforms like AWS, Heroku, or DigitalOcean.",
    ],
  },
  {
    title: "Web Developer",
    icon: web,
    iconBg: "#383E56",
    
    points: [
      "Developed responsive and interactive web applications using HTML, CSS, JavaScript, and modern frameworks like React.js.",
      "Integrated REST APIs and managed application state with React hooks or Redux to ensure smooth data flow.",
      "Optimized website performance through efficient rendering, code splitting, and lazy loading, improving load times and user experience.",
      "Deployed web applications on platforms like Vercel, Netlify, or AWS, ensuring accessibility, reliability, and cross-browser compatibility.",
    ],
  },
  {
    title: "Full stack Developer",
    icon: creator,
    iconBg: "#E6DEDD",
    
    points: [
      "Developed full-stack web applications using React.js for the frontend and Node.js/Express for the backend, ensuring seamless functionality.",
      "Designed and integrated RESTful APIs and managed databases (MongoDB/MySQL/PostgreSQL) for efficient data handling.",
      "Implemented state management with Redux/Context API, authentication, and role-based access control for secure and dynamic apps.",
      "Deployed end-to-end applications on platforms like Vercel, Netlify, or AWS, ensuring scalability, performance, and cross-platform reliability.",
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
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };