import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
// import Button from "./Button.jsx"
import Counter from "./Counter.jsx"
import Like from "./Like.jsx";

function App() {
    return(
      <div>
        <h1>Dreams</h1>
        {/* <Button /> */}
        <Counter/>
        {/* <Like/> */}
      </div>
    )
}

export default App
