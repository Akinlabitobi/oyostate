"use client";

import { useState } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { getAuthHeaders } from "@/lib/authClient";

export default function UploadMembers() {
  const [uploadMethod, setUploadMethod] = useState<'csv' | 'manual'>('manual');
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [members, setMembers] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);
  const [results, setResults] = useState<any>(null);

  // Manual form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    whatsappNumber: '',
    dateOfBirth: '',
    gender: 'Male',
    address: '',
    unitCommand: '',
    areaCommand: '',
    rank: 'PRIVATE',
    role: 'MEMBER',
    position: '',
    yearOfIntake: new Date().getFullYear().toString(),
    occupation: '',
    educationQualification: '',
    emergencyContact: '',
    specialDepartment: '',
  });

  const handleManualFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addMemberToList = () => {
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert('Please fill in required fields: Full Name, Email, and Phone');
      return;
    }

    setMembers([...members, { ...formData }]);
    // Reset form
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      whatsappNumber: '',
      dateOfBirth: '',
      gender: 'Male',
      address: '',
      unitCommand: '',
      areaCommand: '',
      rank: 'PRIVATE',
      role: 'MEMBER',
      position: '',
      yearOfIntake: new Date().getFullYear().toString(),
      occupation: '',
      educationQualification: '',
      emergencyContact: '',
      specialDepartment: '',
    });
  };

  const removeMember = (index: number) => {
    setMembers(members.filter((_, i) => i !== index));
  };

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCsvFile(file);
    const reader = new FileReader();

    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split('\n');
      const headers = lines[0].split(',').map(h => h.trim());
      
      const parsedMembers = lines.slice(1)
        .filter(line => line.trim())
        .map(line => {
          const values = line.split(',').map(v => v.trim());
          const member: any = {};
          
          headers.forEach((header, index) => {
            member[header] = values[index] || '';
          });
          
          return member;
        });

      setMembers(parsedMembers);
    };

    reader.readAsText(file);
  };

  const handleBulkUpload = async () => {
    if (members.length === 0) {
      alert('Please add at least one member');
      return;
    }

    setUploading(true);
    try {
      const response = await fetch('/api/members/bulk-upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ members }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || 'Failed to upload members');
        return;
      }

      setResults(data);

      if (data.results.successful.length > 0) {
        alert(`Successfully uploaded ${data.results.successful.length} members!`);
        setMembers([]);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to upload members');
    } finally {
      setUploading(false);
    }
  };

  const downloadTemplate = () => {
    const headers = [
      'fullName', 'email', 'phone', 'whatsappNumber', 'dateOfBirth', 'gender',
      'address', 'unitCommand', 'areaCommand', 'rank', 'role', 'position',
      'yearOfIntake', 'occupation', 'educationQualification', 'emergencyContact'
    ];
    
    const csvContent = headers.join(',') + '\n' +
      'John Doe,john@example.com,08012345678,08012345678,1990-01-01,Male,' +
      'Sample Address,Ibadan North,Ibadan Zone,PRIVATE,MEMBER,Member,' +
      '2024,Engineer,BSc,08098765432';

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'member_upload_template.csv';
    a.click();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND</h3>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-4">
            <BackButton />
          </div>
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-blue-900">
              <i className='bx bx-upload text-4xl align-middle mr-2'></i>
              Upload Members
            </h1>
          </div>

          {/* Upload Method Selection */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Select Upload Method</h2>
            <div className="flex gap-4">
              <button
                onClick={() => setUploadMethod('manual')}
                className={`flex-1 p-4 rounded-lg border-2 transition-all ${
                  uploadMethod === 'manual'
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-blue-400'
                }`}
              >
                <i className='bx bx-edit text-3xl mb-2'></i>
                <div className="font-semibold">Manual Entry</div>
                <div className="text-sm text-gray-600">Add members one by one</div>
              </button>
              <button
                onClick={() => setUploadMethod('csv')}
                className={`flex-1 p-4 rounded-lg border-2 transition-all ${
                  uploadMethod === 'csv'
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-blue-400'
                }`}
              >
                <i className='bx bx-file text-3xl mb-2'></i>
                <div className="font-semibold">CSV Upload</div>
                <div className="text-sm text-gray-600">Upload multiple members via CSV</div>
              </button>
            </div>
          </div>

          {/* CSV Upload Section */}
          {uploadMethod === 'csv' && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="mb-4">
                <button
                  onClick={downloadTemplate}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all"
                >
                  <i className='bx bx-download mr-2'></i>
                  Download CSV Template
                </button>
              </div>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <i className='bx bx-cloud-upload text-6xl text-gray-400 mb-4'></i>
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleCsvUpload}
                    className="hidden"
                  />
                  <span className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 inline-block">
                    Choose CSV File
                  </span>
                </label>
                {csvFile && (
                  <p className="mt-4 text-gray-700">
                    <i className='bx bx-check-circle text-green-600 mr-2'></i>
                    {csvFile.name}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Manual Entry Section */}
          {uploadMethod === 'manual' && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Member Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">WhatsApp Number</label>
                  <input
                    type="tel"
                    name="whatsappNumber"
                    value={formData.whatsappNumber}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Unit Command</label>
                  <input
                    type="text"
                    name="unitCommand"
                    value={formData.unitCommand}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Area Command</label>
                  <input
                    type="text"
                    name="areaCommand"
                    value={formData.areaCommand}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Rank</label>
                  <select
                    name="rank"
                    value={formData.rank}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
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
                    <option value="ASSISTANT_SUPERINTENDENT">Assistant Superintendent of Man O&apos; War</option>
                    <option value="CHIEF_SUPERINTENDENT">Chief Superintendent of Man O&apos; War</option>
                    <option value="ASSISTANT_COMMANDER">Assistant Commander</option>
                    <option value="DEPUTY_COMMANDER">Deputy Commander</option>
                    <option value="COMMANDER">Commander</option>
                    <option value="ASSISTANT_NATIONAL_COMMANDER">Assistant National Commander</option>
                    <option value="DEPUTY_NATIONAL_COMMANDER">Deputy National Commander</option>
                    <option value="NATIONAL_COMMANDER">National Commander</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
                    <option value="MEMBER">Member</option>
                    <option value="UNIT_LEADER">Unit Leader</option>
                    <option value="AREA_COMMANDER">Area Commander</option>
                    <option value="COMMANDER">Commander</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Position</label>
                  <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Year of Intake</label>
                  <input
                    type="text"
                    name="yearOfIntake"
                    value={formData.yearOfIntake}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Occupation</label>
                  <input
                    type="text"
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Education Qualification</label>
                  <input
                    type="text"
                    name="educationQualification"
                    value={formData.educationQualification}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Special Department</label>
                  <select
                    name="specialDepartment"
                    value={formData.specialDepartment}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
                    <option value="">None</option>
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

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Emergency Contact</label>
                  <input
                    type="text"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleManualFormChange}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <button
                onClick={addMemberToList}
                className="mt-4 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-all"
              >
                <i className='bx bx-plus mr-2'></i>
                Add to Upload List
              </button>
            </div>
          )}

          {/* Members List */}
          {members.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Members to Upload ({members.length})
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-blue-600 text-white">
                    <tr>
                      <th className="px-3 py-2 text-left">#</th>
                      <th className="px-3 py-2 text-left">Full Name</th>
                      <th className="px-3 py-2 text-left">Email</th>
                      <th className="px-3 py-2 text-left">Phone</th>
                      <th className="px-3 py-2 text-left">Unit</th>
                      <th className="px-3 py-2 text-left">Rank</th>
                      <th className="px-3 py-2 text-left">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((member, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="px-3 py-2">{index + 1}</td>
                        <td className="px-3 py-2">{member.fullName}</td>
                        <td className="px-3 py-2">{member.email}</td>
                        <td className="px-3 py-2">{member.phone}</td>
                        <td className="px-3 py-2">{member.unitCommand || 'N/A'}</td>
                        <td className="px-3 py-2">{member.rank}</td>
                        <td className="px-3 py-2">
                          <button
                            onClick={() => removeMember(index)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <i className='bx bx-trash'></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 flex gap-4">
                <button
                  onClick={handleBulkUpload}
                  disabled={uploading}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {uploading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Uploading...
                    </>
                  ) : (
                    <>
                      <i className='bx bx-upload'></i>
                      Upload All Members
                    </>
                  )}
                </button>
                <button
                  onClick={() => setMembers([])}
                  className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-all"
                >
                  Clear All
                </button>
              </div>
            </div>
          )}

          {/* Results */}
          {results && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Upload Results</h2>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-blue-600">{results.summary.total}</div>
                  <div className="text-gray-600">Total</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-green-600">{results.summary.successful}</div>
                  <div className="text-gray-600">Successful</div>
                </div>
                <div className="bg-red-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-red-600">{results.summary.failed}</div>
                  <div className="text-gray-600">Failed</div>
                </div>
              </div>

              {results.results.successful.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-bold text-green-700 mb-2">Successful Uploads:</h3>
                  <div className="bg-green-50 p-4 rounded-lg max-h-64 overflow-y-auto">
                    {results.results.successful.map((item: any, idx: number) => (
                      <div key={idx} className="text-sm mb-2 pb-2 border-b border-green-200">
                        <strong>{item.fullName}</strong> - {item.email}
                        <div className="text-xs text-gray-600">
                          Membership ID: {item.membershipId} | Default Password: {item.defaultPassword}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {results.results.failed.length > 0 && (
                <div>
                  <h3 className="font-bold text-red-700 mb-2">Failed Uploads:</h3>
                  <div className="bg-red-50 p-4 rounded-lg max-h-64 overflow-y-auto">
                    {results.results.failed.map((item: any, idx: number) => (
                      <div key={idx} className="text-sm mb-2 pb-2 border-b border-red-200">
                        <strong>{item.member.fullName || item.member.email}</strong>
                        <div className="text-xs text-red-600">{item.error}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
