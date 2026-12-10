import React from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
function HostLayout() {
    return (
        <>
            <div className='flex gap-3 p-5'>
                <NavLink to='/host/dashboard' className={({ isActive }) => ` text-white p-2 rounded-md ${isActive ? 'bg-orange-300 hover:bg-orange-400' : 'bg-gray-900 hover:bg-gray-800'} `}>Dashboard</NavLink>
                <NavLink to='/host/income' className={({ isActive }) => ` text-white p-2 rounded-md ${isActive ? 'bg-orange-300 hover:bg-orange-400' : 'bg-gray-900 hover:bg-gray-800'} `}>Income</NavLink>
                <NavLink to='/host/reviews' className={({ isActive }) => ` text-white p-2 rounded-md ${isActive ? 'bg-orange-300 hover:bg-orange-400' : 'bg-gray-900 hover:bg-gray-800'} `}>Reviews</NavLink>
            </div>
            <Outlet />
        </>
    )
}

export default HostLayout