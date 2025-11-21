import React, { useRef, useEffect } from 'react'
import GradientBlinds from './GradientBlinds'
import { useTheme } from '../hooks/useTheme'

const Hero = () => {
  const { theme } = useTheme()
  const sectionRef = useRef(null)

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Forward mouse events to GradientBlinds canvas so hover effect works even over text
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const handlePointerMove = (e) => {
      // Find the canvas element inside GradientBlinds
      const canvas = section.querySelector('canvas')
      if (canvas) {
        // Directly trigger the pointermove event on the canvas
        // This ensures the GradientBlinds spotlight follows the mouse even when hovering over text
        const syntheticEvent = new PointerEvent('pointermove', {
          bubbles: true,
          cancelable: true,
          clientX: e.clientX,
          clientY: e.clientY,
          pointerId: e.pointerId || 1,
          pointerType: e.pointerType || 'mouse'
        })
        canvas.dispatchEvent(syntheticEvent)
      }
    }

    const handlePointerLeave = () => {
      const canvas = section.querySelector('canvas')
      if (canvas) {
        const syntheticEvent = new PointerEvent('pointerleave', {
          bubbles: true,
          cancelable: true
        })
        canvas.dispatchEvent(syntheticEvent)
      }
    }

    section.addEventListener('pointermove', handlePointerMove, { passive: true })
    section.addEventListener('pointerleave', handlePointerLeave, { passive: true })
    
    return () => {
      section.removeEventListener('pointermove', handlePointerMove)
      section.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  return (
    <section 
      ref={sectionRef}
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-[#0A0A0A] dark:bg-[#0A0A0A]"
    >
      {/* GradientBlinds Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <GradientBlinds
          gradientColors={theme === 'dark' ? ['#3b82f6', '#9333ea', '#ec4899', '#8b5cf6'] : ['#3b82f6', '#9333ea', '#ec4899']}
          angle={0}
          noise={0.3}
          blindCount={12}
          blindMinWidth={50}
          spotlightRadius={0.5}
          spotlightSoftness={1}
          spotlightOpacity={1}
          mouseDampening={0.15}
          distortAmount={0}
          shineDirection="left"
          mixBlendMode="lighten"
        />
      </div>
      
      {/* Optional: Add a subtle overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-black/10 to-black/20 z-10 pointer-events-none"></div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Tagline */}
          <p className="text-lg md:text-xl text-white font-semibold mb-4 animate-fade-in">
            Where Your Software Projects Come Alive
          </p>
          
          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up">
            Ship Smarter Software with
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Project Genie
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in-up animation-delay-200">
            Project Genie is a central hub for all your custom software – from formula calculators to full-scale enterprise apps. Every project we build lives here, so your team can access everything from one secure web portal.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up animation-delay-400">
            <button 
              onClick={() => scrollToSection('products')}
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-semibold rounded-full border border-white/20 shadow-lg hover:shadow-xl hover:bg-white/20 transform hover:-translate-y-1 transition-all duration-300 text-lg relative overflow-hidden group"
            >
              <span className="relative z-10">Explore Products</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600/80 to-purple-600/80 backdrop-blur-md text-white font-semibold rounded-full border border-white/30 shadow-lg hover:shadow-xl hover:from-blue-600 hover:to-purple-600 transform hover:-translate-y-1 transition-all duration-300 text-lg relative overflow-hidden group"
            >
              <span className="relative z-10">Book a Demo</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
          
          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto animate-fade-in-up animation-delay-600">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg hover:shadow-xl hover:bg-white/20 transition-all duration-300 border border-white/20">
              <div className="text-3xl mb-2">✅</div>
              <p className="text-white font-medium">All projects hosted in one place</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg hover:shadow-xl hover:bg-white/20 transition-all duration-300 border border-white/20">
              <div className="text-3xl mb-2">🔐</div>
              <p className="text-white font-medium">Secure login for each client</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg hover:shadow-xl hover:bg-white/20 transition-all duration-300 border border-white/20">
              <div className="text-3xl mb-2">🌐</div>
              <p className="text-white font-medium">No installation – 100% browser-based</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg hover:shadow-xl hover:bg-white/20 transition-all duration-300 border border-white/20">
              <div className="text-3xl mb-2">⚡</div>
              <p className="text-white font-medium">Built with modern tech stack & animations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
