import React from 'react'
import Houseclean from "../assets/Houseclean.png"
import kitchen from "../assets/kitchen.png"
import bathroom from "../assets/bathroom.png"
import windown from "../assets/windown.png"


const Service = () => {
  return (
    <section id='service'>
      
        <div className='h-service'>
          <div className='service-label'>What We Do</div>
          <h3 className='section-title'>Our <span>Cleaning</span> Services</h3>
          <p className='section-desc'>Comprehensive cleaning solutions tailored to your needs — residential, commercial, and industrial.</p>
        </div>

        <div className='service-cards'>
          <div className='service-card'>
            <img className='service-img' src={Houseclean} alt="card1" />
            <h3>House Cleaning</h3>
            <p>Complete home cleaning service  from living room to bedrooms, we leave your home spotless and fresh</p>
          </div>

           <div className='service-card'>
            <img className='service-img' src={kitchen} alt="card1" />
            <h3>Kitchen Deep Cleaning</h3>
            <p>Thorough kitchen cleaning including countertops, cabinets, appliances, and grease removal.</p>
          </div>


           <div className='service-card'>
            <img className='service-img' src={bathroom} alt="card1" />
            <h3>Bathroom Sanitization</h3>
            <p>Professional bathroom disinfection and deep cleaning for a hygienic and odor-free space</p>
          </div>



           <div className='service-card'>
            <img className='service-img' src="https://media.istockphoto.com/id/2229499479/photo/plumber-pouring-liquid-into-water-storage-tank.jpg?s=612x612&w=0&k=20&c=pICRzxXH0YVJKcS0fB816-k3XRvxRm6OzgemySVHQQ0=" alt="card1" />
            <h3>Water Tank Cleaning</h3>
            <p>Safe and thorough water tank cleaning to ensure clean, healthy water for your family</p>
          </div>


           <div className='service-card'>
            <img className='service-img' src={windown} alt="card1" />
            <h3>Window & Glass Cleaning</h3>
            <p>Crystal-clear window cleaning for homes, offices, and commercial buildings using professional tools.</p>
          </div>


           <div className='service-card'>
            <img className='service-img' src="https://t4.ftcdn.net/jpg/04/54/50/05/360_F_454500566_IjjfqdkeBQ1uGiLUz8j8Wmhy071ABAtG.jpg" alt="card1" />
            <h3>Sofa & Floor Cleaning </h3>
            <p>Deep cleaning for sofas, carpets, and all types of flooring with stain removal and odor treatment</p>
          </div>

        </div>
    </section>
  )
}

export default Service