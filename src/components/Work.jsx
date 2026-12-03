import React from "react";
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaCode,
} from "react-icons/fa";

const workData = [
  {
    title: "Java Full Stack Developer Intern",
    company: "Puneri Pattern Pvt. Ltd.",
    location: "Magarpatta City IT Park, Pune",
    duration: "May 2026",
    description:
      "Completed an internship in Java Full Stack Development, gaining practical experience in frontend development, backend development, database management, and REST API integration.",
    responsibilities: [
      "Developed web application features using Java and Spring Boot.",
      "Created REST APIs for frontend and backend communication.",
      "Built responsive user interfaces using React.js, HTML, CSS, and JavaScript.",
      "Worked with MySQL and Hibernate for database operations.",
      "Practiced debugging, testing, and resolving application errors.",
    ],
    projects: [
      "Developed CRUD functionality for managing application records.",
      "Integrated React components with backend REST APIs.",
      "Implemented database operations using Hibernate and MySQL.",
    ],
    skills: [
      "Core Java",
      "Spring Boot",
      "Hibernate",
      "React.js",
      "JavaScript",
      "MySQL",
      "REST APIs",
      "HTML",
      "CSS",
    ],
  },
];

const Work = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.2 }}
      id="experience"
      className="py-20 bg-dark-100"
    >
      <div className="container mx-auto px-6">
        {/* Section heading */}
        <h2 className="text-3xl font-bold text-center mb-4">
          My <span className="text-purple-500">Work Experience</span>
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          My professional journey and technical experience
        </p>

        {/* Single horizontal experience card */}
        {workData.map((data, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto bg-dark-300 rounded-2xl
            border border-purple-500/20 shadow-lg
            hover:shadow-purple-500/10 transition duration-300"
          >
            {/* Company and internship details */}
            <div className="p-6 md:p-8 border-b border-purple-500/20">
              <div
                className="flex flex-col md:flex-row md:items-center
              md:justify-between gap-5"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-purple-500/10 p-4 rounded-xl">
                    <FaBriefcase className="text-purple-400 text-2xl" />
                  </div>

                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white">
                      {data.title}
                    </h3>

                    <p className="text-purple-400 font-medium mt-1">
                      {data.company}
                    </p>

                    <p className="text-gray-400 text-sm mt-2">Internship</p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 text-gray-400 text-sm">
                  <span className="flex items-center gap-2">
                    <FaCalendarAlt className="text-purple-400" />
                    {data.duration}
                  </span>

                  <span className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-purple-400" />
                    {data.location}
                  </span>
                </div>
              </div>

              <p className="text-gray-400 leading-relaxed mt-6">
                {data.description}
              </p>
            </div>

            {/* Details in two columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8">
              {/* Responsibilities */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">
                  Responsibilities
                </h4>

                <ul className="space-y-3">
                  {data.responsibilities.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-gray-400 text-sm"
                    >
                      <span className="text-purple-400">▹</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Project experience */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <FaCode className="text-purple-400" />
                  Project Experience
                </h4>

                <ul className="space-y-3">
                  {data.projects.map((project, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-gray-400 text-sm"
                    >
                      <span className="text-purple-400">▹</span>
                      {project}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Technical skills */}
            <div className="px-6 md:px-8 pb-8">
              <h4 className="text-lg font-semibold text-white mb-4">
                Technical Skills
              </h4>

              <div className="flex flex-wrap gap-3">
                {data.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-dark-100 text-purple-400
                    px-4 py-2 rounded-full text-sm
                    border border-purple-500/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Work;
