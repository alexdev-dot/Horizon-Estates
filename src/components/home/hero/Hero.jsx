import React from "react"
import Heading from "../../common/Heading"
import "./hero.css"

const Hero = () => {
  return (
    <>
      <section className='hero'>
        <div className='container'>
          <Heading title='Search Your Next Home In Kenya' subtitle='Find new & featured property located in your local city.' />

          <form className='flex'>
            <div className='box'>
              <span>City/Area</span>
              <input type='text' placeholder='Nairobi, Mombasa, Kisumu...' />
            </div>
            <div className='box'>
              <span>Property Type</span>
              <input type='text' placeholder='Apartment, Villa, Mansion...' />
            </div>
            <div className='box'>
              <span>Price Range (KES)</span>
              <input type='text' placeholder='e.g., 5M - 15M' />
            </div>
            <div className='box'>
              <h4>Advanced Filter</h4>
            </div>
            <button className='btn1'>
              <i className='fa fa-search'></i>
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

export default Hero
