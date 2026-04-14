// src/About.jsx
import { motion } from "framer-motion";
import stanleyPic from "./assets/stan2.jpg";

export default function About() {
  return (
    <motion.section
      id="about"
      className="bg-gray-50 text-gray-800 py-20 px-6 md:px-20 max-w-6xl mx-auto"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      {/* SECTION HEADER */}
      <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b-4 border-teal-400 inline-block pb-2">
        About Me
      </h2>

      {/* FLEX LAYOUT */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
        
        {/* IMAGE SIDE (OPTIONAL) */}
        <motion.img
          src={stanleyPic}
          alt="Stanley Nwaiwu"
          className="w-48 h-48 object-cover rounded-2xl shadow-md border border-gray-200"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
        />

        {/* TEXT SIDE */}
        <div className="flex-1 text-lg leading-relaxed">
          <p className="mb-4">
            Hello there! I'm <span className="font-semibold text-gray-900">Stanley Nwaiwu</span>, 
           a results-driven Software Engineer specializing in building intuitive, user-centered web applications across the full stack. I work primarily with JavaScript technologies, including React, Node.js, Express, and PostgreSQL, with a strong focus on delivering seamless and responsive user experiences.
          </p>

          <p className="mb-4">
           I have a growing strength in
            <span className="text-teal-500 font-medium"> UI/UX design principles </span> 
               where I translate user needs into clean, functional, and visually consistent interfaces. My approach combines engineering precision with thoughtful design decisions, ensuring that applications are not only functional but also engaging and easy to use across devices.
          </p>

          <p>
            Trained in <span className="text-teal-500 font-medium">Scrum fundamentals</span> and 
            <span className="text-teal-500 font-medium"> Agile methodologies</span>, 
            I thrive in collaborative environments and am passionate about 
            leveraging technology to create meaningful impact.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4 mt-8">
             <a
    href="/pdf.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition"
  >
    📄 View Resume
  </a>
  <a
    href="/pdf.pdf"
    download
    className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
  >
    ⬇️ Download
  </a>
            <a
              href="#contact"
              className="bg-gray-800 hover:bg-gray-900 text-white font-medium px-6 py-2 rounded-lg transition-all duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
