import React from 'react'
import happy from "../assets/happy.png"
import resedential from '../assets/resedential.png'
import Hotel from "../assets/Hotel.png"
import quick from "../assets/quick.png"

const Home = () => {
  return (
    <section id='hero'>
        <div className='hero-content'>
          <div className='hero-badge'>TRUSTED CLEANING EXPERTS</div>
          <h1 className='hero-title'>
            Clean Spaces. <br /> <span>Happy Faces.</span>
          </h1>
          <p className='hero-sub'>Professional cleaning services for homes, offices, hotels & more — delivered with precision, care, and unmatched quality across Coimbatore.</p>
          <div className='hero-btns'>
            <a id='#contact' className='book-service' href="#contact">Book a Service</a>
            <a id='#service' className='explore-btn' href="#service">Explore Services</a>
          </div>
        </div>


        <div className='hero-visuals'>
          <div className='hero-cards'>
            <div className='hero-card'>
              <img className="card-img" src={happy} alt="happy clients" />
              <div className='hero-stat'></div>
              <h3>500+ <br />Happy Clients Served</h3>
              </div>
              <div className='hero-card'>
                <img className="card-img" src={resedential} alt="" />
                <h3>Residential Cleaning</h3>
              </div>
              <div className='hero-card'>
                <img className="card-img" src={Hotel} alt="" />
                  <h3>Hotel & Lodge</h3>
                </div>
                <div className='hero-card'>
                  <img className="card-img" src={quick} alt="" />
                  <h3>Quick response</h3>
                </div>
          </div>
        </div>
    </section>
  )
}

export default Home