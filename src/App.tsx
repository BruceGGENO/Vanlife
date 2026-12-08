import { useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import About from './pages/About.tsx'
import Home from './pages/Home.tsx'
import Vans from './pages/Vans.tsx'


function App() {

  return (
    <BrowserRouter>
      <header className='flex justify-between p-10 bg-[#FFF7ED]'>
        <Link to='/'><img src='src/assets/images/logog.png' className='w-50' /></Link>
        <nav className='flex gap-10 text-xl'>
          <Link to='/about'>About</Link>
          <Link to='/vans'>Vans</Link>
        </nav>
      </header>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/vans' element={<Vans />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App
