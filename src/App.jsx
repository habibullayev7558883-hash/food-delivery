import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/hero'
import Footer from './components/footer'


const App = () => {
  return (
    <>
    <Header/>
    <Hero/>
    <Footer/>
<Routes>
  <Route path='/'/>
  <Route path='/Login'/>
  <Route path='/buy'/>
  <Route path='/button'/>
  <Route path='/delevery'/>
  <Route path='/takeout'/>
  <Route path='/show'/>
  <Route path='/sent'/>
  <Route path='/yellowkitchens'/>
  <Route path='/appstore'/>
  <Route path='/googleplay'/>
  <Route path='/aboutus'/>
  <Route path='/concept'/>
  <Route path='/franchise'/>
  <Route path='/business'/>
  <Route path='/restaurant-sing-up'/>
  <Route path='/invertors'/>
  <Route path='/get-help'/>
  <Route path='/readFAQs'/>
  <Route path='/restaurants'/>
  <Route path='/specialities'/>
  <Route path='/sing-up-to-delivery'/>
  <Route path='/language-eng'/>
  <Route path='/contact-us'/>
  <Route path='/yellow-kitchen-paris-11'/>
  <Route path='/69-avenue-de-la-republique-75011-Paris'/>
  <Route path='/0800-111-126'/>
  <Route path='/contact@yellowkitchens.com'/>
  <Route path='/instagram'/>
  <Route path='/twitter'/>
  <Route path='/facebook'/>
  <Route path='/Privacy-Policy'/>
  <Route path='/Terms'/>
  <Route path='/©-02020-Yellow-kitchen'/>
</Routes>
    
    </>
  )
}

export default App