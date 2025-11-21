import React, { useEffect, useRef, useState } from 'react'

const Testimonials = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, AgriTech Solutions",
      company: "Feed Formulate User",
      image: "https://i.pravatar.cc/150?img=1",
      rating: 5,
      text: "Project Genie transformed how we manage our feed formulation. Having everything in one place with a single login has saved us hours every week. The platform is intuitive and the support team is always responsive.",
      color: "blue"
    },
    {
      name: "Michael Chen",
      role: "Marketing Director, Creative Studio",
      company: "Imagifine User",
      image: "https://i.pravatar.cc/150?img=12",
      rating: 5,
      text: "We've been using Imagifine for our marketing campaigns and it's been a game-changer. The fact that it's hosted on Project Genie means we can access it from anywhere, and the updates are seamless.",
      color: "purple"
    },
    {
      name: "Emily Rodriguez",
      role: "Operations Manager, TechCorp",
      company: "Enterprise Solutions Client",
      image: "https://i.pravatar.cc/150?img=47",
      rating: 5,
      text: "The custom dashboard Project Genie built for us has streamlined our entire workflow. Role-based access means our team sees exactly what they need, and the 99.9% uptime is impressive.",
      color: "green"
    },
    {
      name: "David Kim",
      role: "Founder, Data Insights Inc",
      company: "Analytics Platform User",
      image: "https://i.pravatar.cc/150?img=33",
      rating: 5,
      text: "As a data-driven company, we needed reliable tools that are always available. Project Genie's platform delivers exactly that. The browser-based approach means no IT headaches.",
      color: "orange"
    },
    {
      name: "Lisa Anderson",
      role: "CTO, Manufacturing Plus",
      company: "Multi-Product User",
      image: "https://i.pravatar.cc/150?img=20",
      rating: 5,
      text: "We use three different tools from Project Genie, and having them all accessible from one account is brilliant. The centralized approach has simplified our tech stack significantly.",
      color: "blue"
    },
    {
      name: "James Wilson",
      role: "VP of Operations, RetailHub",
      company: "Enterprise Client",
      image: "https://i.pravatar.cc/150?img=45",
      rating: 5,
      text: "The support is outstanding - 24/7 availability means we never have to wait. The platform is robust, secure, and the team behind Project Genie truly understands business needs.",
      color: "purple"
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
      { threshold: 0.1 }
    )

    observer.observe(currentSection)

    return () => {
      observer.unobserve(currentSection)
    }
  }, [])

  return (
    <section 
      id="testimonials" 
      ref={sectionRef}
      className="py-20 bg-white dark:bg-[#0A0A0A] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            What Our Clients Say
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Don't just take our word for it – hear from organizations that trust Project Genie
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`${bgColorClasses[testimonial.color]} p-8 rounded-2xl border-2 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden`}
              style={{
                animation: isVisible ? `fade-in-up 0.6s ease-out ${index * 0.1}s both` : 'none'
              }}
            >
              {/* Animated border glow effect on hover */}
              <div 
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `linear-gradient(90deg, transparent, ${testimonial.color === 'blue' ? '#3B82F6' : testimonial.color === 'purple' ? '#8B5CF6' : testimonial.color === 'green' ? '#10B981' : '#F59E0B'}40, transparent)`,
                  animation: 'borderGlow 3s ease-in-out infinite',
                  border: `2px solid ${testimonial.color === 'blue' ? '#3B82F6' : testimonial.color === 'purple' ? '#8B5CF6' : testimonial.color === 'green' ? '#10B981' : '#F59E0B'}`,
                  margin: '-2px'
                }}
              />
              
              <div className="relative z-10">
                {/* Rating Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">⭐</span>
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-gray-300 dark:border-gray-700"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
