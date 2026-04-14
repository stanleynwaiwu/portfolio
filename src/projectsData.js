// src/projectsData.js
import project1 from "./assets/inmatch1.JPG";
import project4 from "./assets/holy-family.png";

const projectsData = [
  {
    id: 1,
    title: "Live Sports Update Website",
    category: "Fullstack Web App",
    description:
      "A dynamic sports platform that delivers real-time match updates, detailed statistics, and admin management features — built with Node.js, Express, MongoDB, and React.",
    image: project1,
    demoLink: "https://www.inmatch.com.ng/",
    codeLink: "#",
    techStack: ["HTML", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Socket.io"],
  },
  {
    id: 2,
    title: "Holy family college",
    category: "Frontend App",
    description:
      "A functional Academic website",
    image: project4,
    demoLink: "https://hofaco.sch.ng/",
    codeLink: "#",
    techStack: ["React", "TailwindCSS", "LocalStorage"],
  },
 

];

export default projectsData;
