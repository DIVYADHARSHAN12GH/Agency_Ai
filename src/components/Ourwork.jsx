import React from 'react'
import assets from '../assets/assets'

const projects = [
  {
    name: 'AI Marketing Platform',
    desc: 'AI-driven marketing automation solution.',
    logo: assets.airbnb_logo,
  },
  {
    name: 'Fintech Automation',
    desc: 'Secure AI workflows for financial services.',
    logo: assets.coinbase_logo,
  },
  {
    name: 'Enterprise SaaS Tool',
    desc: 'Scalable SaaS platform with AI integration.',
    logo: assets.microsoft_logo,
  },
  {
    name: 'E-Commerce Growth',
    desc: 'AI-powered customer engagement system.',
    logo: assets.rakuten_logo,
  },
]

const OurWork = () => {
  return (
    <section
      id="ourwork"
      className="bg-white dark:bg-black pt-28 pb-20"
    >
      <div className="max-w-7xl mx-auto px-6">

    
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Our Work
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Some of the impactful AI-driven solutions we’ve delivered.
          </p>
        </div>

    
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="border border-gray-200 dark:border-gray-800
                         rounded-2xl p-6 text-center
                         hover:shadow-lg transition"
            >
              <img
                src={project.logo}
                alt={project.name}
                className="h-12 mx-auto"
              />

              <h3 className="mt-5 text-lg font-semibold text-gray-900 dark:text-white">
                {project.name}
              </h3>

              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {project.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default OurWork
