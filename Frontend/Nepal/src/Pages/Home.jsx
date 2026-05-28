import React from 'react'
import {  Routes, Route } from 'react-router-dom';
import Hero from '../Components/Hero';
import Festival from './Festival';
import Heritage from './Heritage';
import Contact from "./Contact"

function Home(){
    return (
        <div className="home-container">
          <Routes>

            <Route path="/" element={<Hero/>} />
            <Route path="/festival" element={<Festival/>} />
            <Route path="/heritage" element={<Heritage/>} />
            <Route path="/contact" element={<Contact/>} />
          </Routes>
          
        </div>
    )
}
export default Home;