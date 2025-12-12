"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import Image from "next/image";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50">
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
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-4">
            <BackButton className="bg-white/10 hover:bg-white/20 text-white border border-white/20" />
          </div>
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Contact Us
            </h1>
            <p className="text-xl text-blue-100">
              Get in touch with Oyo State Command
            </p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {/* Office Address */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
            <div className="flex flex-col items-center text-center">
              <div className="bg-blue-100 p-4 rounded-full mb-4">
                <i className='bx bx-map text-4xl text-blue-600'></i>
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-3">Office Address</h4>
              <p className="text-gray-600 leading-relaxed">
                Man O&apos; War Nigeria<br />
                Oyo State Command<br />
                Secretariat Road, Agodi<br />
                Ibadan, Oyo State<br />
                Nigeria
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-100 p-4 rounded-full mb-4">
                <i className='bx bx-phone text-4xl text-green-600'></i>
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-3">Phone</h4>
              <p className="text-gray-600 leading-relaxed">
                <a href="tel:+2348012345678" className="hover:text-blue-600 transition-colors">
                  +234 801 234 5678
                </a>
                <br />
                <a href="tel:+2348098765432" className="hover:text-blue-600 transition-colors">
                  +234 809 876 5432
                </a>
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Mon - Fri: 9:00 AM - 5:00 PM
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
            <div className="flex flex-col items-center text-center">
              <div className="bg-purple-100 p-4 rounded-full mb-4">
                <i className='bx bx-envelope text-4xl text-purple-600'></i>
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-3">Email</h4>
              <p className="text-gray-600 leading-relaxed">
                <a href="mailto:info@oyomow.org" className="hover:text-blue-600 transition-colors break-all">
                  info@oyomow.org
                </a>
                <br />
                <a href="mailto:statecommander@oyomow.org" className="hover:text-blue-600 transition-colors break-all">
                  statecommander@oyomow.org
                </a>
              </p>
              <p className="text-sm text-gray-500 mt-2">
                We respond within 24 hours
              </p>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="text-center mb-16">
          <h4 className="text-2xl font-bold text-blue-900 mb-6">Follow Us</h4>
          <div className="flex justify-center gap-4">
            <a href="#" className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full transition-all duration-300 hover:scale-110">
              <i className='bx bxl-facebook text-2xl'></i>
            </a>
            <a href="#" className="bg-blue-400 hover:bg-blue-500 text-white p-4 rounded-full transition-all duration-300 hover:scale-110">
              <i className='bx bxl-twitter text-2xl'></i>
            </a>
            <a href="#" className="bg-pink-600 hover:bg-pink-700 text-white p-4 rounded-full transition-all duration-300 hover:scale-110">
              <i className='bx bxl-instagram text-2xl'></i>
            </a>
            <a href="#" className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full transition-all duration-300 hover:scale-110">
              <i className='bx bxl-whatsapp text-2xl'></i>
            </a>
          </div>
        </div>

        {/* Map or Additional Info */}
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
          <h4 className="text-2xl font-bold text-blue-900 mb-6 text-center">Visit Our Office</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h5 className="text-lg font-semibold text-blue-900 mb-3">Office Hours</h5>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span className="font-semibold">9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span className="font-semibold">10:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="font-semibold">Closed</span>
                </div>
              </div>
            </div>
            <div>
              <h5 className="text-lg font-semibold text-blue-900 mb-3">Quick Links</h5>
              <div className="space-y-2">
                <a href="/about" className="block text-blue-600 hover:text-blue-800 transition-colors">
                  <i className='bx bx-chevron-right'></i> About Us
                </a>
                <a href="/area-commands" className="block text-blue-600 hover:text-blue-800 transition-colors">
                  <i className='bx bx-chevron-right'></i> Area Commands
                </a>
                <a href="/signup" className="block text-blue-600 hover:text-blue-800 transition-colors">
                  <i className='bx bx-chevron-right'></i> Join Us
                </a>
                <a href="/login" className="block text-blue-600 hover:text-blue-800 transition-colors">
                  <i className='bx bx-chevron-right'></i> Member Login
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
