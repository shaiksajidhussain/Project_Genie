import React from 'react'
import { ParticleCard } from './MagicBento'
import MagicBento from './MagicBento'

const WhatIsProjectGenie = () => {

  const cards = [
    {
      icon: "🌍",
      title: "Centralized Access",
      description: "Every software we build for you is accessed from this website. No local installation required – just log in and start using.",
      gradient: "from-blue-50 to-blue-100",
      darkGradient: "dark:from-blue-900/20 dark:to-blue-800/20",
      border: "border-blue-200 dark:border-blue-800/50"
    },
    {
      icon: "🔑",
      title: "Single Login",
      description: "You can manage multiple products with a single login. No need to remember different credentials for each tool.",
      gradient: "from-purple-50 to-purple-100",
      darkGradient: "dark:from-purple-900/20 dark:to-purple-800/20",
      border: "border-purple-200 dark:border-purple-800/50"
    },
    {
      icon: "👥",
      title: "Role-Based Access",
      description: "Admins, managers, and staff can see different dashboards based on their roles and permissions.",
      gradient: "from-green-50 to-green-100",
      darkGradient: "dark:from-green-900/20 dark:to-green-800/20",
      border: "border-green-200 dark:border-green-800/50"
    },
    {
      icon: "🚀",
      title: "Always Available",
      description: "Access your tools from any device, anywhere. 100% browser-based means no installation headaches.",
      gradient: "from-orange-50 to-orange-100",
      darkGradient: "dark:from-orange-900/20 dark:to-orange-800/20",
      border: "border-orange-200 dark:border-orange-800/50"
    }
  ]

  return (
    <section className="relative py-20 bg-white dark:bg-[#0A0A0A] transition-colors duration-300 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            What is Project Genie?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed text-center">
            Project Genie is a <span className="font-semibold text-blue-600 dark:text-blue-400">software company</span> and a <span className="font-semibold text-purple-600 dark:text-purple-400">unified platform</span>.
          </p>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-12 leading-relaxed text-center">
            We design, develop, and host custom web applications for businesses. Instead of giving you scattered links and separate deployments, we link all your tools under a single roof: your Project Genie account.
          </p>

          <MagicBento
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={12}
            glowColor="59, 130, 246"
          >
            {cards.map((card, index) => (
              <ParticleCard
                key={index}
                className="magic-bento-card magic-bento-card--border-glow"
                particleCount={12}
                glowColor="59, 130, 246"
                enableTilt={true}
                clickEffect={true}
                enableMagnetism={true}
                style={{
                  backgroundColor: 'transparent',
                  '--glow-color': '59, 130, 246'
                }}
              >
                <div className={`bg-gradient-to-br ${card.gradient} ${card.darkGradient} p-8 rounded-2xl border ${card.border} h-full flex flex-col justify-between relative z-10`}>
                  <div className="text-4xl mb-4">{card.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{card.title}</h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">{card.description}</p>
                  </div>
                </div>
              </ParticleCard>
            ))}
          </MagicBento>
        </div>
      </div>
    </section>
  )
}

export default WhatIsProjectGenie