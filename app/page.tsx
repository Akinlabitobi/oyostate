"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";

interface Event {
  id: string;
  title: string;
  description: string;
  location: string | null;
  eventDate: string;
  eventTime: string | null;
  eventType: string;
  imageUrl: string | null;
  carouselImages: string[];
}

// Event Card Carousel Component
function EventCardCarousel({ images, title }: { images: string[], title: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  if (images.length === 0) return null;

  return (
    <div className="relative w-full h-48 overflow-hidden">
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-500 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={img}
            alt={`${title} - Image ${index + 1}`}
            fill
            className="object-cover"
          />
        </div>
      ))}
      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-white w-4' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [leadershipContent, setLeadershipContent] = useState<any[]>([]);
  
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

  // Fetch upcoming events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch('/api/events?upcoming=true&limit=6');
        const data = await response.json();
        // Handle both array and object responses
        if (Array.isArray(data)) {
          setUpcomingEvents(data);
        } else if (data.events && Array.isArray(data.events)) {
          setUpcomingEvents(data.events);
        } else {
          setUpcomingEvents([]);
        }
      } catch (error) {
        console.error('Error fetching events:', error);
        setUpcomingEvents([]);
      } finally {
        setLoadingEvents(false);
      }
    };
    fetchEvents();
  }, []);

  // Fetch leadership content
  useEffect(() => {
    const fetchLeadership = async () => {
      try {
        const response = await fetch('/api/content?section=leadership&activeOnly=true');
        const data = await response.json();
        if (Array.isArray(data)) {
          setLeadershipContent(data.sort((a, b) => a.order - b.order));
        }
      } catch (error) {
        console.error('Error fetching leadership:', error);
      }
    };
    fetchLeadership();
  }, []);

  const formatEventDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'TRAINING': return 'bg-blue-500';
      case 'MEETING': return 'bg-green-500';
      case 'PARADE': return 'bg-purple-500';
      case 'COMMUNITY_SERVICE': return 'bg-orange-500';
      case 'CELEBRATION': return 'bg-pink-500';
      case 'WORKSHOP': return 'bg-teal-500';
      default: return 'bg-gray-500';
    }
  };

  const formatEventType = (type: string) => {
    return type.split('_').map(word => word.charAt(0) + word.slice(1).toLowerCase()).join(' ');
  };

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
          {leadershipContent.length > 0 ? (
            leadershipContent.map((leader) => {
              const valueParts = leader.value.split('||');
              const subtitle = valueParts.length > 1 ? valueParts[0] : '';
              const description = valueParts.length > 1 ? valueParts[1] : valueParts[0];
              
              return (
                <div key={leader.id} className="py-3">
                  <div className="card">
                    {leader.imageUrl && (
                      <div className="relative w-full" style={{ height: "350px" }}>
                        <Image
                          src={leader.imageUrl}
                          alt={leader.title || 'Leader'}
                          fill
                          className="object-contain"
                          style={{ padding: "10px" }}
                        />
                      </div>
                    )}
                    <div className="card-body">
                      <h5 className="card-titel text-center">{leader.title}</h5>
                      {subtitle && (
                        <p className="text-center font-semibold text-blue-800">{subtitle}</p>
                      )}
                      <p className="text-center text-sm mt-2">
                        {description}
                      </p>
                      <div id="btn2" className="text-center mt-4">
                        <button>View More</button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            // Fallback to hardcoded content if no data in database
            <>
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
                      The State Commander is the highest-ranking officer of the Oyo State Command, providing strategic leadership and direction for all operations. He oversees all departments, ensures effective coordination between units, and represents the organization in state-level engagements and initiatives.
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
            </>
          )}
          <div className="py-3">
            <div className="card">
              <div className="relative w-full" style={{ height: "350px" }}>
                <Image
                  src="/image/finance.jpeg"
                  alt="DC Finance"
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
                  src="/image/ijoba.jpeg"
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
                  src="/image/information.jpeg"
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
                  The State Provost oversees the discipline and training of all members, ensuring adherence to the organization&apos;s code of conduct and operational standards. He coordinates training programs and maintains the integrity of the corps.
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
                  src="/image/medical.jpeg"
                  alt="State Medical"
                  fill
                  className="object-contain"
                  style={{ padding: "10px" }}
                />
              </div>
              <div className="card-body">
                <h5 className="card-titel text-center">AMC SULAIMAN WALIU ABIODUN</h5>
                <p className="text-center font-semibold text-blue-800">AC WELFARE AND MEDICAL SERVICE</p>
                <p className="text-center text-sm">
                  The Assistant Commandant Welfare and Medical Service is responsible for the health, well-being, and social welfare of all members. He oversees medical services, welfare programs, and ensures members receive necessary support and care.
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
                  src="/image/chief-of-staff.jpg"
                  alt="Chief of Staff"
                  fill
                  className="object-contain"
                  style={{ padding: "10px" }}
                />
              </div>
              <div className="card-body">
                <h5 className="card-titel text-center">DMC ( ENGR) OLASUPO SUNDAY PhD</h5>
                <p className="text-center font-semibold text-blue-800">Chief of Staff</p>
                <p className="text-center text-sm">
                  The Chief of Staff to the State Commander serves as the principal advisor and coordinator of all administrative and operational activities. He manages the State Commander&apos;s office, ensures seamless communication across all departments, and oversees the implementation of strategic initiatives.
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

      {/* Upcoming Events Section */}
      <div className="container mx-auto px-4 py-16 bg-gradient-to-b from-blue-50 to-white">
        <h3 className="text-center text-4xl font-bold mb-4 text-blue-900">
          UPCOMING EVENTS
        </h3>
        <p className="text-center text-gray-600 mb-12 text-lg">Stay updated with our scheduled activities and programs</p>
        
        {loadingEvents ? (
          <div className="text-center py-12">
            <i className='bx bx-loader-alt bx-spin text-5xl text-blue-600 mb-4'></i>
            <p className="text-gray-600">Loading events...</p>
          </div>
        ) : upcomingEvents.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-lg max-w-2xl mx-auto">
            <i className='bx bx-calendar-x text-6xl text-gray-400 mb-4'></i>
            <p className="text-gray-600 text-lg font-semibold">No upcoming events at the moment</p>
            <p className="text-gray-500 text-sm mt-2">Check back later for new events</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                {event.carouselImages && event.carouselImages.length > 0 ? (
                  <div className="relative">
                    <EventCardCarousel images={event.carouselImages} title={event.title} />
                    <div className={`absolute top-4 left-4 ${getEventTypeColor(event.eventType)} text-white text-xs font-bold px-3 py-1 rounded-full z-10`}>
                      {formatEventType(event.eventType)}
                    </div>
                  </div>
                ) : event.imageUrl ? (
                  <div className="relative w-full h-48">
                    <Image
                      src={event.imageUrl}
                      alt={event.title}
                      fill
                      className="object-cover"
                    />
                    <div className={`absolute top-4 left-4 ${getEventTypeColor(event.eventType)} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                      {formatEventType(event.eventType)}
                    </div>
                  </div>
                ) : (
                  <div className="relative w-full h-48 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                    <i className='bx bx-calendar-event text-6xl text-white opacity-50'></i>
                    <div className={`absolute top-4 left-4 ${getEventTypeColor(event.eventType)} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                      {formatEventType(event.eventType)}
                    </div>
                  </div>
                )}
                <div className="p-6">
                  <h4 className="text-xl font-bold text-blue-900 mb-2">{event.title}</h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600 text-sm">
                      <i className='bx bx-calendar text-blue-600 mr-2 text-lg'></i>
                      <span>{formatEventDate(event.eventDate)}</span>
                    </div>
                    {event.eventTime && (
                      <div className="flex items-center text-gray-600 text-sm">
                        <i className='bx bx-time text-blue-600 mr-2 text-lg'></i>
                        <span>{event.eventTime}</span>
                      </div>
                    )}
                    {event.location && (
                      <div className="flex items-center text-gray-600 text-sm">
                        <i className='bx bx-map text-blue-600 mr-2 text-lg'></i>
                        <span>{event.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Upcoming Events Section */}

      <Footer />
    </div>
  );
}
