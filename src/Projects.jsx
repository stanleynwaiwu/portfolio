// src/Projects.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import projectsData from "./projectsData";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white text-gray-800 py-20 px-6 md:px-20 max-w-6xl mx-auto"
    >
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 border-b-4 border-teal-400 inline-block pb-2"
      >
        My Projects
      </motion.h2>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
        {projectsData.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -5 }}
            className="bg-gray-50 border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 p-5 flex flex-col justify-between"
          >
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.title}
              className="rounded-xl mb-4 w-full h-40 object-cover hover:scale-105 transition-transform duration-300"
            />

            {/* Project Title */}
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {project.title}
            </h3>

            {/* Project Description */}
            <p className="text-gray-600 text-sm mb-5 line-clamp-3">
              {project.description}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 mt-auto">
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition text-sm font-medium"
              >
                🔗 Live Demo
              </a>
              <a
                href={project.codeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 border border-teal-500 text-teal-600 rounded-lg hover:bg-teal-50 transition text-sm font-medium"
              >
                💻 View Code
              </a>

              <button
                onClick={() => setSelectedProject(project)}
                className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition text-sm font-medium"
              >
                📖 View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* MODAL SECTION */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)} // close if click outside
          >
            <motion.div
              className="bg-white rounded-2xl shadow-xl p-6 max-w-lg w-full relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()} // prevent background click
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-lg"
              >
                ✖
              </button>

              {/* Modal Content */}
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="rounded-xl mb-4 w-full h-48 object-cover"
              />

              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                {selectedProject.title}
              </h3>
              <p className="text-sm text-teal-600 mb-3">
                {selectedProject.category}
              </p>
              <p className="text-gray-700 mb-5">
                {selectedProject.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-5">
                {selectedProject.techStack.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-xs bg-gray-100 border border-gray-300 rounded-full text-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <a
                  href={selectedProject.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition text-sm font-medium"
                >
                  🔗 Live Demo
                </a>
                <a
                  href={selectedProject.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-teal-500 text-teal-600 rounded-lg hover:bg-teal-50 transition text-sm font-medium"
                >
                  💻 View Code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
