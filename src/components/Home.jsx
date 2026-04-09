import React from 'react'
import assets from '../assets/assets'

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center
                 bg-white dark:bg-black
                 pt-28"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        
        <div>
          <h1 className="text-4xl md:text-5xl font-bold
                         text-gray-900 dark:text-white leading-tight">
            We Build <span className="text-blue-600">AI-Powered</span><br />
            Digital Solutions
          </h1>

          <p className="mt-6 text-gray-600 dark:text-gray-300 max-w-xl">
            We design intelligent AI agents, automation systems, and scalable
            digital products that help businesses grow faster and smarter.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#contactus"
              className="bg-blue-600 text-white px-6 py-3 rounded-full
                         hover:scale-105 transition"
            >
              Get Started
            </a>

            <a
              href="#ourwork"
              className="border border-gray-400 dark:border-gray-600
                         text-gray-800 dark:text-white
                         px-6 py-3 rounded-full
                         hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              View Our Work
            </a>
          </div>
        </div>

      
        <div className="flex justify-center">
          <img
            src={assets.hero_img} 
            alt="AI Illustration"
            className="w-full max-w-md"/>
        </div>

      </div>
    </section>
  )
}

export default Home
