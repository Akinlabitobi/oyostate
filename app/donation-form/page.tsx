"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { getAuthHeaders } from "@/lib/authClient";

export default function DonationForm() {
  const [formData, setFormData] = useState({
    donorName: '',
    donorPhone: '',
    donorEmail: '',
    amount: '',
    type: 'CASH',
    description: '',
    purpose: '',
    areaCommand: '',
    unitCommand: '',
    anonymous: false,
    receiptNumber: ''
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{show: boolean, message: string, type: 'success' | 'error'}>({
    show: false, message: '', type: 'success'
  });
  const [userInfo, setUserInfo] = useState<any>(null);

  const areaCommands = [
    'AFIJIO', 'AKINYELE', 'ATIBA', 'ATISBO', 'EGBEDA', 'IBADAN NORTH',
    'IBADAN NORTH EAST', 'IBADAN NORTH WEST', 'IBADAN SOUTH EAST',
    'IBADAN SOUTH WEST', 'IBARAPA CENTRAL', 'IBARAPA EAST', 'IBARAPA NORTH',
    'IDO', 'IREPO', 'ISEYIN', 'ITESIWAJU', 'IWAJOWA', 'KAJOLA', 'LAGELU',
    'OGBOMOSHO NORTH', 'OGBOMOSHO SOUTH', 'OGO-OLUWA', 'OLORUNSOGO',
    'OLUYOLE', 'ONA-ARA', 'ORELOPE', 'ORI-IRE', 'OYO EAST', 'OYO WEST',
    'SAKI EAST', 'SAKI WEST', 'SURULERE'
  ];

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    setUserInfo(user);

    // Generate receipt number
    generateReceiptNumber();
  }, []);

  const generateReceiptNumber = () => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    setFormData(prev => ({ ...prev, receiptNumber: `DON-${timestamp}-${random}` }));
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 4000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          ...formData,
          recordedBy: userInfo?.fullName || 'Unknown',
          userId: userInfo?.id || null
        })
      });

      if (response.ok) {
        showToast('Donation recorded successfully!', 'success');
        // Reset form
        setFormData({
          donorName: '',
          donorPhone: '',
          donorEmail: '',
          amount: '',
          type: 'CASH',
          description: '',
          purpose: '',
          areaCommand: '',
          unitCommand: '',
          anonymous: false,
          receiptNumber: ''
        });
        generateReceiptNumber();
      } else {
        const error = await response.json();
        showToast(error.error || 'Failed to record donation', 'error');
      }
    } catch (error) {
      showToast('Error recording donation', 'error');
    } finally {
      setLoading(false);
    }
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

      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4">
            <BackButton />
          </div>
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-8 text-white">
              <h1 className="text-3xl font-bold mb-2">Donation Form</h1>
              <p className="text-purple-100">Record donations and contributions</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {/* Receipt Number */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Receipt Number *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.receiptNumber}
                    disabled
                    className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50"
                  />
                  <button
                    type="button"
                    onClick={generateReceiptNumber}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
                  >
                    <i className='bx bx-refresh'></i>
                  </button>
                </div>
              </div>

              {/* Donor Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Donor Name *
                  </label>
                  <input
                    type="text"
                    value={formData.donorName}
                    onChange={(e) => setFormData({ ...formData, donorName: e.target.value })}
                    required
                    disabled={formData.anonymous}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 outline-none disabled:bg-gray-50"
                    placeholder="Full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.donorPhone}
                    onChange={(e) => setFormData({ ...formData, donorPhone: e.target.value })}
                    disabled={formData.anonymous}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 outline-none disabled:bg-gray-50"
                    placeholder="08012345678"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.donorEmail}
                    onChange={(e) => setFormData({ ...formData, donorEmail: e.target.value })}
                    disabled={formData.anonymous}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 outline-none disabled:bg-gray-50"
                    placeholder="donor@example.com"
                  />
                </div>

                <div className="flex items-center">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.anonymous}
                      onChange={(e) => {
                        const isAnonymous = e.target.checked;
                        setFormData({ 
                          ...formData, 
                          anonymous: isAnonymous,
                          donorName: isAnonymous ? 'Anonymous' : '',
                          donorPhone: '',
                          donorEmail: ''
                        });
                      }}
                      className="w-5 h-5 text-purple-600 rounded"
                    />
                    <span className="ml-3 text-sm font-semibold text-gray-700">
                      Anonymous Donation
                    </span>
                  </label>
                </div>
              </div>

              {/* Donation Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Amount (₦) *
                  </label>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 outline-none"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Donation Type *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 outline-none"
                  >
                    <option value="CASH">Cash</option>
                    <option value="MATERIALS">Materials</option>
                    <option value="EQUIPMENT">Equipment</option>
                    <option value="SERVICES">Services</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
              </div>

              {/* Purpose */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Purpose
                </label>
                <input
                  type="text"
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 outline-none"
                  placeholder="e.g., Building Fund, Training, Equipment"
                />
              </div>

              {/* Area and Unit Command */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Area Command
                  </label>
                  <select
                    value={formData.areaCommand}
                    onChange={(e) => setFormData({ ...formData, areaCommand: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 outline-none"
                  >
                    <option value="">-- Select Area Command --</option>
                    {areaCommands.map(area => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Unit Command
                  </label>
                  <input
                    type="text"
                    value={formData.unitCommand}
                    onChange={(e) => setFormData({ ...formData, unitCommand: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 outline-none"
                    placeholder="Enter unit command"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 outline-none resize-none"
                  placeholder="Additional details about the donation..."
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-4 rounded-lg transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Recording...
                    </>
                  ) : (
                    'Record Donation'
                  )}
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
