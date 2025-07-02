import Image from 'next/image';

export default function Home() {
  return (
    <main className="font-sans">
      {/* Hero Section */}
      <section className="relative h-screen bg-cover bg-center" style={{ backgroundImage: "url('/hero.jpg')" }}>
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex flex-col items-start justify-center h-full px-6 md:px-20">
          <h1 className="text-white text-3xl md:text-5xl font-bold max-w-xl leading-snug">
            “The flower that follows the sun does so even in cloudy days.”
          </h1>
          <p className="text-white mt-2 text-md">– Robert Leighton</p>
        </div>

        {/* Navbar */}
        <div className="absolute top-0 left-0 w-full px-6 md:px-20 py-6 flex justify-between items-center z-20">
          <h2 className="text-white text-xl font-bold">flossoms</h2>
          <div className="hidden md:flex space-x-6 text-white">
            <a href="#">Home</a>
            <a href="#">About Us</a>
            <a href="#">Services</a>
            <a href="#">Contact</a>
          </div>
          <a href="tel:+94000000000" className="border border-white px-4 py-2 rounded-full text-white text-sm hover:bg-white hover:text-black transition">
            +94 000 000 000
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-white py-16 px-6 md:px-20 text-center">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Card 1 */}
          <div className="shadow-lg rounded-xl p-4">
            <Image src="/room.jpg" alt="Room Decor" width={400} height={250} className="rounded-md" />
            <h3 className="mt-4 text-xl font-semibold">ROOM DECOR</h3>
            <p className="mt-2 text-sm text-gray-600">Quis blandit turpis cursus in. Vitae semper quis lectus nulla.</p>
            <button className="mt-4 px-4 py-2 border border-pink-500 text-pink-500 rounded-full hover:bg-pink-500 hover:text-white transition">
              See Collections
            </button>
          </div>

          {/* Card 2 */}
          <div className="shadow-lg rounded-xl p-4">
            <Image src="/wedding.jpg" alt="Wedding" width={400} height={250} className="rounded-md" />
            <h3 className="mt-4 text-xl font-semibold">WEDDING</h3>
            <p className="mt-2 text-sm text-gray-600">Quis blandit turpis cursus in. Vitae semper quis lectus nulla.</p>
            <button className="mt-4 px-4 py-2 border border-pink-500 text-pink-500 rounded-full hover:bg-pink-500 hover:text-white transition">
              See Collections
            </button>
          </div>

          {/* Card 3 */}
          <div className="shadow-lg rounded-xl p-4">
            <Image src="/garden.jpg" alt="Garden" width={400} height={250} className="rounded-md" />
            <h3 className="mt-4 text-xl font-semibold">GARDEN</h3>
            <p className="mt-2 text-sm text-gray-600">Quis blandit turpis cursus in. Vitae semper quis lectus nulla.</p>
            <button className="mt-4 px-4 py-2 border border-pink-500 text-pink-500 rounded-full hover:bg-pink-500 hover:text-white transition">
              See Collections
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
