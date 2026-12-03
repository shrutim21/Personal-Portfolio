import React from "react";
import { motion } from "framer-motion";

// 1. Declare the projects array
const projects = [
  {
    title: "Employee Management System",
    description:
      "A full-stack application to manage employee records with CRUD operations using React, Spring Boot, and MySQL.",
    tech: ["React", "Spring Boot", "MySQL"],
    github: "#",
  },
  {
    title: "Myntra Clone",
    description:
      "An e-commerce application with product listings, shopping cart, and a responsive user interface.",
    tech: ["React", "JavaScript", "CSS"],
    github: "#",
  },
  {
    title: "Java ATM Application",
    description:
      "A console-based banking application with deposit, withdrawal, balance inquiry, and PIN verification.",
    tech: ["Core Java", "OOP", "MySQL"],
    github: "#",
  },
];

const Projects = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="projects"
      className="py-20 bg-dark-100"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          My <span className="text-purple">Projects</span>
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Here are some of the projects I've worked on
        </p>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="bg-dark-300 rounded-2xl p-6 hover:shadow-lg transition duration-300 cursor-pointer"
            >
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>

              <p className="text-gray-400 mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((technology, techIndex) => (
                  <span
                    key={techIndex}
                    className="bg-dark-100 text-purple-400 px-3 py-1 rounded-full text-sm"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300"
              >
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;
