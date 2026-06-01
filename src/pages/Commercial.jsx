import React from 'react'

const Commercial = () => {
  return (
    <section id='commercial'>
      <div className='comm-cont'>
        <div className='commercial1'>
          <div className='comm-label'>Commercial Services</div>
          <h3 className='comm-title'>We Undertake <br /><span>Large-Scale</span> Projects</h3>
          <p className='comm-desc'>From hostels and lodges to hotels and offices — our commercial cleaning team handles it all with professionalism.</p>
          <div className='comm-icons'>
            <span className='comm-text'>🏨Hotel</span>
            <span className='comm-text'>🛏️Hostels</span>
            <span className='comm-text'>🏢Lodges</span>
            <span className='comm-text'>🏬Offices</span>
            <span className='comm-text'>🏗️Buildings</span>
            <span className='comm-text'>🏫Institutions</span>
          </div>
        </div>

        <div className='commercial-grid'>
          <div className='comm-cards'>
          <div className='c-icon'>🪣</div>
          <h4>Floor Mopping</h4>
        </div>

        <div className='comm-cards'>
          <div className='c-icon'>🧽</div>
          <h4>Surface Scrub</h4>
        </div>

        <div className='comm-cards'>
          <div className='c-icon'>🪟</div>
          <h4>Glass Polish</h4>
        </div>

        <div className='comm-cards'>
          <div className='c-icon'>🚿</div>
          <h4>Restrooms</h4>
        </div>

        <div className='comm-cards'>
          <div className='c-icon'>🌬️</div>
          <h4>venitilation</h4>
        </div>

        <div className='comm-cards'>
          <div className='c-icon'>♻️</div>
          <h4>Eco-friendly</h4>
        </div>

        </div>
      </div>
    </section>
  )
}

export default Commercial