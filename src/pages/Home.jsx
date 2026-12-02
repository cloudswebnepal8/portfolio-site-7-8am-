import React from 'react'
import Hero from './Hero'
import About from './About';
import Projectparent from '../components/Projects/Projectparent';
import Contact from './Contact';

function Home() {
    return (
        <>
            <Hero />
            <About/>
            <Projectparent/>
            <Contact/>
        </>
    )
}

export default Home