import React from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';

import Navbar from './componants/Navbar';
import HeroSection from './componants/HeroSection';
import HowWorks from './componants/HowWorks';
import Services from './componants/Services';
import WhyUs from './componants/WhyUs';
import Gallery from './componants/Gallery';
import Footer from './componants/Footer';
import ListRestaurants from './componants/ListRestaurants';
import MenuHeroRestaurant from './componants/MenuHeroRestaurant';
import MenuRestaurant from './componants/MenuRestaurant';
import StartFromTheTop from './componants/StartFromTheTop';
const App = () => {



  return (
    
    <>
  <Router basename="/FoodlyApp">
  <StartFromTheTop />
     <Navbar />
   
     <Routes>
      <Route path='/' element={
        <>
         <HeroSection />
         <Services />
         <WhyUs />
         <Gallery />
         <HowWorks />
        </>
        } />

        <Route path='/restaurants' element={
          <>
          <MenuHeroRestaurant />
          
          </>
          
          } />

          <Route path='/menu/:restaurantsId' element={
            <>
           <ListRestaurants />
            <MenuRestaurant />
            </>
            
            } />

     </Routes>
     
    
     <Footer />

    </ Router>
    </>
    
  )
}

export default App
