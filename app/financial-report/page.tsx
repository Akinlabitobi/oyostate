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
    fetch('/api/users', { headers: getAuthHeaders() })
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
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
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

  // Area Commands matching the admin page data structure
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

  const areaCommands = Object.keys(areaCommandsData).sort();
  const unitCommands = formData.areaCommand ? areaCommandsData[formData.areaCommand] || [] : [];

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
        <div className="max-w-4xl mx-auto">
          <div className="mb-4">
            <BackButton />
          </div>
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
                    onChange={(e) => {
                      setFormData({ ...formData, areaCommand: e.target.value, unitCommand: '' });
                    }}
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
                    disabled={!formData.areaCommand}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                  >
                    <option value="">{formData.areaCommand ? '-- Select Unit Command --' : 'Select Area First'}</option>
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
                    'Submit Report'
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
