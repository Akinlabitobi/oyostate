"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Universal Area Commands and Unit Commands Data (from area-commands page)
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

// Official Man O' War Ranks
const officialRanks = [
  { value: "PRIVATE", label: "Private" },
  { value: "LANCE_CORPORAL", label: "Lance Corporal" },
  { value: "CORPORAL", label: "Corporal" },
  { value: "SERGEANT", label: "Sergeant" },
  { value: "INSPECTOR", label: "Inspector" },
  { value: "CHIEF_INSPECTOR", label: "Chief Inspector" },
  { value: "ASSISTANT_SUPERINTENDENT_II", label: "Assistant Superintendent II" },
  { value: "ASSISTANT_SUPERINTENDENT_I", label: "Assistant Superintendent I" },
  { value: "DEPUTY_SUPERINTENDENT", label: "Deputy Superintendent" },
  { value: "SUPERINTENDENT", label: "Superintendent" },
  { value: "ASSISTANT_SUPERINTENDENT", label: "Assistant Superintendent" },
  { value: "CHIEF_SUPERINTENDENT", label: "Chief Superintendent" },
  { value: "ASSISTANT_COMMANDER", label: "Assistant Commander" },
  { value: "DEPUTY_COMMANDER", label: "Deputy Commander" },
  { value: "COMMANDER", label: "Commander" },
  { value: "ASSISTANT_NATIONAL_COMMANDER", label: "Assistant National Commander" },
  { value: "DEPUTY_NATIONAL_COMMANDER", label: "Deputy National Commander" },
  { value: "NATIONAL_COMMANDER", label: "National Commander" },
];

interface Member {
  id: string;
  name: string;
  surname: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  rank: string;
  rankDisplay: string;
  unitCommand: string;
  areaCommand: string;
  position: string;
  nationalIdCardNumber: string;
  stateFormNumber: string;
  yearOfIntake: string;
  yearOfRankConfirmation: string;
  educationQualification: string;
  occupation: string;
  specialDepartment: string;
  homeAddress: string;
  joinDate: string;
  status: string;
  statusDisplay: string;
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
  const [activeTab, setActiveTab] = useState<"overview" | "members" | "reports" | "messages" | "finance" | "donations" | "disciplinary" | "financial-reports" | "attendance" | "events">("overview");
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
    // Personal Info
    surname: '',
    firstName: '',
    lastName: '',
    fullName: '',
    email: '',
    phone: '',
    whatsappNumber: '',
    homeAddress: '',
    dateOfBirth: '',
    gender: '',
    emergencyContact: '',
    // ID Numbers
    nationalIdCardNumber: '',
    stateFormNumber: '',
    // MOW Details
    areaCommand: '',
    unitCommand: '',
    rank: '',
    position: '',
    yearOfRankConfirmation: '',
    yearOfIntake: '',
    // Education
    educationQualification: '',
    occupation: '',
    specialDepartment: '',
    // Status
    status: 'ACTIVE'
  });
  const [editFinancialReportModal, setEditFinancialReportModal] = useState(false);
  const [selectedFinancialReport, setSelectedFinancialReport] = useState<any>(null);
  const [financialReportEditForm, setFinancialReportEditForm] = useState({
    monthlyDues: '',
    amountPaid: '',
    balance: '',
    debt: '',
    remarks: ''
  });
  const [toast, setToast] = useState<{show: boolean, message: string, type: 'success' | 'error'}>({show: false, message: '', type: 'success'});
  
  // New state for finance, donations, and disciplinary
  const [financeRecords, setFinanceRecords] = useState<any[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [disciplinaryActions, setDisciplinaryActions] = useState<any[]>([]);
  const [financialReports, setFinancialReports] = useState<any[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<any[]>([]);

  // Events state
  const [events, setEvents] = useState<any[]>([]);
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [showEditEventModal, setShowEditEventModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    location: '',
    eventDate: '',
    eventTime: '',
    eventType: 'MEETING',
    imageUrl: '',
    carouselImages: [] as string[]
  });
  const [newCarouselImage, setNewCarouselImage] = useState('');

  // Unit commands based on selected area command
  const [unitCommands, setUnitCommands] = useState<string[]>([]);

  // Finance form state
  const [showAddFinanceModal, setShowAddFinanceModal] = useState(false);
  const [financeForm, setFinanceForm] = useState({
    type: '',
    category: '',
    amount: '',
    description: '',
    payerName: '',
    areaCommand: '',
    unitCommand: '',
    paymentMethod: '',
    referenceNumber: ''
  });

  // Disciplinary form state
  const [showDisciplinaryModal, setShowDisciplinaryModal] = useState(false);
  const [disciplinaryForm, setDisciplinaryForm] = useState({
    userId: '',
    actionType: '',
    offense: '',
    description: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: ''
  });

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
            surname: user.surname || '',
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            fullName: user.fullName || '',
            email: user.email,
            phone: user.phone || 'N/A',
            whatsappNumber: user.whatsappNumber || 'N/A',
            rank: user.rank,
            rankDisplay: user.rank.split('_').map((word: string) => 
              word.charAt(0) + word.slice(1).toLowerCase()
            ).join(' '),
            unitCommand: user.unitCommand?.name || user.unitCommand || 'N/A',
            areaCommand: user.areaCommand || 'N/A',
            position: user.position || 'N/A',
            nationalIdCardNumber: user.nationalIdCardNumber || 'N/A',
            stateFormNumber: user.stateFormNumber || 'N/A',
            yearOfIntake: user.yearOfIntake || 'N/A',
            yearOfRankConfirmation: user.yearOfRankConfirmation || 'N/A',
            educationQualification: user.educationQualification || 'N/A',
            occupation: user.occupation || 'N/A',
            specialDepartment: user.specialDepartment || 'None',
            homeAddress: user.homeAddress || 'N/A',
            joinDate: new Date(user.joinDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            }),
            status: user.status,
            statusDisplay: user.status === 'ACTIVE' ? 'Active' : 
                           user.status === 'INACTIVE' ? 'Inactive' : 
                           user.status === 'SUSPENDED' ? 'Suspended' :
                           user.status === 'UNDER_QUERY' ? 'Under Query' :
                           user.status === 'UNDER_PUNISHMENT' ? 'Under Punishment' :
                           user.status === 'DISMISSED' ? 'Dismissed' : user.status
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
        if (Array.isArray(data)) {
          setFinanceRecords(data);
        } else {
          console.error('Finance API returned non-array:', data);
          setFinanceRecords([]);
        }
      } catch (error) {
        console.error('Error fetching finance records:', error);
        setFinanceRecords([]);
      }
    };
    
    const fetchDonations = async () => {
      try {
        const response = await fetch('/api/donations');
        const data = await response.json();
        if (Array.isArray(data)) {
          setDonations(data);
        } else {
          console.error('Donations API returned non-array:', data);
          setDonations([]);
        }
      } catch (error) {
        console.error('Error fetching donations:', error);
        setDonations([]);
      }
    };
    
    const fetchDisciplinaryActions = async () => {
      try {
        const response = await fetch('/api/disciplinary');
        const data = await response.json();
        if (Array.isArray(data)) {
          setDisciplinaryActions(data);
        } else {
          console.error('Disciplinary API returned non-array:', data);
          setDisciplinaryActions([]);
        }
      } catch (error) {
        console.error('Error fetching disciplinary actions:', error);
        setDisciplinaryActions([]);
      }
    };
    
    const fetchFinancialReports = async () => {
      try {
        const response = await fetch('/api/financial-reports');
        const data = await response.json();
        if (Array.isArray(data)) {
          setFinancialReports(data);
        } else {
          console.error('Financial Reports API returned non-array:', data);
          setFinancialReports([]);
        }
      } catch (error) {
        console.error('Error fetching financial reports:', error);
        setFinancialReports([]);
      }
    };
    
    const fetchAttendanceRecords = async () => {
      try {
        const response = await fetch('/api/attendance-records');
        const data = await response.json();
        if (Array.isArray(data)) {
          setAttendanceRecords(data);
        } else {
          console.error('Attendance API returned non-array:', data);
          setAttendanceRecords([]);
        }
      } catch (error) {
        console.error('Error fetching attendance records:', error);
        setAttendanceRecords([]);
      }
    };

    const fetchEvents = async () => {
      try {
        const response = await fetch('/api/events');
        const data = await response.json();
        if (Array.isArray(data)) {
          setEvents(data);
        } else {
          console.error('Events API returned non-array:', data);
          setEvents([]);
        }
      } catch (error) {
        console.error('Error fetching events:', error);
        setEvents([]);
      }
    };
    
    fetchUsers();
    fetchReports();
    fetchFinanceRecords();
    fetchDonations();
    fetchDisciplinaryActions();
    fetchFinancialReports();
    fetchAttendanceRecords();
    fetchEvents();
  }, []);

  const stats = {
    totalMembers: members.length,
    activeMembers: members.filter(m => m.status === "Active").length,
    pendingReports: reports.filter(r => r.status === "Pending").length,
    totalReports: reports.length,
    totalDonations: donations.reduce((sum, d) => sum + (d?.amount || 0), 0),
    pendingFinance: financeRecords.filter(f => f?.status === "PENDING").length,
    activeDisciplinary: disciplinaryActions.filter(d => d?.status === "ACTIVE").length,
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
      // Set unit commands based on area command
      if (member.areaCommand !== 'N/A' && areaCommandsData[member.areaCommand as keyof typeof areaCommandsData]) {
        setUnitCommands(areaCommandsData[member.areaCommand as keyof typeof areaCommandsData]);
      }
      setEditForm({
        surname: member.surname || '',
        firstName: member.firstName || '',
        lastName: member.lastName || '',
        fullName: member.fullName || member.name || '',
        email: member.email,
        phone: member.phone !== 'N/A' ? member.phone : '',
        whatsappNumber: member.whatsappNumber !== 'N/A' ? member.whatsappNumber : '',
        homeAddress: member.homeAddress !== 'N/A' ? member.homeAddress : '',
        dateOfBirth: '',
        gender: '',
        emergencyContact: '',
        nationalIdCardNumber: member.nationalIdCardNumber !== 'N/A' ? member.nationalIdCardNumber : '',
        stateFormNumber: member.stateFormNumber !== 'N/A' ? member.stateFormNumber : '',
        areaCommand: member.areaCommand !== 'N/A' ? member.areaCommand : '',
        unitCommand: member.unitCommand !== 'N/A' ? member.unitCommand : '',
        rank: member.rank, // Keep original format (e.g., PRIVATE, LANCE_CORPORAL)
        position: member.position !== 'N/A' ? member.position : '',
        yearOfRankConfirmation: member.yearOfRankConfirmation !== 'N/A' ? member.yearOfRankConfirmation : '',
        yearOfIntake: member.yearOfIntake !== 'N/A' ? member.yearOfIntake : '',
        educationQualification: member.educationQualification !== 'N/A' ? member.educationQualification : '',
        occupation: member.occupation !== 'N/A' ? member.occupation : '',
        specialDepartment: member.specialDepartment !== 'None' ? member.specialDepartment : '',
        status: member.status // Keep original format (e.g., ACTIVE, SUSPENDED)
      });
      setEditMemberModal(true);
    } else if (action === 'upgrade') {
      setUpgradeMemberModal(true);
    } else if (action === 'delete') {
      setDeleteMemberModal(true);
    }
  };

  // Helper function to refresh members list
  const refreshMembers = async () => {
    const usersResponse = await fetch('/api/users');
    const usersData = await usersResponse.json();
    if (usersData.users) {
      const transformedMembers = usersData.users.map((user: any) => ({
        id: user.id,
        name: user.fullName,
        surname: user.surname || '',
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        fullName: user.fullName || '',
        email: user.email,
        phone: user.phone || 'N/A',
        whatsappNumber: user.whatsappNumber || 'N/A',
        rank: user.rank,
        rankDisplay: user.rank.split('_').map((word: string) => 
          word.charAt(0) + word.slice(1).toLowerCase()
        ).join(' '),
        unitCommand: user.unitCommand?.name || user.unitCommand || 'N/A',
        areaCommand: user.areaCommand || 'N/A',
        position: user.position || 'N/A',
        nationalIdCardNumber: user.nationalIdCardNumber || 'N/A',
        stateFormNumber: user.stateFormNumber || 'N/A',
        yearOfIntake: user.yearOfIntake || 'N/A',
        yearOfRankConfirmation: user.yearOfRankConfirmation || 'N/A',
        educationQualification: user.educationQualification || 'N/A',
        occupation: user.occupation || 'N/A',
        specialDepartment: user.specialDepartment || 'None',
        homeAddress: user.homeAddress || 'N/A',
        joinDate: new Date(user.joinDate).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        }),
        status: user.status,
        statusDisplay: user.status === 'ACTIVE' ? 'Active' : 
                       user.status === 'INACTIVE' ? 'Inactive' : 
                       user.status === 'SUSPENDED' ? 'Suspended' :
                       user.status === 'UNDER_QUERY' ? 'Under Query' :
                       user.status === 'UNDER_PUNISHMENT' ? 'Under Punishment' :
                       user.status === 'DISMISSED' ? 'Dismissed' : user.status
      }));
      setMembers(transformedMembers);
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
        await refreshMembers();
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
        await refreshMembers();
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
              <button
                onClick={() => setActiveTab("events")}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === "events"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <i className='bx bx-calendar-event mr-2'></i>Events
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
                      <button
                        onClick={() => setShowAddFinanceModal(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
                      >
                        <i className='bx bx-plus mr-2'></i>Add Record
                      </button>
                    </div>
                  </div>
                  
                  {financeRecords.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                      <i className='bx bx-money text-6xl text-gray-400 mb-4'></i>
                      <p className="text-gray-600 text-lg font-semibold mb-2">No finance records found</p>
                      <p className="text-gray-500 text-sm">Click &quot;Add Record&quot; to create your first finance record</p>
                    </div>
                  ) : (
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
                                <button
                                  onClick={async () => {
                                    if (!confirm('Are you sure you want to delete this finance record?')) return;
                                    try {
                                      const res = await fetch(`/api/finance?id=${record.id}`, {
                                        method: 'DELETE'
                                      });
                                      if (res.ok) {
                                        showToast('Finance record deleted', 'success');
                                        const financeRes = await fetch('/api/finance');
                                        setFinanceRecords(await financeRes.json());
                                      }
                                    } catch (error) {
                                      showToast('Error deleting record', 'error');
                                    }
                                  }}
                                  className="text-red-600 hover:text-red-800"
                                  title="Delete Record"
                                >
                                  <i className='bx bx-trash text-xl'></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  )}
                </div>
              )}

              {/* Donations Tab */}
              {activeTab === "donations" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-blue-900">Donations</h2>
                    <div className="flex gap-3">
                      <span className="bg-green-100 text-green-800 px-4 py-2 rounded-lg font-semibold">
                        Total: ₦{stats.totalDonations.toLocaleString()}
                      </span>
                      <Link
                        href="/donation-form"
                        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-semibold"
                      >
                        <i className='bx bx-plus mr-2'></i>New Donation
                      </Link>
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
                      <button
                        onClick={() => setShowDisciplinaryModal(true)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
                      >
                        <i className='bx bx-plus'></i>Issue Disciplinary Action
                      </button>
                      <span className="bg-red-100 text-red-800 px-4 py-2 rounded-lg font-semibold">
                        Active: {stats.activeDisciplinary}
                      </span>
                    </div>
                  </div>

                  {/* Summary Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4">
                      <div className="text-2xl font-bold text-yellow-700">
                        {disciplinaryActions.filter(a => a.actionType === 'QUERY').length}
                      </div>
                      <div className="text-sm text-yellow-600">Queries</div>
                    </div>
                    <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-4">
                      <div className="text-2xl font-bold text-orange-700">
                        {disciplinaryActions.filter(a => a.actionType === 'SUSPENSION').length}
                      </div>
                      <div className="text-sm text-orange-600">Suspensions</div>
                    </div>
                    <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                      <div className="text-2xl font-bold text-red-700">
                        {disciplinaryActions.filter(a => a.actionType === 'DISMISSAL').length}
                      </div>
                      <div className="text-sm text-red-600">Dismissals</div>
                    </div>
                    <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                      <div className="text-2xl font-bold text-green-700">
                        {disciplinaryActions.filter(a => a.status === 'RESOLVED').length}
                      </div>
                      <div className="text-sm text-green-600">Resolved</div>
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
                    <div className="flex gap-3">
                      <Link
                        href="/area-financial-report"
                        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-semibold"
                      >
                        <i className='bx bx-map mr-2'></i>By Area
                      </Link>
                      <Link
                        href="/unit-financial-report"
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold"
                      >
                        <i className='bx bx-buildings mr-2'></i>By Unit
                      </Link>
                      <Link
                        href="/financial-report"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
                      >
                        <i className='bx bx-plus mr-2'></i>New Report
                      </Link>
                    </div>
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
                          <th className="px-4 py-3 text-center">Actions</th>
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
                            <td className="px-4 py-3">
                              <div className="flex gap-2 justify-center">
                                <button
                                  onClick={() => {
                                    setSelectedFinancialReport(report);
                                    setFinancialReportEditForm({
                                      monthlyDues: report.monthlyDues.toString(),
                                      amountPaid: report.amountPaid.toString(),
                                      balance: report.balance.toString(),
                                      debt: report.debt.toString(),
                                      remarks: report.remarks || ''
                                    });
                                    setEditFinancialReportModal(true);
                                  }}
                                  className="text-blue-600 hover:text-blue-800"
                                  title="Edit Report"
                                >
                                  <i className='bx bx-edit text-xl'></i>
                                </button>
                                <button
                                  onClick={async () => {
                                    if (!confirm('Are you sure you want to delete this financial report?')) return;
                                    try {
                                      const res = await fetch(`/api/financial-reports?id=${report.id}`, {
                                        method: 'DELETE'
                                      });
                                      if (res.ok) {
                                        showToast('Financial report deleted', 'success');
                                        const reportsRes = await fetch('/api/financial-reports');
                                        setFinancialReports(await reportsRes.json());
                                      }
                                    } catch (error) {
                                      showToast('Error deleting report', 'error');
                                    }
                                  }}
                                  className="text-red-600 hover:text-red-800"
                                  title="Delete Report"
                                >
                                  <i className='bx bx-trash text-xl'></i>
                                </button>
                              </div>
                            </td>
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

              {/* Events Tab */}
              {activeTab === "events" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-blue-900">Upcoming Events</h2>
                    <button
                      onClick={() => {
                        setEventForm({
                          title: '',
                          description: '',
                          location: '',
                          eventDate: '',
                          eventTime: '',
                          eventType: 'MEETING',
                          imageUrl: '',
                          carouselImages: []
                        });
                        setNewCarouselImage('');
                        setShowAddEventModal(true);
                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
                    >
                      <i className='bx bx-plus mr-2'></i>Add Event
                    </button>
                  </div>
                  
                  {events.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                      <i className='bx bx-calendar-x text-6xl text-gray-400 mb-4'></i>
                      <p className="text-gray-600 text-lg font-semibold mb-2">No events found</p>
                      <p className="text-gray-500 text-sm">Click &quot;Add Event&quot; to create your first event</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto rounded-lg border-2 border-gray-200">
                      <table className="w-full">
                        <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                          <tr>
                            <th className="px-4 py-3 text-left">Title</th>
                            <th className="px-4 py-3 text-left">Type</th>
                            <th className="px-4 py-3 text-left">Date & Time</th>
                            <th className="px-4 py-3 text-left">Location</th>
                            <th className="px-4 py-3 text-center">Status</th>
                            <th className="px-4 py-3 text-center">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {events.map((event) => (
                            <tr key={event.id} className="border-b border-gray-200 hover:bg-blue-50 transition-colors">
                              <td className="px-4 py-3">
                                <div>
                                  <p className="font-semibold text-gray-900">{event.title}</p>
                                  <p className="text-xs text-gray-600 line-clamp-1">{event.description}</p>
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                  event.eventType === 'TRAINING' ? 'bg-blue-100 text-blue-800' :
                                  event.eventType === 'MEETING' ? 'bg-green-100 text-green-800' :
                                  event.eventType === 'PARADE' ? 'bg-purple-100 text-purple-800' :
                                  event.eventType === 'COMMUNITY_SERVICE' ? 'bg-orange-100 text-orange-800' :
                                  event.eventType === 'CELEBRATION' ? 'bg-pink-100 text-pink-800' :
                                  event.eventType === 'WORKSHOP' ? 'bg-teal-100 text-teal-800' :
                                  'bg-gray-100 text-gray-800'
                                }`}>
                                  {event.eventType.split('_').map((word: string) => word.charAt(0) + word.slice(1).toLowerCase()).join(' ')}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-gray-700">
                                <div>
                                  <p>{new Date(event.eventDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</p>
                                  {event.eventTime && <p className="text-sm text-gray-500">{event.eventTime}</p>}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-gray-700">{event.location || 'TBD'}</td>
                              <td className="px-4 py-3 text-center">
                                <span className={`px-3 py-1 rounded text-xs font-semibold ${
                                  event.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                }`}>
                                  {event.isActive ? 'Active' : 'Inactive'}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex gap-2 justify-center">
                                  <button
                                    onClick={() => {
                                      setSelectedEvent(event);
                                      setEventForm({
                                        title: event.title,
                                        description: event.description,
                                        location: event.location || '',
                                        eventDate: event.eventDate.split('T')[0],
                                        eventTime: event.eventTime || '',
                                        eventType: event.eventType,
                                        imageUrl: event.imageUrl || '',
                                        carouselImages: event.carouselImages || []
                                      });
                                      setNewCarouselImage('');
                                      setShowEditEventModal(true);
                                    }}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="Edit Event"
                                  >
                                    <i className='bx bx-edit text-xl'></i>
                                  </button>
                                  <button
                                    onClick={async () => {
                                      try {
                                        const res = await fetch('/api/events', {
                                          method: 'PATCH',
                                          headers: { 'Content-Type': 'application/json' },
                                          body: JSON.stringify({ id: event.id, isActive: !event.isActive })
                                        });
                                        if (res.ok) {
                                          showToast(`Event ${event.isActive ? 'deactivated' : 'activated'} successfully`, 'success');
                                          const eventsRes = await fetch('/api/events');
                                          const eventsData = await eventsRes.json();
                                          if (Array.isArray(eventsData)) setEvents(eventsData);
                                        }
                                      } catch (error) {
                                        showToast('Error updating event status', 'error');
                                      }
                                    }}
                                    className={event.isActive ? "text-orange-600 hover:text-orange-800" : "text-green-600 hover:text-green-800"}
                                    title={event.isActive ? "Deactivate Event" : "Activate Event"}
                                  >
                                    <i className={`bx ${event.isActive ? 'bx-hide' : 'bx-show'} text-xl`}></i>
                                  </button>
                                  <button
                                    onClick={async () => {
                                      if (!confirm('Are you sure you want to delete this event?')) return;
                                      try {
                                        const res = await fetch(`/api/events?id=${event.id}`, {
                                          method: 'DELETE'
                                        });
                                        if (res.ok) {
                                          showToast('Event deleted successfully', 'success');
                                          const eventsRes = await fetch('/api/events');
                                          const eventsData = await eventsRes.json();
                                          if (Array.isArray(eventsData)) setEvents(eventsData);
                                        }
                                      } catch (error) {
                                        showToast('Error deleting event', 'error');
                                      }
                                    }}
                                    className="text-red-600 hover:text-red-800"
                                    title="Delete Event"
                                  >
                                    <i className='bx bx-trash text-xl'></i>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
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
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Member Details</h2>
                <button onClick={() => setViewMemberModal(false)} className="text-white hover:bg-blue-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              {/* Header with Name, Rank, Status */}
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold text-blue-900">{selectedMember.name}</h3>
                    <p className="text-blue-700">{selectedMember.rankDisplay}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                    selectedMember.status === 'ACTIVE' ? 'bg-green-500 text-white' : 
                    selectedMember.status === 'SUSPENDED' ? 'bg-red-500 text-white' :
                    selectedMember.status === 'UNDER_QUERY' ? 'bg-yellow-500 text-white' :
                    selectedMember.status === 'UNDER_PUNISHMENT' ? 'bg-orange-500 text-white' :
                    selectedMember.status === 'DISMISSED' ? 'bg-purple-500 text-white' :
                    'bg-gray-500 text-white'
                  }`}>
                    {selectedMember.statusDisplay}
                  </span>
                </div>
              </div>

              {/* ID Numbers */}
              <div>
                <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <i className='bx bx-id-card mr-2 text-blue-600'></i>ID Numbers
                </h4>
                <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">National ID Card Number</p>
                    <p className="text-gray-900">{selectedMember.nationalIdCardNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">State Form Number</p>
                    <p className="text-gray-900">{selectedMember.stateFormNumber}</p>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <i className='bx bx-phone mr-2 text-green-600'></i>Contact Information
                </h4>
                <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Email</p>
                    <p className="text-gray-900">{selectedMember.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Phone Number</p>
                    <p className="text-gray-900">{selectedMember.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">WhatsApp Number</p>
                    <p className="text-gray-900">{selectedMember.whatsappNumber}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-600 font-semibold">Home Address</p>
                    <p className="text-gray-900">{selectedMember.homeAddress}</p>
                  </div>
                </div>
              </div>

              {/* MOW Details */}
              <div>
                <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <i className='bx bx-buildings mr-2 text-purple-600'></i>Man O&apos; War Details
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Area Command</p>
                    <p className="text-gray-900">{selectedMember.areaCommand}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Unit Command</p>
                    <p className="text-gray-900">{selectedMember.unitCommand}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Position</p>
                    <p className="text-gray-900">{selectedMember.position}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Year of Intake</p>
                    <p className="text-gray-900">{selectedMember.yearOfIntake}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Year of Rank Confirmation</p>
                    <p className="text-gray-900">{selectedMember.yearOfRankConfirmation}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Join Date</p>
                    <p className="text-gray-900">{selectedMember.joinDate}</p>
                  </div>
                </div>
              </div>

              {/* Education & Occupation */}
              <div>
                <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <i className='bx bx-book mr-2 text-orange-600'></i>Education & Occupation
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Education Qualification</p>
                    <p className="text-gray-900">{selectedMember.educationQualification}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Occupation</p>
                    <p className="text-gray-900">{selectedMember.occupation}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Special Department</p>
                    <p className="text-gray-900">{selectedMember.specialDepartment !== 'None' ? selectedMember.specialDepartment : '-'}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <button
                  onClick={() => {
                    setViewMemberModal(false);
                    handleMemberAction(selectedMember.id, 'edit');
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <i className='bx bx-edit'></i>Edit Member
                </button>
                <button
                  onClick={() => setViewMemberModal(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Member Modal */}
      {editMemberModal && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Edit Member</h2>
                <button onClick={() => setEditMemberModal(false)} className="text-white hover:bg-blue-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              {/* ID Numbers */}
              <div>
                <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <i className='bx bx-id-card mr-2 text-blue-600'></i>ID Numbers
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">National ID Card Number</label>
                    <input
                      type="text"
                      value={editForm.nationalIdCardNumber}
                      onChange={(e) => setEditForm({...editForm, nationalIdCardNumber: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="Enter national ID"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">State Form Number</label>
                    <input
                      type="text"
                      value={editForm.stateFormNumber}
                      onChange={(e) => setEditForm({...editForm, stateFormNumber: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="Enter state form number"
                    />
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <div>
                <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <i className='bx bx-user mr-2 text-green-600'></i>Personal Information
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Surname</label>
                    <input
                      type="text"
                      value={editForm.surname}
                      onChange={(e) => setEditForm({...editForm, surname: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="Surname"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                    <input
                      type="text"
                      value={editForm.firstName}
                      onChange={(e) => setEditForm({...editForm, firstName: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="First Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name (Other Names)</label>
                    <input
                      type="text"
                      value={editForm.lastName}
                      onChange={(e) => setEditForm({...editForm, lastName: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="Other Names"
                    />
                  </div>
                  <div className="col-span-2 md:col-span-3">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={editForm.fullName}
                      onChange={(e) => setEditForm({...editForm, fullName: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="Full Name"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <i className='bx bx-phone mr-2 text-purple-600'></i>Contact Information
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="Email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={editForm.phone}
                      onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="Phone"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">WhatsApp Number</label>
                    <input
                      type="tel"
                      value={editForm.whatsappNumber}
                      onChange={(e) => setEditForm({...editForm, whatsappNumber: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="WhatsApp"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Emergency Contact</label>
                    <input
                      type="tel"
                      value={editForm.emergencyContact}
                      onChange={(e) => setEditForm({...editForm, emergencyContact: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="Emergency Contact"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Home Address</label>
                    <textarea
                      value={editForm.homeAddress}
                      onChange={(e) => setEditForm({...editForm, homeAddress: e.target.value})}
                      rows={2}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none resize-none"
                      placeholder="Home Address"
                    />
                  </div>
                </div>
              </div>

              {/* MOW Details */}
              <div>
                <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <i className='bx bx-buildings mr-2 text-orange-600'></i>Man O&apos; War Details
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Area Command</label>
                    <select
                      value={editForm.areaCommand}
                      onChange={(e) => {
                        setEditForm({...editForm, areaCommand: e.target.value, unitCommand: ''});
                      }}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    >
                      <option value="">Select Area Command</option>
                      {Object.keys(areaCommandsData).map((area) => (
                        <option key={area} value={area}>{area}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Unit Command</label>
                    <select
                      value={editForm.unitCommand || ''}
                      onChange={(e) => setEditForm({...editForm, unitCommand: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      disabled={!editForm.areaCommand}
                    >
                      <option value="">Select Unit Command</option>
                      {editForm.areaCommand && areaCommandsData[editForm.areaCommand as keyof typeof areaCommandsData]?.map((unit: string) => (
                        <option key={unit} value={unit}>{unit}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Position</label>
                    <input
                      type="text"
                      value={editForm.position}
                      onChange={(e) => setEditForm({...editForm, position: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="Position"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Year of Intake</label>
                    <input
                      type="text"
                      value={editForm.yearOfIntake}
                      onChange={(e) => setEditForm({...editForm, yearOfIntake: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="Year of Intake"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Year of Rank Confirmation</label>
                    <input
                      type="text"
                      value={editForm.yearOfRankConfirmation}
                      onChange={(e) => setEditForm({...editForm, yearOfRankConfirmation: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="Year"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Rank</label>
                    <select
                      value={editForm.rank}
                      onChange={(e) => setEditForm({...editForm, rank: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    >
                      <option value="">Select Rank</option>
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
                      <option value="ASSISTANT_SUPERINTENDENT">Assistant Superintendent</option>
                      <option value="CHIEF_SUPERINTENDENT">Chief Superintendent</option>
                      <option value="ASSISTANT_COMMANDER">Assistant Commander</option>
                      <option value="DEPUTY_COMMANDER">Deputy Commander</option>
                      <option value="COMMANDER">Commander</option>
                      <option value="ASSISTANT_NATIONAL_COMMANDER">Assistant National Commander</option>
                      <option value="DEPUTY_NATIONAL_COMMANDER">Deputy National Commander</option>
                      <option value="NATIONAL_COMMANDER">National Commander</option>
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
                      <option value="UNDER_QUERY">Under Query</option>
                      <option value="UNDER_PUNISHMENT">Under Punishment</option>
                      <option value="DISMISSED">Dismissed</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Education & Occupation */}
              <div>
                <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <i className='bx bx-book mr-2 text-teal-600'></i>Education & Occupation
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Education Qualification</label>
                    <select
                      value={editForm.educationQualification}
                      onChange={(e) => setEditForm({...editForm, educationQualification: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    >
                      <option value="">Select Qualification</option>
                      <option value="Primary">Primary School</option>
                      <option value="Secondary">Secondary School / SSCE</option>
                      <option value="OND">OND / NCE</option>
                      <option value="HND">HND</option>
                      <option value="BSc">BSc / BA / B.Ed</option>
                      <option value="MSc">MSc / MA / M.Ed</option>
                      <option value="PhD">PhD / Doctorate</option>
                      <option value="Professional">Professional Certification</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Occupation</label>
                    <input
                      type="text"
                      value={editForm.occupation}
                      onChange={(e) => setEditForm({...editForm, occupation: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="Occupation"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Special Department</label>
                    <input
                      type="text"
                      value={editForm.specialDepartment}
                      onChange={(e) => setEditForm({...editForm, specialDepartment: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                      placeholder="E.g. Band, Drill, First Aid"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t">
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

      {/* Edit Financial Report Modal */}
      {editFinancialReportModal && selectedFinancialReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Edit Financial Report</h2>
                <button onClick={() => setEditFinancialReportModal(false)} className="text-white hover:bg-blue-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <p className="text-sm text-gray-700"><strong>Member:</strong> {selectedFinancialReport.memberName}</p>
                <p className="text-sm text-gray-700"><strong>Serial:</strong> {selectedFinancialReport.serialNumber}</p>
                <p className="text-sm text-gray-700"><strong>Period:</strong> {selectedFinancialReport.month} {selectedFinancialReport.year}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Monthly Dues (₦)</label>
                  <input
                    type="number"
                    value={financialReportEditForm.monthlyDues}
                    onChange={(e) => {
                      setFinancialReportEditForm({...financialReportEditForm, monthlyDues: e.target.value});
                      const dues = parseFloat(e.target.value) || 0;
                      const paid = parseFloat(financialReportEditForm.amountPaid) || 0;
                      setFinancialReportEditForm(prev => ({...prev, balance: (dues - paid).toString()}));
                    }}
                    step="0.01"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Amount Paid (₦)</label>
                  <input
                    type="number"
                    value={financialReportEditForm.amountPaid}
                    onChange={(e) => {
                      setFinancialReportEditForm({...financialReportEditForm, amountPaid: e.target.value});
                      const dues = parseFloat(financialReportEditForm.monthlyDues) || 0;
                      const paid = parseFloat(e.target.value) || 0;
                      setFinancialReportEditForm(prev => ({...prev, balance: (dues - paid).toString()}));
                    }}
                    step="0.01"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Balance (₦)</label>
                  <input
                    type="number"
                    value={financialReportEditForm.balance}
                    disabled
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Debt (₦)</label>
                  <input
                    type="number"
                    value={financialReportEditForm.debt}
                    onChange={(e) => setFinancialReportEditForm({...financialReportEditForm, debt: e.target.value})}
                    step="0.01"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Remarks</label>
                <textarea
                  value={financialReportEditForm.remarks}
                  onChange={(e) => setFinancialReportEditForm({...financialReportEditForm, remarks: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none resize-none"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={async () => {
                    try {
                      const res = await fetch('/api/financial-reports', {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          id: selectedFinancialReport.id,
                          monthlyDues: financialReportEditForm.monthlyDues,
                          amountPaid: financialReportEditForm.amountPaid,
                          balance: financialReportEditForm.balance,
                          debt: financialReportEditForm.debt,
                          remarks: financialReportEditForm.remarks
                        })
                      });
                      if (res.ok) {
                        showToast('Financial report updated successfully', 'success');
                        setEditFinancialReportModal(false);
                        const reportsRes = await fetch('/api/financial-reports');
                        setFinancialReports(await reportsRes.json());
                      }
                    } catch (error) {
                      showToast('Error updating financial report', 'error');
                    }
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEditFinancialReportModal(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Event Modal */}
      {showAddEventModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Add New Event</h2>
                <button onClick={() => setShowAddEventModal(false)} className="text-white hover:bg-blue-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Event Title *</label>
                <input
                  type="text"
                  value={eventForm.title}
                  onChange={(e) => setEventForm({...eventForm, title: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="Enter event title"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
                <textarea
                  value={eventForm.description}
                  onChange={(e) => setEventForm({...eventForm, description: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none resize-none"
                  placeholder="Enter event description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Event Type *</label>
                  <select
                    value={eventForm.eventType}
                    onChange={(e) => setEventForm({...eventForm, eventType: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
                    <option value="MEETING">Meeting</option>
                    <option value="TRAINING">Training</option>
                    <option value="PARADE">Parade</option>
                    <option value="COMMUNITY_SERVICE">Community Service</option>
                    <option value="CELEBRATION">Celebration</option>
                    <option value="WORKSHOP">Workshop</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={eventForm.location}
                    onChange={(e) => setEventForm({...eventForm, location: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    placeholder="Enter location"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Event Date *</label>
                  <input
                    type="date"
                    value={eventForm.eventDate}
                    onChange={(e) => setEventForm({...eventForm, eventDate: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Event Time</label>
                  <input
                    type="time"
                    value={eventForm.eventTime}
                    onChange={(e) => setEventForm({...eventForm, eventTime: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Cover Image URL (optional)</label>
                <input
                  type="url"
                  value={eventForm.imageUrl}
                  onChange={(e) => setEventForm({...eventForm, imageUrl: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              {/* Carousel Images Section */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Carousel Images (optional)</label>
                
                {/* File Upload Option */}
                <div className="mb-3">
                  <input
                    type="file"
                    id="add-event-carousel-upload"
                    accept="image/png,image/jpeg,image/jpg,image/gif,image/webp"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      const files = e.target.files;
                      if (!files || files.length === 0) {
                        console.log('No files selected');
                        return;
                      }
                      
                      console.log('Files selected:', files.length);
                      
                      Array.from(files).forEach((file) => {
                        console.log('Processing file:', file.name, file.size);
                        
                        if (file.size > 5 * 1024 * 1024) {
                          showToast(`File ${file.name} is too large (max 5MB)`, 'error');
                          return;
                        }
                        
                        const reader = new FileReader();
                        reader.onload = (event) => {
                          const base64String = event.target?.result as string;
                          console.log('File read successfully, length:', base64String?.length);
                          setEventForm(prev => ({
                            ...prev,
                            carouselImages: [...prev.carouselImages, base64String]
                          }));
                          showToast(`Image "${file.name}" added`, 'success');
                        };
                        reader.onerror = (error) => {
                          console.error('FileReader error:', error);
                          showToast('Failed to read file', 'error');
                        };
                        reader.readAsDataURL(file);
                      });
                      
                      // Reset the input
                      e.target.value = '';
                    }}
                  />
                  <label 
                    htmlFor="add-event-carousel-upload"
                    className="flex items-center justify-center w-full h-24 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all"
                  >
                    <div className="text-center pointer-events-none">
                      <i className='bx bx-cloud-upload text-3xl text-gray-400'></i>
                      <p className="text-sm text-gray-500">Click to upload images</p>
                      <p className="text-xs text-gray-400">PNG, JPG, JPEG, GIF up to 5MB</p>
                    </div>
                  </label>
                </div>

                {/* URL Input Option */}
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newCarouselImage}
                    onChange={(e) => setNewCarouselImage(e.target.value)}
                    className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    placeholder="Or paste image URL here"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newCarouselImage.trim()) {
                        setEventForm({
                          ...eventForm,
                          carouselImages: [...eventForm.carouselImages, newCarouselImage.trim()]
                        });
                        setNewCarouselImage('');
                        showToast('Image URL added', 'success');
                      }
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold"
                  >
                    <i className='bx bx-plus'></i> Add
                  </button>
                </div>
                
                {eventForm.carouselImages.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600 font-medium">{eventForm.carouselImages.length} image(s) added:</p>
                    <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                      {eventForm.carouselImages.map((imgSrc, index) => (
                        <div key={index} className="relative group bg-gray-100 rounded-lg p-2 flex items-center gap-2">
                          <div className="w-12 h-12 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img 
                              src={imgSrc} 
                              alt={`Carousel ${index + 1}`} 
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = '/image/placeholder.png';
                              }}
                            />
                          </div>
                          <span className="text-xs text-gray-600 truncate flex-1">
                            {imgSrc.startsWith('data:') ? `Image ${index + 1} (uploaded)` : imgSrc}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setEventForm({
                                ...eventForm,
                                carouselImages: eventForm.carouselImages.filter((_, i) => i !== index)
                              });
                            }}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <i className='bx bx-trash'></i>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={async () => {
                    if (!eventForm.title || !eventForm.description || !eventForm.eventDate || !eventForm.eventType) {
                      showToast('Please fill in all required fields', 'error');
                      return;
                    }
                    try {
                      const user = JSON.parse(localStorage.getItem('user') || '{}');
                      const res = await fetch('/api/events', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          ...eventForm,
                          createdBy: user.fullName || 'Admin'
                        })
                      });
                      if (res.ok) {
                        showToast('Event created successfully', 'success');
                        setShowAddEventModal(false);
                        const eventsRes = await fetch('/api/events');
                        const eventsData = await eventsRes.json();
                        if (Array.isArray(eventsData)) setEvents(eventsData);
                      } else {
                        showToast('Failed to create event', 'error');
                      }
                    } catch (error) {
                      showToast('Error creating event', 'error');
                    }
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all"
                >
                  Create Event
                </button>
                <button
                  onClick={() => setShowAddEventModal(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Event Modal */}
      {showEditEventModal && selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Edit Event</h2>
                <button onClick={() => setShowEditEventModal(false)} className="text-white hover:bg-blue-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Event Title *</label>
                <input
                  type="text"
                  value={eventForm.title}
                  onChange={(e) => setEventForm({...eventForm, title: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="Enter event title"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
                <textarea
                  value={eventForm.description}
                  onChange={(e) => setEventForm({...eventForm, description: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none resize-none"
                  placeholder="Enter event description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Event Type *</label>
                  <select
                    value={eventForm.eventType}
                    onChange={(e) => setEventForm({...eventForm, eventType: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
                    <option value="MEETING">Meeting</option>
                    <option value="TRAINING">Training</option>
                    <option value="PARADE">Parade</option>
                    <option value="COMMUNITY_SERVICE">Community Service</option>
                    <option value="CELEBRATION">Celebration</option>
                    <option value="WORKSHOP">Workshop</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={eventForm.location}
                    onChange={(e) => setEventForm({...eventForm, location: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    placeholder="Enter location"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Event Date *</label>
                  <input
                    type="date"
                    value={eventForm.eventDate}
                    onChange={(e) => setEventForm({...eventForm, eventDate: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Event Time</label>
                  <input
                    type="time"
                    value={eventForm.eventTime}
                    onChange={(e) => setEventForm({...eventForm, eventTime: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Cover Image URL (optional)</label>
                <input
                  type="url"
                  value={eventForm.imageUrl}
                  onChange={(e) => setEventForm({...eventForm, imageUrl: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              {/* Carousel Images Section */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Carousel Images (optional)</label>
                
                {/* File Upload Option */}
                <div className="mb-3">
                  <input
                    id="carousel-file-input-edit"
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={async (e) => {
                      const files = e.target.files;
                      if (!files) return;
                      
                      for (let i = 0; i < files.length; i++) {
                        const file = files[i];
                        if (file.size > 5 * 1024 * 1024) {
                          showToast(`File ${file.name} is too large (max 5MB)`, 'error');
                          continue;
                        }
                        
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          const base64String = reader.result as string;
                          setEventForm(prev => ({
                            ...prev,
                            carouselImages: [...prev.carouselImages, base64String]
                          }));
                        };
                        reader.readAsDataURL(file);
                      }
                      e.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => document.getElementById('carousel-file-input-edit')?.click()}
                    className="flex items-center justify-center w-full h-24 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all"
                  >
                    <div className="text-center">
                      <i className='bx bx-cloud-upload text-3xl text-gray-400'></i>
                      <p className="text-sm text-gray-500">Click to upload images</p>
                      <p className="text-xs text-gray-400">PNG, JPG, JPEG up to 5MB</p>
                    </div>
                  </button>
                </div>

                {/* URL Input Option */}
                <div className="flex gap-2 mb-3">
                  <input
                    type="url"
                    value={newCarouselImage}
                    onChange={(e) => setNewCarouselImage(e.target.value)}
                    className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    placeholder="Or paste image URL here"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newCarouselImage.trim()) {
                        setEventForm({
                          ...eventForm,
                          carouselImages: [...eventForm.carouselImages, newCarouselImage.trim()]
                        });
                        setNewCarouselImage('');
                      }
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold"
                  >
                    <i className='bx bx-plus'></i> Add
                  </button>
                </div>
                
                {eventForm.carouselImages.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600 font-medium">{eventForm.carouselImages.length} image(s) added:</p>
                    <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                      {eventForm.carouselImages.map((imgSrc, index) => (
                        <div key={index} className="relative group bg-gray-100 rounded-lg p-2 flex items-center gap-2">
                          <div className="w-12 h-12 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img 
                              src={imgSrc} 
                              alt={`Carousel ${index + 1}`} 
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = '/image/placeholder.png';
                              }}
                            />
                          </div>
                          <span className="text-xs text-gray-600 truncate flex-1">
                            {imgSrc.startsWith('data:') ? `Image ${index + 1} (uploaded)` : imgSrc}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setEventForm({
                                ...eventForm,
                                carouselImages: eventForm.carouselImages.filter((_, i) => i !== index)
                              });
                            }}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <i className='bx bx-trash'></i>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={async () => {
                    if (!eventForm.title || !eventForm.description || !eventForm.eventDate || !eventForm.eventType) {
                      showToast('Please fill in all required fields', 'error');
                      return;
                    }
                    try {
                      const res = await fetch('/api/events', {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          id: selectedEvent.id,
                          ...eventForm
                        })
                      });
                      if (res.ok) {
                        showToast('Event updated successfully', 'success');
                        setShowEditEventModal(false);
                        const eventsRes = await fetch('/api/events');
                        const eventsData = await eventsRes.json();
                        if (Array.isArray(eventsData)) setEvents(eventsData);
                      } else {
                        showToast('Failed to update event', 'error');
                      }
                    } catch (error) {
                      showToast('Error updating event', 'error');
                    }
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setShowEditEventModal(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Finance Record Modal */}
      {showAddFinanceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Add Finance Record</h2>
                <button onClick={() => setShowAddFinanceModal(false)} className="text-white hover:bg-green-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Transaction Type *</label>
                  <select
                    value={financeForm.type}
                    onChange={(e) => setFinanceForm({...financeForm, type: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                  >
                    <option value="">Select Type</option>
                    <option value="INCOME">Income</option>
                    <option value="EXPENSE">Expense</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
                  <select
                    value={financeForm.category}
                    onChange={(e) => setFinanceForm({...financeForm, category: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                  >
                    <option value="">Select Category</option>
                    <option value="Membership Dues">Membership Dues</option>
                    <option value="Training Fee">Training Fee</option>
                    <option value="Event Fee">Event Fee</option>
                    <option value="Levy">Levy</option>
                    <option value="Donation">Donation</option>
                    <option value="Equipment">Equipment</option>
                    <option value="Logistics">Logistics</option>
                    <option value="Administrative">Administrative</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Amount (₦) *</label>
                  <input
                    type="number"
                    value={financeForm.amount}
                    onChange={(e) => setFinanceForm({...financeForm, amount: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                    placeholder="Enter amount"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Payer/Recipient Name</label>
                  <input
                    type="text"
                    value={financeForm.payerName}
                    onChange={(e) => setFinanceForm({...financeForm, payerName: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                    placeholder="Name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <textarea
                  value={financeForm.description}
                  onChange={(e) => setFinanceForm({...financeForm, description: e.target.value})}
                  rows={2}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none resize-none"
                  placeholder="Transaction description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Area Command</label>
                  <select
                    value={financeForm.areaCommand}
                    onChange={(e) => setFinanceForm({...financeForm, areaCommand: e.target.value, unitCommand: ''})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                  >
                    <option value="">State Level</option>
                    {Object.keys(areaCommandsData).map((area) => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Unit Command</label>
                  <select
                    value={financeForm.unitCommand}
                    onChange={(e) => setFinanceForm({...financeForm, unitCommand: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                    disabled={!financeForm.areaCommand}
                  >
                    <option value="">Area Level</option>
                    {financeForm.areaCommand && areaCommandsData[financeForm.areaCommand as keyof typeof areaCommandsData]?.map((unit: string) => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Payment Method</label>
                  <select
                    value={financeForm.paymentMethod}
                    onChange={(e) => setFinanceForm({...financeForm, paymentMethod: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                  >
                    <option value="">Select Method</option>
                    <option value="Cash">Cash</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="POS">POS</option>
                    <option value="Mobile Transfer">Mobile Transfer</option>
                    <option value="Cheque">Cheque</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Reference Number</label>
                  <input
                    type="text"
                    value={financeForm.referenceNumber}
                    onChange={(e) => setFinanceForm({...financeForm, referenceNumber: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                    placeholder="Receipt/Transaction reference"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={async () => {
                    if (!financeForm.type || !financeForm.category || !financeForm.amount) {
                      showToast('Please fill in all required fields', 'error');
                      return;
                    }
                    try {
                      const user = JSON.parse(localStorage.getItem('user') || '{}');
                      const res = await fetch('/api/finance', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          ...financeForm,
                          amount: parseFloat(financeForm.amount),
                          recordedBy: user.fullName
                        })
                      });
                      if (res.ok) {
                        showToast('Finance record created successfully', 'success');
                        setShowAddFinanceModal(false);
                        setFinanceForm({
                          type: '',
                          category: '',
                          amount: '',
                          description: '',
                          payerName: '',
                          areaCommand: '',
                          unitCommand: '',
                          paymentMethod: '',
                          referenceNumber: ''
                        });
                        const financeRes = await fetch('/api/finance');
                        setFinanceRecords(await financeRes.json());
                      } else {
                        showToast('Failed to create finance record', 'error');
                      }
                    } catch (error) {
                      showToast('Error creating finance record', 'error');
                    }
                  }}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-all"
                >
                  Add Record
                </button>
                <button
                  onClick={() => setShowAddFinanceModal(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Issue Disciplinary Action Modal */}
      {showDisciplinaryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-red-600 to-red-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Issue Disciplinary Action</h2>
                <button onClick={() => setShowDisciplinaryModal(false)} className="text-white hover:bg-red-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {/* Member Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Member *</label>
                <select
                  value={disciplinaryForm.userId}
                  onChange={(e) => setDisciplinaryForm({...disciplinaryForm, userId: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-red-500 outline-none"
                >
                  <option value="">Search and select member...</option>
                  {members.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.fullName} - {member.areaCommand || 'No Area'} ({member.rank})
                    </option>
                  ))}
                </select>
              </div>

              {/* Action Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Disciplinary Action Type *</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { value: 'QUERY', label: 'Query', color: 'yellow', icon: 'bx-question-mark' },
                    { value: 'WARNING', label: 'Warning', color: 'orange', icon: 'bx-error' },
                    { value: 'SUSPENSION', label: 'Suspension', color: 'red', icon: 'bx-pause-circle' },
                    { value: 'DISMISSAL', label: 'Dismissal', color: 'purple', icon: 'bx-x-circle' }
                  ].map((action) => (
                    <button
                      key={action.value}
                      type="button"
                      onClick={() => setDisciplinaryForm({...disciplinaryForm, actionType: action.value})}
                      className={`p-3 rounded-lg border-2 text-center transition-all ${
                        disciplinaryForm.actionType === action.value
                          ? `bg-${action.color}-100 border-${action.color}-500 text-${action.color}-800`
                          : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <i className={`bx ${action.icon} text-xl block mb-1`}></i>
                      <span className="text-sm font-semibold">{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Offense */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Offense *</label>
                <select
                  value={disciplinaryForm.offense}
                  onChange={(e) => setDisciplinaryForm({...disciplinaryForm, offense: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-red-500 outline-none"
                >
                  <option value="">Select Offense Type</option>
                  <option value="Insubordination">Insubordination</option>
                  <option value="Misconduct">Misconduct</option>
                  <option value="Absenteeism">Absenteeism</option>
                  <option value="Negligence of Duty">Negligence of Duty</option>
                  <option value="Disobedience of Orders">Disobedience of Orders</option>
                  <option value="Breach of Code of Conduct">Breach of Code of Conduct</option>
                  <option value="Financial Impropriety">Financial Impropriety</option>
                  <option value="Violence or Assault">Violence or Assault</option>
                  <option value="Damage to Property">Damage to Property</option>
                  <option value="Disrespect to Superiors">Disrespect to Superiors</option>
                  <option value="Improper Conduct">Improper Conduct</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Detailed Description *</label>
                <textarea
                  value={disciplinaryForm.description}
                  onChange={(e) => setDisciplinaryForm({...disciplinaryForm, description: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-red-500 outline-none resize-none"
                  placeholder="Provide detailed description of the offense and circumstances..."
                />
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Start Date *</label>
                  <input
                    type="date"
                    value={disciplinaryForm.startDate}
                    onChange={(e) => setDisciplinaryForm({...disciplinaryForm, startDate: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-red-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">End Date (for Suspension)</label>
                  <input
                    type="date"
                    value={disciplinaryForm.endDate}
                    onChange={(e) => setDisciplinaryForm({...disciplinaryForm, endDate: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-red-500 outline-none"
                    disabled={disciplinaryForm.actionType !== 'SUSPENSION'}
                  />
                </div>
              </div>

              {/* Action Preview */}
              {disciplinaryForm.actionType && disciplinaryForm.userId && (
                <div className={`p-4 rounded-lg border-2 ${
                  disciplinaryForm.actionType === 'QUERY' ? 'bg-yellow-50 border-yellow-200' :
                  disciplinaryForm.actionType === 'WARNING' ? 'bg-orange-50 border-orange-200' :
                  disciplinaryForm.actionType === 'SUSPENSION' ? 'bg-red-50 border-red-200' :
                  'bg-purple-50 border-purple-200'
                }`}>
                  <p className="text-sm font-semibold text-gray-800 mb-2">
                    <i className='bx bx-info-circle mr-2'></i>Action Preview:
                  </p>
                  <p className="text-sm text-gray-700">
                    This will issue a <strong>{disciplinaryForm.actionType}</strong> to the selected member 
                    and update their status to{' '}
                    <strong>
                      {disciplinaryForm.actionType === 'QUERY' ? 'Under Query' :
                       disciplinaryForm.actionType === 'SUSPENSION' ? 'Suspended' :
                       disciplinaryForm.actionType === 'DISMISSAL' ? 'Dismissed' : 
                       'Under Punishment'}
                    </strong>.
                    A notification message will be sent to the member.
                  </p>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  onClick={async () => {
                    if (!disciplinaryForm.userId || !disciplinaryForm.actionType || !disciplinaryForm.offense || !disciplinaryForm.description || !disciplinaryForm.startDate) {
                      showToast('Please fill in all required fields', 'error');
                      return;
                    }
                    try {
                      const user = JSON.parse(localStorage.getItem('user') || '{}');
                      const selectedMemberForDiscipline = members.find(m => m.id === disciplinaryForm.userId);
                      
                      // Create disciplinary action
                      const res = await fetch('/api/disciplinary', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          userId: disciplinaryForm.userId,
                          actionType: disciplinaryForm.actionType,
                          offense: disciplinaryForm.offense,
                          description: disciplinaryForm.description,
                          startDate: disciplinaryForm.startDate,
                          endDate: disciplinaryForm.endDate || null,
                          issuedBy: user.fullName
                        })
                      });
                      
                      if (res.ok) {
                        // Send message to member
                        const messageSubject = `Disciplinary Action: ${disciplinaryForm.actionType}`;
                        const messageContent = `Dear ${selectedMemberForDiscipline?.fullName || 'Member'},\n\n` +
                          `This is to officially notify you that a ${disciplinaryForm.actionType.toLowerCase()} has been issued against you.\n\n` +
                          `Offense: ${disciplinaryForm.offense}\n\n` +
                          `Details: ${disciplinaryForm.description}\n\n` +
                          `Effective Date: ${new Date(disciplinaryForm.startDate).toLocaleDateString()}\n` +
                          (disciplinaryForm.endDate ? `End Date: ${new Date(disciplinaryForm.endDate).toLocaleDateString()}\n` : '') +
                          `\nYour status has been updated to: ${
                            disciplinaryForm.actionType === 'QUERY' ? 'Under Query' :
                            disciplinaryForm.actionType === 'SUSPENSION' ? 'Suspended' :
                            disciplinaryForm.actionType === 'DISMISSAL' ? 'Dismissed' : 
                            'Under Punishment'
                          }\n\n` +
                          `Please contact your unit or area commander for more information.\n\n` +
                          `Issued by: ${user.fullName}\n` +
                          `Date: ${new Date().toLocaleDateString()}`;
                        
                        await fetch('/api/messages', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            receiverId: disciplinaryForm.userId,
                            subject: messageSubject,
                            content: messageContent,
                            senderId: user.id,
                            messageType: 'DISCIPLINARY'
                          })
                        });
                        
                        showToast('Disciplinary action issued and member notified', 'success');
                        setShowDisciplinaryModal(false);
                        setDisciplinaryForm({
                          userId: '',
                          actionType: '',
                          offense: '',
                          description: '',
                          startDate: '',
                          endDate: ''
                        });
                        
                        // Refresh data
                        const disciplinaryRes = await fetch('/api/disciplinary');
                        setDisciplinaryActions(await disciplinaryRes.json());
                        await refreshMembers();
                      } else {
                        const errorData = await res.json();
                        showToast(errorData.error || 'Failed to issue disciplinary action', 'error');
                      }
                    } catch (error) {
                      console.error('Error:', error);
                      showToast('Error issuing disciplinary action', 'error');
                    }
                  }}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition-all"
                >
                  Issue Disciplinary Action
                </button>
                <button
                  onClick={() => setShowDisciplinaryModal(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
