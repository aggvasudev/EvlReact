import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = ({isProtected}) => {
    
    let token=sessionStorage.getItem("token")
    console.log("token",isProtected)
    if(!isProtected || !token){
        return <Navigate to="/evl" replace={true}/>
    }
  return (
    <Outlet />
  )
}

export default ProtectedRoute