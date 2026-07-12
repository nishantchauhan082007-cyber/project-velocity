import Link from "next/link";

export default function TrailerPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-cyan-950 text-white">

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">

        <Link
          href="/"
          className="text-cyan-400 hover:text-cyan-300 transition"
        >
          ← Back to Home
        </Link>

        <h1 className="mt-10 text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
          Lamborghini Revuelto
        </h1>

        <p className="mt-6 text-gray-300 text-lg max-w-3xl mx-auto">
          Experience Lamborghini's first High Performance Electrified Vehicle.
          Explore its revolutionary hybrid V12 power and discover why the
          Revuelto represents the future of the super sports car.
        </p>

        <img
          src="/images/hero.jpg"
          alt="Lamborghini Revuelto"
          className="w-full max-w-6xl mx-auto mt-12 rounded-3xl shadow-2xl border border-cyan-500/30 float-car"
        />

        <div className="mt-12">

          <a
            href="https://www.youtube.com/results?search_query=Lamborghini+Revuelto+official"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold transition"
          >
            ▶ Watch Official Trailer on YouTube
          </a>

        </div>

      </section>

      {/* Overview */}
      <section className="max-w-6xl mx-auto px-6 pb-20">

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-cyan-500/20">

            <h2 className="text-3xl font-bold text-cyan-400 mb-6">
              Performance
            </h2>

            <div className="space-y-4 text-lg">

              <p><strong>Engine:</strong> 6.5L Naturally Aspirated V12 Hybrid</p>
              <p><strong>Horsepower:</strong> 1001 HP</p>
              <p><strong>Top Speed:</strong> 350 km/h</p>
              <p><strong>0–100 km/h:</strong> 2.5 Seconds</p>
              <p><strong>Transmission:</strong> 8-Speed Dual-Clutch</p>

            </div>

          </div>

          <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-cyan-500/20">

            <h2 className="text-3xl font-bold text-cyan-400 mb-6">
              About
            </h2>

            <p className="text-gray-300 leading-8">
              The Lamborghini Revuelto introduces a new generation of hybrid
              performance. Combining a legendary V12 engine with three electric
              motors, it delivers extraordinary acceleration, futuristic
              technology, and unmistakable Lamborghini design.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}
