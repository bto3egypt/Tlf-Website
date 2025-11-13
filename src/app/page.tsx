import Navbar from "@/components/Navbar";
import HomeSection from "@/components/HomeSection";
import About from "@/components/About";
import Legan from "@/components/Legan";
import Admins from "@/components/Admins";
import News from "@/components/News";
import Contact from "@/components/Contact";
import FloatingButtons from "@/components/FloatingButtons";
import "./globals.css";

export default function Home() {
  return (
    <>
      <Navbar />
      <HomeSection />
      <About />
      <Legan />
      <Admins />
      <News />
      <Contact />
      <FloatingButtons />
    </>
  );
}
