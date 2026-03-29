import React from "react"
import { footer } from "../../data/Data"
import { Link } from "react-router-dom"
import "./footer.css"

const Footer = () => {
  return (
    <>

      <footer>
        <div className='container'>
          <div className='box'>
            <div className='logo'>
              <img src='../images/logo-light.png' alt='' />
              <h2>Horizon Estates - Kenya's Premier Real Estate Platform</h2>
              <p>Get the latest property listings, market insights, and exclusive deals delivered to your inbox monthly</p>

              <div className='input flex'>
                <input type='email' placeholder='Email Address' />
                <button>Subscribe</button>
              </div>
            </div>
          </div>

          {footer.map((val, index) => (
            <div className='box' key={index}>
              <h3>{val.title}</h3>
              <ul>
                {val.text.map((items, itemIndex) => {
                  // Create proper navigation links based on section type
                  let linkPath = '/';
                  if (val.title === "QUICK LINKS") {
                    if (items.list === "Home") linkPath = '/';
                    else if (items.list === "About") linkPath = '/about';
                    else if (items.list === "Services") linkPath = '/services';
                    else if (items.list === "Blog") linkPath = '/blog';
                    else if (items.list === "Pricing") linkPath = '/pricing';
                    else if (items.list === "Contact") linkPath = '/contact';
                  }
                  return (
                    <li key={itemIndex}>
                      {val.title === "QUICK LINKS" ? (
                        <Link to={linkPath}>{items.list}</Link>
                      ) : (
                        <span>{items.list}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </footer>
      <div className='legal'>
        <span>© 2026 Horizon Estates. Your Trusted Real Estate Partner.</span>
      </div>
    </>
  )
}

export default Footer
