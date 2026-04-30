import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Nav from './components/Nav'
import Promo from './components/Promo'
import Intro1 from './components/Intro1'
import Intro2 from './components/Intro2'
import Intro3 from './components/Intro3'
import Intro4 from './components/Intro4'
import Footer from './components/Footer'
import Header from '../../react-app/src/Header'



function App() {
  return (
    <div>
        <Header/>
        <Nav/>
        <Promo/> 
        <Intro1/>
        
        
        <Intro2/>
        <Intro3/>
        <Intro4/>
        <Footer/>
        
    </div>
  );
};

export default App