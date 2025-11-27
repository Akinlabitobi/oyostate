"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Report() {
  const [formData, setFormData] = useState({
    reportType: "",
    title: "",
    description: "",
    location: "",
    date: "",
    participants: "",
    attachments: null as File | null,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Report submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        attachments: e.target.files[0],
      });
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
        <div className="max-w-4xl mx-auto">
          {/* Success Message */}
          {isSubmitted && (
            <div className="bg-green-500 text-white p-4 rounded-lg mb-6 shadow-lg animate-pulse">
              <p className="font-semibold text-center">✓ Report submitted successfully!</p>
            </div>
          )}

          <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-blue-100">
            <div className="text-center mb-8">
              <div className="inline-block bg-blue-100 p-4 rounded-full mb-4">
                <i className='bx bx-file text-5xl text-blue-600'></i>
              </div>
              <h1 className="text-3xl font-bold text-blue-900 mb-2">Submit Activity Report</h1>
              <p className="text-gray-600">Share your activities and achievements with the command</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Report Type */}
              <div>
                <label htmlFor="reportType" className="block text-sm font-semibold text-gray-700 mb-2">
                  Report Type <span className="text-red-500">*</span>
                </label>
                <select
                  id="reportType"
                  name="reportType"
                  value={formData.reportType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                >
                  <option value="">Select Report Type</option>
                  <option value="monthly">Monthly Activity Report</option>
                  <option value="training">Training Session Report</option>
                  <option value="community">Community Service Report</option>
                  <option value="event">Event Participation Report</option>
                  <option value="incident">Incident Report</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Title */}
              <div>
                <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">
                  Report Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                  placeholder="Brief title of your report"
                />
              </div>

              {/* Date and Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
                    Date of Activity <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="location" className="block text-sm font-semibold text-gray-700 mb-2">
                    Location <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    placeholder="Activity location"
                  />
                </div>
              </div>

              {/* Participants */}
              <div>
                <label htmlFor="participants" className="block text-sm font-semibold text-gray-700 mb-2">
                  Number of Participants
                </label>
                <input
                  type="number"
                  id="participants"
                  name="participants"
                  value={formData.participants}
                  onChange={handleChange}
                  min="1"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                  placeholder="Number of people involved"
                />
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
                  Report Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={8}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
                  placeholder="Provide detailed information about the activity, achievements, challenges, and recommendations..."
                />
              </div>

              {/* Attachments */}
              <div>
                <label htmlFor="attachments" className="block text-sm font-semibold text-gray-700 mb-2">
                  Attachments (Photos/Documents)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-all">
                  <i className='bx bx-cloud-upload text-4xl text-gray-400 mb-2'></i>
                  <input
                    type="file"
                    id="attachments"
                    name="attachments"
                    onChange={handleFileChange}
                    accept="image/*,.pdf,.doc,.docx"
                    className="hidden"
                  />
                  <label htmlFor="attachments" className="cursor-pointer">
                    <span className="text-blue-600 font-semibold hover:text-blue-800">
                      Click to upload
                    </span>
                    <span className="text-gray-600"> or drag and drop</span>
                    <p className="text-sm text-gray-500 mt-1">PNG, JPG, PDF up to 10MB</p>
                  </label>
                  {formData.attachments && (
                    <p className="text-sm text-green-600 mt-2">
                      ✓ {formData.attachments.name}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <i className='bx bx-send mr-2'></i>
                  Submit Report
                </button>
                <Link
                  href="/profile"
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-4 px-6 rounded-lg transition-all text-center"
                >
                  Cancel
                </Link>
              </div>
            </form>
          </div>

          {/* Back Button */}
          <div className="mt-6 text-center">
            <Link href="/profile" className="text-blue-600 hover:text-blue-800 font-semibold">
              ← Back to Profile
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
