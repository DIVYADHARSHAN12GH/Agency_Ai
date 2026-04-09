import React from 'react'
import assets from '../assets/assets'

const services = [
  {
    title: 'AI Agent Development',
    desc: 'Custom AI agents for customer support, sales automation, and internal operations.',
    icon: assets.marketing_icon,
  },
  {
    title: 'Automation Solutions',
    desc: 'Streamline workflows and reduce manual effort using intelligent automation.',
    icon: assets.ads_icon,
  },
  {
    title: 'Web & App Development',
    desc: 'High-performance, scalable web and mobile applications using modern tech stacks.',
    icon: assets.microsoft_logo,
  },
  {
    title: 'AI Integration',
    desc: 'Seamless AI integration into existing products and enterprise systems.',
    icon: assets.coinbase_logo,
  },
]

const Services = () => {
  return (
    <section
      id="services"
      className="bg-gray-50 dark:bg-black pt-28 pb-20"
    >
      <div className="max-w-7xl mx-auto px-6">

      
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Our Services
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            We provide end-to-end AI and digital solutions designed to
            help businesses scale efficiently.
          </p>
        </div>

        
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-2xl p-6
                         border border-gray-200 dark:border-gray-800
                         hover:shadow-lg transition"
            >
              <div className="w-12 h-12 flex items-center justify-center
                              rounded-full bg-blue-100 dark:bg-blue-900">
                <img src={service.icon} alt="" className="w-6" />
              </div>

              <h3 className="mt-6 text-lg font-semibold text-gray-900 dark:text-white">
                {service.title}
              </h3>

              <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Services
