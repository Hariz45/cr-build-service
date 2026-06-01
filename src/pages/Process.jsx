import React, { useEffect } from 'react'


const Process = () => {

  useEffect(() => {
    const steps = document.querySelectorAll('.step')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      {
        threshold: 0.2
      }
    )

    steps.forEach((step) => observer.observe(step))

    return () => observer.disconnect()
  }, [])
  return (
    <section id='process'>
      <div className='p-cont'>
        <div className='h-service'>
          <div className='service-label'>How it works</div>
          <h3 className='section-title'>Simple <span>4-Step</span>Process</h3>
          <p className='section-desc'>Getting your space professionally cleaned is quick easy with CR Building Service</p>
        </div>
        <div className='process-steps'>
          <div className='step'>
            <div className='step-num'>01</div>
            <h3>Call / Book</h3>
            <p>Contact us via phone or WhatsApp to schedule your cleaning appointment.</p>
          </div>


          <div className='step'>
            <div className='step-num'>02</div>
            <h3>Site Visit</h3>
            <p>Our team visits to assess the space and recommend the best cleaning plan.</p>
          </div>





          <div className='step'>
            <div className='step-num'>03</div>
            <h3>Deep Clean</h3>
            <p>Professionals arrive with all equipment and complete the job efficiently.</p>
          </div>





          <div className='step'>
            <div className='step-num'>04</div>
            <h3>Satisfaction</h3>
            <p>Inspect the work. We guarantee you'll love the results or we'll redo it free!</p>
          </div>




        </div>
      </div>
    </section>
  )
}

export default Process 