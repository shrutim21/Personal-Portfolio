import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaCode, FaBriefcase } from "react-icons/fa";
// import MyProfile from "../assets/MyProfile.jpeg";

// About section information
const aboutInfo = [
  {
    icon: FaGraduationCap,
    title: "Education ",
    description:
      "B.Tech in Computer Engineering (2024) From VDF Group of Institutions, Latur",
  },

  {
    icon: FaGraduationCap,
    title: "Education",
    description:
      "Diploma in Computer Engineering From VDF School of Polytechnic, Latur",
  },
  {
    icon: FaBriefcase,
    title: "Internship",
    description: "Puneri Pattern Pvt. Ltd.,Pune in (May 2026)",
  },
  {
    icon: FaCode,
    title: "Technical Skills",
    description:
      "HTML,CSS,JavaScript,ReactJS,    Java,Spring Boot,Hibernate,SQL",
  },
];

const About = () => {
  return (
    <motion.section
      id="about"
      className="py-20 bg-dark-200 text-white"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          About <span className="text-purple">Me</span>
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12 leading-7">
          Get to know more about me and my journey as a Full Stack Java
          Developer.
        </p>

        {/* Image Section Removed */}
        {/* 
        <motion.div>
          <img
            src={MyProfile}
            alt="Shruti Profile"
            className="w-full h-full object-cover rounded-2xl"
          />
        </motion.div>
        */}

        {/* About Content */}
        <motion.div
          className="w-full max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="rounded-2xl p-2 md:p-6">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center md:text-left">
              My <span className="text-purple">Journey</span>
            </h3>

            <p className="text-gray-300 text-base md:text-lg leading-8 text-left md:text-justify tracking-wide">
              My journey in the world of technology began with a passion for
              programming and problem-solving. I completed my Diploma in
              Computer Engineering and later earned my Bachelor of Engineering
              in Computer Engineering in 2024. During my academic journey, I
              developed a strong foundation in programming, web development, and
              software technologies.
              <br />
              <br />
              I also gained practical industry experience through an internship
              at Puneri Pattern Pvt. Ltd., Pune, where I enhanced my technical
              knowledge and learned how real-world projects are developed.
              <br />
              <br />I enjoy exploring new technologies, building creative web
              applications, and continuously improving my skills. With knowledge
              of Java, Spring Boot, Hibernate, SQL, HTML, CSS, JavaScript, and
              ReactJS, I am working towards becoming a skilled Full Stack
              Developer.
            </p>

            {/* Information Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
              {aboutInfo.map((data, index) => {
                const Icon = data.icon;

                return (
                  <motion.div
                    key={index}
                    className="bg-dark-300 rounded-2xl p-6 border border-white/5 transition-all duration-300 hover:-translate-y-2 hover:border-purple/50"
                    whileHover={{ scale: 1.03 }}
                  >
                    <div className="text-purple text-4xl mb-4">
                      <Icon />
                    </div>

                    <h4 className="text-lg font-semibold mb-3">{data.title}</h4>

                    <p className="text-gray-400 leading-7 text-sm md:text-base">
                      {data.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
