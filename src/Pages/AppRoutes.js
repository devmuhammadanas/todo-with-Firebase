import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Frontend from './Frontend/Index'
import AuthRoutes from '../Auth/AuthRoutes'
import { useAuthContext } from '../Context/Index'
import Dashboard from './Frontend/Dashboard/Index'
import PrivatRoutes from '../Components/PrivatRoutes'

const AppRoutes = () => {
  const { isAuth } = useAuthContext()
  return (
    <>
      <Routes>
        <Route path='/*' element={<Frontend />} />
        <Route path='/auth/*' element={isAuth ? <Navigate to={'/'} /> : <AuthRoutes />} />
        <Route path='/dashboard/*' element={<PrivatRoutes  Compunent={Dashboard} />} />

      </Routes>
    </>
  )
}

export default AppRoutes