import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import Footer from './components/Footer';
import React from 'react';
import Login from './Pages/Login';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import HomePage from './Pages/HomePage';
import Signup from './Pages/Signup';
import PlanPage from './Pages/PlanPage';
import Dubai from './components/specific_destinations/Dubai';
import { PlanProvider } from './context/PlanContext';
import Hiking from './components/specific_destinations/Hiking';
import Paragliding from './components/specific_destinations/Paragliding';
import Checkout from './Pages/Checkout';
import Bali from './components/specific_destinations/Bali';
import London from './components/specific_destinations/London';
import Singapore from './components/specific_destinations/Singapore';
import Maldives from './components/specific_destinations/Maldives';
import Paris from './components/specific_destinations/Paris';
import Rome from './components/specific_destinations/Rome';
import Santorini from './components/specific_destinations/Santorini';
import Sydney from './components/specific_destinations/Sydney';
import Tokyo from './components/specific_destinations/Tokyo';
import AboutUs from './Pages/About';
import PaymentPage from './Pages/Payment';
import ConfirmationPage from './Pages/Confirmation';


const App=() =>{
  return (
    <PlanProvider>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/plan" element={<PlanPage />} />
      <Route path="/dubai" element ={<Dubai/>}/>
      <Route path="/hiking" element={<Hiking/>} />
      <Route path="/paragliding" element={<Paragliding/>} />
      <Route path="/checkout" element={<Checkout/>}/>
      <Route path="/bali" element={<Bali />} />
      <Route path="/london" element={<London/>}/>
      <Route path="/singapore" element={<Singapore/>}/>++
      <Route path="/maldives" element={<Maldives/>}/>
      <Route path="/paris" element={<Paris/>}/>
      <Route path="/rome" element={<Rome/>}/>
      <Route path="/santorini" element={<Santorini/>}/>
      <Route path="/sydney" element={<Sydney/>}/>
      <Route path="/tokyo" element={<Tokyo/>}/>
      <Route path="/about" element={<AboutUs/>}/>
      <Route path="/payment" element={<PaymentPage />} />
      <Route path="/confirmation" element={<ConfirmationPage />} />
    </Routes>
    <Footer/>
    </BrowserRouter>
    </PlanProvider>
  );
}

export default App;
