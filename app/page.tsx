import Loader from "@/components/Loader/Loader";
import ScrollProgress from "@/components/ScrollProgress/ScrollProgress";
import Cursor from "@/components/Cursor/Cursor";

import Navbar from "@/components/Navbar";

import Hero from "@/components/Hero/Hero";

import FeaturedCars from "@/components/FeaturedCars/FeaturedCars";

import Performance from "@/components/Performance/Performance";

import Gallery from "@/components/Gallery/Gallery";

import Trailer from "@/components/Trailer/Trailer";

import About from "@/components/About/About";

import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-black text-white">

      {/* Loading Screen */}
      <Loader />

      {/* Scroll Progress */}
      <ScrollProgress />

      {/* Custom Cursor */}
      <Cursor />

      {/* Navigation */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Featured Cars */}
      <FeaturedCars />

      {/* Performance */}
      <Performance />

      {/* Gallery */}
      <Gallery />

      {/* Trailer */}
      <Trailer />

      {/* About */}
      <About />

      {/* Footer */}
      <Footer />

    </main>
  );
}
