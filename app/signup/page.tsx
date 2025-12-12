"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";

// Area Commands and their Unit Commands mapping (from area-commands page)
const areaCommandsData: { [key: string]: string[] } = {
  "AFIJIO": ["Orogun", "Ajibode", "Sasa", "Ojoo", "Akingbile", "Moniya", "Otun"],
  "AKINYELE": ["Orogun", "Ajibode", "Sasa", "Ojoo", "Akingbile", "Moniya", "Otun"],
  "ATIBA": ["ISALE-OYO Unit", "EMMANUEL ALAYANDE UNIVERSIT OF EDUCATION Unit", "SAABO Unit", "F.G.G.C Unit"],
  "ATISBO": ["ISALE-OYO Unit", "EMMANUEL ALAYANDE UNIVERSIT OF EDUCATION Unit", "SAABO Unit", "F.G.G.C Unit"],
  "EGBEDA": ["Olode Unit", "Gbagi Unit", "Badeku Unit", "Ogungbade Unit", "Macc Unit"],
  "IBADAN NORTH": ["MOKOLA Unit", "ORITA-MEFA Unit", "ALARO Unit", "IJOKODO Unit", "AGBOWO Unit", "ASHI Unit", "G.R.A. Unit", "SABO Unit", "SANGO Unit", "BODIJA Unit"],
  "IBADAN NORTH EAST": ["IWOROAD Unit", "OREMEJI Unit", "AGUGU Unit", "OLUBADAN UNIT", "AAUA UNIT"],
  "IBADAN NORTH WEST": ["Eleyele Central Command", "Onireke Command", "Federal Cooperative Command", "Federal Forestry Command", "Hygiene Command"],
  "IBADAN SOUTH EAST": ["AJET COMMAND", "ICA COMMAND", "KUDETI COMMAND", "MOLETE COMMAND", "ODINJO COMMAND", "ONIYERE COMMAND", "OSUNGBADE COMMAND"],
  "IBADAN SOUTH WEST": ["Ring Road Unit", "Challenge Unit", "Aleshinloye Unit", "Oke-Ado Unit"],
  "IBARAPA CENTRAL": ["IFELOJU", "BABA ASO", "IBEREKODO", "OKE ISERIN", "IGBOORA CENTRAL", "OKE ODO", "IDERE", "EJIWERE"],
  "IBARAPA EAST": ["Eruwa Central", "Eruwa North", "Eruwa South", "Lanlate"],
  "IBARAPA NORTH": ["Ayete", "Igangan", "Tapa", "Idere"],
  "IDO": ["Apata Unit", "Omi-Adio Unit", "Bembo Unit", "Ido Unit", "Apete Unit", "Orisun Unit", "Bako Unit", "Owode Unit", "Idisin Unit"],
  "IREPO": ["Kisi Central", "Kisi North", "Kisi South", "Kisi East"],
  "ISEYIN": ["ADO AWA", "EBEDI", "OSOOGUN"],
  "ITESIWAJU": ["BABAODE", "IPAPO", "OKAKA", "OTU"],
  "IWAJOWA": ["IGANNA", "ILERO", "ISEMI-ILE", "IWERE-ILE", "SURPRISE"],
  "KAJOLA": ["IGANNA", "ILERO", "ISEMI-ILE", "IWERE-ILE", "SURPRISE"],
  "LAGELU": ["ADELEYE COMMAND", "AGRIC COMMAND", "IKUMAPAYI COMMAND", "KUTE COMMAND", "MONATAN COMMAND", "OLORUNDA COMMAND"],
  "OGBOMOSHO NORTH": ["Aaje Unit", "Best Legacy", "Lautech", "Oke-Owode Unit", "Ori-oke Unit", "Orita-naira Unit"],
  "OGBOMOSHO SOUTH": ["Takie Unit", "Isale General Unit", "Caretaker Unit", "Masifa Unit"],
  "OGO-OLUWA": ["Ajawa Unit", "Idewure Unit", "Lagbedu Unit", "Obada Unit"],
  "OLORUNSOGO": ["Igbeti Central", "Igbeti North", "Igbeti South", "Igbeti West"],
  "OLUYOLE": ["ABAAFA UNIT", "CHALLENGE UNIT", "MUSLIM UNIT", "OLUNDE UNIT", "SANYO UNIT", "TMM UNIT"],
  "ONA-ARA": ["Afcas Command", "Bioku Araba Command", "Idiroco Command", "Moga Command", "Ogbere Oloba Command", "Olounsogo Command"],
  "ORELOPE": ["Igboho Central", "Igboho North", "Igboho South", "Igboho East"],
  "ORI-IRE": ["Okeho Central", "Okeho North", "Okeho South", "Okeho West"],
  "OYO EAST": ["DAY STAR Unit", "DURBA Unit", "GTC Unit", "OBA ADEYEMI Unit", "PEACE Unit"],
  "OYO WEST": ["Emmanuel Alayande Model Unit", "Fasola Unit", "Isokun Unit", "Ladigbolu Unit", "Opapa Unit", "Oyo-Central Unit"],
  "SAKI EAST": ["16hill - Ogboroo", "Agbonle", "Alamodu", "Oje-owode", "Sepeteri"],
  "SAKI WEST": ["Ajegunle Unit", "Alade Unit", "Asabari Unit", "Challenge Unit", "Down-hill Unit", "Tops Unit"],
  "SURULERE": ["Gambari Unit Command", "Iresapa Command", "Oko Command"],
};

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
    specialDepartment: "",
    profileImage: null as File | null,
  });

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [availableUnits, setAvailableUnits] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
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
        specialDepartment: formData.specialDepartment,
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
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // If Area Command changes, update available Unit Commands
    if (name === "areaCommand") {
      setAvailableUnits(areaCommandsData[value] || []);
      setFormData({
        ...formData,
        areaCommand: value,
        unitCommand: "", // Reset unit command when area changes
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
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
          <div className="mb-4">
            <BackButton />
          </div>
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
                      <option value="AFIJIO">AFIJIO</option>
                      <option value="AKINYELE">AKINYELE</option>
                      <option value="ATIBA">ATIBA</option>
                      <option value="ATISBO">ATISBO</option>
                      <option value="EGBEDA">EGBEDA</option>
                      <option value="IBADAN NORTH">IBADAN NORTH</option>
                      <option value="IBADAN NORTH EAST">IBADAN NORTH EAST</option>
                      <option value="IBADAN NORTH WEST">IBADAN NORTH WEST</option>
                      <option value="IBADAN SOUTH EAST">IBADAN SOUTH EAST</option>
                      <option value="IBADAN SOUTH WEST">IBADAN SOUTH WEST</option>
                      <option value="IBARAPA CENTRAL">IBARAPA CENTRAL</option>
                      <option value="IBARAPA EAST">IBARAPA EAST</option>
                      <option value="IBARAPA NORTH">IBARAPA NORTH</option>
                      <option value="IDO">IDO</option>
                      <option value="IREPO">IREPO</option>
                      <option value="ISEYIN">ISEYIN</option>
                      <option value="ITESIWAJU">ITESIWAJU</option>
                      <option value="IWAJOWA">IWAJOWA</option>
                      <option value="KAJOLA">KAJOLA</option>
                      <option value="LAGELU">LAGELU</option>
                      <option value="OGBOMOSHO NORTH">OGBOMOSHO NORTH</option>
                      <option value="OGBOMOSHO SOUTH">OGBOMOSHO SOUTH</option>
                      <option value="OGO-OLUWA">OGO-OLUWA</option>
                      <option value="OLORUNSOGO">OLORUNSOGO</option>
                      <option value="OLUYOLE">OLUYOLE</option>
                      <option value="ONA-ARA">ONA-ARA</option>
                      <option value="ORELOPE">ORELOPE</option>
                      <option value="ORI-IRE">ORI-IRE</option>
                      <option value="OYO EAST">OYO EAST</option>
                      <option value="OYO WEST">OYO WEST</option>
                      <option value="SAKI EAST">SAKI EAST</option>
                      <option value="SAKI WEST">SAKI WEST</option>
                      <option value="SURULERE">SURULERE</option>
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
                      disabled={!formData.areaCommand}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      <option value="">
                        {formData.areaCommand ? "Select Unit Command" : "Select Area Command First"}
                      </option>
                      {availableUnits.map((unit) => (
                        <option key={unit} value={unit}>
                          {unit}
                        </option>
                      ))}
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
                      <option value="ASSISTANT_SUPERINTENDENT_II">Assistant Superintendent II</option>
                      <option value="ASSISTANT_SUPERINTENDENT_I">Assistant Superintendent I</option>
                      <option value="DEPUTY_SUPERINTENDENT">Deputy Superintendent</option>
                      <option value="SUPERINTENDENT">Superintendent</option>
                      <option value="ASSISTANT_SUPERINTENDENT">Assistant Superintendent</option>
                      <option value="CHIEF_SUPERINTENDENT">Chief Superintendent</option>
                      <option value="ASSISTANT_COMMANDER">Assistant Commander</option>
                      <option value="DEPUTY_COMMANDER">Deputy Commander</option>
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

                  <div className="md:col-span-2">
                    <label htmlFor="specialDepartment" className="block text-sm font-semibold text-gray-700 mb-2">
                      Special Department <span className="text-gray-500">(Optional)</span>
                    </label>
                    <select
                      id="specialDepartment"
                      name="specialDepartment"
                      value={formData.specialDepartment}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    >
                      <option value="">None - Select if applicable</option>
                      <option value="Medical">Medical</option>
                      <option value="Engineering">Engineering</option>
                      <option value="Communications">Communications</option>
                      <option value="Intelligence">Intelligence</option>
                      <option value="Logistics">Logistics</option>
                      <option value="Training">Training</option>
                      <option value="Finance">Finance</option>
                      <option value="Legal">Legal</option>
                      <option value="Administration">Administration</option>
                    </select>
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
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating Account...
                  </>
                ) : (
                  'Create Account'
                )}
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
