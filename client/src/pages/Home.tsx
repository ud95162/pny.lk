import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Solutions from '../components/Solutions'
import WhyPNY from '../components/WhyPNY'
import FooterNav from '../components/FooterNav'
import FooterBottom from '../components/FooterBottom'
import JoinPNY from '../components/JoinPNY'
import PCComponents from '../components/PCComponents'
import Partners from '../components/Partners'

const Home = () => {
  return (
    <div>

      <Hero />
      <Header />
      <Solutions />
      <WhyPNY />
      <PCComponents />
      <JoinPNY />
      <Partners />
      <FooterNav />
      <FooterBottom />
     
    </div>
  )
}

export default Home