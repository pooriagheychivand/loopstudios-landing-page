import { useState } from "react";
import logo from "../assets/images/logo.svg";

function Header() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50">

      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-8">

        <img
          src={logo}
          alt="Loopstudios"
          className="w-32 sm:w-40"
        />

        <nav className="hidden md:block">

          <ul className="flex gap-8 text-white text-sm">

            <li>
              <a href="#" className="hover:opacity-60">About</a>
            </li>

            <li>
              <a href="#" className="hover:opacity-60">Careers</a>
            </li>

            <li>
              <a href="#" className="hover:opacity-60">Events</a>
            </li>

            <li>
              <a href="#" className="hover:opacity-60">Products</a>
            </li>

            <li>
              <a href="#" className="hover:opacity-60">Support</a>
            </li>

          </ul>

        </nav>

        <button
          onClick={() => setShowMenu(!showMenu)}
          className="md:hidden text-white text-3xl"
        >
          Menu
        </button>

      </div>

      {showMenu && (

        <div className="fixed inset-0 bg-black flex flex-col items-center justify-center md:hidden">

          <ul className="flex flex-col gap-8 text-white uppercase text-lg text-center">

            <li>
              <a href="#" onClick={() => setShowMenu(false)}>About</a>
            </li>

            <li>
              <a href="#" onClick={() => setShowMenu(false)}>Careers</a>
            </li>

            <li>
              <a href="#" onClick={() => setShowMenu(false)}>Events</a>
            </li>

            <li>
              <a href="#" onClick={() => setShowMenu(false)}>Products</a>
            </li>

            <li>
              <a href="#" onClick={() => setShowMenu(false)}>Support</a>
            </li>

          </ul>

        </div>

      )}

    </header>
  );
}

export default Header;