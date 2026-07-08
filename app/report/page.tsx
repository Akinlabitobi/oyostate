"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { getAuthHeaders } from "@/lib/authClient";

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userId, setUserId] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUserId(user.id);
      
      // Check if user has a position
      if (!user.position || user.position.trim() === '') {
        window.location.href = '/profile';
      }
    } else {
      window.location.href = '/login';
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // Validate userId
    if (!userId) {
      setError('User session expired. Please log in again.');
      setIsSubmitting(false);
      setTimeout(() => {
        window.location.href = '/login';
      }, 2000);
      return;
    }

    console.log('Submitting report with data:', {
      userId,
      reportType: formData.reportType,
      title: formData.title,
      description: formData.description,
      location: formData.location,
      date: formData.date,
      participants: formData.participants
    });

    try {
      let attachmentUrls: string[] = [];
      if (formData.attachments) {
        const uploadForm = new FormData();
        uploadForm.append('file', formData.attachments);
        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          headers: getAuthHeaders(),
          body: uploadForm,
        });
        const uploadData = await uploadResponse.json();
        if (!uploadResponse.ok) {
          throw new Error(uploadData.error || 'Failed to upload attachment');
        }
        attachmentUrls = [uploadData.url];
      }

      const reportData: any = {
        userId,
        reportType: formData.reportType,
        title: formData.title,
        description: formData.description,
        location: formData.location,
        date: formData.date,
        attachments: attachmentUrls
      };

      // Only include participants if it's not empty
      if (formData.participants && formData.participants.trim() !== '') {
        reportData.participants = formData.participants;
      }

      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify(reportData)
      });

      const responseData = await response.json();
      console.log('Report API response:', responseData);

      if (!response.ok) {
        throw new Error(responseData.error || 'Failed to submit report');
      }

      setIsSubmitted(true);
      setFormData({
        reportType: "",
        title: "",
        description: "",
        location: "",
        date: "",
        participants: "",
        attachments: null,
      });
      
      setTimeout(() => {
        setIsSubmitted(false);
        window.location.href = '/profile';
      }, 2000);
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to submit report. Please try again.';
      setError(errorMessage);
      console.error('Error submitting report:', err);
    } finally {
      setIsSubmitting(false);
    }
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
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4">
            <BackButton />
          </div>
          {/* Success Message */}
          {isSubmitted && (
            <div className="bg-green-500 text-white p-4 rounded-lg mb-6 shadow-lg animate-pulse">
              <p className="font-semibold text-center">✓ Report submitted successfully!</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-500 text-white p-4 rounded-lg mb-6 shadow-lg">
              <p className="font-semibold text-center">✗ {error}</p>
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
                  <option value="MONTHLY">Monthly Activity Report</option>
                  <option value="TRAINING">Training Session Report</option>
                  <option value="COMMUNITY">Community Service Report</option>
                  <option value="EVENT">Event Participation Report</option>
                  <option value="INCIDENT">Incident Report</option>
                  <option value="OTHER">Other</option>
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
                  disabled={isSubmitting}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <i className='bx bx-send'></i>
                      Submit Report
                    </>
                  )}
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
