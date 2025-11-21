import React, { useEffect, useRef, useState } from 'react'

const Statistics = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)
  const [counts, setCounts] = useState({
    projects: 0,
    clients: 0,
    uptime: 0,
    support: 0
  })

  const stats = [
    {
      number: 50,
      suffix: '+',
      label: "Active Projects",
      description: "Custom software solutions running on our platform",
      icon: "🚀",
      color: "blue"
    },
    {
      number: 100,
      suffix: '+',
      label: "Happy Clients",
      description: "Organizations trusting Project Genie for their software needs",
      icon: "👥",
      color: "purple"
    },
    {
      number: 99.9,
      suffix: '%',
      label: "Uptime",
      description: "Reliable infrastructure ensuring your tools are always available",
      icon: "⚡",
      color: "green"
    },
    {
      number: 24,
      suffix: '/7',
      label: "Support",
      description: "Round-the-clock assistance for all your technical needs",
      icon: "💬",
      color: "orange"
    }
  ]

  useEffect(() => {
    const currentSection = sectionRef.current
    if (!currentSection) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.2 }
    )

    observer.observe(currentSection)

    return () => {
      observer.unobserve(currentSection)
    }
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const statsData = [
      { number: 50, suffix: '+', key: 'projects' },
      { number: 100, suffix: '+', key: 'clients' },
      { number: 99.9, suffix: '%', key: 'uptime' },
      { number: 24, suffix: '/7', key: 'support' }
    ]

    const animateCount = (target, key, duration = 2000, isDecimal = false) => {
      const start = 0
      const steps = duration / 16
      const increment = target / steps
      let current = start
      let step = 0

      const timer = setInterval(() => {
        step++
        current += increment
        
        if (step >= steps || current >= target) {
          current = target
          clearInterval(timer)
        }
        
        setCounts(prev => ({
          ...prev,
          [key]: isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current)
        }))
      }, 16)
    }

    // Animate each stat with delays
    const delays = { projects: 0, clients: 200, uptime: 400, support: 600 }
    
    statsData.forEach((stat) => {
      const key = stat.key
      setTimeout(() => {
        animateCount(stat.number, key, 2000, stat.suffix === '%')
      }, delays[key])
    })
  }, [isVisible])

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
    <section 
      id="statistics" 
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-gray-50 to-white dark:bg-[#0A0A0A] dark:from-[#0A0A0A] dark:to-[#0A0A0A] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Trusted by Growing Businesses
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Numbers that speak for themselves – see why organizations choose Project Genie
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const key = ['projects', 'clients', 'uptime', 'support'][index]
            const displayValue = stat.suffix === '%' 
              ? counts[key].toFixed(1) 
              : counts[key]
            
            return (
              <div
                key={index}
                className={`${bgColorClasses[stat.color]} p-8 rounded-2xl border-2 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 text-center group relative overflow-hidden`}
              >
                {/* Animated border glow effect on hover */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${stat.color === 'blue' ? '#3B82F6' : stat.color === 'purple' ? '#8B5CF6' : stat.color === 'green' ? '#10B981' : '#F59E0B'}40, transparent)`,
                    animation: 'borderGlow 3s ease-in-out infinite',
                    border: `2px solid ${stat.color === 'blue' ? '#3B82F6' : stat.color === 'purple' ? '#8B5CF6' : stat.color === 'green' ? '#10B981' : '#F59E0B'}`,
                    margin: '-2px'
                  }}
                />
                
                <div className="relative z-10">
                  <div className="text-5xl mb-4">{stat.icon}</div>
                  
                  <div className={`inline-flex items-center justify-center text-5xl md:text-6xl font-bold bg-gradient-to-r ${colorClasses[stat.color]} bg-clip-text text-transparent mb-3`}>
                    {displayValue}{stat.suffix}
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {stat.label}
                  </h3>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {stat.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Statistics
