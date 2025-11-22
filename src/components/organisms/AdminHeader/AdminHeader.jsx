import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { adminSelector } from '../../../store/slices/loginSlice/loginSlice'
import { getAdmin } from '../../../store/slices/loginSlice/loginApi'

function AdminHeader() {
  const admin = useSelector(adminSelector)
  const dispatch = useDispatch()
  useEffect(()=>{
    dispatch(getAdmin())
  },[dispatch])
  console.log(admin);
  
  return (
    <div className='h-[60px] bg-white border-b border-gray-300'> 
      <div className="container flex justify-between h-full !px-[20px] items-center ">
        <h2>Admin Dashboard</h2>
        <div className='flex items-center gap-2'>
          <div className='w-[30px] h-[30px] flex justify-center items-center rounded-full bg-black text-white'>{admin?.userName[0].toUpperCase()}</div>
          <span>{admin?.userName}</span>
        </div>
      </div>
    </div>
  )
}

export default AdminHeader