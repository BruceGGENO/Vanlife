import React from 'react'
import logo from '../assets/images/logog.png'
import { NavLink, Link } from 'react-router-dom'
function Header() {
    return (
        <header className='flex justify-between items-center p-5 md:p-10 bg-[#FFF7ED]'>
            <Link to='/'><img src={logo} className='w-30 sm:w-40' /></Link>
            <nav className='flex justify-between gap-4 text-xl'>
                <NavLink to='/host' className={({ isActive }) => `${isActive ? 'underline' : ''}`}>Host</NavLink>
                <NavLink to='/about' className={({ isActive }) => `${isActive ? 'underline' : ''}`}>About</NavLink>
                <NavLink to='/vans' className={({ isActive }) => `${isActive ? 'underline' : ''}`}>Vans</NavLink>
            </nav>
        </header>
    )
}

export default Header