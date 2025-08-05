import React from 'react'
import Dashboard from './Dashboard'
import Logo from '../components/Logo'
import logo from '../assets/logo.png'
import { Link, Outlet } from 'react-router-dom'
import GetVoter from './GetVoter'
import NavLinks from '../components/NavLinks'
import LogoutButton from '../components/Logoutpopup'

function Sidebar() {
   return (
      <div>
         <div className='flex bg-orange-400 py-1 sticky top-0 z-10 sm:hidden justify-between px-4'>
            <button id='sidebar-toggle' data-drawer-target="default-sidebar" data-drawer-toggle="default-sidebar" aria-controls="default-sidebar" type="button" 
            className="my-auto bg-white inline-flex p-2 text-sm text-gray-500 rounded-lg  hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600">
               <span className="sr-only">Open sidebar</span>
               <svg className="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path clipRule="evenodd" fillRule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"></path>
               </svg>
            </button>
            <div className='bg-white p-1 rounded-lg'>
               <img className="w-10 h-10" src={logo} alt="Logo" />
            </div>
         </div>
         <aside id="default-sidebar" className="shadow-2xl fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
            <div className="h-full px-3 py-4 overflow-y-auto bg-gray-50 ">
               <div className="flex justify-center items-center py-6 mb-5">
                  <Logo />
               </div>
               <ul className="space-y-2 font-medium">
                  <li>
                     <NavLinks />
                     {/* <Outlet /> */}
                  </li>
                  <LogoutButton />
               </ul>
            </div>
         </aside>
      </div>
   )
}

export default Sidebar