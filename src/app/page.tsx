import React from 'react'

const page = () => {
  return (
    <div> <div className="flex items-center justify-between min-h-screen p-10 bg-gray-100">
  
  <div className="w-1/4">
    <img src="ai.jpg" alt="Left Project Image" className="rounded-lg shadow-lg w-full h-auto"/>
  </div>

  <div className="w-1/2 text-center text-green-500 px-5">
    <h1 className="text-2xl font-bold ">PAIB Tech</h1>
    <p>The project is built using the Next.js framework with Tailwind CSS for a modern and responsive user interface.
      It focuses on performance and clean structure. As a new AI developer, this project helped me strengthen my fronted development skills.It reflects my passion for learning and building real-world web applications.
      Fakhra Sultan AI automation Developer
       "</p>
  </div>

  <div className="w-1/4">
    <img src="fakhra.jpg" alt="Right Project Image" className="rounded-lg shadow-lg w-full h-auto"/>
  </div>

</div>
      
    </div>
  )
}

export default page
