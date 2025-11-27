"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SignUp() {
  const [formData, setFormData] = useState({
    nationalIdCardNumber: "",
    stateFormNumber: "",
    surname: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    whatsappNumber: "",
    password: "",
    confirmPassword: "",
    areaCommand: "",
    unitCommand: "",
    rank: "",
    position: "",
    yearOfRankConfirmation: "",
    yearOfIntake: "",
    homeAddress: "",
    educationQualification: "",
    occupation: "",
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
        nationalIdCardNumber: formData.nationalIdCardNumber,
        stateFormNumber: formData.stateFormNumber,
        surname: formData.surname,
        firstName: formData.firstName,
        lastName: formData.lastName,
        fullName: `${formData.surname} ${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone,
        whatsappNumber: formData.whatsappNumber,
        password: formData.password,
        areaCommand: formData.areaCommand,
        unitCommand: formData.unitCommand,
        rank: formData.rank,
        position: formData.position,
        yearOfRankConfirmation: formData.yearOfRankConfirmation,
        yearOfIntake: formData.yearOfIntake,
        homeAddress: formData.homeAddress,
        educationQualification: formData.educationQualification,
        occupation: formData.occupation,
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
        <div className="max-w-4xl w-full">
          <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-blue-100">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-blue-900 mb-2">Join Man O&apos; War</h2>
              <p className="text-gray-600">Complete the registration form below</p>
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

              {/* ID Numbers Section */}
              <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                <h3 className="font-bold text-blue-900 mb-4 flex items-center">
                  <i className='bx bx-id-card mr-2 text-xl'></i>
                  Identification Numbers
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="nationalIdCardNumber" className="block text-sm font-semibold text-gray-700 mb-2">
                      National ID Card Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="nationalIdCardNumber"
                      name="nationalIdCardNumber"
                      value={formData.nationalIdCardNumber}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="e.g. 12345678901"
                    />
                  </div>

                  <div>
                    <label htmlFor="stateFormNumber" className="block text-sm font-semibold text-gray-700 mb-2">
                      State Form Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="stateFormNumber"
                      name="stateFormNumber"
                      value={formData.stateFormNumber}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="e.g. OYO/2024/001"
                    />
                  </div>
                </div>
              </div>

              {/* Personal Information Section */}
              <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
                <h3 className="font-bold text-green-900 mb-4 flex items-center">
                  <i className='bx bx-user mr-2 text-xl'></i>
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="surname" className="block text-sm font-semibold text-gray-700 mb-2">
                      Surname <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="surname"
                      name="surname"
                      value={formData.surname}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="Family name"
                    />
                  </div>

                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="Given name"
                    />
                  </div>

                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="Other name"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Information Section */}
              <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
                <h3 className="font-bold text-purple-900 mb-4 flex items-center">
                  <i className='bx bx-phone mr-2 text-xl'></i>
                  Contact Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                      placeholder="080 0000 0000"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="whatsappNumber" className="block text-sm font-semibold text-gray-700 mb-2">
                      WhatsApp Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="whatsappNumber"
                      name="whatsappNumber"
                      value={formData.whatsappNumber}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="080 0000 0000"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="homeAddress" className="block text-sm font-semibold text-gray-700 mb-2">
                      Home Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="homeAddress"
                      name="homeAddress"
                      value={formData.homeAddress}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
                      placeholder="Full residential address"
                    />
                  </div>
                </div>
              </div>

              {/* Man O' War Details Section */}
              <div className="bg-orange-50 p-4 rounded-lg border-2 border-orange-200">
                <h3 className="font-bold text-orange-900 mb-4 flex items-center">
                  <i className='bx bx-shield mr-2 text-xl'></i>
                  Man O&apos; War Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="areaCommand" className="block text-sm font-semibold text-gray-700 mb-2">
                      Area Command <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="areaCommand"
                      name="areaCommand"
                      value={formData.areaCommand}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    >
                      <option value="">Select Area Command</option>
                      <option value="Ibadan">Ibadan</option>
                      <option value="Ogbomoso">Ogbomoso</option>
                      <option value="Oyo">Oyo</option>
                      <option value="Iseyin">Iseyin</option>
                      <option value="Saki">Saki</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="unitCommand" className="block text-sm font-semibold text-gray-700 mb-2">
                      Unit Command <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="unitCommand"
                      name="unitCommand"
                      value={formData.unitCommand}
                      onChange={handleChange}
                      required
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

                  <div>
                    <label htmlFor="rank" className="block text-sm font-semibold text-gray-700 mb-2">
                      Rank <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="rank"
                      name="rank"
                      value={formData.rank}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    >
                      <option value="">Select Rank</option>
                      <option value="PRIVATE">Private</option>
                      <option value="LANCE_CORPORAL">Lance Corporal</option>
                      <option value="CORPORAL">Corporal</option>
                      <option value="SERGEANT">Sergeant</option>
                      <option value="INSPECTOR">Inspector</option>
                      <option value="CHIEF_INSPECTOR">Chief Inspector</option>
                      <option value="ASSISTANT_SUPERINTENDENT">Assistant Superintendent of Man O&apos; War</option>
                      <option value="DEPUTY_SUPERINTENDENT">Deputy Superintendent of Man O&apos; War</option>
                      <option value="CHIEF_SUPERINTENDENT">Chief Superintendent of Man O&apos; War</option>
                      <option value="ASSISTANT_MOW_COMMANDER">Assistant Man O&apos; War Commander</option>
                      <option value="DEPUTY_MOW_COMMANDER">Deputy Man O&apos; War Commander</option>
                      <option value="COMMANDER">Commander</option>
                      <option value="ASSISTANT_NATIONAL_COMMANDER">Assistant National Commander</option>
                      <option value="DEPUTY_NATIONAL_COMMANDER">Deputy National Commander</option>
                      <option value="NATIONAL_COMMANDER">National Commander</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="position" className="block text-sm font-semibold text-gray-700 mb-2">
                      Position <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="position"
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="e.g. Commandant, Secretary, Treasurer"
                    />
                  </div>

                  <div>
                    <label htmlFor="yearOfRankConfirmation" className="block text-sm font-semibold text-gray-700 mb-2">
                      Year of Rank Confirmation <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      id="yearOfRankConfirmation"
                      name="yearOfRankConfirmation"
                      value={formData.yearOfRankConfirmation}
                      onChange={handleChange}
                      required
                      min="1960"
                      max="2099"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="e.g. 2024"
                    />
                  </div>

                  <div>
                    <label htmlFor="yearOfIntake" className="block text-sm font-semibold text-gray-700 mb-2">
                      Year of Intake <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      id="yearOfIntake"
                      name="yearOfIntake"
                      value={formData.yearOfIntake}
                      onChange={handleChange}
                      required
                      min="1960"
                      max="2099"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="e.g. 2020"
                    />
                  </div>
                </div>
              </div>

              {/* Education & Occupation Section */}
              <div className="bg-cyan-50 p-4 rounded-lg border-2 border-cyan-200">
                <h3 className="font-bold text-cyan-900 mb-4 flex items-center">
                  <i className='bx bx-briefcase mr-2 text-xl'></i>
                  Education & Occupation
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="educationQualification" className="block text-sm font-semibold text-gray-700 mb-2">
                      Education Qualification <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="educationQualification"
                      name="educationQualification"
                      value={formData.educationQualification}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    >
                      <option value="">Select Qualification</option>
                      <option value="SSCE">SSCE/O&apos;Level</option>
                      <option value="OND">OND</option>
                      <option value="NCE">NCE</option>
                      <option value="HND">HND</option>
                      <option value="BSc">BSc/BA</option>
                      <option value="MSc">MSc/MA</option>
                      <option value="PhD">PhD</option>
                      <option value="Others">Others</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="occupation" className="block text-sm font-semibold text-gray-700 mb-2">
                      Occupation <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="occupation"
                      name="occupation"
                      value={formData.occupation}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="e.g. Teacher, Engineer, Business Owner"
                    />
                  </div>
                </div>
              </div>

              {/* Password Section */}
              <div className="bg-red-50 p-4 rounded-lg border-2 border-red-200">
                <h3 className="font-bold text-red-900 mb-4 flex items-center">
                  <i className='bx bx-lock mr-2 text-xl'></i>
                  Security
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
