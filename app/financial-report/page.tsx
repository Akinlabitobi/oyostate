"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Member {
  id: string;
  fullName: string;
  membershipId: string;
  areaCommand: string;
  unitCommand: { name: string } | null;
}

export default function FinancialReportForm() {
  const [formData, setFormData] = useState({
    serialNumber: '',
    userId: '',
    memberName: '',
    areaCommand: '',
    unitCommand: '',
    monthlyDues: '',
    amountPaid: '',
    balance: '',
    debt: '',
    month: '',
    year: new Date().getFullYear().toString(),
    remarks: ''
  });

  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{show: boolean, message: string, type: 'success' | 'error'}>({
    show: false, message: '', type: 'success'
  });
  const [userInfo, setUserInfo] = useState<any>(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    setUserInfo(user);

    // Fetch all members
    fetch('/api/users')
      .then(res => res.json())
      .then(data => {
        if (data.users) {
          setMembers(data.users);
        }
      })
      .catch(err => console.error('Error fetching members:', err));

    // Generate serial number
    generateSerialNumber();
  }, []);

  const generateSerialNumber = () => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    setFormData(prev => ({ ...prev, serialNumber: `FR-${timestamp}-${random}` }));
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 4000);
  };

  const handleMemberSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedMember = members.find(m => m.id === e.target.value);
    if (selectedMember) {
      setFormData(prev => ({
        ...prev,
        userId: selectedMember.id,
        memberName: selectedMember.fullName,
        areaCommand: selectedMember.areaCommand || '',
        unitCommand: selectedMember.unitCommand?.name || ''
      }));
    } else {
      // Reset when no member selected
      setFormData(prev => ({
        ...prev,
        userId: '',
        memberName: '',
        areaCommand: '',
        unitCommand: ''
      }));
    }
  };

  const calculateBalance = () => {
    const dues = parseFloat(formData.monthlyDues) || 0;
    const paid = parseFloat(formData.amountPaid) || 0;
    const balance = dues - paid;
    setFormData(prev => ({ ...prev, balance: balance.toString() }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/financial-reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          recordedBy: userInfo?.fullName || 'Unknown'
        })
      });

      if (response.ok) {
        showToast('Financial report submitted successfully!', 'success');
        // Reset form
        setFormData({
          serialNumber: '',
          userId: '',
          memberName: '',
          areaCommand: '',
          unitCommand: '',
          monthlyDues: '',
          amountPaid: '',
          balance: '',
          debt: '',
          month: '',
          year: new Date().getFullYear().toString(),
          remarks: ''
        });
        generateSerialNumber();
      } else {
        const error = await response.json();
        showToast(error.error || 'Failed to submit report', 'error');
      }
    } catch (error) {
      showToast('Error submitting report', 'error');
    } finally {
      setLoading(false);
    }
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Complete list of all area commands (33 LGAs in Oyo State)
  const predefinedAreaCommands = [
    'AFIJIO', 'AKINYELE', 'ATIBA', 'ATISBO', 'EGBEDA', 'IBADAN NORTH',
    'IBADAN NORTH EAST', 'IBADAN NORTH WEST', 'IBADAN SOUTH EAST',
    'IBADAN SOUTH WEST', 'IBARAPA CENTRAL', 'IBARAPA EAST', 'IBARAPA NORTH',
    'IDO', 'IREPO', 'ISEYIN', 'ITESIWAJU', 'IWAJOWA', 'KAJOLA', 'LAGELU',
    'OGBOMOSHO NORTH', 'OGBOMOSHO SOUTH', 'OGO-OLUWA', 'OLORUNSOGO',
    'OLUYOLE', 'ONA-ARA', 'ORELOPE', 'ORI-IRE', 'OYO EAST', 'OYO WEST',
    'SAKI EAST', 'SAKI WEST', 'SURULERE'
  ];
  const memberAreaCommands = Array.from(new Set(members.map(m => m.areaCommand).filter(Boolean)));
  const areaCommands = Array.from(new Set([...predefinedAreaCommands, ...memberAreaCommands])).sort();
  
  const unitCommands = Array.from(new Set(members.map(m => m.unitCommand?.name).filter(Boolean)));

  return (
    <div className="bg-white min-h-screen">
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND</h3>
      </div>
      
      <Navbar />

      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
          toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white`}>
          {toast.message}
        </div>
      )}

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white">
              <h1 className="text-3xl font-bold mb-2">Financial Report Form</h1>
              <p className="text-blue-100">Record monthly dues and payment information</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {/* Serial Number */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Serial Number *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.serialNumber}
                    disabled
                    className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50"
                  />
                  <button
                    type="button"
                    onClick={generateSerialNumber}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    <i className='bx bx-refresh'></i>
                  </button>
                </div>
              </div>

              {/* Member Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Member *
                </label>
                <select
                  value={formData.userId}
                  onChange={handleMemberSelect}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                >
                  <option value="">-- Select Member --</option>
                  {members.map(member => (
                    <option key={member.id} value={member.id}>
                      {member.fullName} - {member.membershipId}
                    </option>
                  ))}
                </select>
              </div>

              {/* Member Name (Auto-filled) */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Member Name
                </label>
                <input
                  type="text"
                  value={formData.memberName}
                  disabled
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50"
                />
              </div>

              {/* Area and Unit Command */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Area Command *
                  </label>
                  <select
                    value={formData.areaCommand}
                    onChange={(e) => setFormData({ ...formData, areaCommand: e.target.value })}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
                    <option value="">-- Select Area Command --</option>
                    {areaCommands.map(area => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Unit Command *
                  </label>
                  <select
                    value={formData.unitCommand}
                    onChange={(e) => setFormData({ ...formData, unitCommand: e.target.value })}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
                    <option value="">-- Select Unit Command --</option>
                    {unitCommands.map(unit => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Month and Year */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Month *
                  </label>
                  <select
                    value={formData.month}
                    onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
                    <option value="">-- Select Month --</option>
                    {months.map(month => (
                      <option key={month} value={month}>{month}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Year *
                  </label>
                  <input
                    type="number"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    required
                    min="2020"
                    max="2100"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              {/* Financial Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Monthly Dues (₦) *
                  </label>
                  <input
                    type="number"
                    value={formData.monthlyDues}
                    onChange={(e) => {
                      setFormData({ ...formData, monthlyDues: e.target.value });
                      setTimeout(calculateBalance, 100);
                    }}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Amount Paid (₦) *
                  </label>
                  <input
                    type="number"
                    value={formData.amountPaid}
                    onChange={(e) => {
                      setFormData({ ...formData, amountPaid: e.target.value });
                      setTimeout(calculateBalance, 100);
                    }}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Balance (₦)
                  </label>
                  <input
                    type="number"
                    value={formData.balance}
                    disabled
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Debt (₦) *
                  </label>
                  <input
                    type="number"
                    value={formData.debt}
                    onChange={(e) => setFormData({ ...formData, debt: e.target.value })}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    placeholder="0.00"
                  />
                </div>
              </div>

              {/* Remarks */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Remarks
                </label>
                <textarea
                  value={formData.remarks}
                  onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none resize-none"
                  placeholder="Additional notes or comments..."
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 rounded-lg transition-all shadow-lg disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Submit Report'}
                </button>
                <Link
                  href="/admin"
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
