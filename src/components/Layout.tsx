import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

function Layout() {
    return (
        <div className='flex flex-col min-h-screen'>
            <Header />
            <main className='flex-grow flex flex-col'>
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default Layout