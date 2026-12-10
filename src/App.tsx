import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import About from './pages/About.tsx'
import Home from './pages/Home.tsx'
import Vans from './pages/Vans.tsx'

import './server.js'
import VanDetail from './pages/VanDetail.tsx'
import Footer from './components/Footer.tsx'
import Header from './components/Header.tsx'
import Layout from './components/Layout.tsx'
import Dashboard from './pages/Host/Dashboard.tsx'
import Income from './pages/Host/Income.tsx'
import Reviews from './pages/Host/Reviews.tsx'
import HostLayout from './components/HostLayout.tsx'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='about' element={<About />} />
          <Route path='vans' element={<Vans />} />
          <Route path='vans/:id' element={<VanDetail />} />

          <Route path='/host' element={<HostLayout />} >
            <Route path='dashboard' element={<Dashboard />} ></Route>
            <Route path='income' element={<Income />} />
            <Route path='reviews' element={<Reviews />} />
          </Route>
        </Route>
      </Routes>

    </BrowserRouter>
  )
}

export default App
