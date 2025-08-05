import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const AdminProtect = ({isProtectedAdmin}) => {
    
    let mobile=sessionStorage.getItem("mobileNumbertoken")
    console.log("mobile",mobile)
    if(!isProtectedAdmin || !mobile){
        return <Navigate to="/" replace={true}/>
    }
  return (
    <Outlet />
  )
}

export default AdminProtect