// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'

import './style/App.css'

import Chessboard from './components/chessboard'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <main>
      <h1>ChessMap</h1>

      <p>Hello World!</p>

      <div align="center">
        <Chessboard/>
      </div>
    </main>
  )
}

export default App
