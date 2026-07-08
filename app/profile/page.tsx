"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { getAuthHeaders } from "@/lib/authClient";

// Area Commands and their Unit Commands (from area-commands page)
const areaCommandsData: Record<string, string[]> = {
  "AFIJIO": ["Orogun", "Ajibode", "Sasa", "Ojoo", "Akingbile", "Moniya", "Otun"],
  "AKINYELE": ["Orogun", "Ajibode", "Sasa", "Ojoo", "Akingbile", "Moniya", "Otun"],
  "ATIBA": ["ISALE-OYO Unit", "EMMANUEL ALAYANDE UNIVERSIT OF EDUCATION Unit", "SAABO Unit", "F.G.G.C Unit"],
  "ATISBO": ["ISALE-OYO Unit", "EMMANUEL ALAYANDE UNIVERSIT OF EDUCATION Unit", "SAABO Unit", "F.G.G.C Unit"],
  "EGBEDA": ["Olode Unit", "Gbagi Unit", "Badeku Unit", "Ogungbade Unit", "Macc Unit"],
  "IBADAN NORTH": ["MOKOLA Unit", "ORITA-MEFA Unit", "ALARO Unit", "IJOKODO Unit", "AGBOWO Unit", "ASHI Unit", "G.R.A. Unit", "SABO Unit", "SANGO Unit", "BODIJA Unit"],
  "IBADAN NORTH EAST": ["IWOROAD Unit", "OREMEJI Unit", "AGUGU Unit"],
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

export default function Profile() {
  // Initialize with all signup fields
  const [userData, setUserData] = useState({
    // Profile Image
    profileImage: "",
    // ID Numbers
    nationalIdCardNumber: "",
    stateFormNumber: "",
    // Personal Info
    surname: "",
    firstName: "",
    lastName: "",
    fullName: "",
    email: "",
    phone: "",
    whatsappNumber: "",
    homeAddress: "",
    dateOfBirth: "",
    gender: "",
    emergencyContact: "",
    // MOW Details
    areaCommand: "",
    unitCommand: "",
    rank: "",
    position: "",
    yearOfRankConfirmation: "",
    yearOfIntake: "",
    // Education
    educationQualification: "",
    occupation: "",
    specialDepartment: "",
    // Membership Info (read-only)
    membershipId: "",
    joinDate: "",
    status: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string>('');
  const [userId, setUserId] = useState<string>('');
  const [activities, setActivities] = useState<any[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [showMembers, setShowMembers] = useState(false);
  const [unitCommands, setUnitCommands] = useState<string[]>([]);
  const [financeRecords, setFinanceRecords] = useState<any[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [disciplinaryActions, setDisciplinaryActions] = useState<any[]>([]);

  // Commander-specific states
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [showFinanceModal, setShowFinanceModal] = useState(false);
  const [attendanceForm, setAttendanceForm] = useState({
    meetingDate: new Date().toISOString().split('T')[0],
    meetingType: 'REGULAR',
    location: '',
    notes: '',
    presentMembers: [] as string[]
  });
  const [financeContribution, setFinanceContribution] = useState({
    contributionDate: new Date().toISOString().split('T')[0],
    contributionType: 'WEEKLY',
    amount: '',
    purpose: '',
    description: ''
  });
  const [commanderAttendanceRecords, setCommanderAttendanceRecords] = useState<any[]>([]);
  const [commanderFinanceRecords, setCommanderFinanceRecords] = useState<any[]>([]);

  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [saving, setSaving] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Load user data from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setUserRole(user.role || '');
        setUserId(user.id || '');
        
        // Format the join date
        const joinDate = user.joinDate ? new Date(user.joinDate).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }) : '';
        
        // Format the rank to be human-readable
        const formatRank = (rank: string) => {
          if (!rank) return '';
          return rank.split('_').map(word => 
            word.charAt(0) + word.slice(1).toLowerCase()
          ).join(' ');
        };

        // Format date for input
        const formatDateForInput = (date: string) => {
          if (!date) return '';
          const d = new Date(date);
          return d.toISOString().split('T')[0];
        };

        const areaCmd = user.areaCommand || '';
        if (areaCmd && areaCommandsData[areaCmd]) {
          setUnitCommands(areaCommandsData[areaCmd]);
        }
        
        setUserData({
          profileImage: user.profileImage || "",
          nationalIdCardNumber: user.nationalIdCardNumber || "",
          stateFormNumber: user.stateFormNumber || "",
          surname: user.surname || "",
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          fullName: user.fullName || "",
          email: user.email || "",
          phone: user.phone || "",
          whatsappNumber: user.whatsappNumber || "",
          homeAddress: user.homeAddress || user.address || "",
          dateOfBirth: formatDateForInput(user.dateOfBirth) || "",
          gender: user.gender || "",
          emergencyContact: user.emergencyContact || "",
          areaCommand: areaCmd,
          unitCommand: user.unitCommand?.name || user.unitCommand || "",
          rank: formatRank(user.rank || ""),
          position: user.position || "",
          yearOfRankConfirmation: user.yearOfRankConfirmation || "",
          yearOfIntake: user.yearOfIntake || "",
          educationQualification: user.educationQualification || "",
          occupation: user.occupation || "",
          specialDepartment: user.specialDepartment || "",
          membershipId: user.membershipId || "",
          joinDate: joinDate,
          status: user.status || "",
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

          // Fetch upcoming events for user's area and state
          fetch(`/api/events?upcoming=true&areaCommand=${user.areaCommand || ''}`, { headers: getAuthHeaders() })
            .then(res => res.json())
            .then(data => {
              if (data.events && Array.isArray(data.events)) {
                setUpcomingEvents(data.events.slice(0, 6)); // Show 6 upcoming events
              } else if (Array.isArray(data)) {
                setUpcomingEvents(data.slice(0, 6)); // Fallback if data is directly an array
              }
            })
            .catch(err => console.error('Error fetching events:', err));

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
          fetch(`/api/finance?userId=${user.id}`, { headers: getAuthHeaders() })
            .then(res => res.json())
            .then(data => {
              if (Array.isArray(data)) {
                setFinanceRecords(data.slice(0, 10)); // Show only recent 10 records
              }
            })
            .catch(err => console.error('Error fetching finance records:', err));

          // Fetch donations from this user
          fetch(`/api/donations?userId=${user.id}`, { headers: getAuthHeaders() })
            .then(res => res.json())
            .then(data => {
              if (Array.isArray(data)) {
                setDonations(data.slice(0, 10)); // Show only recent 10 donations
              }
            })
            .catch(err => console.error('Error fetching donations:', err));

          // Fetch disciplinary actions for this user
          fetch(`/api/disciplinary?userId=${user.id}`, { headers: getAuthHeaders() })
            .then(res => res.json())
            .then(data => {
              if (Array.isArray(data)) {
                setDisciplinaryActions(data);
              }
            })
            .catch(err => console.error('Error fetching disciplinary actions:', err));

          // Fetch commander attendance records if user is a commander
          if (isAreaCommander || isUnitLeader) {
            fetch(`/api/commander-attendance?userId=${user.id}`, { headers: getAuthHeaders() })
              .then(res => res.json())
              .then(data => {
                if (Array.isArray(data)) {
                  setCommanderAttendanceRecords(data);
                }
              })
              .catch(err => console.error('Error fetching commander attendance:', err));

            // Fetch commander finance records
            fetch(`/api/commander-finance?userId=${user.id}`, { headers: getAuthHeaders() })
              .then(res => res.json())
              .then(data => {
                if (Array.isArray(data)) {
                  setCommanderFinanceRecords(data);
                }
              })
              .catch(err => console.error('Error fetching commander finance:', err));
          }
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

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          email: userData.email,
          // Profile Image
          profileImage: userData.profileImage,
          // ID Numbers
          nationalIdCardNumber: userData.nationalIdCardNumber,
          stateFormNumber: userData.stateFormNumber,
          // Personal Info
          surname: userData.surname,
          firstName: userData.firstName,
          lastName: userData.lastName,
          fullName: userData.fullName || `${userData.surname} ${userData.firstName} ${userData.lastName}`.trim(),
          phone: userData.phone,
          whatsappNumber: userData.whatsappNumber,
          homeAddress: userData.homeAddress,
          address: userData.homeAddress,
          dateOfBirth: userData.dateOfBirth || null,
          gender: userData.gender,
          emergencyContact: userData.emergencyContact,
          // MOW Details (except rank and status)
          areaCommand: userData.areaCommand,
          position: userData.position,
          yearOfRankConfirmation: userData.yearOfRankConfirmation,
          yearOfIntake: userData.yearOfIntake,
          // Education
          educationQualification: userData.educationQualification,
          occupation: userData.occupation,
          specialDepartment: userData.specialDepartment,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const updatedUser = await response.json();
      
      // Update localStorage
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        const newUser = { ...user, ...updatedUser };
        localStorage.setItem('user', JSON.stringify(newUser));
      }
      
      setIsEditing(false);
      showToast('Profile updated successfully!', 'success');
    } catch (error) {
      console.error('Error updating profile:', error);
      showToast('Failed to update profile. Please try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast('New passwords do not match', 'error');
      return;
    }
    
    if (passwordForm.newPassword.length < 6) {
      showToast('Password must be at least 6 characters', 'error');
      return;
    }
    
    setSaving(true);
    try {
      const response = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          email: userData.email,
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to change password');
      }

      setShowPasswordModal(false);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      showToast('Password changed successfully!', 'success');
    } catch (error: any) {
      console.error('Error changing password:', error);
      showToast(error.message || 'Failed to change password', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    // Redirect to login
    window.location.href = '/login';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // If area command changes, update unit commands list
    if (name === 'areaCommand') {
      setUnitCommands(areaCommandsData[value] || []);
      setUserData({
        ...userData,
        areaCommand: value,
        unitCommand: '', // Reset unit command when area changes
      });
    } else {
      setUserData({
        ...userData,
        [name]: value,
      });
    }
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

  const handleMarkAttendance = async () => {
    if (!attendanceForm.meetingDate || !attendanceForm.location) {
      showToast('Please fill in meeting date and location', 'error');
      return;
    }

    setSaving(true);
    try {
      const response = await fetch('/api/commander-attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          userId,
          areaCommand: userData.areaCommand,
          unitCommand: userData.unitCommand,
          position: userData.position,
          ...attendanceForm
        })
      });

      if (!response.ok) throw new Error('Failed to record attendance');

      showToast('Attendance recorded successfully!', 'success');
      setShowAttendanceModal(false);
      setAttendanceForm({
        meetingDate: new Date().toISOString().split('T')[0],
        meetingType: 'REGULAR',
        location: '',
        notes: '',
        presentMembers: []
      });

      // Refresh attendance records
      const recordsRes = await fetch(`/api/commander-attendance?userId=${userId}`, { headers: getAuthHeaders() });
      if (recordsRes.ok) {
        const records = await recordsRes.json();
        setCommanderAttendanceRecords(records);
      }
    } catch (error) {
      console.error('Error recording attendance:', error);
      showToast('Failed to record attendance', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSubmitFinanceContribution = async () => {
    if (!financeContribution.amount || !financeContribution.purpose) {
      showToast('Please fill in amount and purpose', 'error');
      return;
    }

    setSaving(true);
    try {
      const response = await fetch('/api/commander-finance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          userId,
          areaCommand: userData.areaCommand,
          unitCommand: userData.unitCommand,
          position: userData.position,
          ...financeContribution,
          amount: parseFloat(financeContribution.amount)
        })
      });

      if (!response.ok) throw new Error('Failed to record contribution');

      showToast('Finance contribution recorded successfully!', 'success');
      setShowFinanceModal(false);
      setFinanceContribution({
        contributionDate: new Date().toISOString().split('T')[0],
        contributionType: 'WEEKLY',
        amount: '',
        purpose: '',
        description: ''
      });

      // Refresh finance records
      const recordsRes = await fetch(`/api/commander-finance?userId=${userId}`, { headers: getAuthHeaders() });
      if (recordsRes.ok) {
        const records = await recordsRes.json();
        setCommanderFinanceRecords(records);
      }
    } catch (error) {
      console.error('Error recording contribution:', error);
      showToast('Failed to record contribution', 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleMemberAttendance = (memberId: string) => {
    setAttendanceForm(prev => ({
      ...prev,
      presentMembers: prev.presentMembers.includes(memberId)
        ? prev.presentMembers.filter(id => id !== memberId)
        : [...prev.presentMembers, memberId]
    }));
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${
          toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'
        } text-white font-medium`}>
          {toast.message}
        </div>
      )}

      {/* Logo Header */}
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND</h3>
      </div>
      
      {/* Navigation */}
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-4">
            <BackButton />
          </div>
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
                <h1 className="text-3xl font-bold mb-2">{userData.fullName || `${userData.surname} ${userData.firstName} ${userData.lastName}`.trim()}</h1>
                <p className="text-blue-100 text-lg mb-1">{userData.rank} - {userData.unitCommand || userData.areaCommand}</p>
                <p className="text-blue-200 mb-2">Member ID: {userData.membershipId}</p>
                {/* Rank and Status Badges - Non-editable */}
                <div className="flex gap-2 flex-wrap justify-center md:justify-start">
                  <span className="px-3 py-1 rounded-lg text-sm font-semibold bg-blue-800 text-white">
                    {userData.rank || 'No Rank'}
                  </span>
                  <span className={`px-3 py-1 rounded-lg text-sm font-semibold ${
                    userData.status === 'ACTIVE' ? 'bg-green-500 text-white' :
                    userData.status === 'UNDER_QUERY' ? 'bg-yellow-500 text-white' :
                    userData.status === 'UNDER_PUNISHMENT' ? 'bg-orange-500 text-white' :
                    userData.status === 'SUSPENDED' ? 'bg-red-500 text-white' :
                    userData.status === 'DISMISSED' ? 'bg-gray-700 text-white' :
                    'bg-gray-500 text-white'
                  }`}>
                    {userData.status === 'UNDER_QUERY' ? 'UNDER QUERY' :
                     userData.status === 'UNDER_PUNISHMENT' ? 'UNDER PUNISHMENT' :
                     userData.status || 'ACTIVE'}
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
                  disabled={saving}
                  className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-2 rounded-lg font-semibold transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {saving ? (
                    <>
                      <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </>
                  ) : (
                    isEditing ? "Save Changes" : "Edit Profile"
                  )}
                </button>
                
                <button
                  onClick={() => setShowPasswordModal(true)}
                  className="bg-blue-500 text-white hover:bg-blue-600 px-6 py-2 rounded-lg font-semibold transition-all shadow-lg flex items-center gap-2"
                >
                  <i className='bx bx-lock text-xl'></i>
                  Password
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
              {/* Show Submit Report only for users with position */}
              {userData.position && userData.position.trim() !== '' && (
                <Link href="/report" className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-6 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all text-center">
                  <i className='bx bx-file text-4xl mb-2'></i>
                  <h3 className="font-bold text-lg">Submit Report</h3>
                  <p className="text-sm text-green-100">Send activity reports</p>
                </Link>
              )}
              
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
                  <button
                    onClick={() => setShowAttendanceModal(true)}
                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-6 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all text-center"
                  >
                    <i className='bx bx-check-circle text-4xl mb-2'></i>
                    <h3 className="font-bold text-lg">Mark Attendance</h3>
                    <p className="text-sm text-blue-100">Record meeting attendance</p>
                  </button>

                  <button
                    onClick={() => setShowFinanceModal(true)}
                    className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white p-6 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all text-center"
                  >
                    <i className='bx bx-receipt text-4xl mb-2'></i>
                    <h3 className="font-bold text-lg">Finance Contribution</h3>
                    <p className="text-sm text-teal-100">Record contributions</p>
                  </button>
                </>
              )}
            </div>

            {/* Commander Attendance Records */}
            {showMembers && commanderAttendanceRecords.length > 0 && (
              <div className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-2 border-blue-200">
                <h2 className="text-2xl font-bold text-blue-900 mb-4 flex items-center">
                  <i className='bx bx-calendar-check text-3xl mr-2'></i>
                  My Attendance Records
                  <span className="ml-3 bg-blue-600 text-white text-sm px-3 py-1 rounded-full">
                    {commanderAttendanceRecords.length} Meetings
                  </span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {commanderAttendanceRecords.map((record) => (
                    <div key={record.id} className="bg-white p-4 rounded-lg shadow-md border border-blue-100">
                      <div className="flex justify-between items-start mb-2">
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded text-xs font-semibold">
                          {record.meetingType}
                        </span>
                        <span className="text-sm text-gray-600">
                          {new Date(record.meetingDate).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-1">
                        <i className='bx bx-map mr-1'></i> {record.location}
                      </p>
                      <p className="text-sm text-gray-600">
                        <i className='bx bx-group mr-1'></i> {record.presentMembers?.length || 0} Members Present
                      </p>
                      {record.notes && (
                        <p className="text-xs text-gray-500 mt-2 italic">{record.notes}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Commander Finance Records */}
            {showMembers && commanderFinanceRecords.length > 0 && (
              <div className="mb-8 bg-gradient-to-r from-teal-50 to-emerald-50 p-6 rounded-xl border-2 border-teal-200">
                <h2 className="text-2xl font-bold text-teal-900 mb-4 flex items-center">
                  <i className='bx bx-money text-3xl mr-2'></i>
                  My Finance Contributions
                  <span className="ml-3 bg-teal-600 text-white text-sm px-3 py-1 rounded-full">
                    {commanderFinanceRecords.length} Records
                  </span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {commanderFinanceRecords.map((record) => (
                    <div key={record.id} className="bg-white p-4 rounded-lg shadow-md border border-teal-100">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex gap-2">
                          <span className="px-3 py-1 bg-teal-100 text-teal-800 rounded text-xs font-semibold">
                            {record.contributionType}
                          </span>
                          <span className="px-3 py-1 bg-green-100 text-green-800 rounded text-xs font-semibold">
                            ₦{record.amount.toLocaleString()}
                          </span>
                        </div>
                        <span className="text-sm text-gray-600">
                          {new Date(record.contributionDate).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-gray-800 mb-1">{record.purpose}</p>
                      {record.description && (
                        <p className="text-xs text-gray-500 italic">{record.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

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
                  {userData.position?.toLowerCase().includes('area commander') 
                    ? `Members in ${userData.areaCommand} Area Command`
                    : `Members in ${userData.unitCommand} Unit Command`}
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
                <i className='bx bx-id-card text-3xl mr-2'></i>
                ID Numbers
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">National ID Card Number</label>
                  <input
                    type="text"
                    name="nationalIdCardNumber"
                    value={userData.nationalIdCardNumber}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                    placeholder="Enter national ID number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">State Form Number</label>
                  <input
                    type="text"
                    name="stateFormNumber"
                    value={userData.stateFormNumber}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                    placeholder="Enter state form number"
                  />
                </div>
              </div>
            </div>

            {/* Personal Details */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                <i className='bx bx-user text-3xl mr-2'></i>
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Surname</label>
                  <input
                    type="text"
                    name="surname"
                    value={userData.surname}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                    placeholder="Enter surname"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={userData.firstName}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                    placeholder="Enter first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name (Other Names)</label>
                  <input
                    type="text"
                    name="lastName"
                    value={userData.lastName}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                    placeholder="Enter other names"
                  />
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                <i className='bx bx-phone text-3xl mr-2'></i>
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={userData.email}
                    disabled
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-100 cursor-not-allowed"
                  />
                  <p className="text-xs text-gray-500 mt-1">Email cannot be changed - contact admin</p>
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
                    placeholder="Enter phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">WhatsApp Number</label>
                  <input
                    type="tel"
                    name="whatsappNumber"
                    value={userData.whatsappNumber}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                    placeholder="Enter WhatsApp number"
                  />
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
                    placeholder="Enter emergency contact"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Home Address</label>
                  <textarea
                    name="homeAddress"
                    value={userData.homeAddress}
                    onChange={handleChange}
                    disabled={!isEditing}
                    rows={2}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                    placeholder="Enter home address"
                  />
                </div>
              </div>
            </div>

            {/* Personal Details */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                <i className='bx bx-calendar text-3xl mr-2'></i>
                Personal Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>
            </div>

            {/* MOW Details */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                <i className='bx bx-buildings text-3xl mr-2'></i>
                Man O&apos; War Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Area Command</label>
                  <select
                    name="areaCommand"
                    value={userData.areaCommand}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                  >
                    <option value="">Select Area Command</option>
                    {Object.keys(areaCommandsData).map(area => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Unit Command</label>
                  <select
                    name="unitCommand"
                    value={userData.unitCommand}
                    onChange={handleChange}
                    disabled={!isEditing || !userData.areaCommand}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                  >
                    <option value="">Select Unit Command</option>
                    {unitCommands.map(unit => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                  {!userData.areaCommand && (
                    <p className="text-xs text-gray-500 mt-1">Select Area Command first</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Rank</label>
                  <input
                    type="text"
                    name="rank"
                    value={userData.rank}
                    disabled
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-100 cursor-not-allowed"
                  />
                  <p className="text-xs text-orange-600 mt-1"><i className='bx bx-lock-alt mr-1'></i>Rank can only be changed by admin</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Position</label>
                  <input
                    type="text"
                    name="position"
                    value={userData.position}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                    placeholder="E.g. Unit Commander, Secretary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Year of Rank Confirmation</label>
                  <input
                    type="text"
                    name="yearOfRankConfirmation"
                    value={userData.yearOfRankConfirmation}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                    placeholder="E.g. 2020"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Year of Intake</label>
                  <input
                    type="text"
                    name="yearOfIntake"
                    value={userData.yearOfIntake}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                    placeholder="E.g. 2018"
                  />
                </div>
              </div>
            </div>

            {/* Education & Occupation */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                <i className='bx bx-book text-3xl mr-2'></i>
                Education & Occupation
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Educational Qualification</label>
                  <select
                    name="educationQualification"
                    value={userData.educationQualification}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                  >
                    <option value="">Select Qualification</option>
                    <option value="Primary">Primary School</option>
                    <option value="Secondary">Secondary School / SSCE</option>
                    <option value="OND">OND / NCE</option>
                    <option value="HND">HND</option>
                    <option value="BSc">BSc / BA / B.Ed</option>
                    <option value="MSc">MSc / MA / M.Ed</option>
                    <option value="PhD">PhD / Doctorate</option>
                    <option value="Professional">Professional Certification</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Occupation</label>
                  <input
                    type="text"
                    name="occupation"
                    value={userData.occupation}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                    placeholder="Enter occupation"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Special Department/Skills</label>
                  <input
                    type="text"
                    name="specialDepartment"
                    value={userData.specialDepartment}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-50"
                    placeholder="E.g. Band, Drill, First Aid, Fire Fighting"
                  />
                </div>
              </div>
            </div>

            {/* Membership Information */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                <i className='bx bx-badge text-3xl mr-2'></i>
                Membership Information (Read Only)
              </h2>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-4">
                <p className="text-sm text-blue-800">
                  <i className='bx bx-info-circle mr-1'></i>
                  These fields are managed by administration and cannot be edited by members.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Member ID</label>
                  <input
                    type="text"
                    value={userData.membershipId}
                    disabled
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                  <input
                    type="text"
                    value={userData.status === 'UNDER_QUERY' ? 'Under Query' : 
                           userData.status === 'UNDER_PUNISHMENT' ? 'Under Punishment' : 
                           userData.status || 'Active'}
                    disabled
                    className={`w-full px-4 py-3 border-2 rounded-lg ${
                      userData.status === 'ACTIVE' ? 'bg-green-50 border-green-300 text-green-800' :
                      userData.status === 'SUSPENDED' ? 'bg-red-50 border-red-300 text-red-800' :
                      'bg-gray-100 border-gray-200'
                    }`}
                  />
                  <p className="text-xs text-orange-600 mt-1"><i className='bx bx-lock-alt mr-1'></i>Status can only be changed by admin</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Join Date</label>
                  <input
                    type="text"
                    value={userData.joinDate}
                    disabled
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-100"
                  />
                </div>
              </div>
            </div>

            {/* Recent Activities & Upcoming Events */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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

              {/* Upcoming Events */}
              <div>
                <h2 className="text-2xl font-bold text-purple-900 mb-6 flex items-center">
                  <i className='bx bx-calendar-event text-3xl mr-2'></i>
                  Upcoming Events
                </h2>
                <div className="space-y-4">
                  {upcomingEvents.length > 0 ? (
                    upcomingEvents.map((event) => {
                      const eventDate = new Date(event.eventDate);
                      const isToday = eventDate.toDateString() === new Date().toDateString();
                      const isPast = eventDate < new Date();
                      
                      return (
                        <div key={event.id} className={`border-l-4 p-4 rounded-r-lg shadow-sm hover:shadow-md transition-shadow ${
                          isToday ? 'bg-green-50 border-green-600' : 
                          isPast ? 'bg-gray-50 border-gray-400' : 
                          'bg-purple-50 border-purple-600'
                        }`}>
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-gray-800">{event.title}</h3>
                            {isToday && (
                              <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                                Today
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                          <div className="flex flex-col gap-1 text-xs text-gray-600">
                            <div className="flex items-center gap-1">
                              <i className='bx bx-calendar'></i>
                              <span>{eventDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                            </div>
                            {event.eventTime && (
                              <div className="flex items-center gap-1">
                                <i className='bx bx-time'></i>
                                <span>{event.eventTime}</span>
                              </div>
                            )}
                            {event.location && (
                              <div className="flex items-center gap-1">
                                <i className='bx bx-map'></i>
                                <span>{event.location}</span>
                              </div>
                            )}
                            <div className="flex items-center gap-1 mt-1">
                              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                event.scope === 'STATE' ? 'bg-blue-100 text-blue-800' :
                                event.scope === 'AREA' ? 'bg-green-100 text-green-800' :
                                'bg-purple-100 text-purple-800'
                              }`}>
                                {event.scope} Event
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="bg-gray-50 border-2 border-dashed border-gray-300 p-8 rounded-lg text-center">
                      <i className='bx bx-calendar-x text-5xl text-gray-400 mb-3'></i>
                      <p className="text-gray-600">No upcoming events</p>
                      <p className="text-sm text-gray-500 mt-2">Check back later for area and state events</p>
                    </div>
                  )}
                </div>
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

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-white">Change Password</h2>
                <button onClick={() => setShowPasswordModal(false)} className="text-white hover:bg-blue-800 p-2 rounded">
                  <i className='bx bx-x text-2xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-gray-600 bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                <i className='bx bx-info-circle mr-1'></i>
                Default password for new members is: <strong>manowar2024</strong>
              </p>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Current Password</label>
                <input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="Enter current password"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="Enter new password (min 6 characters)"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm New Password</label>
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="Confirm new password"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleChangePassword}
                  disabled={saving}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
                >
                  {saving ? 'Changing...' : 'Change Password'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mark Attendance Modal */}
      {showAttendanceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Mark Meeting Attendance</h2>
                <button 
                  onClick={() => setShowAttendanceModal(false)} 
                  className="text-white hover:bg-blue-800 p-2 rounded"
                >
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Meeting Date</label>
                  <input
                    type="date"
                    value={attendanceForm.meetingDate}
                    onChange={(e) => setAttendanceForm({...attendanceForm, meetingDate: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Meeting Type</label>
                  <select
                    value={attendanceForm.meetingType}
                    onChange={(e) => setAttendanceForm({...attendanceForm, meetingType: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
                    <option value="REGULAR">Regular Meeting</option>
                    <option value="EMERGENCY">Emergency Meeting</option>
                    <option value="TRAINING">Training Session</option>
                    <option value="PARADE">Parade</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={attendanceForm.location}
                  onChange={(e) => setAttendanceForm({...attendanceForm, location: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="Meeting venue..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Notes (Optional)</label>
                <textarea
                  value={attendanceForm.notes}
                  onChange={(e) => setAttendanceForm({...attendanceForm, notes: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  rows={3}
                  placeholder="Additional notes about the meeting..."
                />
              </div>

              {members.length > 0 && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Members Present ({attendanceForm.presentMembers.length} selected)
                  </label>
                  <div className="max-h-60 overflow-y-auto border-2 border-gray-200 rounded-lg p-4 space-y-2">
                    {members.map((member) => (
                      <label key={member.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                        <input
                          type="checkbox"
                          checked={attendanceForm.presentMembers.includes(member.id)}
                          onChange={() => toggleMemberAttendance(member.id)}
                          className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-gray-800">{member.fullName}</p>
                          <p className="text-xs text-gray-600">{member.rank} - {member.unitCommand}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAttendanceModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleMarkAttendance}
                  disabled={saving}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
                >
                  {saving ? 'Recording...' : 'Record Attendance'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Finance Contribution Modal */}
      {showFinanceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-teal-600 to-teal-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Record Finance Contribution</h2>
                <button 
                  onClick={() => setShowFinanceModal(false)} 
                  className="text-white hover:bg-teal-800 p-2 rounded"
                >
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Contribution Date</label>
                  <input
                    type="date"
                    value={financeContribution.contributionDate}
                    onChange={(e) => setFinanceContribution({...financeContribution, contributionDate: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-teal-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Contribution Type</label>
                  <select
                    value={financeContribution.contributionType}
                    onChange={(e) => setFinanceContribution({...financeContribution, contributionType: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-teal-500 outline-none"
                  >
                    <option value="WEEKLY">Weekly Contribution</option>
                    <option value="MONTHLY">Monthly Contribution</option>
                    <option value="SPECIAL">Special Levy</option>
                    <option value="DONATION">Donation</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Amount (₦)</label>
                <input
                  type="number"
                  value={financeContribution.amount}
                  onChange={(e) => setFinanceContribution({...financeContribution, amount: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-teal-500 outline-none"
                  placeholder="Enter amount..."
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Purpose</label>
                <input
                  type="text"
                  value={financeContribution.purpose}
                  onChange={(e) => setFinanceContribution({...financeContribution, purpose: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-teal-500 outline-none"
                  placeholder="E.g., Weekly dues, Event levy, Equipment fund..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description (Optional)</label>
                <textarea
                  value={financeContribution.description}
                  onChange={(e) => setFinanceContribution({...financeContribution, description: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-teal-500 outline-none"
                  rows={3}
                  placeholder="Additional details..."
                />
              </div>

              <div className="bg-teal-50 border-2 border-teal-200 rounded-lg p-4">
                <p className="text-sm text-teal-800 font-medium">
                  <i className='bx bx-info-circle mr-1'></i>
                  This contribution will be recorded for your {userData.position?.toLowerCase().includes('area') ? 'Area Command' : 'Unit Command'}
                </p>
                <p className="text-xs text-teal-700 mt-1">
                  {userData.areaCommand} {userData.unitCommand && `- ${userData.unitCommand}`}
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowFinanceModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitFinanceContribution}
                  disabled={saving}
                  className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
                >
                  {saving ? 'Recording...' : 'Record Contribution'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <Footer />
    </div>
  );
}
