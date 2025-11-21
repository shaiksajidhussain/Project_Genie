import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import WhatIsProjectGenie from './Components/WhatIsProjectGenie'
import Statistics from './Components/Statistics'
import OurProducts from './Components/OurProducts'
import HowItWorks from './Components/HowItWorks'
import Testimonials from './Components/Testimonials'
import PlatformRules from './Components/PlatformRules'
import FAQ from './Components/FAQ'
import Contact from './Components/Contact'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <WhatIsProjectGenie />
      <Statistics />
      <OurProducts />
      <HowItWorks />
      <Testimonials />
      <PlatformRules />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}

export default App