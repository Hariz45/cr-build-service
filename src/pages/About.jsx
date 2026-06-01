import React from 'react'

const About = () => {
  return (
    <section id='about'>
      <div className='h-about'>
        <div className='about-label'>why choose us</div>
        <h3 className='about-title'>We Deliver <br /> <span>Excellence</span></h3>
        <p className='about-desc'>We combine experience,technology,and genuine care to deliver results that exceed expectations every single time.</p>
      </div>
      <div className='about-content'>
        <div className='about-features'>

        <div className='about-items'>
          <div className='about-icon'>🎯</div>
          <div className='feature-text'>
            <h4>customized cleaning plans</h4>
            <p>Every space is unique. We tailor our services to match your specific requirements and schedule.</p>
          </div>
        </div>


        <div className='about-items'>
          <div className='about-icon'>💰</div>
          <div className='feature-text'>
            <h4>Affordable Packages</h4>
            <p>Premium cleaning doesn't have to be expensive. Our packages are designed to give maximum value.</p>
          </div>
        </div>



        <div className='about-items'>
          <div className='about-icon'>🏆</div>
          <div className='feature-text'>
            <h4>Professional Results</h4>
            <p>Our trained team uses industry-grade equipment and eco-friendly products for superior results.</p>
          </div>
        </div>



        <div className='about-items'>
          <div className='about-icon'>⚡</div>
          <div className='feature-text'>
            <h4>Fast Response Time</h4>
            <p>Book today, get cleaned tomorrow. We value your time as much as you do.</p>
          </div>
        </div>







      </div>
      <div className='about-visual'>
        <div className='stat-card'>
          <div className='stat-num'>500+</div>
          <div className='stat-label'>Homes Cleaned</div>
        </div>

         <div className='stat-card'>
          <div className='stat-num'>5★</div>
          <div className='stat-label'>Average Rating</div>
        </div>


        <div className='stat-card'>
          <div className='stat-num'>8+</div>
          <div className='stat-label'>Years Experience</div>
        </div>

        <div className='stat-card'>
          <div className='stat-num'>100%</div>
          <div className='stat-label'>Satisfaction</div>
        </div>
     
      </div>
      </div>
      

      
      
    </section>
  )
}

export default About