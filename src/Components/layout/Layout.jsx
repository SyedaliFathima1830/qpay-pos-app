import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../Toplevel/Header'
import Sidebar from '../Toplevel/Sidebar'
const Layout = () => {
  return (
    <div className='h-full'>
      <Header/>
      <div className='mt-12 flex gap-10 h-full' >
        <div className='flex-3 ml-15'>
          <Sidebar/>
        </div>
        <div className='w-full flex-12'>
        <Outlet/>
        </div>

      </div>
    </div>
  )
}

export default Layout
