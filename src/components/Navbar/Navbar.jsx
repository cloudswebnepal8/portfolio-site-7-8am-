import { Link, NavLink } from "react-router-dom"
import { Navlinks } from "../../constants/Navlinks"
import { useState } from "react"
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi"

function Navbar() {
    const [open, setOpen] = useState(false)
    return (
        <header className="flex justify-between items-center border-b border-b-gray-400 bg-white  p-1 fixed top-0 left-0 w-full z-1">
            <NavLink className="flex sm:flex-row items-center gap-2">
                <img src="profile.png" alt="profile" className="h-12 w-15" />
                <h1 className="font-semibold text-gray-600">Denish <br /> Nepal</h1>
            </NavLink>

            <button onClick={() => setOpen(!open)} className="sm:hidden relative left-22 font-bold text-xl border border-gray-400 p-2">{open ? <HiOutlineX /> : <HiOutlineMenu />}</button>

            <nav>
                <ul className="gap-6 relative right-10 hidden sm:flex">
                    {
                        Navlinks.map((link, index) => (
                            <li key={index}>
                                <Link to={link.path}>{link.label}</Link>
                            </li>
                        ))
                    }

                </ul>
            </nav>

            {
                open &&
                <ul className="absolute top-15 left-0 bg-gray-400 w-full sm:hidden">
                    {
                        Navlinks.map((link, index) => (
                            <li key={index} className="py-4 text-xl px-8 text-white">
                                <Link to={link.path} onClick={()=>setOpen(false)}>{link.label}</Link>
                            </li>
                        ))
                    }

                </ul>
            }
        </header>
    )
}

export default Navbar