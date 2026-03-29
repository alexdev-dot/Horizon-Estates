import React from "react"
import Back from "../common/Back"
import Heading from "../common/Heading"
import img from "../images/about.jpg"
import "./about.css"

const About = () => {
  return (
    <>
      <section className='about'>
        <Back name='About Us' title='About Us - Who We Are?' cover={img} />
        <div className='container flex mtop'>
          <div className='left row'>
            <Heading title='Our Kenyan Real Estate Journey' subtitle='Leading property solutions across Kenya since 2010' />

            <p>With over a decade of experience in the Kenyan real estate market, we have established ourselves as a trusted partner for property buyers, sellers, and investors across the country. Our deep understanding of local markets from Nairobi to Mombasa, Kisumu to Eldoret, enables us to provide unparalleled service.</p>
            <p>We specialize in residential properties, commercial spaces, and investment opportunities throughout Kenya's major cities and developing regions. Our team of local experts ensures that every client receives personalized service tailored to the unique characteristics of Kenya's diverse real estate landscape.</p>
            <button className='btn2'>Learn More About Us</button>
          </div>
          <div className='right row'>
            <img src='./immio.jpg' alt='' />
          </div>
        </div>
      </section>
    </>
  )
}

export default About
