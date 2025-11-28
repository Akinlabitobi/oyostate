"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  rank: string;
  unitCommand: string;
  areaCommand: string;
  position: string;
  nationalIdCardNumber: string;
  stateFormNumber: string;
  yearOfIntake: string;
  educationQualification: string;
  occupation: string;
  specialDepartment: string;
  homeAddress: string;
  joinDate: string;
  status: string;
}

interface Report {
  id: string;
  memberName: string;
  type: string;
  title: string;
  date: string;
  status: string;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "members" | "reports" | "messages" | "finance" | "donations" | "disciplinary" | "financial-reports" | "attendance">("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [messageType, setMessageType] = useState<"all" | "specific">("all");
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [messageContent, setMessageContent] = useState("");
  const [members, setMembers] = useState<Member[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [viewMemberModal, setViewMemberModal] = useState(false);
  const [editMemberModal, setEditMemberModal] = useState(false);
  const [upgradeMemberModal, setUpgradeMemberModal] = useState(false);
  const [deleteMemberModal, setDeleteMemberModal] = useState(false);
  const [viewReportModal, setViewReportModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [editForm, setEditForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    rank: '',
    status: 'ACTIVE'
  });
  const [toast, setToast] = useState<{show: boolean, message: string, type: 'success' | 'error'}>({show: false, message: '', type: 'success'});
  
  // New state for finance, donations, and disciplinary
  const [financeRecords, setFinanceRecords] = useState<any[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [disciplinaryActions, setDisciplinaryActions] = useState<any[]>([]);
  const [financialReports, setFinancialReports] = useState<any[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<any[]>([]);

  // Fetch real users from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        console.log('Fetching users from API...');
        const response = await fetch('/api/users');
        console.log('API response status:', response.status);
        const data = await response.json();
        console.log('API response data:', data);
        
        if (data.users) {
          // Transform API data to match Member interface
          const transformedMembers = data.users.map((user: any) => ({
            id: user.id,
            name: user.fullName,
            email: user.email,
            phone: user.phone || 'N/A',
            whatsappNumber: user.whatsappNumber || 'N/A',
            rank: user.rank.split('_').map((word: string) => 
              word.charAt(0) + word.slice(1).toLowerCase()
            ).join(' '),
            unitCommand: user.unitCommand?.name || 'N/A',
            areaCommand: user.areaCommand || 'N/A',
            position: user.position || 'N/A',
            nationalIdCardNumber: user.nationalIdCardNumber || 'N/A',
            stateFormNumber: user.stateFormNumber || 'N/A',
            yearOfIntake: user.yearOfIntake || 'N/A',
            educationQualification: user.educationQualification || 'N/A',
            occupation: user.occupation || 'N/A',
            specialDepartment: user.specialDepartment || 'None',
            homeAddress: user.homeAddress || 'N/A',
            joinDate: new Date(user.joinDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            }),
            status: user.status === 'ACTIVE' ? 'Active' : user.status === 'INACTIVE' ? 'Inactive' : 'Suspended'
          }));
          
          console.log('Transformed members:', transformedMembers);
          setMembers(transformedMembers);
        } else {
          console.log('No users in response');
        }
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };
    
    const fetchReports = async () => {
      try {
        const response = await fetch('/api/reports');
        const data = await response.json();
        
        if (data.reports) {
          // Transform API data to match Report interface
          const transformedReports = data.reports.map((report: any) => ({
            id: report.id,
            memberName: report.user?.fullName || 'Unknown',
            type: report.type.split('_').map((word: string) => 
              word.charAt(0) + word.slice(1).toLowerCase()
            ).join(' '),
            title: report.title,
            date: new Date(report.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            }),
            status: report.status.charAt(0) + report.status.slice(1).toLowerCase()
          }));
          
          setReports(transformedReports);
        }
      } catch (error) {
        console.error('Error fetching reports:', error);
      }
    };
    
    const fetchFinanceRecords = async () => {
      try {
        const response = await fetch('/api/finance');
        const data = await response.json();
        setFinanceRecords(data);
      } catch (error) {
        console.error('Error fetching finance records:', error);
      }
    };
    
    const fetchDonations = async () => {
      try {
        const response = await fetch('/api/donations');
        const data = await response.json();
        setDonations(data);
      } catch (error) {
        console.error('Error fetching donations:', error);
      }
    };
    
    const fetchDisciplinaryActions = async () => {
      try {
        const response = await fetch('/api/disciplinary');
        const data = await response.json();
        setDisciplinaryActions(data);
      } catch (error) {
        console.error('Error fetching disciplinary actions:', error);
      }
    };
    
    const fetchFinancialReports = async () => {
      try {
        const response = await fetch('/api/financial-reports');
        const data = await response.json();
        setFinancialReports(data);
      } catch (error) {
        console.error('Error fetching financial reports:', error);
      }
    };
    
    const fetchAttendanceRecords = async () => {
      try {
        const response = await fetch('/api/attendance-records');
        const data = await response.json();
        setAttendanceRecords(data);
      } catch (error) {
        console.error('Error fetching attendance records:', error);
      }
    };
    
    fetchUsers();
    fetchReports();
    fetchFinanceRecords();
    fetchDonations();
    fetchDisciplinaryActions();
    fetchFinancialReports();
    fetchAttendanceRecords();
  }, []);

  const stats = {
    totalMembers: members.length,
    activeMembers: members.filter(m => m.status === "Active").length,
    pendingReports: reports.filter(r => r.status === "Pending").length,
    totalReports: reports.length,
    totalDonations: donations.reduce((sum, d) => sum + d.amount, 0),
    pendingFinance: financeRecords.filter(f => f.status === "PENDING").length,
    activeDisciplinary: disciplinaryActions.filter(d => d.status === "ACTIVE").length,
  };

  const handleSendMessage = async () => {
    if (!messageContent.trim()) {
      showToast('Please enter a message', 'error');
      return;
    }

    if (messageType === 'specific' && selectedMembers.length === 0) {
      showToast('Please select at least one member', 'error');
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderId: user.id,
          title: 'Admin Notification',
          content: messageContent,
          recipients: messageType === 'all' ? ['ALL'] : selectedMembers,
          type: 'GENERAL',
          priority: 'NORMAL'
        })
      });

      if (response.ok) {
        showToast('Message sent successfully', 'success');
        setMessageContent('');
        setSelectedMembers([]);
      } else {
        showToast('Failed to send message', 'error');
      }
    } catch (error) {
      showToast('Error sending message', 'error');
    }
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({show: true, message, type});
    setTimeout(() => setToast({show: false, message: '', type: 'success'}), 4000);
  };

  const handleMemberAction = async (memberId: string, action: string) => {
    const member = members.find(m => m.id === memberId);
    if (!member) return;

    setSelectedMember(member);

    if (action === 'view') {
      setViewMemberModal(true);
    } else if (action === 'edit') {
      setEditForm({
        fullName: member.name,
        email: member.email,
        phone: '',
        rank: member.rank.toUpperCase().replace(/ /g, '_'),
        status: member.status === 'Active' ? 'ACTIVE' : 'INACTIVE'
      });
      setEditMemberModal(true);
    } else if (action === 'upgrade') {
      setUpgradeMemberModal(true);
    } else if (action === 'delete') {
      setDeleteMemberModal(true);
    }
  };

  const handleEditMember = async () => {
    try {
      const response = await fetch(`/api/users/${selectedMember?.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });

      if (response.ok) {
        showToast('Member updated successfully', 'success');
        setEditMemberModal(false);
        // Refresh members list
        const usersResponse = await fetch('/api/users');
        const usersData = await usersResponse.json();
        if (usersData.users) {
          const transformedMembers = usersData.users.map((user: any) => ({
            id: user.id,
            name: user.fullName,
            email: user.email,
            rank: user.rank.split('_').map((word: string) => 
              word.charAt(0) + word.slice(1).toLowerCase()
            ).join(' '),
            unitCommand: user.unitCommand?.name || 'N/A',
            joinDate: new Date(user.joinDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            }),
            status: user.status === 'ACTIVE' ? 'Active' : user.status === 'INACTIVE' ? 'Inactive' : 'Suspended'
          }));
          setMembers(transformedMembers);
        }
      } else {
        showToast('Failed to update member', 'error');
      }
    } catch (error) {
      showToast('Error updating member', 'error');
    }
  };

  const handleUpgradeMember = async (newRank: string) => {
    try {
      const response = await fetch(`/api/users/${selectedMember?.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rank: newRank })
      });

      if (response.ok) {
        showToast('Member rank upgraded successfully', 'success');
        setUpgradeMemberModal(false);
        // Refresh members list
        const usersResponse = await fetch('/api/users');
        const usersData = await usersResponse.json();
        if (usersData.users) {
          const transformedMembers = usersData.users.map((user: any) => ({
            id: user.id,
            name: user.fullName,
            email: user.email,
            rank: user.rank.split('_').map((word: string) => 
              word.charAt(0) + word.slice(1).toLowerCase()
            ).join(' '),
            unitCommand: user.unitCommand?.name || 'N/A',
            joinDate: new Date(user.joinDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            }),
            status: user.status === 'ACTIVE' ? 'Active' : user.status === 'INACTIVE' ? 'Inactive' : 'Suspended'
          }));
          setMembers(transformedMembers);
        }
      } else {
        showToast('Failed to upgrade member', 'error');
      }
    } catch (error) {
      showToast('Error upgrading member', 'error');
    }
  };

  const handleDeleteMember = async () => {
    try {
      const response = await fetch(`/api/users/${selectedMember?.id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        showToast('Member deleted successfully', 'success');
        setDeleteMemberModal(false);
        setMembers(members.filter(m => m.id !== selectedMember?.id));
      } else {
        showToast('Failed to delete member', 'error');
      }
    } catch (error) {
      showToast('Error deleting member', 'error');
    }
  };

  const handleReportAction = async (reportId: string, action: string) => {
    const report = reports.find(r => r.id === reportId);
    if (!report) return;

    if (action === 'view') {
      setSelectedReport(report);
      setViewReportModal(true);
    } else if (action === 'approve' || action === 'reject') {
      try {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const response = await fetch(`/api/reports/${reportId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            status: action === 'approve' ? 'APPROVED' : 'REJECTED',
            reviewedBy: user.fullName || 'Admin',
            remarks: action === 'approve' ? 'Approved by admin' : 'Rejected by admin'
          })
        });

        if (response.ok) {
          showToast(`Report ${action}d successfully`, 'success');
          // Refresh reports list
          const reportsResponse = await fetch('/api/reports');
          const reportsData = await reportsResponse.json();
          if (reportsData.reports) {
            const transformedReports = reportsData.reports.map((report: any) => ({
              id: report.id,
              memberName: report.user?.fullName || 'Unknown',
              type: report.type.split('_').map((word: string) => 
                word.charAt(0) + word.slice(1).toLowerCase()
              ).join(' '),
              title: report.title,
              date: new Date(report.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              }),
              status: report.status.charAt(0) + report.status.slice(1).toLowerCase()
            }));
            setReports(transformedReports);
          }
        } else {
          showToast(`Failed to ${action} report`, 'error');
        }
      } catch (error) {
        showToast(`Error ${action}ing report`, 'error');
      }
    }
  };

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    // Redirect to login
    window.location.href = '/login';
  };

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.unitCommand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Logo Header */}
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND - ADMIN</h3>
      </div>
      
      {/* Navigation */}
      <Navbar />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white mb-8 shadow-xl">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
                <p className="text-blue-100">Manage members, reports, and communications</p>
              </div>
              <div className="flex gap-3">
                <Link
                  href="/profile"
                  className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-2 rounded-lg font-semibold transition-all shadow-lg flex items-center gap-2"
                >
                  <i className='bx bx-user text-xl'></i>
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 text-white hover:bg-red-600 px-6 py-2 rounded-lg font-semibold transition-all shadow-lg flex items-center gap-2"
                >
                  <i className='bx bx-log-out text-xl'></i>
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-blue-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Total Members</p>
                    <p className="text-3xl font-bold text-blue-900 mt-2">{stats.totalMembers}</p>
                  </div>
                  <div className="bg-blue-100 p-4 rounded-full">
                    <i className='bx bx-group text-3xl text-blue-600'></i>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-green-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Active Members</p>
                    <p className="text-3xl font-bold text-green-900 mt-2">{stats.activeMembers}</p>
                  </div>
                  <div className="bg-green-100 p-4 rounded-full">
                    <i className='bx bx-user-check text-3xl text-green-600'></i>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-orange-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Pending Reports</p>
                    <p className="text-3xl font-bold text-orange-900 mt-2">{stats.pendingReports}</p>
                  </div>
                  <div className="bg-orange-100 p-4 rounded-full">
                    <i className='bx bx-time-five text-3xl text-orange-600'></i>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-purple-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Total Reports</p>
                    <p className="text-3xl font-bold text-purple-900 mt-2">{stats.totalReports}</p>
                  </div>
                  <div className="bg-purple-100 p-4 rounded-full">
                    <i className='bx bx-file text-3xl text-purple-600'></i>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-lg mb-8 border-2 border-blue-100">
            <div className="flex flex-wrap border-b border-gray-200">
              <button
                onClick={() => setActiveTab("overview")}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === "overview"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <i className='bx bx-home mr-2'></i>Overview
              </button>
              <button
                onClick={() => setActiveTab("members")}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === "members"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <i className='bx bx-group mr-2'></i>Members
              </button>
              <button
                onClick={() => setActiveTab("reports")}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === "reports"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <i className='bx bx-file mr-2'></i>Reports
              </button>
              <button
                onClick={() => setActiveTab("messages")}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === "messages"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <i className='bx bx-envelope mr-2'></i>Messages
              </button>
              <button
                onClick={() => setActiveTab("finance")}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === "finance"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <i className='bx bx-money mr-2'></i>Finance
              </button>
              <button
                onClick={() => setActiveTab("donations")}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === "donations"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <i className='bx bx-donate-heart mr-2'></i>Donations
              </button>
              <button
                onClick={() => setActiveTab("disciplinary")}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === "disciplinary"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <i className='bx bx-shield-alt-2 mr-2'></i>Disciplinary
              </button>
              <button
                onClick={() => setActiveTab("financial-reports")}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === "financial-reports"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <i className='bx bx-receipt mr-2'></i>Financial Reports
              </button>
              <button
                onClick={() => setActiveTab("attendance")}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === "attendance"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <i className='bx bx-check-circle mr-2'></i>Attendance
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {/* Overview Tab */}
              {activeTab === "overview" && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-blue-900">Recent Activities</h2>
                  <div className="space-y-4">
                    <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
                      <p className="font-semibold text-blue-900">New Member Registration</p>
                      <p className="text-sm text-gray-600">Michael Johnson joined Oyo East Command</p>
                      <span className="text-xs text-gray-500">2 hours ago</span>
                    </div>
                    <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded-r-lg">
                      <p className="font-semibold text-green-900">Report Approved</p>
                      <p className="text-sm text-gray-600">Jane Smith&apos;s training report was approved</p>
                      <span className="text-xs text-gray-500">5 hours ago</span>
                    </div>
                    <div className="bg-orange-50 border-l-4 border-orange-600 p-4 rounded-r-lg">
                      <p className="font-semibold text-orange-900">Pending Report Review</p>
                      <p className="text-sm text-gray-600">John Doe submitted a monthly activity report</p>
                      <span className="text-xs text-gray-500">1 day ago</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Members Tab */}
              {activeTab === "members" && (
                <div>
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <h2 className="text-2xl font-bold text-blue-900">All Members</h2>
                    <div className="flex gap-3 w-full md:w-auto">
                      <Link
                        href="/upload-members"
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all flex items-center gap-2"
                      >
                        <i className='bx bx-upload'></i>
                        Upload Members
                      </Link>
                      <input
                        type="text"
                        placeholder="Search members..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none w-full md:w-64"
                      />
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    {loading ? (
                      <div className="text-center py-12">
                        <i className='bx bx-loader-alt bx-spin text-5xl text-blue-600 mb-4'></i>
                        <p className="text-gray-600">Loading members...</p>
                      </div>
                    ) : filteredMembers.length === 0 ? (
                      <div className="bg-gray-50 border-2 border-dashed border-gray-300 p-12 rounded-lg text-center">
                        <i className='bx bx-user-x text-6xl text-gray-400 mb-4'></i>
                        <p className="text-gray-600 text-lg font-semibold mb-2">No members found</p>
                        <p className="text-gray-500 text-sm">
                          {searchTerm ? 'Try adjusting your search criteria' : 'No members have registered yet'}
                        </p>
                      </div>
                    ) : (
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Phone</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rank</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Position</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Unit Command</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Area Command</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Occupation</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Special Dept.</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {filteredMembers.map((member) => (
                            <tr key={member.id} className="hover:bg-gray-50">
                              <td className="px-4 py-4 text-sm font-medium text-gray-900">{member.name}</td>
                              <td className="px-4 py-4 text-sm text-gray-600">{member.email}</td>
                              <td className="px-4 py-4 text-sm text-gray-600">{member.phone}</td>
                              <td className="px-4 py-4 text-sm text-gray-600">{member.rank}</td>
                              <td className="px-4 py-4 text-sm text-gray-600">{member.position}</td>
                              <td className="px-4 py-4 text-sm text-gray-600">{member.unitCommand}</td>
                              <td className="px-4 py-4 text-sm text-gray-600">{member.areaCommand}</td>
                              <td className="px-4 py-4 text-sm text-gray-600">{member.occupation}</td>
                              <td className="px-4 py-4 text-sm text-gray-600">
                                {member.specialDepartment !== 'None' ? (
                                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-semibold">
                                    {member.specialDepartment}
                                  </span>
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </td>
                              <td className="px-4 py-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  member.status === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                                }`}>
                                  {member.status}
                                </span>
                              </td>
                              <td className="px-4 py-4">
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => handleMemberAction(member.id, "view")}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="View Profile"
                                  >
                                    <i className='bx bx-show text-xl'></i>
                                  </button>
                                  <button
                                    onClick={() => handleMemberAction(member.id, "edit")}
                                    className="text-green-600 hover:text-green-800"
                                    title="Edit Profile"
                                  >
                                    <i className='bx bx-edit text-xl'></i>
                                  </button>
                                  <button
                                    onClick={() => handleMemberAction(member.id, "upgrade")}
                                    className="text-purple-600 hover:text-purple-800"
                                    title="Upgrade Rank"
                                  >
                                    <i className='bx bx-up-arrow-alt text-xl'></i>
                                  </button>
                                  <button
                                    onClick={() => handleMemberAction(member.id, "delete")}
                                    className="text-red-600 hover:text-red-800"
                                    title="Delete Member"
                                  >
                                    <i className='bx bx-trash text-xl'></i>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              )}

              {/* Reports Tab */}
              {activeTab === "reports" && (
                <div>
                  <h2 className="text-2xl font-bold text-blue-900 mb-6">Submitted Reports</h2>
                  <div className="space-y-4">
                    {reports.map((report) => (
                      <div key={report.id} className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-blue-300 transition-all">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                          <div className="flex-1">
                            <div className="flex items-start gap-3">
                              <div className="bg-blue-100 p-3 rounded-full">
                                <i className='bx bx-file text-2xl text-blue-600'></i>
                              </div>
                              <div>
                                <h3 className="font-bold text-lg text-gray-900">{report.title}</h3>
                                <p className="text-sm text-gray-600">By {report.memberName}</p>
                                <div className="flex gap-4 mt-2">
                                  <span className="text-xs text-gray-500">
                                    <i className='bx bx-category mr-1'></i>{report.type}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    <i className='bx bx-calendar mr-1'></i>{report.date}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col gap-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold text-center ${
                              report.status === "Pending" ? "bg-orange-100 text-orange-800" :
                              report.status === "Approved" ? "bg-green-100 text-green-800" :
                              "bg-red-100 text-red-800"
                            }`}>
                              {report.status}
                            </span>
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleReportAction(report.id, "view")}
                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                              >
                                View
                              </button>
                              {report.status === "Pending" && (
                                <>
                                  <button
                                    onClick={() => handleReportAction(report.id, "approve")}
                                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
                                  >
                                    Approve
                                  </button>
                                  <button
                                    onClick={() => handleReportAction(report.id, "reject")}
                                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                                  >
                                    Reject
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Messages Tab */}
              {activeTab === "messages" && (
                <div>
                  <h2 className="text-2xl font-bold text-blue-900 mb-6">Send Messages</h2>
                  <div className="space-y-6">
                    {/* Message Type Selection */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">Send To:</label>
                      <div className="flex gap-4">
                        <button
                          onClick={() => setMessageType("all")}
                          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                            messageType === "all"
                              ? "bg-blue-600 text-white"
                              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                          }`}
                        >
                          <i className='bx bx-group mr-2'></i>All Members
                        </button>
                        <button
                          onClick={() => setMessageType("specific")}
                          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                            messageType === "specific"
                              ? "bg-blue-600 text-white"
                              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                          }`}
                        >
                          <i className='bx bx-user mr-2'></i>Specific Members
                        </button>
                      </div>
                    </div>

                    {/* Member Selection for Specific */}
                    {messageType === "specific" && (
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Select Members:</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-64 overflow-y-auto border-2 border-gray-200 rounded-lg p-4">
                          {members.map((member) => (
                            <label key={member.id} className="flex items-center space-x-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={selectedMembers.includes(member.id)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setSelectedMembers([...selectedMembers, member.id]);
                                  } else {
                                    setSelectedMembers(selectedMembers.filter(id => id !== member.id));
                                  }
                                }}
                                className="w-4 h-4 text-blue-600 rounded"
                              />
                              <span className="text-sm text-gray-700">{member.name} ({member.unitCommand})</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Message Content */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">Message:</label>
                      <textarea
                        value={messageContent}
                        onChange={(e) => setMessageContent(e.target.value)}
                        rows={8}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
                        placeholder="Type your message here..."
                      />
                    </div>

                    {/* Send Button */}
                    <button
                      onClick={handleSendMessage}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-8 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                      <i className='bx bx-send mr-2'></i>
                      Send Message
                    </button>
                  </div>
                </div>
              )}

              {/* Finance Tab */}
              {activeTab === "finance" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-blue-900">Finance Records</h2>
                    <div className="flex gap-2">
                      <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg font-semibold">
                        Pending: {stats.pendingFinance}
                      </span>
                    </div>
                  </div>
                  
                  <div className="overflow-x-auto rounded-lg border-2 border-gray-200">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                        <tr>
                          <th className="px-4 py-3 text-left">Type</th>
                          <th className="px-4 py-3 text-left">Category</th>
                          <th className="px-4 py-3 text-left">Amount</th>
                          <th className="px-4 py-3 text-left">Payer</th>
                          <th className="px-4 py-3 text-left">Area/Unit</th>
                          <th className="px-4 py-3 text-left">Status</th>
                          <th className="px-4 py-3 text-left">Date</th>
                          <th className="px-4 py-3 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {financeRecords.map((record) => (
                          <tr key={record.id} className="border-b border-gray-200 hover:bg-blue-50 transition-colors">
                            <td className="px-4 py-3">
                              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                record.type === 'INCOME' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }`}>
                                {record.type}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-gray-700">{record.category}</td>
                            <td className="px-4 py-3 font-semibold text-gray-900">₦{record.amount.toLocaleString()}</td>
                            <td className="px-4 py-3 text-gray-700">{record.payerName || record.user?.fullName || 'N/A'}</td>
                            <td className="px-4 py-3 text-gray-700 text-sm">{record.areaCommand || record.unitCommand || 'State'}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                record.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                                record.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {record.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-gray-600 text-sm">
                              {new Date(record.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex gap-2 justify-center">
                                {record.status === 'PENDING' && (
                                  <>
                                    <button
                                      onClick={async () => {
                                        try {
                                          const user = JSON.parse(localStorage.getItem('user') || '{}');
                                          const res = await fetch('/api/finance', {
                                            method: 'PATCH',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify({ id: record.id, status: 'APPROVED', approvedBy: user.fullName })
                                          });
                                          if (res.ok) {
                                            showToast('Finance record approved', 'success');
                                            const financeRes = await fetch('/api/finance');
                                            setFinanceRecords(await financeRes.json());
                                          }
                                        } catch (error) {
                                          showToast('Error approving record', 'error');
                                        }
                                      }}
                                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
                                    >
                                      Approve
                                    </button>
                                    <button
                                      onClick={async () => {
                                        try {
                                          const res = await fetch('/api/finance', {
                                            method: 'PATCH',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify({ id: record.id, status: 'REJECTED' })
                                          });
                                          if (res.ok) {
                                            showToast('Finance record rejected', 'success');
                                            const financeRes = await fetch('/api/finance');
                                            setFinanceRecords(await financeRes.json());
                                          }
                                        } catch (error) {
                                          showToast('Error rejecting record', 'error');
                                        }
                                      }}
                                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                                    >
                                      Reject
                                    </button>
                                  </>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Donations Tab */}
              {activeTab === "donations" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-blue-900">Donations</h2>
                    <div className="flex gap-2">
                      <span className="bg-green-100 text-green-800 px-4 py-2 rounded-lg font-semibold">
                        Total: ₦{stats.totalDonations.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="overflow-x-auto rounded-lg border-2 border-gray-200">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                        <tr>
                          <th className="px-4 py-3 text-left">Donor</th>
                          <th className="px-4 py-3 text-left">Amount</th>
                          <th className="px-4 py-3 text-left">Type</th>
                          <th className="px-4 py-3 text-left">Purpose</th>
                          <th className="px-4 py-3 text-left">Area/Unit</th>
                          <th className="px-4 py-3 text-left">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {donations.map((donation) => (
                          <tr key={donation.id} className="border-b border-gray-200 hover:bg-blue-50 transition-colors">
                            <td className="px-4 py-3">
                              <div>
                                <p className="font-semibold text-gray-900">{donation.donorName}</p>
                                {!donation.anonymous && donation.donorPhone && (
                                  <p className="text-sm text-gray-600">{donation.donorPhone}</p>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-3 font-semibold text-green-600">₦{donation.amount.toLocaleString()}</td>
                            <td className="px-4 py-3">
                              <span className="px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-800">
                                {donation.type}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-gray-700">{donation.purpose || 'General'}</td>
                            <td className="px-4 py-3 text-gray-700 text-sm">{donation.areaCommand || donation.unitCommand || 'State'}</td>
                            <td className="px-4 py-3 text-gray-600 text-sm">
                              {new Date(donation.createdAt).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Disciplinary Tab */}
              {activeTab === "disciplinary" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-blue-900">Disciplinary Actions</h2>
                    <div className="flex gap-2">
                      <span className="bg-red-100 text-red-800 px-4 py-2 rounded-lg font-semibold">
                        Active: {stats.activeDisciplinary}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {disciplinaryActions.map((action) => (
                      <div key={action.id} className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-bold text-gray-900">{action.user?.fullName}</h3>
                              <span className={`px-3 py-1 rounded text-xs font-semibold ${
                                action.actionType === 'QUERY' ? 'bg-yellow-100 text-yellow-800' :
                                action.actionType === 'WARNING' ? 'bg-orange-100 text-orange-800' :
                                action.actionType === 'SUSPENSION' ? 'bg-red-100 text-red-800' :
                                action.actionType === 'PUNISHMENT' ? 'bg-purple-100 text-purple-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {action.actionType}
                              </span>
                              <span className={`px-3 py-1 rounded text-xs font-semibold ${
                                action.status === 'ACTIVE' ? 'bg-red-100 text-red-800' :
                                action.status === 'RESOLVED' ? 'bg-green-100 text-green-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {action.status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">
                              {action.user?.rank} • {action.user?.position} • {action.user?.areaCommand}
                            </p>
                          </div>
                        </div>
                        
                        <div className="space-y-2 mb-4">
                          <div>
                            <span className="font-semibold text-gray-700">Offense:</span>
                            <p className="text-gray-600">{action.offense}</p>
                          </div>
                          {action.description && (
                            <div>
                              <span className="font-semibold text-gray-700">Description:</span>
                              <p className="text-gray-600">{action.description}</p>
                            </div>
                          )}
                          <div className="flex gap-4 text-sm text-gray-600">
                            <span>Issued by: <strong>{action.issuedBy}</strong></span>
                            <span>Date: <strong>{new Date(action.startDate).toLocaleDateString()}</strong></span>
                            {action.endDate && (
                              <span>End: <strong>{new Date(action.endDate).toLocaleDateString()}</strong></span>
                            )}
                          </div>
                        </div>
                        
                        {action.status === 'ACTIVE' && (
                          <div className="flex gap-2">
                            <button
                              onClick={async () => {
                                const resolution = prompt('Enter resolution notes:');
                                if (!resolution) return;
                                try {
                                  const user = JSON.parse(localStorage.getItem('user') || '{}');
                                  const res = await fetch('/api/disciplinary', {
                                    method: 'PATCH',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ 
                                      id: action.id, 
                                      status: 'RESOLVED', 
                                      resolution,
                                      resolvedBy: user.fullName 
                                    })
                                  });
                                  if (res.ok) {
                                    showToast('Disciplinary action resolved', 'success');
                                    const disciplinaryRes = await fetch('/api/disciplinary');
                                    setDisciplinaryActions(await disciplinaryRes.json());
                                  }
                                } catch (error) {
                                  showToast('Error resolving action', 'error');
                                }
                              }}
                              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
                            >
                              Resolve
                            </button>
                            <button
                              onClick={async () => {
                                if (!confirm('Are you sure you want to dismiss this action?')) return;
                                try {
                                  const res = await fetch('/api/disciplinary', {
                                    method: 'PATCH',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ id: action.id, status: 'DISMISSED' })
                                  });
                                  if (res.ok) {
                                    showToast('Disciplinary action dismissed', 'success');
                                    const disciplinaryRes = await fetch('/api/disciplinary');
                                    setDisciplinaryActions(await disciplinaryRes.json());
                                  }
                                } catch (error) {
                                  showToast('Error dismissing action', 'error');
                                }
                              }}
                              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
                            >
                              Dismiss
                            </button>
                          </div>
                        )}
                        
                        {action.resolution && (
                          <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                            <span className="font-semibold text-green-800">Resolution:</span>
                            <p className="text-green-700 mt-1">{action.resolution}</p>
                            {action.resolvedBy && (
                              <p className="text-sm text-green-600 mt-2">
                                Resolved by {action.resolvedBy} on {new Date(action.resolvedAt!).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Financial Reports Tab */}
              {activeTab === "financial-reports" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-blue-900">Financial Reports</h2>
                    <Link
                      href="/financial-report"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
                    >
                      <i className='bx bx-plus mr-2'></i>New Report
                    </Link>
                  </div>
                  
                  <div className="overflow-x-auto rounded-lg border-2 border-gray-200">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                        <tr>
                          <th className="px-4 py-3 text-left">Serial #</th>
                          <th className="px-4 py-3 text-left">Member</th>
                          <th className="px-4 py-3 text-left">Area/Unit</th>
                          <th className="px-4 py-3 text-left">Month</th>
                          <th className="px-4 py-3 text-right">Dues</th>
                          <th className="px-4 py-3 text-right">Paid</th>
                          <th className="px-4 py-3 text-right">Balance</th>
                          <th className="px-4 py-3 text-right">Debt</th>
                          <th className="px-4 py-3 text-left">Recorded By</th>
                        </tr>
                      </thead>
                      <tbody>
                        {financialReports.map((report) => (
                          <tr key={report.id} className="border-b border-gray-200 hover:bg-blue-50 transition-colors">
                            <td className="px-4 py-3 font-mono text-sm text-gray-700">{report.serialNumber}</td>
                            <td className="px-4 py-3">
                              <div>
                                <p className="font-semibold text-gray-900">{report.memberName}</p>
                                <p className="text-xs text-gray-600">{report.user?.membershipId}</p>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-gray-700 text-sm">
                              {report.areaCommand} / {report.unitCommand}
                            </td>
                            <td className="px-4 py-3 text-gray-700">{report.month} {report.year}</td>
                            <td className="px-4 py-3 text-right font-semibold text-gray-900">₦{report.monthlyDues.toLocaleString()}</td>
                            <td className="px-4 py-3 text-right font-semibold text-green-600">₦{report.amountPaid.toLocaleString()}</td>
                            <td className="px-4 py-3 text-right font-semibold text-orange-600">₦{report.balance.toLocaleString()}</td>
                            <td className="px-4 py-3 text-right font-semibold text-red-600">₦{report.debt.toLocaleString()}</td>
                            <td className="px-4 py-3 text-gray-600 text-sm">{report.recordedBy}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Attendance Tab */}
              {activeTab === "attendance" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-blue-900">Attendance Records</h2>
                    <Link
                      href="/mark-attendance"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
                    >
                      <i className='bx bx-plus mr-2'></i>Mark Attendance
                    </Link>
                  </div>
                  
                  <div className="overflow-x-auto rounded-lg border-2 border-gray-200">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                        <tr>
                          <th className="px-4 py-3 text-left">Member</th>
                          <th className="px-4 py-3 text-left">Unit</th>
                          <th className="px-4 py-3 text-left">Meeting Type</th>
                          <th className="px-4 py-3 text-left">Date</th>
                          <th className="px-4 py-3 text-center">Status</th>
                          <th className="px-4 py-3 text-left">Marked By</th>
                        </tr>
                      </thead>
                      <tbody>
                        {attendanceRecords.map((record) => (
                          <tr key={record.id} className="border-b border-gray-200 hover:bg-blue-50 transition-colors">
                            <td className="px-4 py-3">
                              <div>
                                <p className="font-semibold text-gray-900">{record.memberName}</p>
                                <p className="text-xs text-gray-600">{record.user?.membershipId}</p>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-gray-700">{record.unitCommand}</td>
                            <td className="px-4 py-3">
                              <span className="px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-800">
                                {record.meetingType}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-gray-700">
                              {new Date(record.meetingDate).toLocaleDateString()}
                            </td>
                            <td className="px-4 py-3 text-center">
                              <span className={`px-3 py-1 rounded text-xs font-semibold ${
                                record.status === 'PRESENT' ? 'bg-green-100 text-green-800' :
                                record.status === 'ABSENT' ? 'bg-red-100 text-red-800' :
                                record.status === 'LATE' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-purple-100 text-purple-800'
                              }`}>
                                {record.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-gray-600 text-sm">{record.markedBy}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Back Button */}
          <div className="text-center">
            <Link href="/" className="text-blue-600 hover:text-blue-800 font-semibold">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />

      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-slide-in ${
          toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`}>
          <i className={`bx ${
            toast.type === 'success' ? 'bx-check-circle' : 'bx-error-circle'
          } text-2xl`}></i>
          <span className="font-semibold">{toast.message}</span>
          <button onClick={() => setToast({show: false, message: '', type: 'success'})} className="ml-2">
            <i className='bx bx-x text-2xl'></i>
          </button>
        </div>
      )}

      {/* View Member Modal */}
      {viewMemberModal && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Member Details</h2>
                <button onClick={() => setViewMemberModal(false)} className="text-white hover:bg-blue-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Full Name</p>
                  <p className="text-lg text-gray-900">{selectedMember.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Email</p>
                  <p className="text-lg text-gray-900">{selectedMember.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Rank</p>
                  <p className="text-lg text-gray-900">{selectedMember.rank}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Unit Command</p>
                  <p className="text-lg text-gray-900">{selectedMember.unitCommand}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Join Date</p>
                  <p className="text-lg text-gray-900">{selectedMember.joinDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Status</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    selectedMember.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedMember.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Member Modal */}
      {editMemberModal && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Edit Member</h2>
                <button onClick={() => setEditMemberModal(false)} className="text-white hover:bg-blue-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={editForm.fullName}
                  onChange={(e) => setEditForm({...editForm, fullName: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Rank</label>
                <select
                  value={editForm.rank}
                  onChange={(e) => setEditForm({...editForm, rank: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                >
                  <option value="CADET">Cadet</option>
                  <option value="RECRUIT">Recruit</option>
                  <option value="MEMBER">Member</option>
                  <option value="OFFICER">Officer</option>
                  <option value="COMMANDER">Commander</option>
                  <option value="SENIOR_COMMANDER">Senior Commander</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                <select
                  value={editForm.status}
                  onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                >
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                  <option value="SUSPENDED">Suspended</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleEditMember}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEditMemberModal(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upgrade Member Modal */}
      {upgradeMemberModal && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full">
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Upgrade Rank</h2>
                <button onClick={() => setUpgradeMemberModal(false)} className="text-white hover:bg-purple-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-gray-700">Current Rank: <span className="font-bold text-blue-600">{selectedMember.rank}</span></p>
              <p className="text-gray-700">Select new rank for {selectedMember.name}:</p>
              <div className="space-y-2">
                {['CADET', 'RECRUIT', 'MEMBER', 'OFFICER', 'COMMANDER', 'SENIOR_COMMANDER'].map((rank) => (
                  <button
                    key={rank}
                    onClick={() => handleUpgradeMember(rank)}
                    className="w-full text-left px-4 py-3 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all"
                  >
                    {rank.split('_').map((word: string) => word.charAt(0) + word.slice(1).toLowerCase()).join(' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Member Modal */}
      {deleteMemberModal && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full">
            <div className="bg-gradient-to-r from-red-600 to-red-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Confirm Delete</h2>
                <button onClick={() => setDeleteMemberModal(false)} className="text-white hover:bg-red-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-gray-700">Are you sure you want to delete <span className="font-bold text-red-600">{selectedMember.name}</span>?</p>
              <p className="text-sm text-gray-600">This action cannot be undone.</p>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleDeleteMember}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition-all"
                >
                  Delete
                </button>
                <button
                  onClick={() => setDeleteMemberModal(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Report Modal */}
      {viewReportModal && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Report Details</h2>
                <button onClick={() => setViewReportModal(false)} className="text-white hover:bg-blue-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-600 font-semibold">Title</p>
                <p className="text-lg text-gray-900">{selectedReport.title}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Submitted By</p>
                  <p className="text-lg text-gray-900">{selectedReport.memberName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Type</p>
                  <p className="text-lg text-gray-900">{selectedReport.type}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Date</p>
                  <p className="text-lg text-gray-900">{selectedReport.date}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Status</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    selectedReport.status === 'Pending' ? 'bg-orange-100 text-orange-800' :
                    selectedReport.status === 'Approved' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {selectedReport.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
