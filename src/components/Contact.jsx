import React from "react";
import { motion } from "framer-motion";
import {
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  // Handle contact form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    const recipient = "shrutimagar2104@gmail.com";

    const mailtoLink =
      `mailto:${recipient}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(
        `Hello Shruti,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`,
      )}`;

    window.location.href = mailtoLink;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.2 }}
      id="contact"
      className="py-20 bg-dark-100"
    >
      <div className="container mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-4">
          Get in <span className="text-purple-500">Touch</span>
        </h2>

        <p className="text-center text-gray-300 max-w-2xl mx-auto mb-16">
          Have a question or want to work together? Fill out the form below and
          I'll get back to you as soon as possible.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="bg-dark-300 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-white mb-6">
              Send Me a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">
                  Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full bg-dark-100 border border-dark-400 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2">
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full bg-dark-100 border border-dark-400 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-gray-300 mb-2">
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Enter subject"
                  required
                  className="w-full bg-dark-100 border border-dark-400 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2">
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  required
                  className="w-full bg-dark-100 border border-dark-400 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition duration-300"
              >
                Send Message
                <FaPaperPlane />
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col justify-center bg-dark-300 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-white mb-6">
              Let's Connect
            </h3>

            <p className="text-gray-400 leading-relaxed mb-6">
              I am a Java Full Stack Developer passionate about building web
              applications and learning new technologies. Feel free to contact
              me for job opportunities and collaborations.
            </p>

            {/* Email */}
            <div className="mb-5">
              <h4 className="text-purple-400 font-semibold mb-2">Email</h4>

              <a
                href="mailto:shrutimagar2104@gmail.com"
                className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition"
              >
                <FaEnvelope />
                shrutimagar2104@gmail.com
              </a>
            </div>

            {/* Location */}
            <div className="mb-6">
              <h4 className="text-purple-400 font-semibold mb-2">Location</h4>

              <p className="flex items-center gap-2 text-gray-300">
                <FaMapMarkerAlt />
                Pune, Maharashtra, India
              </p>
            </div>

            {/* Social Media Links */}
            <div>
              <h4 className="text-purple-400 font-semibold mb-4">
                Connect With Me
              </h4>

              <div className="flex gap-5">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/shruti-magar-528064374/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="bg-dark-100 p-4 rounded-xl text-purple-400 hover:bg-purple-600 hover:text-white hover:-translate-y-2 transition duration-300"
                >
                  <FaLinkedin size={25} />
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/shrutim21"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub"
                  className="bg-dark-100 p-4 rounded-xl text-purple-400 hover:bg-purple-600 hover:text-white hover:-translate-y-2 transition duration-300"
                >
                  <FaGithub size={25} />
                </a>

                {/* Twitter / X */}
                <a
                  href="https://x.com/shrutim21"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter Profile"
                  title="Twitter"
                  className="bg-dark-100 p-4 rounded-xl text-purple-400 hover:bg-purple-600 hover:text-white hover:-translate-y-2 transition duration-300"
                >
                  <FaTwitter size={25} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
