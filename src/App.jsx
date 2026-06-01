import React, { useEffect } from 'react'
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Service from "./pages/Service"
import About from "./pages/About"
import Process from "./pages/Process"
import Commercial from "./pages/Commercial"
import Contact from "./pages/Contact"
import Ticker from './pages/Ticker'
import Footer from './components/Footer'
import whatsapp from "./assets/whatsapp.png"

const App = () => {

  useEffect(() => {
    window.history.scrollRestoration = "manual"
    window.scrollTo(0, 0);
  }, [])

  return (
    <div>
      <Navbar />
      <Home />
      <Ticker />
      <Service />
      <About />
      <Commercial />
      <Process />
      <Contact />
      <Footer />
      <a
        href="https://wa.me/8637635951"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float">
        <img src={whatsapp} alt="whatsapp" className='whatsapp-icon' />
      </a>
    </div>
  )
}

export default App