import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AllTodoes from './Todoes/AllTodoes'
import AddTodoes from './Add_todoes/AddTodoes'

const Dashboard = () => {
  return (
    <main>
      <Routes>
        <Route index element={<Navigate to={'/dashboard/alltodoes'} />} />
        <Route path='/alltodoes' element={<AllTodoes />} />
        <Route path='/addtodoes' element={<AddTodoes />} />
      </Routes>
    </main>
  )
}

export default Dashboard