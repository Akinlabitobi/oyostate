import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const pastCommanders = [
  {
    name: "Commander Shola Bankola",
    years: "1986 - 1990",
    image: "/image/sholabankole.jpg",
  },
  {
    name: "Commander Temitope Adebowale Ebenezer",
    years: "1994 - 1996",
    image: "/image/ebinezeer.jpg",
  },
  {
    name: "Commander Adedamola Peters",
    years: "1996 - 2000",
    image: "/image/ademolapeters.jpg",
  },
  {
    name: "Assistant National Commander (ALHAJI) Abdul-Semiu Oluwafemi Ssani",
    years: "2000 - 2004",
    image: "/image/alhajissni.jpg",
  },
  {
    name: "Assistant National Commander Adeoye Ayoade K.",
    years: "2009 - 2018",
    image: "/image/Adeoye.jpeg",
  },
  {
    name: "Commander Akingbade Abidemi",
    years: "2018 - 2022",
    image: "/image/bidemi.jpg",
  },
];

export default function PastCommanders() {
  return (
    <div className="bg-white min-h-screen">
      {/* Logo Header */}
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND</h3>
      </div>
      
      {/* Navigation */}
      <Navbar />
      
      <div className="py-8 px-4">
        <div className="absolute top-24 left-6 z-10">
          <Link href="/" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            ← Back
          </Link>
        </div>

        <div className="container mx-auto px-4 max-w-7xl">
          <h1 className="text-4xl font-bold text-center mt-20 mb-4 text-blue-900">
            Meet Our Past State Commanders
          </h1>
          <p className="text-center text-gray-600 mb-12 text-lg">and their Years of Service</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-8">
            {pastCommanders.map((commander, index) => (
              <div
                key={index}
                className="bg-white border-2 border-blue-100 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:border-blue-400"
              >
                <div className="relative w-full" style={{ height: "240px" }}>
                  <Image
                    src={commander.image}
                    alt={commander.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 bg-gradient-to-b from-white to-blue-50">
                  <h2 className="text-base font-bold mb-2 text-blue-900 leading-tight">{commander.name}</h2>
                  <p className="text-blue-600 text-sm font-semibold bg-blue-100 inline-block px-3 py-1 rounded-full">{commander.years}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
