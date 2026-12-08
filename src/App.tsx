import { useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import About from './pages/About.tsx'
import Home from './pages/Home.tsx'


function App() {

  return (
    <BrowserRouter>
      <header>
        <nav>
          <Link to='/'>Home</Link>
          <Link to='/about'>About</Link>
        </nav>

      </header>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App
