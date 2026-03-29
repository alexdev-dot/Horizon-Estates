import React from "react"
import Back from "../common/Back"
import { Link } from "react-router-dom"
import "./auth.css"
import img from "../images/pricing.jpg"

const SignIn = () => {
  return (
    <>
      <section className='auth mb'>
        <Back name='Sign In' title='Welcome Back - Login To Your Account' cover={img} />
        <div className='container'>
          <div className='auth-form shadow'>
            <div className='auth-header'>
              <Link to='/' className='back-arrow'>
                <i className='fa fa-arrow-left'></i> Back to Home
              </Link>
            </div>
            <h4>Sign In To Horizon Estates</h4>
            <p>Access your account to manage properties and listings</p>
            
            <form>
              <div className='input-group'>
                <label>Email Address</label>
                <input type='email' placeholder='Enter your email' required />
              </div>
              
              <div className='input-group'>
                <label>Password</label>
                <input type='password' placeholder='Enter your password' required />
              </div>
              
              <div className='form-options'>
                <div className='remember-me'>
                  <input type='checkbox' id='remember' />
                  <label htmlFor='remember'>Remember me</label>
                </div>
                <a href='#' className='forgot-password'>Forgot password?</a>
              </div>
              
              <button type='submit' className='btn-auth'>Sign In</button>
              
              <div className='auth-divider'>
                <span>OR</span>
              </div>
              
              <div className='social-auth'>
                <button type='button' className='btn-social btn-google'>
                  <i className='fa-brands fa-google'></i> Sign in with Google
                </button>
                <button type='button' className='btn-social btn-apple'>
                  <i className='fa-brands fa-apple'></i> Sign in with Apple
                </button>
              </div>
              
              <div className='auth-footer'>
                <p>Don't have an account? <a href='/register'>Sign Up</a></p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

export default SignIn
