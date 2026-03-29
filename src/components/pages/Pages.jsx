import React from "react"
import Header from "../common/header/Header"
import { BrowserRouter as Router, Switch, Route } from "react-router-dom"
import Home from "../home/Home"
import Footer from "../common/footer/Footer"
import About from "../about/About"
import Pricing from "../pricing/Pricing"
import Blog from "../blog/Blog"
import Services from "../services/Services"
import Contact from "../contact/Contact"
import SignIn from "../auth/SignIn"
import Register from "../auth/Register"

const Pages = () => {
  return (
    <>
      <Router>
        <Switch>
          <Route exact path='/' render={() => (
            <>
              <Header />
              <Home />
              <Footer />
            </>
          )} />
          <Route exact path='/about' render={() => (
            <>
              <Header />
              <About />
              <Footer />
            </>
          )} />
          <Route exact path='/services' render={() => (
            <>
              <Header />
              <Services />
              <Footer />
            </>
          )} />
          <Route exact path='/blog' render={() => (
            <>
              <Header />
              <Blog />
              <Footer />
            </>
          )} />
          <Route exact path='/pricing' render={() => (
            <>
              <Header />
              <Pricing />
              <Footer />
            </>
          )} />
          <Route exact path='/contact' render={() => (
            <>
              <Header />
              <Contact />
              <Footer />
            </>
          )} />
          <Route exact path='/signin' component={SignIn} />
          <Route exact path='/register' component={Register} />
        </Switch>
      </Router>
    </>
  )
}

export default Pages
