import { useState } from "react";
import { Menu, X } from "lucide-react"; 
import { Link } from "react-router-dom";
import Logo from "./assets/Group.png";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);
  return(
    <>
      <div className="bg-[url('/bg_small.jpg')] bg-cover bg-center">
      <nav>
      
      <div className="flex flex-row gap-4 justify-between items-center">
        <img src={Logo} alt="Logo" className="m-4" />
    
        <ul className="hidden md:flex space-x-6 text-white font-bold">
          <Link to='/'><li><a href="">Home</a></li></Link>
          <Link to='/travels'><li><a href="">Destination</a></li></Link>
          <Link to='/people'><li><a href="">Crew</a></li></Link>
          <Link to='/tools'><li><a href="">Technology</a></li></Link>
        </ul>

        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={30} />}
        </button>
      </div>
    
     <div
        className={`md:hidden fixed top-0 right-0 h-full w-2/3 bg-[url('/moon-bg.png')] bg-cover bg-center backdrop-blur-md p-6 transition-all duration-500 ease-in-out transform ${
    isOpen
      ? "translate-x-0 opacity-100"
      : "-translate-x-10 opacity-0 pointer-events-none"
  } z-50`}
        onClick={closeMenu}
      >
        <ul className="flex flex-col space-y-6 text-white text-2xl font-bold">
          <Link to='/' onClick={closeMenu}><li><span className="m-3 text-gray-400">00</span><a href="">Home</a></li></Link>
          <Link to='/travels' onClick={closeMenu}><li><span className="m-3 text-gray-400">01</span><a href="">Destination</a></li></Link>
          <Link to='/people' onClick={closeMenu}><li><span className="m-3 text-gray-400">02</span><a href="">Crew</a></li></Link>
          <Link to='/tools' onClick={closeMenu}><li><span className="m-3 text-gray-400">03</span><a href="">Technology</a></li></Link>

        </ul>
      </div>
    </nav>
  </div>
    </>
  )
}