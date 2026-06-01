import React, { useState } from 'react'
import ring from "../assets/ring.png"
import mail from "../assets/mail.png"
import loc from "../assets/loc.png"










const Contact = () => {
  const [formData, SetFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });


  const handleChange = (e) => {
    SetFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlewhatsapp = (e) => {
    e.preventDefault()

    const { name, email, phone, service, date, message } = formData;

    const whatsappNumber = "918637635951";

    const text = `Hello CR Building Service,
    name:${name}
    email:${email}
    phone:${phone}
    service:${service}
    date:${date}
    message:${message}
    `
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(whatsappURL, "_blank");
  };


return (

  <section id='contact'>
    <div className='contact-cont'>
      <div className='h-service'>
        <div className='service-label'>Contact Us</div>
        <h3 className='contact-title'>Ready For a <span>Spotless Space?</span></h3>
        <p className='contact-desc'>Book your professional cleaning today. Our team is just a call away!</p>
      </div>
      <div className='detail-card'>
        <div className='d-card1'>
          <h1 className='d-title'>Contact Us</h1>


          <div className='d-icon'>
            <img className='add-icon' src={mail} alt="" />
            <div>
              <h3>Email</h3>
              <p>@covairenovators.com</p>
            </div>
          </div>


          <div className='d-icon'>
            <img className='add-icon' src={ring} alt="" />
            <div>
              <h3>PHONE</h3>
              <p>+91 86376 35951</p>

            </div>
          </div>


          <div className='d-icon'>
            <img className='add-icon' src={loc} alt="" />
            <div>
              <h3>Address</h3>
              <p> 621/2, Muthu Nagar, Eachanari Post, Coimbatore - 641021.</p>
            </div>
          </div>


        </div>

        <form onSubmit={handlewhatsapp} className='booking-form' action="">

          <input type="text" name='name' placeholder='Full name' required onChange={handleChange} />

          <input type="email" name='email' placeholder='You@example.com' required onChange={handleChange} />

          <input type="text" name='phone' placeholder='+91 00000 00000' required onChange={handleChange} />

          

          <input type="date" name="date"  onChange={handleChange}/>

          <input type="text" name='message' placeholder='Tell us more about your space or requirements...' onChange={handleChange} />

          <select 
          name='service'
          onChange={handleChange}
           >
            <option value="">Select Service</option>
            <option value="House Cleaning">House Cleaning</option>
            <option value="Kitchen Deep Cleaning">Kitchen Deep  Cleaning</option>
            <option value="Bathroom Sanitization">Bathroom Sanitization</option>
            <option value="Water Tank Cleaning">Water Tank Cleaning</option>
            <option value="Window & Glass Cleaning">Window & Glass Cleaning</option>
            <option value="Sofa & Floor Cleaning">Sofa & Floor Cleaning</option>
          </select>

          <button type='submit' className='send-btn'>Book Now</button>

        </form>
      </div>

    </div>
  </section>
)
}

export default Contact