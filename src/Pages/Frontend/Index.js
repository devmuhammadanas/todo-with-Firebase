import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home/Index'
import About from './About/Index'
import Contact from './Contact/Index'
import Header from '../../Components/Header/Index'
import Footer from '../../Components/Footer/Index'
import PageNotFound from './PageNotFound/PageNotFound'

const Frontend = () => {
  return (
    <>
    <Header />
    <Routes>
        <Route path='/' element={<Home />} />
        <Route path='about/' element={<About />} />
        <Route path='contact/' element={<Contact />} />
        <Route path='*' element={<PageNotFound />} />
    </Routes>
    <Footer />
    </>
  )
}

export default Frontend