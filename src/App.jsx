import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import WhatIsProjectGenie from './Components/WhatIsProjectGenie'
import OurProducts from './Components/OurProducts'
import HowItWorks from './Components/HowItWorks'
import PlatformRules from './Components/PlatformRules'
import Contact from './Components/Contact'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <WhatIsProjectGenie />
      <OurProducts />
      <HowItWorks />
      <PlatformRules />
      <Contact />
      <Footer />
    </div>
  )
}

export default App