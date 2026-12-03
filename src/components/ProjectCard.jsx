import React from 'react'

const ProjectCard = ({title, description, image, tech}) => {
  return (
    <div className="bg-dark-300 rounded-2xl overflow-hidden hover:translate-y-2 transition-transform duration-300 shadow-lg p-4 cursor-pointer">
      <img src={image} alt={title} className="w-full h-48 object-cover rounded-md mb-4" />
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-300 mb-4">{description}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {tech.map((item, index) => (
          <span key={index} className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
            {item}
          </span>
        ))}
      </div>

        <div className="flex gap-2 flex justify-center mt-4">
        <a href="#" className=" flex-1 text-center px-4 py-2 bg-purple rounded-lg 
        font-medium hover:bg-purple-700 transition-colors duration-300"
         >
          View Project
        </a>
        <a href="#" className="flex-1 text-center px-4 py-2 bg-gray-700 border border font-medium rounded-lg hover:bg-purple/20 transition-colors duration-300">
          Source Code
        </a>
        </div>

    </div>
  )
}

export default ProjectCard
