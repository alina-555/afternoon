import React from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import AdminHeader from '../components/organisms/AdminHeader/AdminHeader'
import AdminSideBar from '../components/organisms/AdminSideBar/AdminSideBar'

function AdminWrapper() {
  return (
    <div>
      <AdminHeader />
      <div className='flex'>
        <AdminSideBar />
        <Outlet />
      </div>
      <Toaster />
    </div>
  )
}

export default AdminWrapper