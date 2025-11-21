import React from 'react'

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "We Build",
      description: "We understand your requirements and build a custom software tool for your business using modern technology.",
      icon: "🛠️",
      color: "blue",
      borderColor: "#3B82F6"
    },
    {
      number: "02",
      title: "We Host on Project Genie",
      description: "Once ready, your project is deployed and linked to your Project Genie account. No extra setup on your side.",
      icon: "☁️",
      color: "purple",
      borderColor: "#8B5CF6"
    },
    {
      number: "03",
      title: "You Log In & Use",
      description: "Your team logs into this website, selects the project, and starts using it from any device.",
      icon: "🚀",
      color: "green",
      borderColor: "#10B981"
    },
    {
      number: "04",
      title: "Updates & Support",
      description: "We maintain, update, and improve your tools without downtime. You always get the latest version.",
      icon: "🔄",
      color: "orange",
      borderColor: "#F59E0B"
    }
  ]

  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    green: "from-green-500 to-green-600",
    orange: "from-orange-500 to-orange-600"
  }

  const bgColorClasses = {
    blue: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800/50",
    purple: "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800/50",
    green: "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800/50",
    orange: "bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800/50"
  }

  return (
    <section id="how-it-works" className="py-20 bg-white dark:bg-[#0A0A0A] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            How It Works
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A simple, streamlined process from concept to deployment
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                <div 
                  className={`${bgColorClasses[step.color]} p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 h-full relative overflow-hidden border-2`}
                  style={{ 
                    borderColor: 'transparent',
                    '--border-color': step.borderColor
                  }}
                >
                  {/* Simple border glow on hover */}
                  <div 
                    className="absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ borderColor: step.borderColor, boxShadow: `0 0 15px ${step.borderColor}50` }}
                  />
                  {/* Step Number */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${colorClasses[step.color]} text-white text-2xl font-bold mb-4 shadow-lg`}>
                    {step.number}
                  </div>
                  
                  {/* Icon */}
                  <div className="text-5xl mb-4">{step.icon}</div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    Step {index + 1} – {step.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow for mobile/tablet */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <div className={`w-0.5 h-8 bg-gradient-to-b ${colorClasses[step.color]}`}></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks