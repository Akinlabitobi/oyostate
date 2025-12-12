"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";

export default function AboutUs() {
  return (
    <div className="bg-white min-h-screen">
      {/* Logo Header */}
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND</h3>
      </div>

      <Navbar />

      {/* Hero Section */}
      <div className="relative h-[500px] w-full overflow-hidden">
        <Image
          src="/image/mow.jpg"
          alt="Man O' War Oyo State"
          fill
          className="object-contain bg-blue-900"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/60 to-blue-900/80" />
        <div className="absolute top-4 left-4 z-10">
          <BackButton className="bg-white/10 hover:bg-white/20 text-white border border-white/20" />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About Us</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl">
            Discover the history, mission, and vision of Man O&apos; War Oyo State Command
          </p>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-blue-50 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center text-sm">
            <Link href="/" className="text-blue-600 hover:text-blue-800">Home</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-600">About Us</span>
          </nav>
        </div>
      </div>

      {/* History Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
                Our History
              </h2>
              <div className="w-20 h-1 bg-blue-600 mb-6"></div>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Man O&apos; War Nigeria, a field arm of Citizenship and Leadership Training Center, 
                Abuja was established in 1951 in Southern Cameroon (a parastatal under the Federal 
                Ministry of Youth Development). It was established to create opportunity for Character 
                development and positive attitudinal change.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                The Organisation is an avenue for young people to discover themselves in challenging 
                surrounding with the aim of building their self-confidence, self-reliance, self-discipline, 
                physical and mental fitness.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                <strong className="text-blue-900">Oyo State Command</strong> came into being in the year 
                1987, that is the coming together of the Osun State College of Technology, Esa-Oke and 
                Letmuck Barracks, Mokola Unit to form a council.
              </p>
            </div>
            <div className="relative">
              <div className="relative h-[450px] rounded-2xl overflow-hidden shadow-2xl bg-gray-100">
                <Image
                  src="/image/sholabankole.jpg"
                  alt="Man O' War History"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-xl shadow-xl">
                <p className="text-4xl font-bold">1987</p>
                <p className="text-sm">Year Established</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="bg-gradient-to-br from-blue-50 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
                Our Mission & Vision
              </h2>
              <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Mission */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-blue-600 hover:shadow-2xl transition-all">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <i className='bx bx-target-lock text-3xl text-blue-600'></i>
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To develop the character of Nigerian youths through challenging outdoor activities, 
                  instilling in them the spirit of self-reliance, self-discipline, and community service. 
                  We are committed to building physically fit, mentally alert, and morally upright citizens 
                  who contribute positively to national development.
                </p>
              </div>

              {/* Vision */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-green-600 hover:shadow-2xl transition-all">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <i className='bx bx-show text-3xl text-green-600'></i>
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Our Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  To be the foremost youth development organization in Nigeria, producing responsible 
                  citizens who are agents of positive change in their communities and the nation at large. 
                  We envision a Nigeria where every young person has the opportunity to develop their 
                  full potential through our programs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Our Core Values
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do at Man O&apos; War Oyo State Command
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white text-center hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className='bx bx-shield text-3xl'></i>
              </div>
              <h4 className="text-xl font-bold mb-2">Self-Discipline</h4>
              <p className="text-blue-100 text-sm">
                Building personal discipline through rigorous training and character development
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-6 text-white text-center hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className='bx bx-heart text-3xl'></i>
              </div>
              <h4 className="text-xl font-bold mb-2">Community Service</h4>
              <p className="text-green-100 text-sm">
                Dedicated service to community and nation through voluntary work and initiatives
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-6 text-white text-center hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className='bx bx-user-check text-3xl'></i>
              </div>
              <h4 className="text-xl font-bold mb-2">Self-Reliance</h4>
              <p className="text-purple-100 text-sm">
                Developing independence and the ability to overcome challenges without external help
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white text-center hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className='bx bx-body text-3xl'></i>
              </div>
              <h4 className="text-xl font-bold mb-2">Physical Fitness</h4>
              <p className="text-orange-100 text-sm">
                Maintaining physical health and fitness through outdoor activities and exercises
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Current Leadership */}
      <div className="bg-gradient-to-br from-blue-900 to-blue-800 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Current Leadership
              </h2>
              <div className="w-20 h-1 bg-white mx-auto mb-4"></div>
              <p className="text-blue-200">
                Meet the leaders guiding Oyo State Command today
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="relative h-[350px] rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src="/image/yeeken.jpg"
                    alt="State Commander"
                    fill
                    className="object-contain bg-white p-4"
                  />
                </div>
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-2">
                    Commander (Alhaji) Yekeen Lukman Olanrewaju
                  </h3>
                  <p className="text-blue-300 text-lg mb-6">State Commander, Oyo State Command</p>
                  <p className="text-blue-100 leading-relaxed mb-4">
                    Under the leadership of Commander Yekeen Lukman Olanrewaju, Oyo State Command 
                    continues to grow and expand its reach across all 33 Local Government Areas 
                    with over 100 units.
                  </p>
                  <p className="text-blue-100 leading-relaxed">
                    The State Command office is located at Army Day Primary School, Iwo Road, 
                    Ibadan, serving as the headquarters for coordinating all activities across 
                    the state.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Activities Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Our Activities
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover the wide range of activities that make Man O&apos; War unique
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <i className='bx bx-run text-2xl text-blue-600'></i>
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-2">Physical Training</h4>
              <p className="text-gray-600">
                Rigorous physical exercises, drills, and outdoor activities to build strength and endurance.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <i className='bx bx-group text-2xl text-green-600'></i>
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-2">Leadership Training</h4>
              <p className="text-gray-600">
                Programs designed to develop leadership skills, teamwork, and organizational abilities.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
              <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <i className='bx bx-first-aid text-2xl text-orange-600'></i>
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-2">First Aid & Safety</h4>
              <p className="text-gray-600">
                Training in first aid, emergency response, and safety procedures for various situations.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
              <div className="bg-purple-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <i className='bx bx-donate-heart text-2xl text-purple-600'></i>
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-2">Community Service</h4>
              <p className="text-gray-600">
                Voluntary community projects including environmental cleanups, health campaigns, and more.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
              <div className="bg-red-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <i className='bx bx-trophy text-2xl text-red-600'></i>
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-2">Competitions</h4>
              <p className="text-gray-600">
                Inter-unit and state-level competitions in various skills and activities.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
              <div className="bg-cyan-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <i className='bx bx-calendar-event text-2xl text-cyan-600'></i>
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-2">Special Events</h4>
              <p className="text-gray-600">
                Parades, ceremonies, and participation in national events and celebrations.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
              <div>
                <p className="text-5xl md:text-6xl font-bold mb-2">33</p>
                <p className="text-blue-200">Local Government Areas</p>
              </div>
              <div>
                <p className="text-5xl md:text-6xl font-bold mb-2">100+</p>
                <p className="text-blue-200">Active Units</p>
              </div>
              <div>
                <p className="text-5xl md:text-6xl font-bold mb-2">37+</p>
                <p className="text-blue-200">Years of Service</p>
              </div>
              <div>
                <p className="text-5xl md:text-6xl font-bold mb-2">1000+</p>
                <p className="text-blue-200">Active Members</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            Join Us Today
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Be part of the legacy. Join Man O&apos; War Oyo State Command and make a difference.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all shadow-lg hover:shadow-xl"
            >
              <i className='bx bx-user-plus mr-2'></i>
              Become a Member
            </Link>
            <Link
              href="/area-commands"
              className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all"
            >
              <i className='bx bx-map mr-2'></i>
              Find Your Area Command
            </Link>
          </div>
        </div>
      </div>

      {/* Location Info */}
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-4 rounded-full">
                <i className='bx bx-map-pin text-3xl text-blue-600'></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">State Command Headquarters</h3>
                <p className="text-gray-700 mb-1">
                  <strong>Address:</strong> Army Day Primary School, Iwo Road, Ibadan, Oyo State
                </p>
                <p className="text-gray-600">
                  The State Command office serves as the central coordination point for all 33 Area Commands 
                  and over 100 units across Oyo State.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
