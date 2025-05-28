import React from 'react'
import Hero from '../components/Hero'
import Solutions from '../components/Solutions'
import WhyPNY from '../components/WhyPNY'
import JoinPNY from '../components/JoinPNY'
import PCComponents from '../components/PCComponents'
import Partners from '../components/Partners'

const Home = () => {
  return (
    <div>
      <Hero />
      <Solutions />
      <WhyPNY /> 
      <PCComponents />
      <JoinPNY />
      <Partners />
    </div>
  )
}

export default Home