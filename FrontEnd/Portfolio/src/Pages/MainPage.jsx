import React from 'react'
import Home from './Home'
import Navbar from '../Reusables/Navbar'
import Profile from './Profile'
import Skills from './Skills'
import Experience from './Experience'

const MainPage = () => {
  return (
    <div>
        <Navbar />

        <Home />
        <Profile />
        <Skills />
        <Experience />
        
    </div>
  )
}

export default MainPage
