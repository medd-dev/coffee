import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'
import Products from './components/Products'
import Review from './components/Review'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <Products />
      <Review />
    </div>
  )
}

export default App