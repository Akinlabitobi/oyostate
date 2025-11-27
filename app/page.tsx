"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    "/image/state.jpg",
    "/image/mow.jpg",
    "/image/mow2.jpg",
    "/image/mow3.jpg",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="min-h-screen">
      {/* navbar top */}
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND</h3>
      </div>
      <div className="container mx-auto px-4">
        <div className="navbar-top">
          <div className="social-link">
            <i>
              <Image src="/image/twitter.png" alt="Twitter" width={30} height={30} />
            </i>
            <i>
              <Image src="/image/facebook.png" alt="Facebook" width={30} height={30} />
            </i>
            <i>
              <Image src="/image/google-plus.png" alt="Google Plus" width={30} height={30} />
            </i>
          </div>
        </div>
      </div>
      {/* navbar top */}
<Navbar />

      {/* main content */}
      <div className="main-content">
        <div className="carousel-container">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`carousel-slide ${index === currentSlide ? "active" : ""}`}
              style={{ backgroundImage: `url(${slide})` }}
            />
          ))}
          <div className="carousel-overlay" />
        </div>

        
        <div className="content">
          <h1>
            welcome to Oyo State Command <br />
            Pacesetter.
          </h1>
          <p className="text-xl">the oyo state command of man o war</p>
        </div>
      </div>
      {/* main content */}

      {/* card1 */}
      <div className="container mx-auto px-4 py-16">
        <h3 className="text-center text-4xl font-bold mb-4 text-blue-900">
          OUR STATE LEADERSHIP
        </h3>
        <p className="text-center text-gray-600 mb-12 text-lg">Meet the dedicated leaders serving Oyo State Command</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="py-3">
            <div className="card">
              <div className="relative w-full" style={{ height: "350px" }}>
                <Image
                  src="/image/yeeken.jpg"
                  alt="State Commander"
                  fill
                  className="object-contain"
                  style={{ padding: "10px" }}
                />
              </div>
              <div className="card-body">
                <h5 className="card-titel text-center">STATE COMMANDER</h5>
                <p className="text-center text-sm">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam
                  ipsam vitae facere eius modi iure possimus, soluta ea inventore.
                  Omnis!
                </p>
                <div id="btn2" className="text-center mt-4">
                  <button>View More</button>
                </div>
              </div>
            </div>
          </div>
          <div className="py-3">
            <div className="card">
              <div className="relative w-full" style={{ height: "350px" }}>
                <Image
                  src="/image/akinkunmi.jpg"
                  alt="DMC Admin"
                  fill
                  className="object-contain"
                  style={{ padding: "10px" }}
                />
              </div>
              <div className="card-body">
                <h5 className="card-titel text-center">DMC Akinola Akinkunmi Joseph</h5>
                <p className="text-center font-semibold text-blue-800">DSC ADMIN AND LOGISTICS</p>
                <p className="text-center text-sm mt-2">
                  Overseeing administrative operations and logistics management for Oyo State Command, ensuring efficient coordination and resource allocation across all units.
                </p>
                <div id="btn2" className="text-center mt-4">
                  <button>View More</button>
                </div>
              </div>
            </div>
          </div>
          <div className="py-3">
            <div className="card">
              <div className="relative w-full" style={{ height: "350px" }}>
                <Image
                  src="/image/operation.jpg"
                  alt="Chief of Training"
                  fill
                  className="object-contain"
                  style={{ padding: "10px" }}
                />
              </div>
              <div className="card-body">
                <h5 className="card-titel text-center">
                  CHIEF OF TRAINING AND OPERATION
                </h5>
                <p className="text-center text-sm">
                  Leading training programs and operational activities, developing the skills and capabilities of our members through structured programs and field exercises.
                </p>
                <div id="btn2" className="text-center mt-4">
                  <button>View More</button>
                </div>
              </div>
            </div>
          </div>

          <div className="py-3">
            <div className="card">
              <div className="relative w-full" style={{ height: "350px" }}>
                <Image
                  src="/image/operation.jpg"
                  alt="DMC Finance"
                  fill
                  className="object-contain"
                  style={{ padding: "10px" }}
                />
              </div>
              <div className="card-body">
                <h5 className="card-titel text-center">DMC Maleek Mujidat O.</h5>
                <p className="text-center font-semibold text-blue-800">DSC FINANCE AND ACCOUNT</p>
                <p className="text-center text-sm mt-2">
                  Managing financial operations, budgeting, and accounting for the state command, ensuring fiscal responsibility and transparency.
                </p>
                <div id="btn2" className="text-center mt-4">
                  <button>View More</button>
                </div>
              </div>
            </div>
          </div>

          <div className="py-3">
            <div className="card">
              <div className="relative w-full" style={{ height: "350px" }}>
                <Image
                  src="/image/operation.jpg"
                  alt="AMC Public Relations"
                  fill
                  className="object-contain"
                  style={{ padding: "10px" }}
                />
              </div>
              <div className="card-body">
                <h5 className="card-titel text-center">AMC Adebiyi Ademiluyi JP FCSS</h5>
                <p className="text-center font-semibold text-blue-800">PUBLIC RELATIONS, MEDIA, AND COMMUNICATIONS</p>
                <p className="text-center text-sm mt-2">
                  Managing public relations, media engagement, and communications strategy for Oyo State Command, enhancing our public image and outreach.
                </p>
                <div id="btn2" className="text-center mt-4">
                  <button>View More</button>
                </div>
              </div>
            </div>
          </div>

          <div className="py-3">
            <div className="card">
              <div className="relative w-full" style={{ height: "350px" }}>
                <Image
                  src="/image/operation.jpg"
                  alt="AMC Intelligence"
                  fill
                  className="object-contain"
                  style={{ padding: "10px" }}
                />
              </div>
              <div className="card-body">
                <h5 className="card-titel text-center">AMC MOSEBOLATAN BABATUNDE IDOWU</h5>
                <p className="text-center font-semibold text-blue-800">INTELLIGENCE AND INFORMATION GATHERING OFFICER</p>
                <p className="text-center text-sm mt-2">
                  Leading intelligence operations and information gathering activities, ensuring security and strategic awareness across the command.
                </p>
                <div id="btn2" className="text-center mt-4">
                  <button>View More</button>
                </div>
              </div>
            </div>
          </div>

          <div className="py-3">
            <div className="card">
              <div className="relative w-full" style={{ height: "350px" }}>
                <Image
                  src="/image/provost.jpg"
                  alt="State Provost"
                  fill
                  className="object-contain"
                  style={{ padding: "10px" }}
                />
              </div>
              <div className="card-body">
                <h5 className="card-titel text-center">STATE PROVOST</h5>
                <p className="text-center text-sm">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam
                  ipsam vitae facere eius modi iure possimus, soluta ea inventore.
                  Omnis!
                </p>
                <div id="btn2" className="text-center mt-4">
                  <button>View More</button>
                </div>
              </div>
            </div>
          </div>

          <div className="py-3">
            <div className="card">
              <div className="relative w-full" style={{ height: "350px" }}>
                <Image
                  src="/image/operation.jpg"
                  alt="State Medical"
                  fill
                  className="object-contain"
                  style={{ padding: "10px" }}
                />
              </div>
              <div className="card-body">
                <h5 className="card-titel text-center">STATE MEDICAL</h5>
                <p className="text-center text-sm">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam
                  ipsam vitae facere eius modi iure possimus, soluta ea inventore.
                  Omnis!
                </p>
                <div id="btn2" className="text-center mt-4">
                  <button>View More</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* card1 */}

      {/* about */}
      <div className="container mx-auto px-4 py-16 bg-gradient-to-b from-white to-blue-50">
        <h1 className="text-center text-4xl md:text-5xl font-bold mb-4 text-blue-900">
          ABOUT OYO STATE COMMAND
        </h1>
        <p className="text-center text-gray-600 mb-12 text-lg">Discover our rich history and mission</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="py-3">
            <div className="card overflow-hidden">
              <div className="relative w-full" style={{ height: "400px" }}>
                <Image
                  src="/image/sholabankole.jpg"
                  alt="Commander Shola Bankole"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <div className="py-3">
            <p className="text-base md:text-lg leading-relaxed mb-4 text-gray-700">
              Man O&apos; War Nigeria, a field arm of Citizenship and Leadership
              Training Center, Abuja was established in 1951 in Southern Cameroon
              (a parastatal under the Federal Ministry of Youth Development). It
              was established to create opportunity for Character development and
              positive attitudinal change. The Organisation is an avenue for young
              people to discover themselves in challenging surrounding with the
              aim of building their self- confidence, self-reliance, Self-
              discipline, physical and mental fitness.
            </p>
            <p className="text-base md:text-lg leading-relaxed mb-4 text-gray-700">
              Oyo State Command came into being in the year 1987, that is the
              coming together of the Osun State College of Technology, Esa- Oke
              and Letmuck Barracks, Mokola Unit to form a council.
            </p>
            <p className="text-base md:text-lg leading-relaxed mb-6 text-gray-700">
              Presently, the Command is led by Commander ( Alhaji) Yekeen Lukman
              Olanrewaju. Oyo State Command office is located at Army Day Primary
              School, Iwo road Ibadan, has Area Commands in all the 33 Local
              Government of the State with over 100 units. The holder of the card
              is an authentic and active member of the Command.
            </p>
            <div id="btn4">
              <button>Read More...</button>
            </div>
          </div>
        </div>
      </div>
      {/* about */}

      <Footer />
    </div>
  );
}
