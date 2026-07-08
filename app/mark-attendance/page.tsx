"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { getAuthHeaders } from "@/lib/authClient";

interface Member {
  id: string;
  fullName: string;
  membershipId: string;
  areaCommand: string;
  unitCommand: { name: string } | null;
  phone: string;
}

interface AttendanceEntry {
  userId: string;
  memberName: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';
}

export default function MarkAttendance() {
  const [meetingDate, setMeetingDate] = useState(new Date().toISOString().split('T')[0]);
  const [meetingType, setMeetingType] = useState<'UNIT' | 'AREA' | 'STATE' | 'TRAINING' | 'EMERGENCY'>('UNIT');
  const [members, setMembers] = useState<Member[]>([]);
  const [attendance, setAttendance] = useState<AttendanceEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{show: boolean, message: string, type: 'success' | 'error'}>({
    show: false, message: '', type: 'success'
  });
  const [userInfo, setUserInfo] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    setUserInfo(user);

    // Fetch members for unit leader's unit or area command
    const fetchMembers = async () => {
      try {
        let url = '/api/users';
        const response = await fetch(url, { headers: getAuthHeaders() });
        const data = await response.json();
        
        if (data.users) {
          let filteredMembers = data.users;
          
          // Filter based on user role
          if (user.position?.toLowerCase().includes('unit')) {
            // Unit leader - show only their unit members
            filteredMembers = data.users.filter((m: Member) => 
              m.unitCommand?.name === user.unitCommand?.name
            );
          } else if (user.position?.toLowerCase().includes('area commander')) {
            // Area commander - show their area members
            filteredMembers = data.users.filter((m: Member) => 
              m.areaCommand === user.areaCommand
            );
          }
          
          setMembers(filteredMembers);
          
          // Initialize attendance with all members as absent
          const initialAttendance = filteredMembers.map((m: Member) => ({
            userId: m.id,
            memberName: m.fullName,
            status: 'ABSENT' as const
          }));
          setAttendance(initialAttendance);
        }
      } catch (error) {
        console.error('Error fetching members:', error);
      }
    };

    fetchMembers();
  }, []);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 4000);
  };

  const handleStatusChange = (userId: string, status: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED') => {
    setAttendance(prev => 
      prev.map(entry => 
        entry.userId === userId ? { ...entry, status } : entry
      )
    );
  };

  const markAllPresent = () => {
    setAttendance(prev => 
      prev.map(entry => ({ ...entry, status: 'PRESENT' as const }))
    );
  };

  const markAllAbsent = () => {
    setAttendance(prev => 
      prev.map(entry => ({ ...entry, status: 'ABSENT' as const }))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const records = attendance.map(entry => {
        const member = members.find(m => m.id === entry.userId);
        return {
          userId: entry.userId,
          memberName: entry.memberName,
          areaCommand: member?.areaCommand || '',
          unitCommand: member?.unitCommand?.name || '',
          meetingType,
          meetingDate,
          status: entry.status,
          markedBy: userInfo?.fullName || 'Unknown',
          remarks: null
        };
      });

      const response = await fetch('/api/attendance-records', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ records })
      });

      if (response.ok) {
        showToast('Attendance marked successfully!', 'success');
        // Reset to absent after submission
        markAllAbsent();
      } else {
        const error = await response.json();
        showToast(error.error || 'Failed to mark attendance', 'error');
      }
    } catch (error) {
      showToast('Error marking attendance', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filteredMembers = members.filter(member => 
    member.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.membershipId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    present: attendance.filter(a => a.status === 'PRESENT').length,
    absent: attendance.filter(a => a.status === 'ABSENT').length,
    late: attendance.filter(a => a.status === 'LATE').length,
    excused: attendance.filter(a => a.status === 'EXCUSED').length,
    total: attendance.length
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND</h3>
      </div>
      

      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
          toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white`}>
          {toast.message}
        </div>
      )}

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-4">
            <BackButton />
          </div>
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white">
              <h1 className="text-3xl font-bold mb-2">Mark Attendance</h1>
              <p className="text-blue-100">Record member attendance for meetings</p>
            </div>

            <form onSubmit={handleSubmit} className="p-8">
              {/* Meeting Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Meeting Date *
                  </label>
                  <input
                    type="date"
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Meeting Type *
                  </label>
                  <select
                    value={meetingType}
                    onChange={(e) => setMeetingType(e.target.value as any)}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
                    <option value="UNIT">Unit Meeting</option>
                    <option value="AREA">Area Meeting</option>
                    <option value="STATE">State Meeting</option>
                    <option value="TRAINING">Training Session</option>
                    <option value="EMERGENCY">Emergency Meeting</option>
                  </select>
                </div>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Total</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Present</p>
                  <p className="text-2xl font-bold text-green-600">{stats.present}</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Absent</p>
                  <p className="text-2xl font-bold text-red-600">{stats.absent}</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Late</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.late}</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Excused</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.excused}</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-4 mb-6">
                <button
                  type="button"
                  onClick={markAllPresent}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  Mark All Present
                </button>
                <button
                  type="button"
                  onClick={markAllAbsent}
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  Mark All Absent
                </button>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Search Members
                </label>
                <div className="relative">
                  <i className='bx bx-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl'></i>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name or membership ID..."
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>
                {searchTerm && (
                  <p className="text-sm text-gray-600 mt-2">
                    Found {filteredMembers.length} member{filteredMembers.length !== 1 ? 's' : ''}
                  </p>
                )}
              </div>

              {/* Attendance List */}
              <div className="overflow-x-auto rounded-lg border-2 border-gray-200 mb-6">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                    <tr>
                      <th className="px-4 py-3 text-left">Member</th>
                      <th className="px-4 py-3 text-left">ID</th>
                      <th className="px-4 py-3 text-left">Unit</th>
                      <th className="px-4 py-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMembers.map((member) => {
                      const entry = attendance.find(a => a.userId === member.id);
                      return (
                        <tr key={member.id} className="border-b border-gray-200 hover:bg-blue-50">
                          <td className="px-4 py-3">
                            <div>
                              <p className="font-semibold text-gray-900">{member.fullName}</p>
                              <p className="text-sm text-gray-600">{member.phone}</p>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-gray-700">{member.membershipId}</td>
                          <td className="px-4 py-3 text-gray-700">{member.unitCommand?.name || 'N/A'}</td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2 justify-center">
                              <button
                                type="button"
                                onClick={() => handleStatusChange(member.id, 'PRESENT')}
                                className={`px-3 py-1 rounded text-sm font-semibold ${
                                  entry?.status === 'PRESENT' 
                                    ? 'bg-green-500 text-white' 
                                    : 'bg-gray-200 text-gray-700 hover:bg-green-100'
                                }`}
                              >
                                Present
                              </button>
                              <button
                                type="button"
                                onClick={() => handleStatusChange(member.id, 'ABSENT')}
                                className={`px-3 py-1 rounded text-sm font-semibold ${
                                  entry?.status === 'ABSENT' 
                                    ? 'bg-red-500 text-white' 
                                    : 'bg-gray-200 text-gray-700 hover:bg-red-100'
                                }`}
                              >
                                Absent
                              </button>
                              <button
                                type="button"
                                onClick={() => handleStatusChange(member.id, 'LATE')}
                                className={`px-3 py-1 rounded text-sm font-semibold ${
                                  entry?.status === 'LATE' 
                                    ? 'bg-yellow-500 text-white' 
                                    : 'bg-gray-200 text-gray-700 hover:bg-yellow-100'
                                }`}
                              >
                                Late
                              </button>
                              <button
                                type="button"
                                onClick={() => handleStatusChange(member.id, 'EXCUSED')}
                                className={`px-3 py-1 rounded text-sm font-semibold ${
                                  entry?.status === 'EXCUSED' 
                                    ? 'bg-purple-500 text-white' 
                                    : 'bg-gray-200 text-gray-700 hover:bg-purple-100'
                                }`}
                              >
                                Excused
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 rounded-lg transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    'Submit Attendance'
                  )}
                </button>
                <Link
                  href="/profile"
                  className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold py-4 px-8 rounded-lg transition-all text-center"
                >
                  Cancel
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
