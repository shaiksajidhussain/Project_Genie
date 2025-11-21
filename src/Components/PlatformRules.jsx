import React from 'react'
import LaserFlow from './LaserFlow'

const PlatformRules = () => {
  const rules = [
    {
      title: "Centralized Hosting Only",
      description: "All Project Genie software is hosted on our platform. Clients access their tools exclusively from this website. Self-hosting or external deployments are not provided by default unless specifically agreed in the contract.",
      icon: "🏠"
    },
    {
      title: "Account-Based Access",
      description: "Each client receives a secure account. Only authorized users from your organization may access your projects. Sharing credentials outside your organization is not allowed.",
      icon: "🔐"
    },
    {
      title: "Project Ownership",
      description: "You own your business data. Project Genie manages the codebase, hosting, and infrastructure required to run your tools.",
      icon: "📊"
    },
    {
      title: "Service Availability",
      description: "We strive to maintain high uptime and performance. Scheduled maintenance windows will be informed in advance through email or in-app notifications.",
      icon: "⚡"
    },
    {
      title: "Data Security",
      description: "All projects use secure authentication and encrypted connections. Clients are responsible for maintaining strong passwords and internal access control.",
      icon: "🛡️"
    },
    {
      title: "Fair Usage",
      description: "To ensure stable performance for all clients, we may apply fair-usage limits on API calls, storage, and traffic based on your plan.",
      icon: "⚖️"
    },
    {
      title: "Support & Changes",
      description: "Feature requests and custom changes are handled through formal requests or support tickets. Major changes may involve additional cost as per the agreement.",
      icon: "💬"
    }
  ]

  return (
    <section id="platform-rules" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:bg-[#0A0A0A] dark:from-[#0A0A0A] dark:to-[#0A0A0A] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Platform Rules & Usage Policy
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Clear guidelines on how Project Genie works and how you can use our platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rules.map((rule, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-[#1A1A1A] p-6 rounded-xl border border-gray-200 dark:border-[#2A2A2A] hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl flex-shrink-0">{rule.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {rule.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-200 leading-relaxed text-sm">
                    {rule.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/50 rounded-2xl p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
            Need More Details?
          </h3>
          <p className="text-gray-700 dark:text-gray-200 text-center leading-relaxed">
            For complete terms of service, privacy policy, and usage guidelines, please refer to our documentation or contact our support team.
          </p>
        </div>
      </div>
    </section>
  )
}

export default PlatformRules