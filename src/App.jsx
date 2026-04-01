import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import profImage from './assets/EllaSaenz_imageXmas.jpg'
import ticTacToeScreenshot from './assets/ticTacToeScreenshot.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={profImage} className="base" width="200" height="150" alt="" />
        </div>
        <div>
          <h1>Ella Saenz</h1>
          <p>
            High school junior interested in medicine and technology.
            End goal is to become a neurosurgical oncologist who 
            combines research in AI and clinical data and MRI imaging. 
            Follow along for the journey!
          </p>
        </div>
        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <h2>Projects</h2>
          <p>Learning & Creating</p>
          <ul>
            <li>
              <a href="https://ella-helix-code.github.io/tic-tac-toe/" target="_blank">
                <img src ={ticTacToeScreenshot} className = "base" width="200" height= "140" alt="" />
                Look at my tic-tac-toe Game!
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/ella-helix-code" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                ella-helix-code
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
