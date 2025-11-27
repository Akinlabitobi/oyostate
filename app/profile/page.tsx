"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Profile() {
  // Initialize with empty data
  const [userData, setUserData] = useState({
    fullName: "",
    email: "",
    phone: "",
    unitCommand: "",
    rank: "",
    membershipId: "",
    joinDate: "",
    address: "",
    dateOfBirth: "",
    gender: "",
    emergencyContact: "",
    profileImage: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string>('');
  const [userId, setUserId] = useState<string>('');
  const [activities, setActivities] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [showMembers, setShowMembers] = useState(false);
  const [userPosition, setUserPosition] = useState<string>('');
  const [userAreaCommand, setUserAreaCommand] = useState<string>('');
  const [userUnitCommand, setUserUnitCommand] = useState<string>('');
  const [financeRecords, setFinanceRecords] = useState<any[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [disciplinaryActions, setDisciplinaryActions] = useState<any[]>([]);
  const [userStatus, setUserStatus] = useState<string>('');

  // Load user data from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setUserRole(user.role || '');
        setUserId(user.id || '');
        setUserPosition(user.position || '');
        setUserAreaCommand(user.areaCommand || '');
        setUserUnitCommand(user.unitCommand || '');
        setUserStatus(user.status || '');
        
        // Format the join date
        const joinDate = user.joinDate ? new Date(user.joinDate).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }) : '';
        
        // Format the rank to be human-readable
        const formatRank = (rank: string) => {
          return rank.split('_').map(word => 
            word.charAt(0) + word.slice(1).toLowerCase()
          ).join(' ');
        };
        
        setUserData({
          fullName: user.fullName || "",
          email: user.email || "",
          phone: user.phone || "",
          unitCommand: user.unitCommand?.name || "",
          rank: formatRank(user.rank || ""),
          membershipId: user.membershipId || "",
          joinDate: joinDate,
          address: user.address || "",
          dateOfBirth: user.dateOfBirth || "",
          gender: user.gender || "",
          emergencyContact: user.emergencyContact || "",
          profileImage: user.profileImage || "",
        });
        
        // Fetch user activities
        if (user.id) {
          fetch(`/api/activities?userId=${user.id}`)
            .then(res => res.json())
            .then(data => {
              if (data.activities) {
                setActivities(data.activities.slice(0, 5)); // Show only 5 recent activities
              }
            })
            .catch(err => console.error('Error fetching activities:', err));

          // Check if user is Area Commander or Unit Leader and fetch members
          const isAreaCommander = user.position?.toLowerCase().includes('area commander');
          const isUnitLeader = user.position?.toLowerCase().includes('unit') || 
                              user.position?.toLowerCase().includes('commander');
          
          if (isAreaCommander || isUnitLeader) {
            setShowMembers(true);
            fetch(`/api/members?userId=${user.id}`)
              .then(res => res.json())
              .then(data => {
                if (data.members) {
                  setMembers(data.members);
                }
              })
              .catch(err => console.error('Error fetching members:', err));
          }

          // Fetch finance records for this user
          fetch(`/api/finance?userId=${user.id}`)
            .then(res => res.json())
            .then(data => {
              if (Array.isArray(data)) {
                setFinanceRecords(data.slice(0, 10)); // Show only recent 10 records
              }
            })
            .catch(err => console.error('Error fetching finance records:', err));

          // Fetch donations from this user
          fetch(`/api/donations?userId=${user.id}`)
            .then(res => res.json())
            .then(data => {
              if (Array.isArray(data)) {
                setDonations(data.slice(0, 10)); // Show only recent 10 donations
              }
            })
            .catch(err => console.error('Error fetching donations:', err));

          // Fetch disciplinary actions for this user
          fetch(`/api/disciplinary?userId=${user.id}`)
            .then(res => res.json())
            .then(data => {
              if (Array.isArray(data)) {
                setDisciplinaryActions(data);
              }
            })
            .catch(err => console.error('Error fetching disciplinary actions:', err));
        }
      } catch (error) {
        console.error('Error loading user data:', error);
      }
    } else {
      // Redirect to login if no user data
      window.location.href = '/login';
    }
  }, []);

  const handleEdit = () => {
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    // Save logic here
    setIsEditing(false);
    console.log("Profile updated:", userData);
  };

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    // Redirect to login
    window.location.href = '/login';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImageUrl = reader.result as string;
        setImagePreview(newImageUrl);
        setUserData({
          ...userData,
          profileImage: newImageUrl,
        });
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
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-t-2xl p-8 text-white">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="relative w-32 h-32 rounded-full border-4 border-white overflow-hidden group">
                {(imagePreview || userData.profileImage) ? (
                  <Image
                    src={imagePreview || userData.profileImage}
                    alt={userData.fullName}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-blue-100 flex items-center justify-center">
                    <i className='bx bx-user text-6xl text-blue-600'></i>
                  </div>
                )}
                {isEditing && (
                  <label
                    htmlFor="profileImageUpload"
                    className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <i className='bx bx-camera text-3xl text-white'></i>
                  </label>
                )}
                <input
                  type="file"
                  id="profileImageUpload"
                  onChange={handleImageChange}
                  accept="image/*"
                  className="hidden"
                  disabled={!isEditing}
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold mb-2">{userData.fullName}</h1>
                <p className="text-blue-100 text-lg mb-1">{userData.rank} - {userData.unitCommand} Unit Command</p>
                <p className="text-blue-200 mb-2">Member ID: {userData.membershipId}</p>
                {/* Status Badge */}
                <div>
                  <span className={`px-3 py-1 rounded-lg text-sm font-semibold ${
                    userStatus === 'ACTIVE' ? 'bg-green-500 text-white' :
                    userStatus === 'UNDER_QUERY' ? 'bg-yellow-500 text-white' :
                    userStatus === 'UNDER_PUNISHMENT' ? 'bg-orange-500 text-white' :
                    userStatus === 'SUSPENDED' ? 'bg-red-500 text-white' :
                    userStatus === 'DISMISSED' ? 'bg-gray-700 text-white' :
                    'bg-gray-500 text-white'
                  }`}>
                    {userStatus === 'UNDER_QUERY' ? 'UNDER QUERY' :
                     userStatus === 'UNDER_PUNISHMENT' ? 'UNDER PUNISHMENT' :
                     userStatus}
                  </span>
                </div>
              </div>
              <div className="flex gap-3 flex-wrap">
                {/* Admin Dashboard Access for Commanders and Admins */}
                {(userRole === 'ADMIN' || userRole === 'COMMANDER' || userRole === 'SENIOR_COMMANDER' || userRole === 'STATE_COMMANDER' || userRole === 'AREA_COMMANDER') && (
                  <Link
                    href="/admin"
                    className="bg-yellow-400 text-blue-900 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition-all shadow-lg flex items-center gap-2"
                  >
                    <i className='bx bx-shield text-xl'></i>
                    Admin
                  </Link>
                )}
                
                <button
                  onClick={isEditing ? handleSave : handleEdit}
                  className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-2 rounded-lg font-semibold transition-all shadow-lg"
                >
                  {isEditing ? "Save Changes" : "Edit Profile"}
                </button>
                
                <button
                  onClick={handleLogout}
                  className="bg-red-500 text-white hover:bg-red-600 px-6 py-2 rounded-lg font-semibold transition-all shadow-lg flex items-center gap-2"
                >
                  <i className='bx bx-log-out text-xl'></i>
                  Logout
                </button>
                {isEditing && (
                  <button
                    onClick={() => setIsEditing(false)}
                    className="bg-red-500 text-white hover:bg-red-600 px-6 py-2 rounded-lg font-semibold transition-all"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-b-2xl shadow-2xl p-8 border-2 border-blue-100">
            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <Link href="/report" className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-6 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all text-center">
                <i className='bx bx-file text-4xl mb-2'></i>
                <h3 className="font-bold text-lg">Submit Report</h3>
                <p className="text-sm text-green-100">Send activity reports</p>
              </Link>
              
              <Link href="/activities" className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white p-6 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all text-center">
                <i className='bx bx-calendar text-4xl mb-2'></i>
                <h3 className="font-bold text-lg">My Activities</h3>
                <p className="text-sm text-purple-100">View your activities</p>
              </Link>
              
              <Link href="/messages" className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white p-6 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all text-center">
                <i className='bx bx-envelope text-4xl mb-2'></i>
                <h3 className="font-bold text-lg">Messages</h3>
                <p className="text-sm text-orange-100">View announcements</p>
              </Link>

              {/* Show attendance and financial report links for Unit Leaders and Area Commanders */}
              {showMembers && (
                <>
                  <Link href="/mark-attendance" className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-6 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all text-center">
                    <i className='bx bx-check-circle text-4xl mb-2'></i>
                    <h3 className="font-bold text-lg">Mark Attendance</h3>
                    <p className="text-sm text-blue-100">Record member attendance</p>
                  </Link>

                  <Link href="/financial-report" className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white p-6 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all text-center">
                    <i className='bx bx-receipt text-4xl mb-2'></i>
                    <h3 className="font-bold text-lg">Financial Report</h3>
                    <p className="text-sm text-teal-100">Record dues payment</p>
                  </Link>
                </>
              )}
            </div>

            {/* My Members Section - For Area Commanders and Unit Leaders */}
            {showMembers && members.length > 0 && (
              <div className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-2 border-blue-200">
                <h2 className="text-2xl font-bold text-blue-900 mb-4 flex items-center">
                  <i className='bx bx-group text-3xl mr-2'></i>
                  My Members
                  <span className="ml-3 bg-blue-600 text-white text-sm px-3 py-1 rounded-full">
                    {members.length} {members.length === 1 ? 'Member' : 'Members'}
                  </span>
                </h2>
                <p className="text-gray-600 mb-4">
                  {userPosition?.toLowerCase().includes('area commander') 
                    ? `Members in ${userAreaCommand} Area Command`
                    : `Members in ${userUnitCommand} Unit Command`}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
                  {members.map((member) => (
                    <div key={member.id} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-all border border-blue-100">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                          {member.fullName?.charAt(0) || '?'}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800">{member.fullName}</h4>
                          <p className="text-xs text-blue-600">{member.rank?.split('_').join(' ')}</p>
                        </div>
                      </div>
                      <div className="space-y-1 text-sm">
                        {member.position && (
                          <p className="text-gray-600">
                            <i className='bx bx-briefcase mr-1'></i>
                            {member.position}
                          </p>
                        )}
                        <p className="text-gray-600">
                          <i className='bx bx-map mr-1'></i>
                          {member.unitCommand || 'N/A'}
                        </p>
                        <p className="text-gray-600">
                          <i className='bx bx-phone mr-1'></i>
                          {member.phone || 'N/A'}
                        </p>
                        <p className="text-gray-600 truncate">
                          <i className='bx bx-envelope mr-1'></i>
                          {member.email}
                        </p>
                        <p className="text-gray-500 text-xs">
                          <i className='bx bx-id-card mr-1'></i>
                          ID: {member.membershipId}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Disciplinary Actions Section */}
            {disciplinaryActions.length > 0 && (
              <div className="mb-8 bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-xl border-2 border-red-200">
                <h2 className="text-2xl font-bold text-red-900 mb-4 flex items-center">
                  <i className='bx bx-error text-3xl mr-2'></i>
                  Disciplinary Records
                  <span className="ml-3 bg-red-600 text-white text-sm px-3 py-1 rounded-full">
                    {disciplinaryActions.filter(a => a.status === 'ACTIVE').length} Active
                  </span>
                </h2>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {disciplinaryActions.map((action) => (
                    <div key={action.id} className={`bg-white p-4 rounded-lg shadow-md border-l-4 ${
                      action.status === 'ACTIVE' ? 'border-red-500' : 
                      action.status === 'RESOLVED' ? 'border-green-500' : 
                      'border-gray-500'
                    }`}>
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex gap-2">
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            action.actionType === 'QUERY' ? 'bg-yellow-100 text-yellow-800' :
                            action.actionType === 'WARNING' ? 'bg-orange-100 text-orange-800' :
                            action.actionType === 'SUSPENSION' ? 'bg-red-100 text-red-800' :
                            action.actionType === 'PUNISHMENT' ? 'bg-purple-100 text-purple-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {action.actionType}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            action.status === 'ACTIVE' ? 'bg-red-100 text-red-800' :
                            action.status === 'RESOLVED' ? 'bg-green-100 text-green-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {action.status}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {new Date(action.startDate).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="font-semibold text-gray-900 mb-1">{action.offense}</p>
                      {action.description && (
                        <p className="text-sm text-gray-600 mb-2">{action.description}</p>
                      )}
                      <p className="text-xs text-gray-500">Issued by: {action.issuedBy}</p>
                      {action.endDate && (
                        <p className="text-xs text-gray-500">End Date: {new Date(action.endDate).toLocaleDateString()}</p>
                      )}
                      {action.resolution && (
                        <div className="mt-2 p-2 bg-green-50 rounded border border-green-200">
                          <p className="text-xs font-semibold text-green-800">Resolution:</p>
                          <p className="text-xs text-green-700">{action.resolution}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Finance Records Section */}
            {financeRecords.length > 0 && (
              <div className="mb-8 bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-2 border-green-200">
                <h2 className="text-2xl font-bold text-green-900 mb-4 flex items-center">
                  <i className='bx bx-money text-3xl mr-2'></i>
                  Finance Records
                  <span className="ml-3 bg-green-600 text-white text-sm px-3 py-1 rounded-full">
                    {financeRecords.length} Records
                  </span>
                </h2>
                <div className="overflow-x-auto rounded-lg border border-green-200 bg-white">
                  <table className="w-full text-sm">
                    <thead className="bg-green-600 text-white">
                      <tr>
                        <th className="px-3 py-2 text-left">Type</th>
                        <th className="px-3 py-2 text-left">Category</th>
                        <th className="px-3 py-2 text-right">Amount</th>
                        <th className="px-3 py-2 text-left">Status</th>
                        <th className="px-3 py-2 text-left">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {financeRecords.map((record) => (
                        <tr key={record.id} className="border-b border-green-100 hover:bg-green-50">
                          <td className="px-3 py-2">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              record.type === 'INCOME' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {record.type}
                            </span>
                          </td>
                          <td className="px-3 py-2 text-gray-700">{record.category}</td>
                          <td className="px-3 py-2 text-right font-semibold text-gray-900">₦{record.amount.toLocaleString()}</td>
                          <td className="px-3 py-2">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              record.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                              record.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {record.status}
                            </span>
                          </td>
                          <td className="px-3 py-2 text-gray-600">
                            {new Date(record.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Donations Section */}
            {donations.length > 0 && (
              <div className="mb-8 bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200">
                <h2 className="text-2xl font-bold text-purple-900 mb-4 flex items-center">
                  <i className='bx bx-donate-heart text-3xl mr-2'></i>
                  My Donations
                  <span className="ml-3 bg-purple-600 text-white text-sm px-3 py-1 rounded-full">
                    {donations.length} Donations
                  </span>
                </h2>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {donations.map((donation) => (
                    <div key={donation.id} className="bg-white p-4 rounded-lg shadow-md border border-purple-100 hover:shadow-lg transition-all">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-purple-600 text-lg">₦{donation.amount.toLocaleString()}</span>
                            <span className="px-2 py-1 rounded text-xs font-semibold bg-purple-100 text-purple-800">
                              {donation.type}
                            </span>
                          </div>
                          {donation.purpose && (
                            <p className="text-sm text-gray-700 mb-1">Purpose: {donation.purpose}</p>
                          )}
                          {donation.description && (
                            <p className="text-sm text-gray-600">{donation.description}</p>
                          )}
                          <p className="text-xs text-gray-500 mt-2">
                            {donation.areaCommand || donation.unitCommand || 'State Level'}
                          </p>
                        </div>
                        <span className="text-xs text-gray-500">
                          {new Date(donation.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      {donation.receiptNumber && (
                        <p className="text-xs text-purple-600 mt-2">Receipt: {donation.receiptNumber}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Personal Information */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                <i className='bx bx-user text-3xl mr-2'></i>
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={userData.fullName}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={userData.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={userData.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={userData.dateOfBirth}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Gender</label>
                  <select
                    name="gender"
                    value={userData.gender}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Emergency Contact</label>
                  <input
                    type="tel"
                    name="emergencyContact"
                    value={userData.emergencyContact}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={userData.address}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                  />
                </div>
              </div>
            </div>

            {/* Membership Information */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                <i className='bx bx-id-card text-3xl mr-2'></i>
                Membership Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Unit Command</label>
                  <select
                    name="unitCommand"
                    value={userData.unitCommand}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                  >
                    <option value="Ibadan North">Ibadan North</option>
                    <option value="Ibadan South">Ibadan South</option>
                    <option value="Ogbomoso North">Ogbomoso North</option>
                    <option value="Oyo East">Oyo East</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Rank</label>
                  <input
                    type="text"
                    name="rank"
                    value={userData.rank}
                    disabled
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50"
                  />
                  <p className="text-xs text-gray-500 mt-1">Contact admin to update rank</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Join Date</label>
                  <input
                    type="text"
                    value={userData.joinDate}
                    disabled
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Membership ID</label>
                  <input
                    type="text"
                    value={userData.membershipId}
                    disabled
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50"
                  />
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div>
              <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                <i className='bx bx-history text-3xl mr-2'></i>
                Recent Activities
              </h2>
              <div className="space-y-4">
                {activities.length > 0 ? (
                  activities.map((activity, index) => {
                    const colors = [
                      { bg: 'bg-blue-50', border: 'border-blue-600', text: 'text-blue-900' },
                      { bg: 'bg-green-50', border: 'border-green-600', text: 'text-green-900' },
                      { bg: 'bg-purple-50', border: 'border-purple-600', text: 'text-purple-900' },
                      { bg: 'bg-orange-50', border: 'border-orange-600', text: 'text-orange-900' },
                      { bg: 'bg-pink-50', border: 'border-pink-600', text: 'text-pink-900' },
                    ];
                    const color = colors[index % colors.length];
                    
                    return (
                      <div key={activity.id} className={`${color.bg} border-l-4 ${color.border} p-4 rounded-r-lg`}>
                        <div className="flex justify-between items-start">
                          <div>
                            <p className={`font-semibold ${color.text}`}>{activity.type}</p>
                            <p className="text-sm text-gray-600">{activity.description}</p>
                          </div>
                          <span className="text-xs text-gray-500">
                            {new Date(activity.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="bg-gray-50 border-2 border-dashed border-gray-300 p-8 rounded-lg text-center">
                    <i className='bx bx-info-circle text-5xl text-gray-400 mb-3'></i>
                    <p className="text-gray-600">No recent activities to display</p>
                    <p className="text-sm text-gray-500 mt-2">Your activities will appear here as you interact with the system</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Back Button */}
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
