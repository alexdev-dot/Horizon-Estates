import React from "react"
import img from "../images/pricing.jpg"
import Back from "../common/Back"
import "./contact.css"

const Contact = () => {
  return (
    <>
      <section className='contact mb'>
        <Back name='Contact Us' title='Get Helps & Friendly Support' cover={img} />
        <div className='container'>
          <form className='shadow'>
            <h4>Get In Touch With Us</h4> <br />
            <div>
              <input type='text' placeholder='Your Name' />
              <input type='email' placeholder='Your Email' />
            </div>
            <input type='tel' placeholder='Phone Number (e.g., +254 7XX XXX XXX)' />
            <textarea cols='30' rows='10' placeholder='Tell us about your property requirements...'></textarea>
            <button>Send Message</button>
          </form>
          <div className='contact-info'>
            <h4>Contact Information</h4>
            <p><strong>Phone:</strong> +254 712 345 678</p>
            <p><strong>Email:</strong> info@kenyaproperties.co.ke</p>
            <p><strong>Office:</strong> Westlands, Nairobi, Kenya</p>
            <p><strong>Business Hours:</strong> Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 4:00 PM</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
