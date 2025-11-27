"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SignUp() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    unitCommand: "",
    rank: "",
    profileImage: null as File | null,
  });

  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log('Submitting registration...', formData);

    // Submit to API
    fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        unitCommand: formData.unitCommand,
        rank: formData.rank,
        profileImage: imagePreview,
      }),
    })
      .then(async response => {
        const data = await response.json();
        console.log('Response:', data);
        
        if (response.ok && data.user) {
          alert('Registration successful! Redirecting to login...');
          window.location.href = '/login';
        } else {
          alert('Registration failed: ' + (data.error || JSON.stringify(data)));
          console.error('Registration error:', data);
        }
      })
      .catch(error => {
        console.error('Registration error:', error);
        alert('Registration failed: ' + error.message);
      });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData({
        ...formData,
        profileImage: file,
      });
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Logo Header */}
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND</h3>
      </div>
      
      {/* Navigation */}
      <Navbar />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4 py-12">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-blue-100">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-blue-900 mb-2">Join Man O&apos; War</h2>
              <p className="text-gray-600">Create your account to get started</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Profile Picture Upload */}
              <div className="flex flex-col items-center mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3 text-center">
                  Profile Picture
                </label>
                <div className="relative">
                  <div className="w-32 h-32 rounded-full border-4 border-blue-200 overflow-hidden bg-gray-100 flex items-center justify-center relative">
                    {imagePreview ? (
                      <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                    ) : (
                      <i className='bx bx-user text-6xl text-gray-400'></i>
                    )}
                  </div>
                  <label
                    htmlFor="profileImage"
                    className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full cursor-pointer shadow-lg transition-all"
                  >
                    <i className='bx bx-camera text-xl'></i>
                  </label>
                  <input
                    type="file"
                    id="profileImage"
                    name="profileImage"
                    onChange={handleImageChange}
                    accept="image/*"
                    className="hidden"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">Click camera icon to upload photo</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    placeholder="+234 800 000 0000"
                  />
                </div>

                <div>
                  <label htmlFor="unitCommand" className="block text-sm font-semibold text-gray-700 mb-2">
                    Unit Command
                  </label>
                  <select
                    id="unitCommand"
                    name="unitCommand"
                    value={formData.unitCommand}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                  >
                    <option value="">Select Unit Command</option>
                    <option value="Afijio">Afijio</option>
                    <option value="Akinyele">Akinyele</option>
                    <option value="Atiba">Atiba</option>
                    <option value="Atisbo">Atisbo</option>
                    <option value="Egbeda">Egbeda</option>
                    <option value="Ibadan North">Ibadan North</option>
                    <option value="Ibadan North East">Ibadan North East</option>
                    <option value="Ibadan North West">Ibadan North West</option>
                    <option value="Ibadan South East">Ibadan South East</option>
                    <option value="Ibadan South West">Ibadan South West</option>
                    <option value="Ibarapa Central">Ibarapa Central</option>
                    <option value="Ibarapa East">Ibarapa East</option>
                    <option value="Ibarapa North">Ibarapa North</option>
                    <option value="Ido">Ido</option>
                    <option value="Irepo">Irepo</option>
                    <option value="Iseyin">Iseyin</option>
                    <option value="Itesiwaju">Itesiwaju</option>
                    <option value="Iwajowa">Iwajowa</option>
                    <option value="Kajola">Kajola</option>
                    <option value="Lagelu">Lagelu</option>
                    <option value="Ogbomoso North">Ogbomoso North</option>
                    <option value="Ogbomoso South">Ogbomoso South</option>
                    <option value="Ogo Oluwa">Ogo Oluwa</option>
                    <option value="Olorunsogo">Olorunsogo</option>
                    <option value="Oluyole">Oluyole</option>
                    <option value="Ona Ara">Ona Ara</option>
                    <option value="Orelope">Orelope</option>
                    <option value="Ori Ire">Ori Ire</option>
                    <option value="Oyo East">Oyo East</option>
                    <option value="Oyo West">Oyo West</option>
                    <option value="Saki East">Saki East</option>
                    <option value="Saki West">Saki West</option>
                    <option value="Surulere">Surulere</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="rank" className="block text-sm font-semibold text-gray-700 mb-2">
                  Rank
                </label>
                <select
                  id="rank"
                  name="rank"
                  value={formData.rank}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                >
                  <option value="">Select Rank</option>
                  <option value="CADET">Cadet</option>
                  <option value="RECRUIT">Recruit</option>
                  <option value="MEMBER">Member</option>
                  <option value="OFFICER">Officer</option>
                  <option value="COMMANDER">Commander</option>
                  <option value="SENIOR_COMMANDER">Senior Commander</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    placeholder="Minimum 8 characters"
                  />
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    minLength={8}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    placeholder="Re-enter password"
                  />
                </div>
              </div>

              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="w-4 h-4 mt-1 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                  I agree to the{" "}
                  <Link href="#" className="text-blue-600 hover:text-blue-800 font-semibold">
                    Terms and Conditions
                  </Link>{" "}
                  and{" "}
                  <Link href="#" className="text-blue-600 hover:text-blue-800 font-semibold">
                    Privacy Policy
                  </Link>
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Create Account
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-600 hover:text-blue-800 font-semibold">
                  Sign In
                </Link>
              </p>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link href="/" className="text-blue-600 hover:text-blue-800 font-semibold">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
