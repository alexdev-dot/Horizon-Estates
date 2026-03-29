import React from "react"
import Back from "../common/Back"
import { Link } from "react-router-dom"
import "./auth.css"
import img from "../images/pricing.jpg"

const Register = () => {
  return (
    <>
      <section className='auth mb'>
        <Back name='Register' title='Create Account - Join Horizon Estates' cover={img} />
        <div className='container'>
          <div className='auth-form shadow'>
            <div className='auth-header'>
              <Link to='/' className='back-arrow'>
                <i className='fa fa-arrow-left'></i> Back to Home
              </Link>
            </div>
            <h4>Create Your Account</h4>
            <p>Join thousands of Kenyans finding their dream properties</p>
            
            <form>
              <div className='input-row'>
                <div className='input-group'>
                  <label>First Name</label>
                  <input type='text' placeholder='Enter first name' required />
                </div>
                
                <div className='input-group'>
                  <label>Last Name</label>
                  <input type='text' placeholder='Enter last name' required />
                </div>
              </div>
              
              <div className='input-group'>
                <label>Email Address</label>
                <input type='email' placeholder='Enter your email' required />
              </div>
              
              <div className='input-group'>
                <label>Phone Number</label>
                <input type='tel' placeholder='+254 7XX XXX XXX' required />
              </div>
              
              <div className='input-group'>
                <label>Password</label>
                <input type='password' placeholder='Create a password' required />
              </div>
              
              <div className='input-group'>
                <label>Confirm Password</label>
                <input type='password' placeholder='Confirm your password' required />
              </div>
              
              <div className='account-type'>
                <label>Account Type</label>
                <div className='radio-group'>
                  <label>
                    <input type='radio' name='accountType' value='buyer' />
                    <span>Property Buyer</span>
                  </label>
                  <label>
                    <input type='radio' name='accountType' value='agent' />
                    <span>Real Estate Agent</span>
                  </label>
                  <label>
                    <input type='radio' name='accountType' value='landlord' />
                    <span>Landlord/Owner</span>
                  </label>
                </div>
              </div>
              
              <div className='terms'>
                <input type='checkbox' id='terms' required />
                <label htmlFor='terms'>I agree to the Terms of Service and Privacy Policy</label>
              </div>
              
              <button type='submit' className='btn-auth'>Create Account</button>
              
              <div className='auth-divider'>
                <span>OR</span>
              </div>
              
              <div className='social-auth'>
                <button type='button' className='btn-social btn-google'>
                  <i className='fa-brands fa-google'></i> Sign up with Google
                </button>
                <button type='button' className='btn-social btn-apple'>
                  <i className='fa-brands fa-apple'></i> Sign up with Apple
                </button>
              </div>
              
              <div className='auth-footer'>
                <p>Already have an account? <a href='/signin'>Sign In</a></p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

export default Register
