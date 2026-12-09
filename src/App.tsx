import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import About from './pages/About.tsx'
import Home from './pages/Home.tsx'
import Vans from './pages/Vans.tsx'
import logo from './assets/images/logog.png'
import './server.js'
import VanDetail from './pages/VanDetail.tsx'
import Footer from './components/Footer.tsx'

function App() {

  return (
    <BrowserRouter>
      <header className='flex justify-between p-5 md:p-10 bg-[#FFF7ED]'>
        <Link to='/'><img src={logo} className='w-50' /></Link>
        <nav className='flex justify-between gap-4 text-xl'>
          <Link to='/about'>About</Link>
          <Link to='/vans'>Vans</Link>
        </nav>
      </header>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/vans' element={<Vans />} />
        <Route path='/vans/:id' element={<VanDetail />} />
      </Routes>
      <Footer />

    </BrowserRouter>
  )
}

export default App
