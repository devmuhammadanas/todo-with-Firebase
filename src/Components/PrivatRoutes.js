import React from 'react'
import { useAuthContext } from '../Context/Index'
import { Navigate } from 'react-router-dom'

export default function PrivatRoutes({Compunent}) {
    const {isAuth} = useAuthContext()

    if (!isAuth) { return <Navigate to={'/auth/login'} />}

  return (
    <Compunent />
  )
}
