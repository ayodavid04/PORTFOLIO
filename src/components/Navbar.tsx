"use client";

import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white dark:bg-black shadow z-50">
      <nav className="flex items-center justify-between p-4 max-w-6xl mx-auto">
        <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white">
          DevByDavid
        </Link>

        <button className="md:hidden text-lg" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>

        <ul className="hidden md:flex gap-6 text-sm">
          <li><a href="#about" className="hover:text-blue-500">About</a></li>
          <li><a href="#services" className="hover:text-blue-500">Services</a></li>
          <li><a href="#projects" className="hover:text-blue-500">Projects</a></li>
          <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
        </ul>
      </nav>

      {isOpen && (
        <ul className="md:hidden bg-white dark:bg-black px-6 pb-4">
          <li className="py-1"><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
          <li className="py-1"><a href="#services" onClick={() => setIsOpen(false)}>Services</a></li>
          <li className="py-1"><a href="#projects" onClick={() => setIsOpen(false)}>Projects</a></li>
          <li className="py-1"><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
        </ul>
      )}
    </header>
  );
};

export default Navbar;
