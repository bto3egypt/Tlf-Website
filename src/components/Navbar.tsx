"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? "sticky" : ""}`} dir="rtl">
        <div className="max-width">
          <div className="logo">
            <Link href="#home">
              <Image
                src="/assets/logo.png"
                alt="tlf logo"
                width={85}
                height={85}
                priority
              />
            </Link>
          </div>

          <ul className={`menu ${menuOpen ? "active" : ""}`}>
            <li><Link href="#home" className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>الرئيسية</Link></li>
            <li><Link href="#about" className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>عن الاسرة</Link></li>
            <li><Link href="#legan" className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>اللجان</Link></li>
            <li><Link href="#admins" className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>الامناء</Link></li>
            <li><Link href="#news" className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>آخر الاخبار</Link></li>
            <li><Link href="#contact" className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>اتكلم معانا</Link></li>
          </ul>

          <div className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </div>
        </div>
      </nav>
    </>
  );
}
