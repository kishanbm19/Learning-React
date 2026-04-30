import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './Header'
 import Button from './Button'
import avatar from './assets/avatar.jpg'


const Logo=()=>{
  return(
  <img src={avatar}/>)
}
function App() {
return (
<div><Header name="kishan"/>
  <Button/>
  <br/>
  <Logo/>
  </div>)
}

export default App
