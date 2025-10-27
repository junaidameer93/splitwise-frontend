import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'

function Layout() {
  return (

    <div className="fixed inset-0 flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900">
        <Header/>
        
          <Outlet />
        
        <Footer/>

    </div> 
  )
}

export default Layout
