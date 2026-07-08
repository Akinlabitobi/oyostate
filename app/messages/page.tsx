"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { getAuthHeaders } from "@/lib/authClient";

export default function Messages() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string>('');
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [replyToMessage, setReplyToMessage] = useState<any>(null);
  const [sendingMessage, setSendingMessage] = useState(false);
  const [messageForm, setMessageForm] = useState({
    title: '',
    content: '',
    priority: 'NORMAL'
  });
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUserId(user.id);
      fetchMessages(user.id);
    } else {
      window.location.href = '/login';
    }
  }, []);

  const fetchMessages = (uid: string) => {
    fetch(`/api/messages?userId=${uid}`, { headers: getAuthHeaders() })
      .then(res => res.json())
      .then(data => {
        if (data.messages) {
          setMessages(data.messages);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching messages:', err);
        setLoading(false);
      });
  };

  const handleSendMessage = async () => {
    if (!messageForm.title.trim() || !messageForm.content.trim()) {
      showToast('Please fill in all fields', 'error');
      return;
    }

    if (!userId) {
      showToast('User session expired. Please log in again.', 'error');
      setTimeout(() => {
        window.location.href = '/login';
      }, 2000);
      return;
    }

    console.log('Sending message to admin:', {
      senderId: userId,
      title: messageForm.title,
      recipients: ['ADMIN']
    });

    setSendingMessage(true);
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          senderId: userId,
          title: messageForm.title,
          content: messageForm.content,
          recipients: ['ADMIN'], // Send to admin
          type: 'PERSONAL',
          priority: messageForm.priority
        })
      });

      const responseData = await response.json();
      console.log('Message API response:', responseData);

      if (!response.ok) {
        throw new Error(responseData.error || 'Failed to send message');
      }

      showToast('Message sent to admin successfully!', 'success');
      setShowNewMessageModal(false);
      setMessageForm({ title: '', content: '', priority: 'NORMAL' });
      fetchMessages(userId);
    } catch (error: any) {
      const errorMessage = error.message || 'Failed to send message';
      console.error('Error sending message:', error);
      showToast(errorMessage, 'error');
    } finally {
      setSendingMessage(false);
    }
  };

  const handleReply = async () => {
    if (!messageForm.content.trim()) {
      showToast('Please enter a reply message', 'error');
      return;
    }

    if (!userId) {
      showToast('User session expired. Please log in again.', 'error');
      setTimeout(() => {
        window.location.href = '/login';
      }, 2000);
      return;
    }

    console.log('Sending reply:', {
      senderId: userId,
      recipients: [replyToMessage.senderId]
    });

    setSendingMessage(true);
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          senderId: userId,
          title: `Re: ${replyToMessage.title}`,
          content: messageForm.content,
          recipients: [replyToMessage.senderId], // Reply to original sender
          type: 'PERSONAL',
          priority: messageForm.priority
        })
      });

      const responseData = await response.json();
      console.log('Reply API response:', responseData);

      if (!response.ok) {
        throw new Error(responseData.error || 'Failed to send reply');
      }

      showToast('Reply sent successfully!', 'success');
      setShowReplyModal(false);
      setReplyToMessage(null);
      setMessageForm({ title: '', content: '', priority: 'NORMAL' });
      fetchMessages(userId);
    } catch (error: any) {
      const errorMessage = error.message || 'Failed to send reply';
      console.error('Error sending reply:', error);
      showToast(errorMessage, 'error');
    } finally {
      setSendingMessage(false);
    }
  };

  const openReplyModal = (message: any) => {
    setReplyToMessage(message);
    setMessageForm({ title: '', content: '', priority: 'NORMAL' });
    setShowReplyModal(true);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'URGENT':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'HIGH':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'NORMAL':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND</h3>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${
          toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white`}>
          {toast.message}
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4">
            <BackButton />
          </div>
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-blue-900">Messages & Announcements</h1>
            <div className="flex gap-3">
              <button
                onClick={() => setShowNewMessageModal(true)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all flex items-center gap-2"
              >
                <i className='bx bx-plus-circle'></i>
                New Message
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="text-gray-600 mt-4">Loading messages...</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <i className='bx bx-envelope text-6xl text-gray-300 mb-4'></i>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No Messages Yet</h3>
              <p className="text-gray-500">You haven&apos;t received any messages or announcements.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => {
                const isSentByMe = message.senderId === userId;
                return (
                  <div
                    key={message.id}
                    className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${
                      isSentByMe ? 'border-green-500 bg-green-50' : 'border-blue-500'
                    } hover:shadow-lg transition-all`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {isSentByMe && (
                            <span className="bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold">
                              Sent
                            </span>
                          )}
                          <h3 className="text-xl font-bold text-gray-800">{message.title}</h3>
                          <span className={`px-2 py-1 rounded text-xs font-semibold border ${getPriorityColor(message.priority)}`}>
                            {message.priority}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          {isSentByMe ? 'To: Admin' : `From: ${message.sender?.fullName}`}
                          {message.sender?.role && !isSentByMe && (
                            <span className="ml-2 text-blue-600">({message.sender.role})</span>
                          )}
                        </p>
                      </div>
                      <span className="text-sm text-gray-400">{formatDate(message.createdAt)}</span>
                    </div>
                    
                    <div className={`rounded p-4 mt-3 ${isSentByMe ? 'bg-white' : 'bg-gray-50'}`}>
                      <p className="text-gray-700 whitespace-pre-wrap">{message.content}</p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {message.type}
                        </span>
                      </div>
                      {!isSentByMe && (
                        <button
                          onClick={() => openReplyModal(message)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all flex items-center gap-2 text-sm"
                        >
                          <i className='bx bx-reply'></i>
                          Reply
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* New Message Modal */}
      {showNewMessageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Send Message to Admin</h2>
                <button 
                  onClick={() => {
                    setShowNewMessageModal(false);
                    setMessageForm({ title: '', content: '', priority: 'NORMAL' });
                  }}
                  className="text-white hover:bg-green-800 p-2 rounded"
                >
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  value={messageForm.title}
                  onChange={(e) => setMessageForm({...messageForm, title: e.target.value})}
                  placeholder="Enter message subject..."
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                <textarea
                  value={messageForm.content}
                  onChange={(e) => setMessageForm({...messageForm, content: e.target.value})}
                  placeholder="Type your message here..."
                  rows={6}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Priority</label>
                <select
                  value={messageForm.priority}
                  onChange={(e) => setMessageForm({...messageForm, priority: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                >
                  <option value="NORMAL">Normal</option>
                  <option value="HIGH">High</option>
                  <option value="URGENT">Urgent</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowNewMessageModal(false);
                    setMessageForm({ title: '', content: '', priority: 'NORMAL' });
                  }}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 font-semibold transition-all"
                  disabled={sendingMessage}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendMessage}
                  disabled={sendingMessage}
                  className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg hover:from-green-700 hover:to-green-800 font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {sendingMessage ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <><i className='bx bx-send'></i> Send Message</>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reply Modal */}
      {showReplyModal && replyToMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Reply to Message</h2>
                <button 
                  onClick={() => {
                    setShowReplyModal(false);
                    setReplyToMessage(null);
                    setMessageForm({ title: '', content: '', priority: 'NORMAL' });
                  }}
                  className="text-white hover:bg-blue-800 p-2 rounded"
                >
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-600 mb-1">Replying to:</p>
                <h3 className="font-bold text-gray-800">{replyToMessage.title}</h3>
                <p className="text-sm text-gray-600 mt-1">From: {replyToMessage.sender?.fullName}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Reply</label>
                <textarea
                  value={messageForm.content}
                  onChange={(e) => setMessageForm({...messageForm, content: e.target.value})}
                  placeholder="Type your reply here..."
                  rows={6}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Priority</label>
                <select
                  value={messageForm.priority}
                  onChange={(e) => setMessageForm({...messageForm, priority: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                >
                  <option value="NORMAL">Normal</option>
                  <option value="HIGH">High</option>
                  <option value="URGENT">Urgent</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowReplyModal(false);
                    setReplyToMessage(null);
                    setMessageForm({ title: '', content: '', priority: 'NORMAL' });
                  }}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 font-semibold transition-all"
                  disabled={sendingMessage}
                >
                  Cancel
                </button>
                <button
                  onClick={handleReply}
                  disabled={sendingMessage}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {sendingMessage ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <><i className='bx bx-reply'></i> Send Reply</>
                  )}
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
