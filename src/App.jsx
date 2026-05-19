import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Choix from "./components/Choix"
import About from "./components/About"
import Services from "./components/Services"
import Faq from "./components/Faq"
import Footer from "./components/Footer"
import Realisations from "./components/Realisations"
import WhatshAppButton from "./components/WhatshAppButton"

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Hero />
      <Choix />
      <About />
      <Services />
      <Realisations />
      <Faq />
      <Footer />
      <WhatshAppButton />
    </div>

  )
}

export default App
