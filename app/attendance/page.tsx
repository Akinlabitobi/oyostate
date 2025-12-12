"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";

interface AttendanceRecord {
  id: string;
  memberName: string;
  memberId: string;
  status: "Present" | "Absent" | "Late" | "Excused";
  date: string;
  time?: string;
  remarks?: string;
}

export default function AttendanceDashboard() {
  // Mock user role - in real app, this would come from authentication
  const [userRole] = useState<"state" | "area" | "unit" | "department">("unit");
  const [userUnit] = useState("Ibadan North");
  const [userDepartment] = useState("");
  
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedUnit, setSelectedUnit] = useState(userRole === "unit" ? userUnit : "All Units");
  const [activeTab, setActiveTab] = useState<"mark" | "view" | "reports">("mark");
  const [selectedMembers, setSelectedMembers] = useState<{[key: string]: "Present" | "Absent" | "Late" | "Excused"}>({});

  // Mock data
  const units = ["Ibadan North", "Ibadan South", "Ogbomoso North", "Oyo East", "Egbeda", "Akinyele"];
  const departments = ["Training", "Welfare", "Security", "Medical", "Admin"];
  
  const [members] = useState([
    { id: "1", name: "John Doe", memberId: "MOW-001", unit: "Ibadan North", rank: "Officer" },
    { id: "2", name: "Jane Smith", memberId: "MOW-002", unit: "Ibadan North", rank: "Cadet" },
    { id: "3", name: "Michael Johnson", memberId: "MOW-003", unit: "Ibadan North", rank: "Member" },
    { id: "4", name: "Sarah Williams", memberId: "MOW-004", unit: "Ibadan South", rank: "Officer" },
    { id: "5", name: "David Brown", memberId: "MOW-005", unit: "Ogbomoso North", rank: "Commander" },
  ]);

  const [attendanceHistory] = useState<AttendanceRecord[]>([
    { id: "1", memberName: "John Doe", memberId: "MOW-001", status: "Present", date: "2025-11-26", time: "08:30 AM" },
    { id: "2", memberName: "Jane Smith", memberId: "MOW-002", status: "Late", date: "2025-11-26", time: "09:15 AM", remarks: "Traffic delay" },
    { id: "3", memberName: "Michael Johnson", memberId: "MOW-003", status: "Present", date: "2025-11-26", time: "08:25 AM" },
    { id: "4", memberName: "John Doe", memberId: "MOW-001", status: "Present", date: "2025-11-25", time: "08:20 AM" },
    { id: "5", memberName: "Jane Smith", memberId: "MOW-002", status: "Absent", date: "2025-11-25", remarks: "Sick leave" },
  ]);

  // Filter members based on role and selection
  const filteredMembers = members.filter(member => {
    if (userRole === "unit") return member.unit === userUnit;
    if (userRole === "area" || userRole === "state") {
      return selectedUnit === "All Units" || member.unit === selectedUnit;
    }
    return true;
  });

  const handleMarkAttendance = (memberId: string, status: "Present" | "Absent" | "Late" | "Excused") => {
    setSelectedMembers({
      ...selectedMembers,
      [memberId]: status,
    });
  };

  const handleSubmitAttendance = () => {
    console.log("Submitting attendance:", { date: selectedDate, attendance: selectedMembers });
    alert("Attendance marked successfully!");
    setSelectedMembers({});
  };

  // Calculate statistics
  const todayAttendance = attendanceHistory.filter(a => a.date === selectedDate);
  const stats = {
    total: filteredMembers.length,
    present: todayAttendance.filter(a => a.status === "Present").length,
    absent: todayAttendance.filter(a => a.status === "Absent").length,
    late: todayAttendance.filter(a => a.status === "Late").length,
    excused: todayAttendance.filter(a => a.status === "Excused").length,
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Logo Header */}
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND - ATTENDANCE</h3>
      </div>
      
      {/* Navigation */}
      <Navbar />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-4">
            <BackButton />
          </div>
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white mb-8 shadow-xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-4xl font-bold mb-2">Attendance Dashboard</h1>
                <p className="text-blue-100">
                  {userRole === "state" && "State Commander Level - All Units Access"}
                  {userRole === "area" && "Area Commander Level - Area Units Access"}
                  {userRole === "unit" && `Unit Leader Level - ${userUnit} Unit`}
                  {userRole === "department" && `Department Level - ${userDepartment} Department`}
                </p>
              </div>
              <div className="bg-white bg-opacity-20 px-6 py-3 rounded-lg">
                <p className="text-sm text-blue-100">Today&apos;s Date</p>
                <p className="text-xl font-bold">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-blue-100">
              <div className="text-center">
                <i className='bx bx-group text-4xl text-blue-600 mb-2'></i>
                <p className="text-gray-600 text-sm font-semibold">Total Members</p>
                <p className="text-3xl font-bold text-blue-900 mt-1">{stats.total}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-green-100">
              <div className="text-center">
                <i className='bx bx-check-circle text-4xl text-green-600 mb-2'></i>
                <p className="text-gray-600 text-sm font-semibold">Present</p>
                <p className="text-3xl font-bold text-green-900 mt-1">{stats.present}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-red-100">
              <div className="text-center">
                <i className='bx bx-x-circle text-4xl text-red-600 mb-2'></i>
                <p className="text-gray-600 text-sm font-semibold">Absent</p>
                <p className="text-3xl font-bold text-red-900 mt-1">{stats.absent}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-orange-100">
              <div className="text-center">
                <i className='bx bx-time-five text-4xl text-orange-600 mb-2'></i>
                <p className="text-gray-600 text-sm font-semibold">Late</p>
                <p className="text-3xl font-bold text-orange-900 mt-1">{stats.late}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-purple-100">
              <div className="text-center">
                <i className='bx bx-info-circle text-4xl text-purple-600 mb-2'></i>
                <p className="text-gray-600 text-sm font-semibold">Excused</p>
                <p className="text-3xl font-bold text-purple-900 mt-1">{stats.excused}</p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-xl shadow-lg border-2 border-blue-100">
            {/* Tabs */}
            <div className="flex flex-wrap border-b border-gray-200">
              <button
                onClick={() => setActiveTab("mark")}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === "mark"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <i className='bx bx-edit mr-2'></i>Mark Attendance
              </button>
              <button
                onClick={() => setActiveTab("view")}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === "view"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <i className='bx bx-list-ul mr-2'></i>View Records
              </button>
              <button
                onClick={() => setActiveTab("reports")}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === "reports"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <i className='bx bx-bar-chart mr-2'></i>Reports
              </button>
            </div>

            <div className="p-6">
              {/* Filters */}
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>
                
                {(userRole === "state" || userRole === "area") && (
                  <div className="flex-1">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Unit</label>
                    <select
                      value={selectedUnit}
                      onChange={(e) => setSelectedUnit(e.target.value)}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    >
                      <option value="All Units">All Units</option>
                      {units.map(unit => (
                        <option key={unit} value={unit}>{unit}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Mark Attendance Tab */}
              {activeTab === "mark" && (
                <div>
                  <h2 className="text-2xl font-bold text-blue-900 mb-6">Mark Attendance - {selectedDate}</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Member ID</th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rank</th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Unit</th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {filteredMembers.map((member) => (
                          <tr key={member.id} className="hover:bg-gray-50">
                            <td className="px-4 py-4 text-sm font-medium text-gray-900">{member.memberId}</td>
                            <td className="px-4 py-4 text-sm text-gray-900">{member.name}</td>
                            <td className="px-4 py-4 text-sm text-gray-600">{member.rank}</td>
                            <td className="px-4 py-4 text-sm text-gray-600">{member.unit}</td>
                            <td className="px-4 py-4">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleMarkAttendance(member.id, "Present")}
                                  className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
                                    selectedMembers[member.id] === "Present"
                                      ? "bg-green-600 text-white"
                                      : "bg-green-100 text-green-700 hover:bg-green-200"
                                  }`}
                                >
                                  Present
                                </button>
                                <button
                                  onClick={() => handleMarkAttendance(member.id, "Absent")}
                                  className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
                                    selectedMembers[member.id] === "Absent"
                                      ? "bg-red-600 text-white"
                                      : "bg-red-100 text-red-700 hover:bg-red-200"
                                  }`}
                                >
                                  Absent
                                </button>
                                <button
                                  onClick={() => handleMarkAttendance(member.id, "Late")}
                                  className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
                                    selectedMembers[member.id] === "Late"
                                      ? "bg-orange-600 text-white"
                                      : "bg-orange-100 text-orange-700 hover:bg-orange-200"
                                  }`}
                                >
                                  Late
                                </button>
                                <button
                                  onClick={() => handleMarkAttendance(member.id, "Excused")}
                                  className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
                                    selectedMembers[member.id] === "Excused"
                                      ? "bg-purple-600 text-white"
                                      : "bg-purple-100 text-purple-700 hover:bg-purple-200"
                                  }`}
                                >
                                  Excused
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  {Object.keys(selectedMembers).length > 0 && (
                    <div className="mt-6 flex justify-end">
                      <button
                        onClick={handleSubmitAttendance}
                        className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-8 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                      >
                        <i className='bx bx-save mr-2'></i>
                        Submit Attendance ({Object.keys(selectedMembers).length} members)
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* View Records Tab */}
              {activeTab === "view" && (
                <div>
                  <h2 className="text-2xl font-bold text-blue-900 mb-6">Attendance Records</h2>
                  <div className="space-y-4">
                    {attendanceHistory
                      .filter(record => record.date === selectedDate)
                      .map((record) => (
                        <div key={record.id} className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-all">
                          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                            <div className="flex-1">
                              <h3 className="font-bold text-lg text-gray-900">{record.memberName}</h3>
                              <p className="text-sm text-gray-600">ID: {record.memberId}</p>
                              {record.time && (
                                <p className="text-sm text-gray-600">Time: {record.time}</p>
                              )}
                              {record.remarks && (
                                <p className="text-sm text-gray-600 italic">Remarks: {record.remarks}</p>
                              )}
                            </div>
                            <div>
                              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                                record.status === "Present" ? "bg-green-100 text-green-800" :
                                record.status === "Absent" ? "bg-red-100 text-red-800" :
                                record.status === "Late" ? "bg-orange-100 text-orange-800" :
                                "bg-purple-100 text-purple-800"
                              }`}>
                                {record.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    
                    {attendanceHistory.filter(record => record.date === selectedDate).length === 0 && (
                      <div className="text-center py-12 text-gray-500">
                        <i className='bx bx-calendar-x text-6xl mb-4'></i>
                        <p className="text-lg">No attendance records for this date</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Reports Tab */}
              {activeTab === "reports" && (
                <div>
                  <h2 className="text-2xl font-bold text-blue-900 mb-6">Attendance Reports</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100">
                      <h3 className="text-lg font-bold text-blue-900 mb-4">Weekly Summary</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700">Average Attendance:</span>
                          <span className="font-bold text-green-600">85%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700">Total Present:</span>
                          <span className="font-bold text-blue-900">142</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700">Total Absent:</span>
                          <span className="font-bold text-red-600">25</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-xl border-2 border-green-100">
                      <h3 className="text-lg font-bold text-green-900 mb-4">Monthly Summary</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700">Average Attendance:</span>
                          <span className="font-bold text-green-600">82%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700">Total Present:</span>
                          <span className="font-bold text-blue-900">568</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700">Total Absent:</span>
                          <span className="font-bold text-red-600">124</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Export Reports</h3>
                    <div className="flex flex-wrap gap-4">
                      <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all">
                        <i className='bx bx-download mr-2'></i>Download as Excel
                      </button>
                      <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-all">
                        <i className='bx bx-file-pdf mr-2'></i>Download as PDF
                      </button>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all">
                        <i className='bx bx-printer mr-2'></i>Print Report
                      </button>
                    </div>
                  </div>
                </div>
              )}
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
