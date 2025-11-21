import React, { useRef, useState, useEffect } from 'react'
import ChromaGrid from './ChromaGrid'

const OurProducts = () => {
  const scrollContainerRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const products = [
    {
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      title: "Feed Formulate",
      subtitle: "Smart Feed Formulation Tool",
      handle: "@feedformulate",
      borderColor: "#10B981",
      gradient: "linear-gradient(145deg, #10B981, #000)",
      url: "#",
      description: "A smart feed formulation tool that calculates optimized feed mixes based on species, nutrients, and cost constraints."
    },
  
    {
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop",
      title: "Imagifine",
      subtitle: "AI Image Generator",
      handle: "@imagifine",
      borderColor: "#8B5CF6",
      gradient: "linear-gradient(165deg, #8B5CF6, #000)",
      url: "#",
      description: "Convert plain text into stunning images. Perfect for marketing teams, educators, and content creators."
    },
    {
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      title: "Custom Enterprise Solutions",
      subtitle: "Tailored Business Tools",
      handle: "@projectgenie",
      borderColor: "#F59E0B",
      gradient: "linear-gradient(195deg, #F59E0B, #000)",
      url: "#",
      description: "We build custom tools – CRMs, dashboards, management systems – tailored to your business workflow."
    },
    {
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop",
      title: "Data Analytics Platform",
      subtitle: "Business Intelligence",
      handle: "@analytics",
      borderColor: "#EF4444",
      gradient: "linear-gradient(225deg, #EF4444, #000)",
      url: "#",
      description: "Advanced analytics and reporting tools to help you make data-driven decisions."
    },
    {
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop",
      title: "Cloud Infrastructure",
      subtitle: "Scalable Solutions",
      handle: "@cloud",
      borderColor: "#06B6D4",
      gradient: "linear-gradient(135deg, #06B6D4, #000)",
      url: "#",
      description: "Robust cloud-based infrastructure for seamless scaling and performance."
    }
  ]

  const checkScrollability = () => {
    const container = scrollContainerRef.current
    if (!container) return
    
    setCanScrollLeft(container.scrollLeft > 0)
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    )
  }

  useEffect(() => {
    checkScrollability()
    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener('scroll', checkScrollability)
      window.addEventListener('resize', checkScrollability)
      return () => {
        container.removeEventListener('scroll', checkScrollability)
        window.removeEventListener('resize', checkScrollability)
      }
    }
  }, [])

  const scroll = (direction) => {
    const container = scrollContainerRef.current
    if (!container) return
    
    const scrollAmount = 400
    const targetScroll = direction === 'left' 
      ? container.scrollLeft - scrollAmount 
      : container.scrollLeft + scrollAmount
    
    container.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    })
  }

  return (
    <section id="products" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:bg-[#0A0A0A] dark:from-[#0A0A0A] dark:to-[#0A0A0A] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Our Products
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Explore our portfolio of custom-built software solutions
          </p>
        </div>

        {/* Horizontal Scroll Container with Navigation */}
        <div className="relative">
          {/* Left Scroll Button */}
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 dark:bg-[#1A1A1A]/90 backdrop-blur-md border border-gray-200 dark:border-[#2A2A2A] rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 ${
              canScrollLeft 
                ? 'opacity-100 hover:scale-110 cursor-pointer' 
                : 'opacity-30 cursor-not-allowed'
            }`}
            aria-label="Scroll left"
          >
            <svg className="w-6 h-6 text-gray-700 dark:text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right Scroll Button */}
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 dark:bg-[#1A1A1A]/90 backdrop-blur-md border border-gray-200 dark:border-[#2A2A2A] rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 ${
              canScrollRight 
                ? 'opacity-100 hover:scale-110 cursor-pointer' 
                : 'opacity-30 cursor-not-allowed'
            }`}
            aria-label="Scroll right"
          >
            <svg className="w-6 h-6 text-gray-700 dark:text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Scrollable ChromaGrid Container */}
          <div 
            ref={scrollContainerRef}
            className="overflow-x-auto overflow-y-hidden pb-4 scrollbar-hide"
          >
            <div className="inline-block" style={{ minWidth: 'max-content' }}>
              <div style={{ height: '400px', position: 'relative', width: `${products.length * 300}px` }}>
                <ChromaGrid 
                  items={products}
                  radius={300}
                  damping={0.45}
                  fadeOut={0.6}
                  ease="power3.out"
                  columns={products.length}
                  rows={1}
                  className="chroma-grid-horizontal"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurProducts