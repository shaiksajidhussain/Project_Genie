import React, { useState, useRef, useEffect } from 'react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  const faqs = [
    {
      question: "How does Project Genie differ from other software development companies?",
      answer: "Project Genie is unique because we don't just build software – we host and manage everything on our unified platform. Instead of giving you separate deployments and scattered links, all your custom tools are accessible from one central hub with a single login. This means no installation, no maintenance headaches, and seamless updates."
    },
    {
      question: "Do I need to install anything to use the software?",
      answer: "No installation required! All software built by Project Genie is 100% browser-based. Your team can access everything from any device – desktop, tablet, or mobile – just by logging into the Project Genie platform. This makes it easy to work from anywhere."
    },
    {
      question: "How secure is the platform?",
      answer: "Security is our top priority. We implement enterprise-grade security measures including encrypted connections, secure authentication, role-based access control, and regular security audits. Each client has isolated access to their projects, and we follow industry best practices for data protection."
    },
    {
      question: "Can multiple team members access the same project?",
      answer: "Yes! Project Genie supports role-based access control. You can add team members with different permission levels – admins, managers, and staff can see different dashboards based on their roles. This ensures everyone has access to what they need while maintaining security."
    },
    {
      question: "What happens if I need updates or new features?",
      answer: "We handle all updates and maintenance for you. When you need new features or improvements, just let us know and we'll implement them without any downtime. Your team always gets the latest version automatically – no action required on your end."
    },
    {
      question: "How long does it take to build a custom software project?",
      answer: "Timeline depends on the complexity and scope of your project. Simple tools like calculators or form builders can be ready in a few weeks, while comprehensive enterprise solutions may take a few months. We'll provide a detailed timeline during our initial consultation based on your specific requirements."
    },
    {
      question: "What if I need support or have technical issues?",
      answer: "We offer 24/7 support for all our clients. You can reach out through the platform, email, or phone, and our team will assist you promptly. We also provide documentation and training resources to help your team get the most out of your tools."
    },
    {
      question: "Can I integrate Project Genie tools with my existing systems?",
      answer: "Yes, we can build integrations with your existing systems through APIs and webhooks. During the development phase, we'll discuss your integration needs and implement the necessary connections to ensure your Project Genie tools work seamlessly with your current workflow."
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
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
      id="faq" 
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-gray-50 to-white dark:bg-[#0A0A0A] dark:from-[#0A0A0A] dark:to-[#0A0A0A] transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Got questions? We've got answers. Here are the most common questions about Project Genie.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white dark:bg-[#1A1A1A] border-2 border-gray-200 dark:border-[#2A2A2A] rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg group"
              style={{
                animation: isVisible ? `fade-in-up 0.6s ease-out ${index * 0.1}s both` : 'none'
              }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-gray-50 dark:hover:bg-[#0A0A0A] transition-colors duration-200"
              >
                <span className="font-semibold text-gray-900 dark:text-white text-lg pr-8">
                  {faq.question}
                </span>
                <div className="flex-shrink-0">
                  <svg
                    className={`w-6 h-6 text-blue-600 dark:text-blue-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-5 text-gray-600 dark:text-gray-300 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Still have questions?
          </p>
          <button
            onClick={() => {
              const contactSection = document.getElementById('contact')
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            }}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  )
}

export default FAQ
