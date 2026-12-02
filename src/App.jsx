import { Route, Routes } from "react-router-dom"
import Contact from "./pages/Contact"
import Navbar from "./components/Navbar/Navbar"
import Home from "./pages/Home"
import About from "./pages/About"
import Projectparent from "./components/Projects/Projectparent"
import Footer from "./components/Footer/Footer"

function App() {
  return (
    <>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/projects" element={<Projectparent/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
      <Footer/>


    </>
  )
}

export default App

