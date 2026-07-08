"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { getAuthHeaders } from "@/lib/authClient";

interface Commander {
  id: string;
  title: string;
  value: string; // Format: "Years||Description"
  imageUrl: string;
  order: number;
}

export default function PastCommanders() {
  const [commanders, setCommanders] = useState<Commander[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCommanders();
  }, []);

  const fetchCommanders = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/content?section=past-commanders&activeOnly=true', { headers: getAuthHeaders() });
      const data = await response.json();
      
      if (Array.isArray(data)) {
        setCommanders(data.sort((a, b) => a.order - b.order));
      }
    } catch (error) {
      console.error('Failed to fetch past commanders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const parseCommanderData = (value: string) => {
    const parts = value.split('||');
    return {
      years: parts[0] || '',
      description: parts[1] || ''
    };
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Logo Header */}
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND</h3>
      </div>
      
      {/* Navigation */}
      
      <div className="py-8 px-4">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="mb-4">
            <BackButton />
          </div>
          <h1 className="text-4xl font-bold text-center mt-4 mb-4 text-blue-900">
            Meet Our Past State Commanders
          </h1>
          <p className="text-center text-gray-600 mb-12 text-lg">and their Years of Service</p>
          
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-8">
              {commanders.map((commander) => {
                const { years } = parseCommanderData(commander.value);
                return (
                  <div
                    key={commander.id}
                    className="bg-white border-2 border-blue-100 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:border-blue-400"
                  >
                    <div className="relative w-full" style={{ height: "240px" }}>
                      <Image
                        src={commander.imageUrl}
                        alt={commander.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5 bg-gradient-to-b from-white to-blue-50">
                      <h2 className="text-base font-bold mb-2 text-blue-900 leading-tight">{commander.title}</h2>
                      <p className="text-blue-600 text-sm font-semibold bg-blue-100 inline-block px-3 py-1 rounded-full">{years}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
