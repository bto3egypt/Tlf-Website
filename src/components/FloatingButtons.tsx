"use client";

import { useEffect, useState } from "react";
import { Phone, ArrowUp, MessageCircle } from "lucide-react";

export default function FloatingButtons() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 500); // يظهر بعد 500px scroll
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Phone Button */}
      <a
        className={`phone-btn ${
          scrolled ? "show" : ""
        } flex items-center justify-center`}
        href="tel:01203940668"
      >
        <Phone size={22} />
      </a>

      {/* WhatsApp Button */}
      <a
        className={`whatsapp-btn ${
          scrolled ? "show" : ""
        } flex items-center justify-center`}
        href="https://wa.me/message/5CIBCN73P66GC1"
        target="_blank"
      >
        <MessageCircle size={22} />
      </a>

      {/* Scroll Up Button */}
      <button
        className={`scroll-up-btn ${
          scrolled ? "show" : ""
        } flex items-center justify-center`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={22} />
      </button>
    </>
  );
}
