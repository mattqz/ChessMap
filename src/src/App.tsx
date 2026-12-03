// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'
import Chessground from "@react-chess/chessground";

// these styles must be imported somewhere
import "chessground/assets/chessground.base.css";
import "chessground/assets/chessground.brown.css";
import "chessground/assets/chessground.cburnett.css";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <main>
      <h1>ChessMap</h1>

      <p>Hello World!</p>

      <div align="center">
        <Chessground />
      </div>
    </main>
  )
}

export default App
