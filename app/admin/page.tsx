"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { getAuthHeaders } from "@/lib/authClient";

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
  role: string;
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
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState<any>(null);
  const [adminRole, setAdminRole] = useState<string>('');
  const [adminAreaCommand, setAdminAreaCommand] = useState<string>('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Utility function to check if admin can access data from specific area
  const canAccessArea = (itemAreaCommand: string): boolean => {
    // SUPER_ADMIN, STATE_COMMANDER, and regular ADMIN can access all areas
    if (['SUPER_ADMIN', 'STATE_COMMANDER', 'ADMIN'].includes(adminRole)) {
      return true;
    }
    // AREA_COMMANDER can only access their own area
    if (adminRole === 'AREA_COMMANDER') {
      return itemAreaCommand === adminAreaCommand;
    }
    return false;
  };
  
  const [activeTab, setActiveTab] = useState<"overview" | "members" | "reports" | "messages" | "finance" | "donations" | "disciplinary" | "financial-reports" | "attendance" | "events" | "admins" | "content">("overview");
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
  
  // Loading states for various actions
  const [actionLoading, setActionLoading] = useState<{[key: string]: boolean}>({});
  const [sendingMessage, setSendingMessage] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const [upgradingRank, setUpgradingRank] = useState(false);
  const [deletingMember, setDeletingMember] = useState(false);
  const [editingFinancialReport, setEditingFinancialReport] = useState(false);
  const [deletingFinancialReport, setDeletingFinancialReport] = useState<{[key: string]: boolean}>({});
  const [financeActionLoading, setFinanceActionLoading] = useState<{[key: string]: boolean}>({});
  const [disciplinaryActionLoading, setDisciplinaryActionLoading] = useState<{[key: string]: boolean}>({});
  
  // New state for finance, donations, and disciplinary
  const [financeRecords, setFinanceRecords] = useState<any[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [disciplinaryActions, setDisciplinaryActions] = useState<any[]>([]);
  const [financialReports, setFinancialReports] = useState<any[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<any[]>([]);
  const [reportDetails, setReportDetails] = useState<any>(null);
  const [reportReplies, setReportReplies] = useState<any[]>([]);
  const [replyContent, setReplyContent] = useState('');
  const [submittingReply, setSubmittingReply] = useState(false);
  const [showEditReportModal, setShowEditReportModal] = useState(false);
  const [editReportForm, setEditReportForm] = useState({
    title: '',
    description: '',
    location: '',
    reportType: '',
  });
  const [deletingReportId, setDeletingReportId] = useState<string | null>(null);

  // Admin management state
  const [admins, setAdmins] = useState<any[]>([]);
  const [showAddAdminModal, setShowAddAdminModal] = useState(false);
  const [showConvertMemberModal, setShowConvertMemberModal] = useState(false);
  const [showEditAdminModal, setShowEditAdminModal] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState<any>(null);
  const [addAdminForm, setAddAdminForm] = useState({
    email: '',
    fullName: '',
    role: 'ADMIN',
    tempPassword: ''
  });
  const [editAdminForm, setEditAdminForm] = useState({
    fullName: '',
    email: '',
    role: 'ADMIN'
  });
  const [savingAdmin, setSavingAdmin] = useState(false);
  const [availableMembers, setAvailableMembers] = useState<Member[]>([]);
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [convertRole, setConvertRole] = useState('ADMIN');
  const [convertingMember, setConvertingMember] = useState(false);
  const [memberSearchTerm, setMemberSearchTerm] = useState('');
  const [deletingAdminId, setDeletingAdminId] = useState<string | null>(null);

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
    scope: 'STATE',
    areaCommand: '',
    imageUrl: '',
    carouselImages: [] as string[]
  });
  const [newCarouselImage, setNewCarouselImage] = useState('');

  // Content Management state
  const [contentItems, setContentItems] = useState<any[]>([]);
  const [selectedSection, setSelectedSection] = useState('all');
  const [showAddContentModal, setShowAddContentModal] = useState(false);
  const [showEditContentModal, setShowEditContentModal] = useState(false);
  const [selectedContent, setSelectedContent] = useState<any>(null);
  const [contentForm, setContentForm] = useState({
    section: 'leadership',
    key: '',
    type: 'profile',
    title: '',
    value: '',
    imageUrl: '',
    metadata: '',
    order: 0,
    isActive: true
  });
  const [savingContent, setSavingContent] = useState(false);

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

  // Edit and delete states for disciplinary and attendance
  const [showEditDisciplinaryModal, setShowEditDisciplinaryModal] = useState(false);
  const [selectedDisciplinaryAction, setSelectedDisciplinaryAction] = useState<any>(null);
  const [editDisciplinaryForm, setEditDisciplinaryForm] = useState({
    actionType: '',
    offense: '',
    description: '',
    startDate: '',
    endDate: '',
    issuedBy: '',
    approvedBy: '',
    remarks: ''
  });
  const [deletingDisciplinary, setDeletingDisciplinary] = useState<{[key: string]: boolean}>({});
  
  const [showEditAttendanceModal, setShowEditAttendanceModal] = useState(false);
  const [selectedAttendanceRecord, setSelectedAttendanceRecord] = useState<any>(null);
  const [editAttendanceForm, setEditAttendanceForm] = useState({
    status: '',
    meetingType: '',
    meetingDate: '',
    remarks: ''
  });
  const [deletingAttendance, setDeletingAttendance] = useState<{[key: string]: boolean}>({});
  
  // Collapsible attendance state
  const [expandedDates, setExpandedDates] = useState<Set<string>>(new Set());
  const [selectedMeetingType, setSelectedMeetingType] = useState<string>('all');
  
  // Collapsible disciplinary state
  const [expandedDisciplinaryTypes, setExpandedDisciplinaryTypes] = useState<Set<string>>(new Set());
  
  // Messages state
  const [messages, setMessages] = useState<any[]>([]);
  const [showEditMessageModal, setShowEditMessageModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const [editMessageForm, setEditMessageForm] = useState({
    title: '',
    content: '',
    type: 'GENERAL',
    priority: 'NORMAL'
  });
  const [deletingMessage, setDeletingMessage] = useState<{[key: string]: boolean}>({});

  // Authentication check
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('adminToken');
      const user = localStorage.getItem('adminUser');
      
      if (!token || !user) {
        router.push('/admin/login');
        return;
      }

      try {
        const adminData = JSON.parse(user);
        setAdminUser(adminData);
        setAdminRole(adminData.role);
        setAdminAreaCommand(adminData.areaCommand || '');
        setIsAuthenticated(true);
      } catch (error) {
        router.push('/admin/login');
      }
    };

    checkAuth();
  }, [router]);

  // Fetch users function - accessible throughout component
  const fetchUsers = async () => {
    try {
      console.log('Fetching users from API...');
      const response = await fetch('/api/users', { headers: getAuthHeaders() });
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
          role: user.role || 'MEMBER',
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
        
        // Filter members based on area command for AREA_COMMANDER
        const filteredMembers = adminRole === 'AREA_COMMANDER' 
          ? transformedMembers.filter((m: Member) => m.areaCommand === adminAreaCommand)
          : transformedMembers;
        
        setMembers(filteredMembers);
      } else {
        console.log('No users in response');
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch reports function (moved outside useEffect for reusability)
  const fetchReports = async () => {
    try {
      const response = await fetch('/api/reports', { headers: getAuthHeaders() });
      const data = await response.json();
      
      if (data.reports) {
        // Transform API data to match Report interface
        const transformedReports = data.reports.map((report: any) => ({
          id: report.id,
          memberName: report.user?.fullName || 'Unknown',
          type: report.reportType ? report.reportType.split('_').map((word: string) => 
            word.charAt(0) + word.slice(1).toLowerCase()
          ).join(' ') : 'Unknown',
          title: report.title,
          date: new Date(report.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          }),
          status: report.status ? report.status.charAt(0) + report.status.slice(1).toLowerCase() : 'Pending'
        }));
        
        setReports(transformedReports);
      }
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  // Fetch admins function (moved outside useEffect for reusability)
  const fetchAdmins = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/users', {
        headers: {
          'x-admin-token': token || ''
        }
      });
      const data = await response.json();
      if (Array.isArray(data)) {
        setAdmins(data);
      } else {
        console.error('Admins API returned non-array:', data);
        setAdmins([]);
      }
    } catch (error) {
      console.error('Error fetching admins:', error);
      setAdmins([]);
    }
  };

  // Fetch real users from API
  useEffect(() => {
    if (!isAuthenticated) return;
    
    const fetchFinanceRecords = async () => {
      try {
        const response = await fetch('/api/finance', { headers: getAuthHeaders() });
        const data = await response.json();
        if (Array.isArray(data)) {
          // Filter by area command for AREA_COMMANDER
          const filteredRecords = adminRole === 'AREA_COMMANDER'
            ? data.filter(record => record.user?.areaCommand === adminAreaCommand)
            : data;
          setFinanceRecords(filteredRecords);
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
        const response = await fetch('/api/donations', { headers: getAuthHeaders() });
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
        const response = await fetch('/api/disciplinary', { headers: getAuthHeaders() });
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
        const response = await fetch('/api/financial-reports', { headers: getAuthHeaders() });
        const data = await response.json();
        if (Array.isArray(data)) {
          // Filter by area command for AREA_COMMANDER
          const filteredReports = adminRole === 'AREA_COMMANDER'
            ? data.filter(report => report.user?.areaCommand === adminAreaCommand)
            : data;
          setFinancialReports(filteredReports);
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
        const response = await fetch('/api/attendance-records', { headers: getAuthHeaders() });
        const data = await response.json();
        if (Array.isArray(data)) {
          // Filter by area command for AREA_COMMANDER
          const filteredRecords = adminRole === 'AREA_COMMANDER'
            ? data.filter(record => record.user?.areaCommand === adminAreaCommand)
            : data;
          setAttendanceRecords(filteredRecords);
        } else {
          console.error('Attendance API returned non-array:', data);
          setAttendanceRecords([]);
        }
      } catch (error) {
        console.error('Error fetching attendance records:', error);
        setAttendanceRecords([]);
      }
    };
    
    const fetchMessages = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('adminUser') || '{}');
        if (user.id) {
          const response = await fetch(`/api/messages?userId=${user.id}`, { headers: getAuthHeaders() });
          const data = await response.json();
          if (data.messages && Array.isArray(data.messages)) {
            setMessages(data.messages);
          }
        }
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };

    const fetchEvents = async () => {
      try {
        const response = await fetch('/api/events', { headers: getAuthHeaders() });
        const data = await response.json();
        if (data.events && Array.isArray(data.events)) {
          setEvents(data.events);
        } else if (Array.isArray(data)) {
          setEvents(data);
        } else {
          console.error('Events API returned unexpected format:', data);
          setEvents([]);
        }
      } catch (error) {
        console.error('Error fetching events:', error);
        setEvents([]);
      }
    };

    const fetchContent = async () => {
      try {
        const response = await fetch('/api/content', { headers: getAuthHeaders() });
        const data = await response.json();
        if (Array.isArray(data)) {
          setContentItems(data);
        } else {
          console.error('Content API returned non-array:', data);
          setContentItems([]);
        }
      } catch (error) {
        console.error('Error fetching content:', error);
        setContentItems([]);
      }
    };

    fetchUsers();
    fetchReports();
    fetchFinanceRecords();
    fetchDonations();
    fetchDisciplinaryActions();
    fetchFinancialReports();
    fetchAttendanceRecords();
    fetchMessages();
    fetchEvents();
    fetchContent();
    if (adminRole === 'SUPER_ADMIN') {
      fetchAdmins();
    }
    
    // Fetch available members (non-admins) for conversion
    if (isAuthenticated && members.length > 0) {
      const nonAdminMembers = members.filter(m => 
        m.status !== 'DISMISSED' && 
        (!m.role || !['ADMIN', 'SUPER_ADMIN'].includes(m.role))
      );
      setAvailableMembers(nonAdminMembers);
    }
  }, [isAuthenticated, adminRole, members.length]);

  const stats = {
    totalMembers: members.length,
    activeMembers: members.filter(m => m.status === "Active").length,
    pendingReports: reports.filter(r => r.status === "Pending").length,
    totalReports: reports.length,
    totalDonations: donations.reduce((sum, d) => sum + (d?.amount || 0), 0),
    pendingFinance: financeRecords.filter(f => f?.status === "PENDING").length,
    activeDisciplinary: disciplinaryActions.filter(d => d?.status === "ACTIVE").length,
  };

  // Helper function to group attendance records by date
  const groupAttendanceByDate = (records: any[]) => {
    const grouped: Record<string, any[]> = {};
    records.forEach(record => {
      const date = new Date(record.meetingDate).toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(record);
    });
    return grouped;
  };

  // Helper function to group disciplinary actions by action type
  const groupDisciplinaryByType = (records: any[]) => {
    const grouped: Record<string, any[]> = {};
    records.forEach(record => {
      const type = record.actionType;
      if (!grouped[type]) {
        grouped[type] = [];
      }
      grouped[type].push(record);
    });
    return grouped;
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

    setSendingMessage(true);
    try {
      const adminUserData = JSON.parse(localStorage.getItem('adminUser') || '{}');
      if (!adminUserData.id) {
        showToast('User session expired. Please login again.', 'error');
        setSendingMessage(false);
        return;
      }
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          senderId: adminUserData.id,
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
        // Refresh messages list
        const user = JSON.parse(localStorage.getItem('adminUser') || '{}');
        if (user.id) {
          const messagesRes = await fetch(`/api/messages?userId=${user.id}`, { headers: getAuthHeaders() });
          const messagesData = await messagesRes.json();
          if (messagesData.messages) {
            setMessages(messagesData.messages);
          }
        }
      } else {
        showToast('Failed to send message', 'error');
      }
    } catch (error) {
      showToast('Error sending message', 'error');
    } finally {
      setSendingMessage(false);
    }
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({show: true, message, type});
    setTimeout(() => setToast({show: false, message: '', type: 'success'}), 4000);
  };

  // Content Management Functions
  const handleSaveContent = async () => {
    setSavingContent(true);
    try {
      const url = selectedContent ? '/api/content' : '/api/content';
      const method = selectedContent ? 'PATCH' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify(selectedContent ? 
          { ...contentForm, id: selectedContent.id } : 
          contentForm
        )
      });

      if (response.ok) {
        showToast(`Content ${selectedContent ? 'updated' : 'created'} successfully`, 'success');
        setShowAddContentModal(false);
        setShowEditContentModal(false);
        
        // Refresh content list
        const contentResponse = await fetch('/api/content', { headers: getAuthHeaders() });
        const contentData = await contentResponse.json();
        if (Array.isArray(contentData)) setContentItems(contentData);
      } else {
        const error = await response.json();
        showToast(error.error || 'Failed to save content', 'error');
      }
    } catch (error) {
      console.error('Error saving content:', error);
      showToast('Error saving content', 'error');
    } finally {
      setSavingContent(false);
    }
  };

  const handleDeleteContent = async (id: string) => {
    if (!confirm('Are you sure you want to delete this content?')) return;
    
    try {
      const response = await fetch(`/api/content?id=${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });

      if (response.ok) {
        showToast('Content deleted successfully', 'success');
        const contentResponse = await fetch('/api/content', { headers: getAuthHeaders() });
        const contentData = await contentResponse.json();
        if (Array.isArray(contentData)) setContentItems(contentData);
      } else {
        showToast('Failed to delete content', 'error');
      }
    } catch (error) {
      console.error('Error deleting content:', error);
      showToast('Error deleting content', 'error');
    }
  };

  const handleToggleContentStatus = async (id: string, currentStatus: boolean) => {
    try {
      const response = await fetch('/api/content', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ id, isActive: !currentStatus })
      });

      if (response.ok) {
        showToast(`Content ${!currentStatus ? 'activated' : 'deactivated'}`, 'success');
        const contentResponse = await fetch('/api/content', { headers: getAuthHeaders() });
        const contentData = await contentResponse.json();
        if (Array.isArray(contentData)) setContentItems(contentData);
      }
    } catch (error) {
      console.error('Error toggling content status:', error);
      showToast('Error updating content status', 'error');
    }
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
    const usersResponse = await fetch('/api/users', { headers: getAuthHeaders() });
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
    setSavingEdit(true);
    try {
      const response = await fetch(`/api/users/${selectedMember?.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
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
    } finally {
      setSavingEdit(false);
    }
  };

  const handleUpgradeMember = async (newRank: string) => {
    setUpgradingRank(true);
    try {
      const response = await fetch(`/api/users/${selectedMember?.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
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
    } finally {
      setUpgradingRank(false);
    }
  };

  const handleDeleteMember = async () => {
    setDeletingMember(true);
    try {
      const response = await fetch(`/api/users/${selectedMember?.id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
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
    } finally {
      setDeletingMember(false);
    }
  };

  const handleReportAction = async (reportId: string, action: string) => {
    const report = reports.find(r => r.id === reportId);
    if (!report) return;

    if (action === 'view') {
      // Fetch full report details with replies
      try {
        const response = await fetch(`/api/reports/${reportId}`, { headers: getAuthHeaders() });
        if (response.ok) {
          const data = await response.json();
          setReportDetails(data.report);
          setReportReplies(data.report.replies || []);
        }
      } catch (error) {
        console.error('Error fetching report details:', error);
      }
      setSelectedReport(report);
      setViewReportModal(true);
    } else if (action === 'approve' || action === 'reject') {
      setActionLoading({ ...actionLoading, [reportId]: true });
      try {
        const user = JSON.parse(localStorage.getItem('adminUser') || '{}');
        const response = await fetch(`/api/reports/${reportId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
          body: JSON.stringify({
            status: action === 'approve' ? 'APPROVED' : 'REJECTED',
            reviewedBy: user.fullName || 'Admin',
            remarks: action === 'approve' ? 'Approved by admin' : 'Rejected by admin'
          })
        });

        if (response.ok) {
          showToast(`Report ${action}d successfully`, 'success');
          // Refresh reports list
          const reportsResponse = await fetch('/api/reports', { headers: getAuthHeaders() });
          const reportsData = await reportsResponse.json();
          if (reportsData.reports) {
            const transformedReports = reportsData.reports.map((report: any) => ({
              id: report.id,
              memberName: report.user?.fullName || 'Unknown',
              type: report.reportType.split('_').map((word: string) =>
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
      } finally {
        setActionLoading({ ...actionLoading, [reportId]: false });
      }
    }
  };

  const handleSubmitReply = async () => {
    if (!replyContent.trim()) {
      showToast('Please enter a reply message', 'error');
      return;
    }

    if (!reportDetails) return;

    setSubmittingReply(true);
    try {
      const response = await fetch(`/api/reports/${reportDetails.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          userId: adminUser?.id,
          content: replyContent
        })
      });

      if (response.ok) {
        const data = await response.json();
        setReportReplies([...reportReplies, data.reply]);
        setReplyContent('');
        showToast('Reply sent successfully', 'success');
      } else {
        showToast('Failed to send reply', 'error');
      }
    } catch (error) {
      showToast('Error sending reply', 'error');
    } finally {
      setSubmittingReply(false);
    }
  };

  const handleEditReport = (report: any) => {
    setEditReportForm({
      title: reportDetails?.title || report.title,
      description: reportDetails?.description || '',
      location: reportDetails?.location || '',
      reportType: reportDetails?.reportType || report.type,
    });
    setShowEditReportModal(true);
  };

  const handleUpdateReport = async () => {
    if (!reportDetails) return;

    try {
      const response = await fetch(`/api/reports/${reportDetails.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          title: editReportForm.title,
          description: editReportForm.description,
          location: editReportForm.location,
          reportType: editReportForm.reportType,
        })
      });

      if (response.ok) {
        showToast('Report updated successfully', 'success');
        setShowEditReportModal(false);
        // Refresh report details
        const detailsResponse = await fetch(`/api/reports/${reportDetails.id}`, { headers: getAuthHeaders() });
        if (detailsResponse.ok) {
          const data = await detailsResponse.json();
          setReportDetails(data.report);
        }
        // Refresh reports list
        fetchReports();
      } else {
        showToast('Failed to update report', 'error');
      }
    } catch (error) {
      showToast('Error updating report', 'error');
    }
  };

  const handleDeleteReport = async (reportId: string) => {
    if (!confirm('Are you sure you want to delete this report? This action cannot be undone.')) {
      return;
    }

    setDeletingReportId(reportId);
    try {
      const response = await fetch(`/api/reports/${reportId}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });

      if (response.ok) {
        showToast('Report deleted successfully', 'success');
        setViewReportModal(false);
        setReportDetails(null);
        // Refresh reports list
        fetchReports();
      } else {
        showToast('Failed to delete report', 'error');
      }
    } catch (error) {
      showToast('Error deleting report', 'error');
    } finally {
      setDeletingReportId(null);
    }
  };

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    // Redirect to admin login
    router.push('/admin/login');
  };

  const handleAddAdmin = async () => {
    if (!addAdminForm.email || !addAdminForm.fullName || !addAdminForm.tempPassword) {
      showToast('Please fill in all fields', 'error');
      return;
    }

    setSavingAdmin(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'x-admin-token': token || ''
        },
        body: JSON.stringify(addAdminForm)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to add admin');
      }

      showToast('Admin added successfully', 'success');
      setShowAddAdminModal(false);
      setAddAdminForm({
        email: '',
        fullName: '',
        role: 'ADMIN',
        tempPassword: ''
      });

      // Refresh admins list
      const adminsRes = await fetch('/api/admin/users', {
        headers: { 'x-admin-token': token || '' }
      });
      const adminsData = await adminsRes.json();
      if (Array.isArray(adminsData)) {
        setAdmins(adminsData);
      }
    } catch (error: any) {
      showToast(error.message || 'Failed to add admin', 'error');
    } finally {
      setSavingAdmin(false);
    }
  };

  const handleDeleteAdmin = async (adminId: string) => {
    if (!confirm('Are you sure you want to remove admin privileges from this user? They will be demoted to MEMBER role.')) return;

    setDeletingAdminId(adminId);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`/api/admin/users?id=${adminId}`, {
        method: 'DELETE',
        headers: { 'x-admin-token': token || '' }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to remove admin privileges');
      }

      showToast('Admin privileges removed. User demoted to MEMBER.', 'success');
      setAdmins(admins.filter(a => a.id !== adminId));
    } catch (error: any) {
      console.error('Remove admin error:', error);
      showToast(error.message || 'Failed to remove admin privileges', 'error');
    } finally {
      setDeletingAdminId(null);
    }
  };

  const handleConvertMemberToAdmin = async () => {
    if (!selectedMemberId) {
      showToast('Please select a member', 'error');
      return;
    }

    setConvertingMember(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/users/convert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': token || ''
        },
        body: JSON.stringify({
          userId: selectedMemberId,
          role: convertRole
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to convert member');
      }

      showToast('Member converted to admin successfully', 'success');
      setShowConvertMemberModal(false);
      setSelectedMemberId('');
      setConvertRole('ADMIN');

      // Refresh admins list
      const adminsRes = await fetch('/api/admin/users', {
        headers: { 'x-admin-token': token || '' }
      });
      const adminsData = await adminsRes.json();
      if (Array.isArray(adminsData)) {
        setAdmins(adminsData);
      }

      // Refresh members list
      fetchUsers();
    } catch (error: any) {
      showToast(error.message || 'Failed to convert member', 'error');
    } finally {
      setConvertingMember(false);
    }
  };

  const handleEditAdmin = (admin: any) => {
    setSelectedAdmin(admin);
    setEditAdminForm({
      fullName: admin.fullName,
      email: admin.email,
      role: admin.role
    });
    setShowEditAdminModal(true);
  };

  const handleSaveEditAdmin = async () => {
    if (!selectedAdmin) return;

    setSavingAdmin(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': token || ''
        },
        body: JSON.stringify({
          adminId: selectedAdmin.id,
          ...editAdminForm
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update admin');
      }

      showToast('Admin updated successfully', 'success');
      setShowEditAdminModal(false);
      setSelectedAdmin(null);

      // Refresh admins list
      const adminsRes = await fetch('/api/admin/users', {
        headers: { 'x-admin-token': token || '' }
      });
      const adminsData = await adminsRes.json();
      if (Array.isArray(adminsData)) {
        setAdmins(adminsData);
      }
    } catch (error: any) {
      showToast(error.message || 'Failed to update admin', 'error');
    } finally {
      setSavingAdmin(false);
    }
  };

  const handleChangeAdminRole = async (adminId: string, newRole: string) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'x-admin-token': token || ''
        },
        body: JSON.stringify({ adminId, newRole })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update role');
      }

      showToast('Admin role updated successfully', 'success');
      setAdmins(admins.map(a => a.id === adminId ? {...a, role: newRole} : a));
    } catch (error) {
      showToast('Failed to update admin role', 'error');
    }
  };

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.unitCommand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Show loading during authentication check
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center">
        <div className="text-center">
          <i className='bx bx-loader-alt bx-spin text-6xl text-blue-600 mb-4'></i>
          <p className="text-gray-600">Verifying authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-blue-900 to-blue-800 text-white transition-all duration-300 ease-in-out flex flex-col shadow-2xl`}>
        {/* Logo & Toggle */}
        <div className="p-4 border-b border-blue-700 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <i className='bx bx-shield-alt-2 text-2xl text-blue-900'></i>
              </div>
              <div>
                <h2 className="font-bold text-sm">ADMIN</h2>
                <p className="text-xs text-blue-300">Dashboard</p>
                {adminRole === 'AREA_COMMANDER' && adminAreaCommand && (
                  <p className="text-xs text-yellow-300 mt-1 font-semibold">📍 {adminAreaCommand}</p>
                )}
              </div>
            </div>
          )}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-blue-800 rounded-lg transition-all"
          >
            <i className={`bx ${sidebarOpen ? 'bx-chevron-left' : 'bx-menu'} text-2xl`}></i>
          </button>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-blue-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">
              {adminUser?.fullName?.charAt(0) || 'A'}
            </div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{adminUser?.fullName || 'Admin'}</p>
                <p className="text-xs text-blue-300 truncate">{adminRole}</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          <button
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === "overview" 
                ? 'bg-blue-700 text-white shadow-lg' 
                : 'text-blue-100 hover:bg-blue-800'
            }`}
          >
            <i className='bx bx-home text-xl'></i>
            {sidebarOpen && <span className="font-medium">Overview</span>}
          </button>

          <button
            onClick={() => setActiveTab("members")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === "members" 
                ? 'bg-blue-700 text-white shadow-lg' 
                : 'text-blue-100 hover:bg-blue-800'
            }`}
          >
            <i className='bx bx-group text-xl'></i>
            {sidebarOpen && <span className="font-medium">Members</span>}
          </button>

          <button
            onClick={() => setActiveTab("reports")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === "reports" 
                ? 'bg-blue-700 text-white shadow-lg' 
                : 'text-blue-100 hover:bg-blue-800'
            }`}
          >
            <i className='bx bx-file text-xl'></i>
            {sidebarOpen && <span className="font-medium">Reports</span>}
          </button>

          <button
            onClick={() => setActiveTab("messages")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === "messages" 
                ? 'bg-blue-700 text-white shadow-lg' 
                : 'text-blue-100 hover:bg-blue-800'
            }`}
          >
            <i className='bx bx-envelope text-xl'></i>
            {sidebarOpen && <span className="font-medium">Messages</span>}
          </button>

          <button
            onClick={() => setActiveTab("finance")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === "finance" 
                ? 'bg-blue-700 text-white shadow-lg' 
                : 'text-blue-100 hover:bg-blue-800'
            }`}
          >
            <i className='bx bx-money text-xl'></i>
            {sidebarOpen && <span className="font-medium">Finance</span>}
          </button>

          <button
            onClick={() => setActiveTab("donations")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === "donations" 
                ? 'bg-blue-700 text-white shadow-lg' 
                : 'text-blue-100 hover:bg-blue-800'
            }`}
          >
            <i className='bx bx-donate-heart text-xl'></i>
            {sidebarOpen && <span className="font-medium">Donations</span>}
          </button>

          <button
            onClick={() => setActiveTab("disciplinary")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === "disciplinary" 
                ? 'bg-blue-700 text-white shadow-lg' 
                : 'text-blue-100 hover:bg-blue-800'
            }`}
          >
            <i className='bx bx-shield-alt-2 text-xl'></i>
            {sidebarOpen && <span className="font-medium">Disciplinary</span>}
          </button>

          <button
            onClick={() => setActiveTab("financial-reports")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === "financial-reports" 
                ? 'bg-blue-700 text-white shadow-lg' 
                : 'text-blue-100 hover:bg-blue-800'
            }`}
          >
            <i className='bx bx-receipt text-xl'></i>
            {sidebarOpen && <span className="font-medium">Financial Reports</span>}
          </button>

          <button
            onClick={() => setActiveTab("attendance")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === "attendance" 
                ? 'bg-blue-700 text-white shadow-lg' 
                : 'text-blue-100 hover:bg-blue-800'
            }`}
          >
            <i className='bx bx-check-circle text-xl'></i>
            {sidebarOpen && <span className="font-medium">Attendance</span>}
          </button>

          <button
            onClick={() => setActiveTab("events")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === "events" 
                ? 'bg-blue-700 text-white shadow-lg' 
                : 'text-blue-100 hover:bg-blue-800'
            }`}
          >
            <i className='bx bx-calendar-event text-xl'></i>
            {sidebarOpen && <span className="font-medium">Events</span>}
          </button>

          <button
            onClick={() => setActiveTab("content")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === "content" 
                ? 'bg-blue-700 text-white shadow-lg' 
                : 'text-blue-100 hover:bg-blue-800'
            }`}
          >
            <i className='bx bx-edit text-xl'></i>
            {sidebarOpen && <span className="font-medium">Website Content</span>}
          </button>

          {adminRole === 'SUPER_ADMIN' && (
            <button
              onClick={() => setActiveTab("admins")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === "admins" 
                  ? 'bg-blue-700 text-white shadow-lg' 
                  : 'text-blue-100 hover:bg-blue-800'
              }`}
            >
              <i className='bx bx-shield-quarter text-xl'></i>
              {sidebarOpen && <span className="font-medium">Admins</span>}
            </button>
          )}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-blue-700 space-y-2">
          <Link
            href="/profile"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-800 transition-all"
          >
            <i className='bx bx-user text-xl'></i>
            {sidebarOpen && <span className="font-medium">Profile</span>}
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-300 hover:bg-red-900 transition-all"
          >
            <i className='bx bx-log-out text-xl'></i>
            {sidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-white shadow-md p-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1).replace('-', ' ')}
            </h1>
            <p className="text-sm text-gray-600">Oyo State Command - Admin Dashboard</p>
            {adminRole === 'AREA_COMMANDER' && adminAreaCommand && (
              <p className="text-xs text-orange-600 font-semibold mt-1">
                <i className='bx bx-info-circle'></i> Viewing {adminAreaCommand} Area Command only
              </p>
            )}
          </div>
          <div className="flex items-center gap-4">
            {/* Notification Bell */}
            <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
              <i className='bx bx-bell text-2xl'></i>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>

        {/* Stats Cards - Only on Overview */}
        {activeTab === "overview" && (
          <div className="bg-white p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm font-semibold">Total Members</p>
                    <p className="text-3xl font-bold mt-2">{stats.totalMembers}</p>
                  </div>
                  <div className="bg-white bg-opacity-20 p-4 rounded-full">
                    <i className='bx bx-group text-3xl'></i>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-semibold">Active Members</p>
                    <p className="text-3xl font-bold mt-2">{stats.activeMembers}</p>
                  </div>
                  <div className="bg-white bg-opacity-20 p-4 rounded-full">
                    <i className='bx bx-user-check text-3xl'></i>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm font-semibold">Pending Reports</p>
                    <p className="text-3xl font-bold mt-2">{stats.pendingReports}</p>
                  </div>
                  <div className="bg-white bg-opacity-20 p-4 rounded-full">
                    <i className='bx bx-time-five text-3xl'></i>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm font-semibold">Total Reports</p>
                    <p className="text-3xl font-bold mt-2">{stats.totalReports}</p>
                  </div>
                  <div className="bg-white bg-opacity-20 p-4 rounded-full">
                    <i className='bx bx-file text-3xl'></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            {/* Tab Content */}
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Recent Activities</h2>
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
                                    disabled={actionLoading[report.id]}
                                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                  >
                                    {actionLoading[report.id] ? (
                                      <i className='bx bx-loader-alt bx-spin'></i>
                                    ) : (
                                      'Approve'
                                    )}
                                  </button>
                                  <button
                                    onClick={() => handleReportAction(report.id, "reject")}
                                    disabled={actionLoading[report.id]}
                                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                  >
                                    {actionLoading[report.id] ? (
                                      <i className='bx bx-loader-alt bx-spin'></i>
                                    ) : (
                                      'Reject'
                                    )}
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
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-blue-900">Messages</h2>
                  </div>

                  {/* Messages List - Sent & Received */}
                  <div className="mb-8 bg-white rounded-lg shadow-md border-2 border-gray-200 p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <i className='bx bx-message-dots'></i>
                      Message History
                    </h3>
                    {messages.length === 0 ? (
                      <div className="text-center py-8 bg-gray-50 rounded-lg">
                        <i className='bx bx-message-x text-5xl text-gray-400 mb-3'></i>
                        <p className="text-gray-600">No messages yet</p>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        {messages.map((msg: any) => {
                          const isSent = msg.senderId === adminUser?.id;
                          return (
                            <div key={msg.id} className={`p-4 rounded-lg border-2 ${
                              isSent ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200'
                            }`}>
                              <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2">
                                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                    isSent ? 'bg-blue-500 text-white' : 'bg-green-500 text-white'
                                  }`}>
                                    {isSent ? 'SENT' : 'RECEIVED'}
                                  </span>
                                  <span className="font-semibold text-gray-900">
                                    {isSent ? 'To: ' : 'From: '}
                                    {isSent 
                                      ? (msg.recipients?.includes('ALL') ? 'All Members' : `${msg.recipients?.length || 0} members`)
                                      : msg.sender?.fullName
                                    }
                                  </span>
                                </div>
                                <span className="text-xs text-gray-500">
                                  {new Date(msg.createdAt).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </span>
                              </div>
                              {msg.title && (
                                <h4 className="font-bold text-gray-900 mb-1">{msg.title}</h4>
                              )}
                              <p className="text-gray-700 text-sm">{msg.content}</p>
                              <div className="flex gap-2 mt-2 items-center justify-between">
                                <div className="flex gap-2">
                                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                    msg.priority === 'URGENT' ? 'bg-red-100 text-red-800' :
                                    msg.priority === 'HIGH' ? 'bg-orange-100 text-orange-800' :
                                    'bg-gray-100 text-gray-700'
                                  }`}>
                                    {msg.priority || 'NORMAL'}
                                  </span>
                                  <span className="px-2 py-1 rounded text-xs font-semibold bg-purple-100 text-purple-800">
                                    {msg.type || 'GENERAL'}
                                  </span>
                                </div>
                                {isSent && (
                                  <div className="flex gap-2">
                                    <button
                                      onClick={() => {
                                        setSelectedMessage(msg);
                                        setEditMessageForm({
                                          title: msg.title || '',
                                          content: msg.content || '',
                                          type: msg.type || 'GENERAL',
                                          priority: msg.priority || 'NORMAL'
                                        });
                                        setShowEditMessageModal(true);
                                      }}
                                      className="text-blue-600 hover:text-blue-800 text-sm px-2 py-1"
                                      title="Edit Message"
                                    >
                                      <i className='bx bx-edit'></i>
                                    </button>
                                    <button
                                      onClick={async () => {
                                        if (!confirm('Are you sure you want to delete this message?')) return;
                                        setDeletingMessage({ ...deletingMessage, [msg.id]: true });
                                        try {
                                          const res = await fetch(`/api/messages?id=${msg.id}`, {
                                            method: 'DELETE',
                                            headers: getAuthHeaders()
                                          });
                                          if (res.ok) {
                                            showToast('Message deleted successfully', 'success');
                                            const user = JSON.parse(localStorage.getItem('adminUser') || '{}');
                                            const messagesRes = await fetch(`/api/messages?userId=${user.id}`, { headers: getAuthHeaders() });
                                            const data = await messagesRes.json();
                                            setMessages(data.messages || []);
                                          } else {
                                            showToast('Error deleting message', 'error');
                                          }
                                        } catch (error) {
                                          showToast('Error deleting message', 'error');
                                        } finally {
                                          setDeletingMessage({ ...deletingMessage, [msg.id]: false });
                                        }
                                      }}
                                      disabled={deletingMessage[msg.id]}
                                      className="text-red-600 hover:text-red-800 text-sm px-2 py-1 disabled:opacity-50"
                                      title="Delete Message"
                                    >
                                      {deletingMessage[msg.id] ? (
                                        <i className='bx bx-loader-alt bx-spin'></i>
                                      ) : (
                                        <i className='bx bx-trash'></i>
                                      )}
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Send Message Form */}
                  <div className="bg-white rounded-lg shadow-md border-2 border-gray-200 p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <i className='bx bx-send'></i>
                      Send New Message
                    </h3>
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
                      disabled={sendingMessage}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-8 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {sendingMessage ? (
                        <>
                          <i className='bx bx-loader-alt bx-spin mr-2'></i>
                          Sending...
                        </>
                      ) : (
                        <>
                          <i className='bx bx-send mr-2'></i>
                          Send Message
                        </>
                      )}
                    </button>
                    </div>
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
                                        setFinanceActionLoading({ ...financeActionLoading, [`approve-${record.id}`]: true });
                                        try {
                                          const user = JSON.parse(localStorage.getItem('adminUser') || '{}');
                                          const res = await fetch('/api/finance', {
                                            method: 'PATCH',
                                            headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                                            body: JSON.stringify({ id: record.id, status: 'APPROVED', approvedBy: user.fullName })
                                          });
                                          if (res.ok) {
                                            showToast('Finance record approved', 'success');
                                            const financeRes = await fetch('/api/finance', { headers: getAuthHeaders() });
                                            setFinanceRecords(await financeRes.json());
                                          }
                                        } catch (error) {
                                          showToast('Error approving record', 'error');
                                        } finally {
                                          setFinanceActionLoading({ ...financeActionLoading, [`approve-${record.id}`]: false });
                                        }
                                      }}
                                      disabled={financeActionLoading[`approve-${record.id}`]}
                                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                      {financeActionLoading[`approve-${record.id}`] ? (
                                        <i className='bx bx-loader-alt bx-spin'></i>
                                      ) : (
                                        'Approve'
                                      )}
                                    </button>
                                    <button
                                      onClick={async () => {
                                        setFinanceActionLoading({ ...financeActionLoading, [`reject-${record.id}`]: true });
                                        try {
                                          const res = await fetch('/api/finance', {
                                            method: 'PATCH',
                                            headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                                            body: JSON.stringify({ id: record.id, status: 'REJECTED' })
                                          });
                                          if (res.ok) {
                                            showToast('Finance record rejected', 'success');
                                            const financeRes = await fetch('/api/finance', { headers: getAuthHeaders() });
                                            setFinanceRecords(await financeRes.json());
                                          }
                                        } catch (error) {
                                          showToast('Error rejecting record', 'error');
                                        } finally {
                                          setFinanceActionLoading({ ...financeActionLoading, [`reject-${record.id}`]: false });
                                        }
                                      }}
                                      disabled={financeActionLoading[`reject-${record.id}`]}
                                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                      {financeActionLoading[`reject-${record.id}`] ? (
                                        <i className='bx bx-loader-alt bx-spin'></i>
                                      ) : (
                                        'Reject'
                                      )}
                                    </button>
                                  </>
                                )}
                                <button
                                  onClick={async () => {
                                    if (!confirm('Are you sure you want to delete this finance record?')) return;
                                    setFinanceActionLoading({ ...financeActionLoading, [`delete-${record.id}`]: true });
                                    try {
                                      const res = await fetch(`/api/finance?id=${record.id}`, {
                                        method: 'DELETE',
                                        headers: getAuthHeaders()
                                      });
                                      if (res.ok) {
                                        showToast('Finance record deleted', 'success');
                                        const financeRes = await fetch('/api/finance', { headers: getAuthHeaders() });
                                        setFinanceRecords(await financeRes.json());
                                      }
                                    } catch (error) {
                                      showToast('Error deleting record', 'error');
                                    } finally {
                                      setFinanceActionLoading({ ...financeActionLoading, [`delete-${record.id}`]: false });
                                    }
                                  }}
                                  disabled={financeActionLoading[`delete-${record.id}`]}
                                  className="text-red-600 hover:text-red-800 disabled:opacity-50 disabled:cursor-not-allowed"
                                  title="Delete Record"
                                >
                                  {financeActionLoading[`delete-${record.id}`] ? (
                                    <i className='bx bx-loader-alt bx-spin text-xl'></i>
                                  ) : (
                                    <i className='bx bx-trash text-xl'></i>
                                  )}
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
                  
                  <div className="space-y-6">
                    {Object.entries(groupDisciplinaryByType(disciplinaryActions)).map(([actionType, actions]) => {
                      const isExpanded = expandedDisciplinaryTypes.has(actionType);
                      const typeConfig = {
                        QUERY: { color: 'yellow', icon: 'bx-question-mark', label: 'Queries' },
                        WARNING: { color: 'orange', icon: 'bx-error', label: 'Warnings' },
                        SUSPENSION: { color: 'red', icon: 'bx-pause-circle', label: 'Suspensions' },
                        DISMISSAL: { color: 'purple', icon: 'bx-x-circle', label: 'Dismissals' },
                        PUNISHMENT: { color: 'indigo', icon: 'bx-shield-x', label: 'Punishments' }
                      }[actionType] || { color: 'gray', icon: 'bx-info-circle', label: actionType };

                      return (
                        <div key={actionType} className="bg-white rounded-lg shadow-md overflow-hidden border-2 border-gray-200">
                          <div className={`bg-gradient-to-r from-${typeConfig.color}-600 to-${typeConfig.color}-700 px-6 py-4`}>
                            <div className="flex items-center justify-between">
                              <div 
                                className="flex items-center gap-3 flex-1 cursor-pointer"
                                onClick={() => {
                                  const newExpanded = new Set(expandedDisciplinaryTypes);
                                  if (isExpanded) {
                                    newExpanded.delete(actionType);
                                  } else {
                                    newExpanded.add(actionType);
                                  }
                                  setExpandedDisciplinaryTypes(newExpanded);
                                }}
                              >
                                <i className={`bx ${isExpanded ? 'bx-chevron-down' : 'bx-chevron-right'} text-3xl text-white`}></i>
                                <i className={`bx ${typeConfig.icon} text-3xl text-white`}></i>
                                <div>
                                  <h3 className="text-xl font-bold text-white">{typeConfig.label}</h3>
                                  <p className="text-${typeConfig.color}-100 text-sm">
                                    {actions.length} action{actions.length !== 1 ? 's' : ''} • 
                                    {actions.filter((a: any) => a.status === 'ACTIVE').length} Active • 
                                    {actions.filter((a: any) => a.status === 'RESOLVED').length} Resolved
                                  </p>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <span className="bg-white bg-opacity-30 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                  Total: {actions.length}
                                </span>
                              </div>
                            </div>
                          </div>
                          
                          {isExpanded && (
                            <div className="p-4 space-y-4">
                              {actions.map((action: any) => (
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
                        
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setSelectedDisciplinaryAction(action);
                              setEditDisciplinaryForm({
                                actionType: action.actionType,
                                offense: action.offense,
                                description: action.description || '',
                                startDate: action.startDate ? new Date(action.startDate).toISOString().split('T')[0] : '',
                                endDate: action.endDate ? new Date(action.endDate).toISOString().split('T')[0] : '',
                                issuedBy: action.issuedBy || '',
                                approvedBy: action.approvedBy || '',
                                remarks: action.remarks || ''
                              });
                              setShowEditDisciplinaryModal(true);
                            }}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2"
                          >
                            <i className='bx bx-edit'></i>Edit
                          </button>
                          <button
                            onClick={async () => {
                              if (!confirm('Are you sure you want to delete this disciplinary action? This cannot be undone.')) return;
                              setDeletingDisciplinary({ ...deletingDisciplinary, [action.id]: true });
                              try {
                                const res = await fetch(`/api/disciplinary?id=${action.id}`, {
                                  method: 'DELETE',
                                  headers: getAuthHeaders()
                                });
                                if (res.ok) {
                                  showToast('Disciplinary action deleted successfully', 'success');
                                  const disciplinaryRes = await fetch('/api/disciplinary', { headers: getAuthHeaders() });
                                  setDisciplinaryActions(await disciplinaryRes.json());
                                } else {
                                  showToast('Error deleting disciplinary action', 'error');
                                }
                              } catch (error) {
                                showToast('Error deleting disciplinary action', 'error');
                              } finally {
                                setDeletingDisciplinary({ ...deletingDisciplinary, [action.id]: false });
                              }
                            }}
                            disabled={deletingDisciplinary[action.id]}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {deletingDisciplinary[action.id] ? (
                              <>
                                <i className='bx bx-loader-alt bx-spin'></i>
                                Deleting...
                              </>
                            ) : (
                              <>
                                <i className='bx bx-trash'></i>Delete
                              </>
                            )}
                          </button>
                          {action.status === 'ACTIVE' && (
                            <>
                              <button
                                onClick={async () => {
                                  const resolution = prompt('Enter resolution notes:');
                                  if (!resolution) return;
                                  setDisciplinaryActionLoading({ ...disciplinaryActionLoading, [`resolve-${action.id}`]: true });
                                  try {
                                    const user = JSON.parse(localStorage.getItem('adminUser') || '{}');
                                    const res = await fetch('/api/disciplinary', {
                                      method: 'PATCH',
                                      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                                      body: JSON.stringify({ 
                                        id: action.id, 
                                        status: 'RESOLVED', 
                                        resolution,
                                        resolvedBy: user.fullName 
                                      })
                                    });
                                    if (res.ok) {
                                      showToast('Disciplinary action resolved', 'success');
                                      const disciplinaryRes = await fetch('/api/disciplinary', { headers: getAuthHeaders() });
                                      setDisciplinaryActions(await disciplinaryRes.json());
                                    }
                                  } catch (error) {
                                    showToast('Error resolving action', 'error');
                                  } finally {
                                    setDisciplinaryActionLoading({ ...disciplinaryActionLoading, [`resolve-${action.id}`]: false });
                                  }
                                }}
                                disabled={disciplinaryActionLoading[`resolve-${action.id}`]}
                                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {disciplinaryActionLoading[`resolve-${action.id}`] ? (
                                  <>
                                    <i className='bx bx-loader-alt bx-spin mr-2'></i>
                                    Resolving...
                                  </>
                                ) : (
                                  'Resolve'
                                )}
                              </button>
                              <button
                                onClick={async () => {
                                  if (!confirm('Are you sure you want to dismiss this action?')) return;
                                  setDisciplinaryActionLoading({ ...disciplinaryActionLoading, [`dismiss-${action.id}`]: true });
                                  try {
                                    const res = await fetch('/api/disciplinary', {
                                      method: 'PATCH',
                                      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                                      body: JSON.stringify({ id: action.id, status: 'DISMISSED' })
                                    });
                                    if (res.ok) {
                                      showToast('Disciplinary action dismissed', 'success');
                                      const disciplinaryRes = await fetch('/api/disciplinary', { headers: getAuthHeaders() });
                                      setDisciplinaryActions(await disciplinaryRes.json());
                                    }
                                  } catch (error) {
                                    showToast('Error dismissing action', 'error');
                                  } finally {
                                    setDisciplinaryActionLoading({ ...disciplinaryActionLoading, [`dismiss-${action.id}`]: false });
                                  }
                                }}
                                disabled={disciplinaryActionLoading[`dismiss-${action.id}`]}
                                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {disciplinaryActionLoading[`dismiss-${action.id}`] ? (
                                  <>
                                    <i className='bx bx-loader-alt bx-spin mr-2'></i>
                                    Dismissing...
                                  </>
                                ) : (
                                  'Dismiss'
                                )}
                              </button>
                            </>
                          )}
                        </div>
                        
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
                          )}
                        </div>
                      );
                    })}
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
                          <th className="px-4 py-3 text-right">Amount to Settle</th>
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
                            <td className="px-4 py-3 text-right font-semibold text-orange-600">₦{(report.monthlyDues - report.amountPaid).toLocaleString()}</td>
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
                                    setDeletingFinancialReport({ ...deletingFinancialReport, [report.id]: true });
                                    try {
                                      const res = await fetch(`/api/financial-reports?id=${report.id}`, {
                                        method: 'DELETE',
                                        headers: getAuthHeaders()
                                      });
                                      if (res.ok) {
                                        showToast('Financial report deleted', 'success');
                                        const reportsRes = await fetch('/api/financial-reports', { headers: getAuthHeaders() });
                                        setFinancialReports(await reportsRes.json());
                                      }
                                    } catch (error) {
                                      showToast('Error deleting report', 'error');
                                    } finally {
                                      setDeletingFinancialReport({ ...deletingFinancialReport, [report.id]: false });
                                    }
                                  }}
                                  disabled={deletingFinancialReport[report.id]}
                                  className="text-red-600 hover:text-red-800 disabled:opacity-50 disabled:cursor-not-allowed"
                                  title="Delete Report"
                                >
                                  {deletingFinancialReport[report.id] ? (
                                    <i className='bx bx-loader-alt bx-spin text-xl'></i>
                                  ) : (
                                    <i className='bx bx-trash text-xl'></i>
                                  )}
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
                    <div className="flex gap-3 items-center">
                      <select
                        value={selectedMeetingType}
                        onChange={(e) => setSelectedMeetingType(e.target.value)}
                        className="border-2 border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="all">All Meeting Types</option>
                        <option value="GENERAL">General Meeting</option>
                        <option value="UNIT">Unit Meeting</option>
                        <option value="AREA">Area Meeting</option>
                        <option value="EXECUTIVE">Executive Meeting</option>
                        <option value="TRAINING">Training</option>
                      </select>
                      <Link
                        href="/mark-attendance"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
                      >
                        <i className='bx bx-plus mr-2'></i>Mark Attendance
                      </Link>
                    </div>
                  </div>
                  
                  {attendanceRecords.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                      <i className='bx bx-calendar-x text-6xl text-gray-400 mb-4'></i>
                      <p className="text-gray-600 text-lg font-semibold mb-2">No attendance records found</p>
                      <p className="text-gray-500 text-sm">Start marking attendance to see records here</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {Object.entries(groupAttendanceByDate(
                        selectedMeetingType === 'all' 
                          ? attendanceRecords 
                          : attendanceRecords.filter(r => r.meetingType === selectedMeetingType)
                      )).map(([date, records]) => {
                        const isExpanded = expandedDates.has(date);
                        const meetingTypes = [...new Set(records.map((r: any) => r.meetingType))];
                        
                        return (
                          <div key={date} className="bg-white rounded-lg shadow-md overflow-hidden border-2 border-gray-200">
                            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                              <div className="flex items-center justify-between">
                                <div 
                                  className="flex items-center gap-3 flex-1 cursor-pointer"
                                  onClick={() => {
                                    const newExpanded = new Set(expandedDates);
                                    if (isExpanded) {
                                      newExpanded.delete(date);
                                    } else {
                                      newExpanded.add(date);
                                    }
                                    setExpandedDates(newExpanded);
                                  }}
                                >
                                  <i className={`bx ${isExpanded ? 'bx-chevron-down' : 'bx-chevron-right'} text-3xl text-white`}></i>
                                  <i className='bx bx-calendar text-3xl text-white'></i>
                                  <div>
                                    <h3 className="text-xl font-bold text-white">{date}</h3>
                                    <p className="text-blue-100 text-sm">
                                      {records.length} attendance record{records.length !== 1 ? 's' : ''} • {meetingTypes.join(', ')}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex gap-3 items-center">
                                  <button
                                    onClick={async (e) => {
                                      e.stopPropagation();
                                      if (!confirm(`Are you sure you want to delete all ${records.length} attendance records for ${date}? This cannot be undone.`)) return;
                                      try {
                                        const deletePromises = records.map((r: any) => 
                                          fetch(`/api/attendance-records?id=${r.id}`, { method: 'DELETE', headers: getAuthHeaders() })
                                        );
                                        await Promise.all(deletePromises);
                                        showToast(`Deleted ${records.length} attendance records for ${date}`, 'success');
                                        const attendanceRes = await fetch('/api/attendance-records', { headers: getAuthHeaders() });
                                        setAttendanceRecords(await attendanceRes.json());
                                      } catch (error) {
                                        showToast('Error deleting attendance records', 'error');
                                      }
                                    }}
                                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all"
                                  >
                                    <i className='bx bx-trash'></i>
                                    Delete All ({records.length})
                                  </button>
                                  <div className="flex gap-2">
                                  {records.filter((r: any) => r.status === 'PRESENT').length > 0 && (
                                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                      {records.filter((r: any) => r.status === 'PRESENT').length} Present
                                    </span>
                                  )}
                                  {records.filter((r: any) => r.status === 'ABSENT').length > 0 && (
                                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                      {records.filter((r: any) => r.status === 'ABSENT').length} Absent
                                    </span>
                                  )}
                                  {records.filter((r: any) => r.status === 'LATE').length > 0 && (
                                    <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                      {records.filter((r: any) => r.status === 'LATE').length} Late
                                    </span>
                                  )}
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            {isExpanded && (
                              <div className="overflow-x-auto">
                                <table className="w-full">
                                  <thead className="bg-gray-100 border-b-2 border-gray-200">
                                    <tr>
                                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Member</th>
                                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Unit</th>
                                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Meeting Type</th>
                                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Status</th>
                                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Marked By</th>
                                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Time</th>
                                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {records.map((record: any, index: number) => (
                                      <tr key={record.id} className={`border-b border-gray-200 hover:bg-blue-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                        <td className="px-4 py-3">
                                          <div>
                                            <p className="font-semibold text-gray-900">{record.memberName}</p>
                                            <p className="text-xs text-gray-600">{record.user?.membershipId || 'N/A'}</p>
                                          </div>
                                        </td>
                                        <td className="px-4 py-3 text-gray-700">{record.unitCommand}</td>
                                        <td className="px-4 py-3">
                                          <span className="px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-800">
                                            {record.meetingType}
                                          </span>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                          <span className={`px-3 py-1 rounded text-xs font-semibold inline-flex items-center gap-1 ${
                                            record.status === 'PRESENT' ? 'bg-green-100 text-green-800' :
                                            record.status === 'ABSENT' ? 'bg-red-100 text-red-800' :
                                            record.status === 'LATE' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-purple-100 text-purple-800'
                                          }`}>
                                            {record.status === 'PRESENT' && <i className='bx bx-check-circle'></i>}
                                            {record.status === 'ABSENT' && <i className='bx bx-x-circle'></i>}
                                            {record.status === 'LATE' && <i className='bx bx-time'></i>}
                                            {record.status === 'EXCUSED' && <i className='bx bx-info-circle'></i>}
                                            {record.status}
                                          </span>
                                        </td>
                                        <td className="px-4 py-3 text-gray-600 text-sm">{record.markedBy}</td>
                                        <td className="px-4 py-3 text-gray-500 text-sm">
                                          {new Date(record.createdAt || record.meetingDate).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                        </td>
                                        <td className="px-4 py-3">
                                          <div className="flex gap-2 justify-center">
                                            <button
                                              onClick={() => {
                                                setSelectedAttendanceRecord(record);
                                                setEditAttendanceForm({
                                                  status: record.status,
                                                  meetingType: record.meetingType,
                                                  meetingDate: record.meetingDate ? new Date(record.meetingDate).toISOString().split('T')[0] : '',
                                                  remarks: record.remarks || ''
                                                });
                                                setShowEditAttendanceModal(true);
                                              }}
                                              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-semibold flex items-center gap-1"
                                            >
                                              <i className='bx bx-edit'></i>Edit
                                            </button>
                                            <button
                                              onClick={async () => {
                                                if (!confirm('Are you sure you want to delete this attendance record? This cannot be undone.')) return;
                                                setDeletingAttendance({ ...deletingAttendance, [record.id]: true });
                                                try {
                                                  const res = await fetch(`/api/attendance-records?id=${record.id}`, {
                                                    method: 'DELETE',
                                                    headers: getAuthHeaders()
                                                  });
                                                  if (res.ok) {
                                                    showToast('Attendance record deleted successfully', 'success');
                                                    const attendanceRes = await fetch('/api/attendance-records', { headers: getAuthHeaders() });
                                                    setAttendanceRecords(await attendanceRes.json());
                                                  } else {
                                                    showToast('Error deleting attendance record', 'error');
                                                  }
                                                } catch (error) {
                                                  showToast('Error deleting attendance record', 'error');
                                                } finally {
                                                  setDeletingAttendance({ ...deletingAttendance, [record.id]: false });
                                                }
                                              }}
                                              disabled={deletingAttendance[record.id]}
                                              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs font-semibold flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                              {deletingAttendance[record.id] ? (
                                                <>
                                                  <i className='bx bx-loader-alt bx-spin'></i>
                                                  Deleting...
                                                </>
                                              ) : (
                                                <>
                                                  <i className='bx bx-trash'></i>Delete
                                                </>
                                              )}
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
                        );
                      })}
                    </div>
                  )}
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
                          scope: 'STATE',
                          areaCommand: '',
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
                                        scope: event.scope || 'STATE',
                                        areaCommand: event.areaCommand || '',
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
                                          headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                                          body: JSON.stringify({ id: event.id, isActive: !event.isActive })
                                        });
                                        if (res.ok) {
                                          showToast(`Event ${event.isActive ? 'deactivated' : 'activated'} successfully`, 'success');
                                          const eventsRes = await fetch('/api/events', { headers: getAuthHeaders() });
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
                                          method: 'DELETE',
                                          headers: getAuthHeaders()
                                        });
                                        const result = await res.json();
                                        if (res.ok) {
                                          showToast('Event deleted successfully', 'success');
                                          // Refresh events list
                                          const eventsRes = await fetch('/api/events', { headers: getAuthHeaders() });
                                          const eventsData = await eventsRes.json();
                                          if (eventsData.events && Array.isArray(eventsData.events)) {
                                            setEvents(eventsData.events);
                                          } else if (Array.isArray(eventsData)) {
                                            setEvents(eventsData);
                                          }
                                        } else {
                                          showToast(result.error || 'Failed to delete event', 'error');
                                        }
                                      } catch (error) {
                                        console.error('Error deleting event:', error);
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

              {/* Website Content Management Tab */}
              {activeTab === "content" && (
                <div>
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-blue-900 mb-2">Website Content Management</h2>
                    <p className="text-gray-600 mb-3">Manage all website content including leadership profiles, area commands, past commanders, contact details, and more. Changes reflect immediately on the live website.</p>
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                      <p className="text-sm text-blue-900 font-semibold mb-2">📋 Section Guide:</p>
                      <ul className="text-xs text-blue-800 space-y-1">
                        <li><strong>Leadership:</strong> Current leaders with their profiles and positions</li>
                        <li><strong>Area Commands:</strong> Area command names and their unit lists (use JSON format)</li>
                        <li><strong>Past Commanders:</strong> Historical commanders with their service periods</li>
                        <li><strong>About:</strong> Organization information and history</li>
                        <li><strong>Contact:</strong> Contact information (email, phone, address)</li>
                        <li><strong>Hero/Footer:</strong> Homepage hero section and footer content</li>
                      </ul>
                    </div>
                  </div>

                  {/* Section Filter */}
                  <div className="mb-6 flex gap-2 flex-wrap items-center">
                    <button
                      onClick={() => setSelectedSection('all')}
                      className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                        selectedSection === 'all' 
                          ? 'bg-blue-600 text-white shadow-lg' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      <i className='bx bx-list-ul mr-1'></i>All Content
                    </button>
                    <div className="w-px h-8 bg-gray-300"></div>
                    {['leadership', 'area-commands', 'past-commanders', 'about', 'contact', 'hero', 'footer'].map(section => (
                      <button
                        key={section}
                        onClick={() => setSelectedSection(section)}
                        className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                          selectedSection === section 
                            ? 'bg-blue-600 text-white shadow-lg' 
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {section === 'area-commands' ? 'Area Commands' : 
                         section === 'past-commanders' ? 'Past Commanders' :
                         section.charAt(0).toUpperCase() + section.slice(1)}
                      </button>
                    ))}
                  </div>

                  {/* Add New Content Button */}
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">
                        {selectedSection === 'all' ? 'All Website Content' : `${selectedSection.charAt(0).toUpperCase() + selectedSection.slice(1)} Content`}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {selectedSection === 'all' 
                          ? `Showing ${contentItems.length} content items from all sections` 
                          : `${contentItems.filter(c => c.section === selectedSection).length} items`}
                      </p>
                    </div>
                    {selectedSection !== 'all' && (
                      <button
                        onClick={() => {
                          setContentForm({
                            section: selectedSection,
                            key: '',
                            type: (selectedSection === 'leadership' || selectedSection === 'past-commanders') ? 'profile' : 
                                  (selectedSection === 'area-commands' ? 'json' : 'text'),
                            title: '',
                            value: selectedSection === 'area-commands' ? '{"units": ["Unit 1", "Unit 2", "Unit 3"]}' : '',
                            imageUrl: '',
                            metadata: '',
                            order: contentItems.filter(c => c.section === selectedSection).length + 1,
                            isActive: true
                          });
                          setSelectedContent(null);
                          setShowAddContentModal(true);
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
                      >
                        <i className='bx bx-plus'></i>Add Content
                      </button>
                    )}
                  </div>

                  {/* Content Table */}
                  {contentItems.filter(c => selectedSection === 'all' || c.section === selectedSection).length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                      <i className='bx bx-file-blank text-6xl text-gray-400 mb-4'></i>
                      <p className="text-gray-600 text-lg font-semibold mb-2">No content found</p>
                      <p className="text-gray-500 text-sm">Select a section and click &quot;Add Content&quot; to create your first entry</p>
                    </div>
                  ) : (
                    <div className="bg-white rounded-lg shadow-md overflow-hidden border-2 border-gray-200">
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Section</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title/Key</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Content Preview</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {contentItems
                              .filter(c => selectedSection === 'all' || c.section === selectedSection)
                              .sort((a, b) => {
                                if (a.section === b.section) return a.order - b.order;
                                return a.section.localeCompare(b.section);
                              })
                              .map((content) => (
                                <tr key={content.id} className="hover:bg-gray-50 transition-colors">
                                  <td className="px-4 py-3 whitespace-nowrap">
                                    {content.imageUrl ? (
                                      <div className="relative w-16 h-16 rounded overflow-hidden">
                                        <Image
                                          src={content.imageUrl}
                                          alt={content.title || 'Content'}
                                          fill
                                          className="object-cover"
                                        />
                                      </div>
                                    ) : (
                                      <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                                        <i className='bx bx-image text-gray-400 text-2xl'></i>
                                      </div>
                                    )}
                                  </td>
                                  <td className="px-4 py-3 whitespace-nowrap">
                                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                                      {content.section === 'area-commands' ? 'Area Commands' : 
                                       content.section === 'past-commanders' ? 'Past Commanders' :
                                       content.section.charAt(0).toUpperCase() + content.section.slice(1)}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3">
                                    <div className="text-sm font-medium text-gray-900">{content.title || content.key}</div>
                                    <div className="text-xs text-gray-500">{content.key}</div>
                                  </td>
                                  <td className="px-4 py-3 whitespace-nowrap">
                                    <span className="text-xs font-medium text-gray-600">{content.type}</span>
                                  </td>
                                  <td className="px-4 py-3 max-w-md">
                                    {content.type === 'json' && content.section === 'area-commands' ? (
                                      <div className="text-xs text-gray-700">
                                        {(() => {
                                          try {
                                            const data = JSON.parse(content.value);
                                            return <span className="font-semibold">{data.units?.length || 0} units</span>;
                                          } catch {
                                            return <span className="text-red-600">Invalid JSON</span>;
                                          }
                                        })()}
                                      </div>
                                    ) : content.type === 'profile' ? (
                                      <div className="text-xs text-gray-700">
                                        {(() => {
                                          const parts = content.value.split('||');
                                          return <span className="font-semibold text-blue-600">{parts[0]}</span>;
                                        })()}
                                      </div>
                                    ) : (
                                      <div className="text-xs text-gray-700 line-clamp-2">
                                        {content.value.substring(0, 80)}...
                                      </div>
                                    )}
                                  </td>
                                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">
                                    {content.order}
                                  </td>
                                  <td className="px-4 py-3 whitespace-nowrap">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                      content.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                    }`}>
                                      {content.isActive ? 'Active' : 'Inactive'}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3 whitespace-nowrap text-sm">
                                    <div className="flex gap-2">
                                      <button
                                        onClick={() => {
                                          setSelectedContent(content);
                                          setContentForm({
                                            section: content.section,
                                            key: content.key,
                                            type: content.type,
                                            title: content.title || '',
                                            value: content.value,
                                            imageUrl: content.imageUrl || '',
                                            metadata: content.metadata || '',
                                            order: content.order,
                                            isActive: content.isActive
                                          });
                                          setShowEditContentModal(true);
                                        }}
                                        className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-3 py-1.5 rounded font-semibold"
                                        title="Edit"
                                      >
                                        <i className='bx bx-edit'></i>
                                      </button>
                                      <button
                                        onClick={() => handleToggleContentStatus(content.id, content.isActive)}
                                        className={`px-3 py-1.5 rounded font-semibold ${
                                          content.isActive 
                                            ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' 
                                            : 'bg-green-100 text-green-700 hover:bg-green-200'
                                        }`}
                                        title={content.isActive ? 'Deactivate' : 'Activate'}
                                      >
                                        <i className={`bx ${content.isActive ? 'bx-hide' : 'bx-show'}`}></i>
                                      </button>
                                      <button
                                        onClick={() => handleDeleteContent(content.id)}
                                        className="bg-red-100 text-red-700 hover:bg-red-200 px-3 py-1.5 rounded font-semibold"
                                        title="Delete"
                                      >
                                        <i className='bx bx-trash'></i>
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
                </div>
              )}

              {/* Admins Tab - Super Admin Only */}
              {activeTab === "admins" && adminRole === 'SUPER_ADMIN' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-blue-900">Admin Management</h2>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setShowConvertMemberModal(true)}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
                      >
                        <i className='bx bx-transfer'></i>Convert Member
                      </button>
                      <button
                        onClick={() => setShowAddAdminModal(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
                      >
                        <i className='bx bx-plus'></i>Add Admin
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-lg border-2 border-gray-200">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                        <tr>
                          <th className="px-4 py-3 text-left">Name</th>
                          <th className="px-4 py-3 text-left">Email</th>
                          <th className="px-4 py-3 text-left">Role</th>
                          <th className="px-4 py-3 text-left">Status</th>
                          <th className="px-4 py-3 text-left">Joined</th>
                          <th className="px-4 py-3 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {admins.map((admin) => (
                          <tr key={admin.id} className="border-b border-gray-200 hover:bg-blue-50 transition-colors">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                  <i className='bx bx-user text-blue-600 text-xl'></i>
                                </div>
                                <span className="font-semibold text-gray-900">{admin.fullName}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-gray-700">{admin.email}</td>
                            <td className="px-4 py-3">
                              <select
                                value={admin.role}
                                onChange={(e) => handleChangeAdminRole(admin.id, e.target.value)}
                                disabled={admin.id === adminUser?.id}
                                className="px-3 py-1 rounded text-sm font-semibold border-2 border-gray-200 focus:border-blue-500 outline-none disabled:opacity-50"
                              >
                                <option value="ADMIN">ADMIN</option>
                                <option value="STATE_COMMANDER">STATE COMMANDER</option>
                                <option value="AREA_COMMANDER">AREA COMMANDER</option>
                                <option value="SUPER_ADMIN">SUPER ADMIN</option>
                              </select>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`px-3 py-1 rounded text-xs font-semibold ${
                                admin.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }`}>
                                {admin.status || 'ACTIVE'}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-gray-600 text-sm">
                              {new Date(admin.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex gap-2 justify-center">
                                <button
                                  onClick={() => handleEditAdmin(admin)}
                                  className="text-blue-600 hover:text-blue-800"
                                  title="Edit Admin"
                                >
                                  <i className='bx bx-edit text-xl'></i>
                                </button>
                                {admin.id !== adminUser?.id && (
                                  <button
                                    onClick={() => handleDeleteAdmin(admin.id)}
                                    disabled={deletingAdminId === admin.id}
                                    className={`text-red-600 hover:text-red-800 ${deletingAdminId === admin.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    title="Remove Admin Privileges"
                                  >
                                    {deletingAdminId === admin.id ? (
                                      <i className='bx bx-loader-alt bx-spin text-xl'></i>
                                    ) : (
                                      <i className='bx bx-user-minus text-xl'></i>
                                    )}
                                  </button>
                                )}
                                {admin.id === adminUser?.id && (
                                  <span className="text-xs text-gray-500 italic ml-2">You</span>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {admins.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      <i className='bx bx-user-x text-6xl mb-4'></i>
                      <p>No admins found. Add your first admin to get started.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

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
                  disabled={savingEdit}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {savingEdit ? (
                    <>
                      <i className='bx bx-loader-alt bx-spin mr-2'></i>
                      Saving...
                    </>
                  ) : (
                    'Save Changes'
                  )}
                </button>
                <button
                  onClick={() => setEditMemberModal(false)}
                  disabled={savingEdit}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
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
                {['PRIVATE', 'LANCE CORPRAL', 'CORPRAL', 'SERGENT', 'INSPECTOR', 'CHIEF INSPECTOR', 'ASSISTANT SUPRINTENDENT OF MOW 1', 'ASSISTANT SUPRINTENDENT OF MOW 2','DEPUTY SUPRINTENDENT','SUPRINTENDENT', 'CHIEF SUPRINTENDEN', 'ASSISTANT MOW COMMANDER', 'DEPUTY MOW COMMANDER', 'STATE COMMANDER', 'ASSISTANT NATIONAL COMMANDER', 'DEPUTY NATIONAL COMMANDER', 'NATIONAL COMMANDER'].map((rank) => (
                  <button
                    key={rank}
                    onClick={() => handleUpgradeMember(rank)}
                    disabled={upgradingRank}
                    className="w-full text-left px-4 py-3 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {upgradingRank ? (
                      <>
                        <i className='bx bx-loader-alt bx-spin mr-2'></i>
                        Upgrading...
                      </>
                    ) : (
                      rank.split('_').map((word: string) => word.charAt(0) + word.slice(1).toLowerCase()).join(' ')
                    )}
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
                  disabled={deletingMember}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {deletingMember ? (
                    <>
                      <i className='bx bx-loader-alt bx-spin mr-2'></i>
                      Deleting...
                    </>
                  ) : (
                    'Delete'
                  )}
                </button>
                <button
                  onClick={() => setDeleteMemberModal(false)}
                  disabled={deletingMember}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Report Modal */}
      {viewReportModal && selectedReport && reportDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Report Details</h2>
                <button onClick={() => { setViewReportModal(false); setReportDetails(null); setReportReplies([]); }} className="text-white hover:bg-blue-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              {/* Report Header */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{reportDetails.title}</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">Submitted By</p>
                    <p className="text-sm text-gray-900">{reportDetails.user?.fullName}</p>
                    <p className="text-xs text-gray-600">{reportDetails.user?.rank}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">Type</p>
                    <p className="text-sm text-gray-900">{reportDetails.reportType}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">Location</p>
                    <p className="text-sm text-gray-900">{reportDetails.location || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">Status</p>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold inline-block ${
                      reportDetails.status === 'PENDING' ? 'bg-orange-100 text-orange-800' :
                      reportDetails.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {reportDetails.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Report Description */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <i className='bx bx-file-blank'></i>
                    Report Description
                  </h4>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditReport(selectedReport)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2"
                    >
                      <i className='bx bx-edit'></i>
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteReport(reportDetails.id)}
                      disabled={deletingReportId === reportDetails.id}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {deletingReportId === reportDetails.id ? (
                        <>
                          <i className='bx bx-loader-alt bx-spin'></i>
                          Deleting...
                        </>
                      ) : (
                        <>
                          <i className='bx bx-trash'></i>
                          Delete
                        </>
                      )}
                    </button>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
                  <p className="text-gray-800 whitespace-pre-wrap">{reportDetails.description}</p>
                </div>
                {reportDetails.participants && (
                  <p className="text-sm text-gray-600 mt-2">
                    <strong>Participants:</strong> {reportDetails.participants}
                  </p>
                )}
                <p className="text-xs text-gray-500 mt-2">
                  Submitted on {new Date(reportDetails.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>

              {/* Replies Section */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className='bx bx-message-dots'></i>
                  Replies ({reportReplies.length})
                </h4>
                
                {reportReplies.length > 0 ? (
                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                    {reportReplies.map((reply: any) => (
                      <div key={reply.id} className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-bold text-gray-900">{reply.user?.fullName}</p>
                            <p className="text-xs text-gray-600">{reply.user?.rank} • {reply.user?.role}</p>
                          </div>
                          <span className="text-xs text-gray-500">
                            {new Date(reply.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        <p className="text-gray-800 text-sm">{reply.content}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 bg-gray-50 rounded-lg mb-4">
                    <i className='bx bx-message-x text-3xl text-gray-400 mb-2'></i>
                    <p className="text-gray-600 text-sm">No replies yet</p>
                  </div>
                )}

                {/* Reply Input */}
                <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Add Reply</label>
                  <textarea
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    placeholder="Type your reply here..."
                    rows={3}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 outline-none resize-none"
                  />
                  <button
                    onClick={handleSubmitReply}
                    disabled={submittingReply || !replyContent.trim()}
                    className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {submittingReply ? (
                      <>
                        <i className='bx bx-loader-alt bx-spin'></i>
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className='bx bx-send'></i>
                        Send Reply
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Report Modal */}
      {showEditReportModal && reportDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Edit Report</h2>
                <button onClick={() => setShowEditReportModal(false)} className="text-white hover:bg-blue-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={editReportForm.title}
                  onChange={(e) => setEditReportForm({ ...editReportForm, title: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Report Type</label>
                <select
                  value={editReportForm.reportType}
                  onChange={(e) => setEditReportForm({ ...editReportForm, reportType: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                >
                  <option value="MONTHLY">Monthly</option>
                  <option value="TRAINING">Training</option>
                  <option value="COMMUNITY">Community</option>
                  <option value="EVENT">Event</option>
                  <option value="INCIDENT">Incident</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={editReportForm.location}
                  onChange={(e) => setEditReportForm({ ...editReportForm, location: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <textarea
                  value={editReportForm.description}
                  onChange={(e) => setEditReportForm({ ...editReportForm, description: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none resize-none"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleUpdateReport}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
                >
                  Update Report
                </button>
                <button
                  onClick={() => setShowEditReportModal(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>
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
                    }}
                    step="0.01"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Amount to Settle (₦)</label>
                  <input
                    type="number"
                    value={(parseFloat(financialReportEditForm.monthlyDues || '0') - parseFloat(financialReportEditForm.amountPaid || '0')).toString()}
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
                    setEditingFinancialReport(true);
                    try {
                      const res = await fetch('/api/financial-reports', {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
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
                        const reportsRes = await fetch('/api/financial-reports', { headers: getAuthHeaders() });
                        setFinancialReports(await reportsRes.json());
                      }
                    } catch (error) {
                      showToast('Error updating financial report', 'error');
                    } finally {
                      setEditingFinancialReport(false);
                    }
                  }}
                  disabled={editingFinancialReport}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {editingFinancialReport ? (
                    <>
                      <i className='bx bx-loader-alt bx-spin mr-2'></i>
                      Saving...
                    </>
                  ) : (
                    'Save Changes'
                  )}
                </button>
                <button
                  onClick={() => setEditFinancialReportModal(false)}
                  disabled={editingFinancialReport}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Content Modal */}
      {showAddContentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Add {contentForm.section.charAt(0).toUpperCase() + contentForm.section.slice(1)} Content</h2>
                <button onClick={() => setShowAddContentModal(false)} className="text-white hover:bg-blue-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Key (Unique Identifier) *</label>
                <input
                  type="text"
                  value={contentForm.key}
                  onChange={(e) => setContentForm({...contentForm, key: e.target.value.toLowerCase().replace(/\s+/g, '_')})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="e.g., state_commander, hero_title"
                />
                <p className="text-xs text-gray-500 mt-1">Use lowercase with underscores (auto-formatted)</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={contentForm.title}
                  onChange={(e) => setContentForm({...contentForm, title: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="Display title"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Content Type *</label>
                <select
                  value={contentForm.type}
                  onChange={(e) => setContentForm({...contentForm, type: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                >
                  <option value="text">Text</option>
                  <option value="profile">Profile (with subtitle)</option>
                  <option value="html">HTML</option>
                  <option value="image">Image Only</option>
                  <option value="json">JSON Data</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Content Value *</label>
                <textarea
                  value={contentForm.value}
                  onChange={(e) => setContentForm({...contentForm, value: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  rows={6}
                  placeholder={
                    contentForm.type === 'profile' ? 'Position Title||Full description here' :
                    contentForm.section === 'area-commands' ? '{"units": ["Unit Name 1", "Unit Name 2"]}' :
                    contentForm.section === 'contact' ? 'Email, phone, or address' :
                    'Enter content here...'
                  }
                />
                <p className="text-xs text-gray-500 mt-1">
                  {contentForm.type === 'profile' && '📌 Format: Subtitle||Description (e.g., "State Commander||John has served for 10 years...")'}
                  {contentForm.type === 'html' && '📌 You can use HTML tags for rich formatting'}
                  {contentForm.type === 'json' && contentForm.section === 'area-commands' && '📌 Format: {"units": ["Unit 1", "Unit 2"]} - List all units under this area command'}
                  {contentForm.type === 'json' && contentForm.section !== 'area-commands' && '📌 Must be valid JSON format'}
                  {contentForm.type === 'text' && contentForm.section === 'contact' && '📌 Enter contact information (email, phone, address, etc.)'}
                  {contentForm.type === 'text' && contentForm.section === 'about' && '📌 Enter information about your organization'}
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Image</label>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const formData = new FormData();
                          formData.append('file', file);
                          try {
                            const res = await fetch('/api/upload', {
                              method: 'POST',
                              headers: getAuthHeaders(),
                              body: formData
                            });
                            const data = await res.json();
                            if (data.url) {
                              setContentForm({...contentForm, imageUrl: data.url});
                              showToast('Image uploaded successfully', 'success');
                            }
                          } catch (error) {
                            showToast('Error uploading image', 'error');
                          }
                        }
                      }}
                      className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div className="text-center text-gray-600 text-sm">OR</div>
                  <input
                    type="text"
                    value={contentForm.imageUrl}
                    onChange={(e) => setContentForm({...contentForm, imageUrl: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    placeholder="Enter image URL: /image/example.jpg"
                  />
                  {contentForm.imageUrl && (
                    <div className="relative w-full h-32 border-2 border-gray-200 rounded-lg overflow-hidden">
                      <Image
                        src={contentForm.imageUrl}
                        alt="Preview"
                        fill
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Display Order</label>
                <input
                  type="number"
                  value={contentForm.order}
                  onChange={(e) => setContentForm({...contentForm, order: parseInt(e.target.value) || 0})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  min="0"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={contentForm.isActive}
                  onChange={(e) => setContentForm({...contentForm, isActive: e.target.checked})}
                  className="w-4 h-4"
                />
                <label htmlFor="isActive" className="text-sm font-semibold text-gray-700">Active (visible on website)</label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddContentModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveContent}
                  disabled={savingContent || !contentForm.key || !contentForm.value}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {savingContent ? (
                    <>
                      <i className='bx bx-loader-alt bx-spin mr-2'></i>
                      Saving...
                    </>
                  ) : (
                    'Add Content'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Content Modal */}
      {showEditContentModal && selectedContent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Edit Content</h2>
                <button onClick={() => setShowEditContentModal(false)} className="text-white hover:bg-green-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Section</label>
                <input
                  type="text"
                  value={contentForm.section}
                  disabled
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg bg-gray-100 text-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Key</label>
                <input
                  type="text"
                  value={contentForm.key}
                  disabled
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg bg-gray-100 text-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={contentForm.title}
                  onChange={(e) => setContentForm({...contentForm, title: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                  placeholder="Display title"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Content Value *</label>
                <textarea
                  value={contentForm.value}
                  onChange={(e) => setContentForm({...contentForm, value: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                  rows={6}
                  placeholder={
                    contentForm.type === 'profile' ? 'Position Title||Full description here' :
                    contentForm.section === 'area-commands' ? '{"units": ["Unit Name 1", "Unit Name 2"]}' :
                    contentForm.section === 'contact' ? 'Email, phone, or address' :
                    'Enter content here...'
                  }
                />
                <p className="text-xs text-gray-500 mt-1">
                  {contentForm.type === 'profile' && '📌 Format: Subtitle||Description (e.g., "State Commander||John has served for 10 years...")'}
                  {contentForm.type === 'html' && '📌 You can use HTML tags for rich formatting'}
                  {contentForm.type === 'json' && contentForm.section === 'area-commands' && '📌 Format: {"units": ["Unit 1", "Unit 2"]} - List all units under this area command'}
                  {contentForm.type === 'json' && contentForm.section !== 'area-commands' && '📌 Must be valid JSON format'}
                  {contentForm.type === 'text' && contentForm.section === 'contact' && '📌 Enter contact information (email, phone, address, etc.)'}
                  {contentForm.type === 'text' && contentForm.section === 'about' && '📌 Enter information about your organization'}
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Image</label>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const formData = new FormData();
                          formData.append('file', file);
                          try {
                            const res = await fetch('/api/upload', {
                              method: 'POST',
                              headers: getAuthHeaders(),
                              body: formData
                            });
                            const data = await res.json();
                            if (data.url) {
                              setContentForm({...contentForm, imageUrl: data.url});
                              showToast('Image uploaded successfully', 'success');
                            }
                          } catch (error) {
                            showToast('Error uploading image', 'error');
                          }
                        }
                      }}
                      className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                    />
                  </div>
                  <div className="text-center text-gray-600 text-sm">OR</div>
                  <input
                    type="text"
                    value={contentForm.imageUrl}
                    onChange={(e) => setContentForm({...contentForm, imageUrl: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                    placeholder="Enter image URL: /image/example.jpg"
                  />
                  {contentForm.imageUrl && (
                    <div className="relative w-full h-32 border-2 border-gray-200 rounded-lg overflow-hidden">
                      <Image
                        src={contentForm.imageUrl}
                        alt="Preview"
                        fill
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Display Order</label>
                <input
                  type="number"
                  value={contentForm.order}
                  onChange={(e) => setContentForm({...contentForm, order: parseInt(e.target.value) || 0})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                  min="0"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="editIsActive"
                  checked={contentForm.isActive}
                  onChange={(e) => setContentForm({...contentForm, isActive: e.target.checked})}
                  className="w-4 h-4"
                />
                <label htmlFor="editIsActive" className="text-sm font-semibold text-gray-700">Active (visible on website)</label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowEditContentModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveContent}
                  disabled={savingContent || !contentForm.value}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {savingContent ? (
                    <>
                      <i className='bx bx-loader-alt bx-spin mr-2'></i>
                      Updating...
                    </>
                  ) : (
                    'Update Content'
                  )}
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
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Event Scope *</label>
                  <select
                    value={eventForm.scope}
                    onChange={(e) => setEventForm({...eventForm, scope: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
                    <option value="STATE">State Level</option>
                    <option value="AREA">Area Command</option>
                    <option value="UNIT">Unit Command</option>
                  </select>
                </div>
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
                      // Try to get user from either adminUser or user in localStorage
                      const adminUser = JSON.parse(localStorage.getItem('adminUser') || '{}');
                      const regularUser = JSON.parse(localStorage.getItem('user') || '{}');
                      const user = adminUser.fullName ? adminUser : regularUser;
                      
                      const eventData = {
                        ...eventForm,
                        createdBy: user.fullName || 'Admin'
                      };
                      
                      console.log('Creating event with data:', eventData);
                      console.log('User found:', user);
                      
                      const res = await fetch('/api/events', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                        body: JSON.stringify(eventData)
                      });
                      
                      let result;
                      try {
                        result = await res.json();
                      } catch (e) {
                        console.error('Failed to parse response:', e);
                        result = { error: 'Invalid server response' };
                      }
                      
                      console.log('API response:', result);
                      console.log('Response status:', res.status);
                      
                      if (res.ok) {
                        showToast('Event created successfully', 'success');
                        setShowAddEventModal(false);
                        // Reset form
                        setEventForm({
                          title: '',
                          description: '',
                          location: '',
                          eventDate: '',
                          eventTime: '',
                          eventType: 'MEETING',
                          scope: 'STATE',
                          areaCommand: '',
                          imageUrl: '',
                          carouselImages: []
                        });
                        // Refresh events list
                        const eventsRes = await fetch('/api/events', { headers: getAuthHeaders() });
                        const eventsData = await eventsRes.json();
                        if (eventsData.events && Array.isArray(eventsData.events)) {
                          setEvents(eventsData.events);
                        } else if (Array.isArray(eventsData)) {
                          setEvents(eventsData);
                        }
                      } else {
                        console.error('Failed to create event:', result);
                        showToast(result.error || 'Failed to create event', 'error');
                      }
                    } catch (error) {
                      console.error('Error creating event:', error);
                      showToast(`Error creating event: ${error}`, 'error');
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
                        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                        body: JSON.stringify({
                          id: selectedEvent.id,
                          ...eventForm
                        })
                      });
                      
                      const result = await res.json();
                      
                      if (res.ok) {
                        showToast('Event updated successfully', 'success');
                        setShowEditEventModal(false);
                        // Refresh events list
                        const eventsRes = await fetch('/api/events', { headers: getAuthHeaders() });
                        const eventsData = await eventsRes.json();
                        if (eventsData.events && Array.isArray(eventsData.events)) {
                          setEvents(eventsData.events);
                        } else if (Array.isArray(eventsData)) {
                          setEvents(eventsData);
                        }
                      } else {
                        showToast(result.error || 'Failed to update event', 'error');
                      }
                    } catch (error) {
                      console.error('Error updating event:', error);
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
                    <option value="Area Command Dues">Area Command Dues</option>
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
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
                <textarea
                  value={financeForm.description}
                  onChange={(e) => setFinanceForm({...financeForm, description: e.target.value})}
                  rows={2}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none resize-none"
                  placeholder="Transaction description (required)"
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
                    console.log('Finance form state:', financeForm);
                    
                    // Trim and validate
                    const trimmedType = financeForm.type?.trim();
                    const trimmedCategory = financeForm.category?.trim();
                    const trimmedAmount = financeForm.amount?.toString().trim();
                    const trimmedDescription = financeForm.description?.trim();
                    
                    if (!trimmedType || !trimmedCategory || !trimmedAmount || !trimmedDescription) {
                      const missing = [];
                      if (!trimmedType) missing.push('Type');
                      if (!trimmedCategory) missing.push('Category');
                      if (!trimmedAmount) missing.push('Amount');
                      if (!trimmedDescription) missing.push('Description');
                      
                      console.error('Validation failed. Missing:', missing);
                      showToast(`Please fill in all required fields: ${missing.join(', ')}`, 'error');
                      return;
                    }
                    
                    const amountValue = parseFloat(trimmedAmount);
                    if (isNaN(amountValue) || amountValue <= 0) {
                      console.error('Invalid amount:', trimmedAmount, 'parsed:', amountValue);
                      showToast('Please enter a valid amount greater than 0', 'error');
                      return;
                    }
                    
                    try {
                      const adminUserData = JSON.parse(localStorage.getItem('adminUser') || '{}');
                      if (!adminUserData.fullName && !adminUserData.email) {
                        showToast('User session expired. Please login again.', 'error');
                        return;
                      }
                      
                      const financeData = {
                        type: trimmedType,
                        category: trimmedCategory,
                        amount: amountValue,
                        description: trimmedDescription,
                        recordedBy: adminUserData.fullName || adminUserData.email || 'Admin',
                        // Convert empty strings to null for optional fields
                        payerName: financeForm.payerName?.trim() || null,
                        areaCommand: financeForm.areaCommand?.trim() || null,
                        unitCommand: financeForm.unitCommand?.trim() || null,
                        paymentMethod: financeForm.paymentMethod?.trim() || null,
                        referenceNumber: financeForm.referenceNumber?.trim() || null
                      };
                      
                      console.log('Submitting finance data:', financeData);
                      
                      const res = await fetch('/api/finance', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                        body: JSON.stringify(financeData)
                      });
                      
                      console.log('Finance API response status:', res.status);
                      
                      if (res.ok) {
                        const responseData = await res.json();
                        console.log('Finance record created:', responseData);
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
                        const financeRes = await fetch('/api/finance', { headers: getAuthHeaders() });
                        setFinanceRecords(await financeRes.json());
                      } else {
                        const errorData = await res.json();
                        console.error('Finance API error response:', errorData);
                        showToast(errorData.error || 'Failed to create finance record', 'error');
                      }
                    } catch (error) {
                      console.error('Exception creating finance record:', error);
                      showToast('Network error: Unable to create finance record. Please check your connection.', 'error');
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
                      const user = JSON.parse(localStorage.getItem('adminUser') || '{}');
                      const selectedMemberForDiscipline = members.find(m => m.id === disciplinaryForm.userId);

                      // Create disciplinary action
                      const res = await fetch('/api/disciplinary', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                        body: JSON.stringify({
                          userId: disciplinaryForm.userId,
                          actionType: disciplinaryForm.actionType,
                          offense: disciplinaryForm.offense,
                          description: disciplinaryForm.description,
                          startDate: disciplinaryForm.startDate,
                          endDate: disciplinaryForm.endDate || null,
                          issuedBy: user.fullName || user.email || 'Admin',
                          approvedBy: null,
                          remarks: ''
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
                          headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                          body: JSON.stringify({
                            senderId: user.id,
                            title: messageSubject,
                            content: messageContent,
                            recipients: [disciplinaryForm.userId],
                            type: 'ALERT',
                            priority: 'HIGH'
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
                        const disciplinaryRes = await fetch('/api/disciplinary', { headers: getAuthHeaders() });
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

      {/* Add Admin Modal */}
      {showAddAdminModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Add New Admin</h2>
                <button 
                  onClick={() => setShowAddAdminModal(false)} 
                  className="text-white hover:bg-blue-800 p-2 rounded"
                >
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={addAdminForm.fullName}
                  onChange={(e) => setAddAdminForm({...addAdminForm, fullName: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  value={addAdminForm.email}
                  onChange={(e) => setAddAdminForm({...addAdminForm, email: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="admin@mow.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                <select
                  value={addAdminForm.role}
                  onChange={(e) => setAddAdminForm({...addAdminForm, role: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                >
                  <option value="ADMIN">Admin</option>
                  <option value="STATE_COMMANDER">State Commander</option>
                  <option value="AREA_COMMANDER">Area Commander</option>
                  <option value="SUPER_ADMIN">Super Admin</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Temporary Password</label>
                <input
                  type="password"
                  value={addAdminForm.tempPassword}
                  onChange={(e) => setAddAdminForm({...addAdminForm, tempPassword: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="Enter temporary password (min 6 characters)"
                />
                <p className="text-xs text-gray-500 mt-1">
                  <i className='bx bx-info-circle mr-1'></i>
                  Admin should change this password after first login
                </p>
              </div>

              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800 font-medium mb-2">
                  <i className='bx bx-shield-quarter mr-1'></i>
                  Admin Privileges:
                </p>
                <ul className="text-xs text-blue-700 space-y-1">
                  <li>• <strong>Admin:</strong> Can manage members, reports, finance, and messages</li>
                  <li>• <strong>Super Admin:</strong> Full access including admin management</li>
                </ul>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddAdminModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddAdmin}
                  disabled={savingAdmin}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
                >
                  {savingAdmin ? (
                    <>
                      <i className='bx bx-loader-alt bx-spin mr-2'></i>
                      Adding...
                    </>
                  ) : (
                    'Add Admin'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Convert Member to Admin Modal */}
      {showConvertMemberModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col">
            <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Convert Member to Admin</h2>
                <button 
                  onClick={() => {
                    setShowConvertMemberModal(false);
                    setMemberSearchTerm('');
                    setSelectedMemberId('');
                  }} 
                  className="text-white hover:bg-green-800 p-2 rounded"
                >
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Search Members</label>
                <div className="relative">
                  <input
                    type="text"
                    value={memberSearchTerm}
                    onChange={(e) => setMemberSearchTerm(e.target.value)}
                    placeholder="Search by name, email, or membership ID..."
                    className="w-full px-4 py-2 pl-10 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                  />
                  <i className='bx bx-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400'></i>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Member</label>
                <div className="border-2 border-gray-200 rounded-lg max-h-64 overflow-y-auto">
                  {availableMembers
                    .filter(member => 
                      memberSearchTerm === '' || 
                      member.fullName.toLowerCase().includes(memberSearchTerm.toLowerCase()) ||
                      member.email.toLowerCase().includes(memberSearchTerm.toLowerCase()) ||
                      (member.id && member.id.toLowerCase().includes(memberSearchTerm.toLowerCase()))
                    )
                    .map((member) => (
                      <div
                        key={member.id}
                        onClick={() => setSelectedMemberId(member.id)}
                        className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-green-50 transition-colors ${
                          selectedMemberId === member.id ? 'bg-green-100 border-l-4 border-l-green-600' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                            selectedMemberId === member.id ? 'bg-green-600' : 'bg-gray-400'
                          }`}>
                            {member.fullName.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-gray-800">{member.fullName}</div>
                            <div className="text-sm text-gray-600">{member.email}</div>
                            <div className="text-xs text-gray-500 mt-1">
                              {member.rankDisplay} • {member.areaCommand} • {member.unitCommand}
                            </div>
                          </div>
                          {selectedMemberId === member.id && (
                            <i className='bx bx-check-circle text-2xl text-green-600'></i>
                          )}
                        </div>
                      </div>
                    ))}
                  {availableMembers.filter(member => 
                    memberSearchTerm === '' || 
                    member.fullName.toLowerCase().includes(memberSearchTerm.toLowerCase()) ||
                    member.email.toLowerCase().includes(memberSearchTerm.toLowerCase()) ||
                    (member.id && member.id.toLowerCase().includes(memberSearchTerm.toLowerCase()))
                  ).length === 0 && (
                    <div className="p-8 text-center text-gray-500">
                      <i className='bx bx-search-alt text-5xl mb-2'></i>
                      <p>No members found matching "{memberSearchTerm}"</p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Admin Role</label>
                <select
                  value={convertRole}
                  onChange={(e) => setConvertRole(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                >
                  <option value="ADMIN">Admin</option>
                  <option value="STATE_COMMANDER">State Commander</option>
                  <option value="AREA_COMMANDER">Area Commander</option>
                  <option value="SUPER_ADMIN">Super Admin</option>
                </select>
              </div>

              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                <p className="text-sm text-green-800 font-medium mb-2">
                  <i className='bx bx-info-circle mr-1'></i>
                  What happens when you convert?
                </p>
                <ul className="text-xs text-green-700 space-y-1">
                  <li>• Member's role will be changed to {convertRole}</li>
                  <li>• They will gain admin access immediately</li>
                  <li>• They can login at /admin/login</li>
                  <li>• No password change needed</li>
                </ul>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowConvertMemberModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConvertMemberToAdmin}
                  disabled={convertingMember || !selectedMemberId}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
                >
                  {convertingMember ? (
                    <>
                      <i className='bx bx-loader-alt bx-spin mr-2'></i>
                      Converting...
                    </>
                  ) : (
                    'Convert to Admin'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Admin Modal */}
      {showEditAdminModal && selectedAdmin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Edit Admin</h2>
                <button 
                  onClick={() => setShowEditAdminModal(false)} 
                  className="text-white hover:bg-blue-800 p-2 rounded"
                >
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={editAdminForm.fullName}
                  onChange={(e) => setEditAdminForm({...editAdminForm, fullName: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  value={editAdminForm.email}
                  onChange={(e) => setEditAdminForm({...editAdminForm, email: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="admin@mow.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                <select
                  value={editAdminForm.role}
                  onChange={(e) => setEditAdminForm({...editAdminForm, role: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  disabled={selectedAdmin.id === adminUser?.id}
                >
                  <option value="ADMIN">Admin</option>
                  <option value="STATE_COMMANDER">State Commander</option>
                  <option value="AREA_COMMANDER">Area Commander</option>
                  <option value="SUPER_ADMIN">Super Admin</option>
                </select>
                {selectedAdmin.id === adminUser?.id && (
                  <p className="text-xs text-gray-500 mt-1">
                    <i className='bx bx-info-circle mr-1'></i>
                    You cannot change your own role
                  </p>
                )}
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowEditAdminModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEditAdmin}
                  disabled={savingAdmin}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
                >
                  {savingAdmin ? (
                    <>
                      <i className='bx bx-loader-alt bx-spin mr-2'></i>
                      Saving...
                    </>
                  ) : (
                    'Save Changes'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Disciplinary Action Modal */}
      {showEditDisciplinaryModal && selectedDisciplinaryAction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-orange-600 to-orange-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Edit Disciplinary Action</h2>
                <button onClick={() => setShowEditDisciplinaryModal(false)} className="text-white hover:bg-orange-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Action Type *</label>
                <select
                  value={editDisciplinaryForm.actionType}
                  onChange={(e) => setEditDisciplinaryForm({...editDisciplinaryForm, actionType: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-orange-500 outline-none"
                >
                  <option value="QUERY">Query</option>
                  <option value="WARNING">Warning</option>
                  <option value="SUSPENSION">Suspension</option>
                  <option value="PUNISHMENT">Punishment</option>
                  <option value="DISMISSAL">Dismissal</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Offense *</label>
                <input
                  type="text"
                  value={editDisciplinaryForm.offense}
                  onChange={(e) => setEditDisciplinaryForm({...editDisciplinaryForm, offense: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-orange-500 outline-none"
                  placeholder="Enter offense"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <textarea
                  value={editDisciplinaryForm.description}
                  onChange={(e) => setEditDisciplinaryForm({...editDisciplinaryForm, description: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-orange-500 outline-none"
                  rows={3}
                  placeholder="Detailed description of the offense"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Start Date *</label>
                  <input
                    type="date"
                    value={editDisciplinaryForm.startDate}
                    onChange={(e) => setEditDisciplinaryForm({...editDisciplinaryForm, startDate: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-orange-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">End Date (Optional)</label>
                  <input
                    type="date"
                    value={editDisciplinaryForm.endDate}
                    onChange={(e) => setEditDisciplinaryForm({...editDisciplinaryForm, endDate: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-orange-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Issued By</label>
                  <input
                    type="text"
                    value={editDisciplinaryForm.issuedBy}
                    onChange={(e) => setEditDisciplinaryForm({...editDisciplinaryForm, issuedBy: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-orange-500 outline-none"
                    placeholder="Name of issuing authority"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Approved By</label>
                  <input
                    type="text"
                    value={editDisciplinaryForm.approvedBy}
                    onChange={(e) => setEditDisciplinaryForm({...editDisciplinaryForm, approvedBy: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-orange-500 outline-none"
                    placeholder="Name of approving authority"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Remarks</label>
                <textarea
                  value={editDisciplinaryForm.remarks}
                  onChange={(e) => setEditDisciplinaryForm({...editDisciplinaryForm, remarks: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-orange-500 outline-none"
                  rows={2}
                  placeholder="Additional remarks or notes"
                ></textarea>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={async () => {
                    if (!editDisciplinaryForm.actionType || !editDisciplinaryForm.offense || !editDisciplinaryForm.startDate) {
                      showToast('Please fill in all required fields', 'error');
                      return;
                    }
                    try {
                      const updateData: any = {
                        id: selectedDisciplinaryAction.id,
                        actionType: editDisciplinaryForm.actionType,
                        offense: editDisciplinaryForm.offense,
                        description: editDisciplinaryForm.description,
                        startDate: editDisciplinaryForm.startDate,
                        endDate: editDisciplinaryForm.endDate || null,
                        issuedBy: editDisciplinaryForm.issuedBy,
                        approvedBy: editDisciplinaryForm.approvedBy,
                        remarks: editDisciplinaryForm.remarks
                      };

                      const res = await fetch('/api/disciplinary', {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                        body: JSON.stringify(updateData)
                      });

                      if (res.ok) {
                        showToast('Disciplinary action updated successfully', 'success');
                        setShowEditDisciplinaryModal(false);
                        const disciplinaryRes = await fetch('/api/disciplinary', { headers: getAuthHeaders() });
                        setDisciplinaryActions(await disciplinaryRes.json());
                      } else {
                        showToast('Error updating disciplinary action', 'error');
                      }
                    } catch (error) {
                      showToast('Error updating disciplinary action', 'error');
                    }
                  }}
                  className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition-all"
                >
                  Update Action
                </button>
                <button
                  onClick={() => setShowEditDisciplinaryModal(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Attendance Record Modal */}
      {showEditAttendanceModal && selectedAttendanceRecord && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Edit Attendance Record</h2>
                <button onClick={() => setShowEditAttendanceModal(false)} className="text-white hover:bg-blue-800 p-2 rounded">
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
                <p className="text-sm text-gray-600">Editing attendance for:</p>
                <p className="text-lg font-bold text-gray-900">{selectedAttendanceRecord.memberName}</p>
                <p className="text-sm text-gray-600">{selectedAttendanceRecord.user?.membershipId}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Attendance Status *</label>
                <select
                  value={editAttendanceForm.status}
                  onChange={(e) => setEditAttendanceForm({...editAttendanceForm, status: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                >
                  <option value="PRESENT">Present</option>
                  <option value="ABSENT">Absent</option>
                  <option value="LATE">Late</option>
                  <option value="EXCUSED">Excused</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Meeting Type *</label>
                <select
                  value={editAttendanceForm.meetingType}
                  onChange={(e) => setEditAttendanceForm({...editAttendanceForm, meetingType: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                >
                  <option value="GENERAL">General Meeting</option>
                  <option value="UNIT">Unit Meeting</option>
                  <option value="AREA">Area Meeting</option>
                  <option value="EXECUTIVE">Executive Meeting</option>
                  <option value="TRAINING">Training</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Meeting Date *</label>
                <input
                  type="date"
                  value={editAttendanceForm.meetingDate}
                  onChange={(e) => setEditAttendanceForm({...editAttendanceForm, meetingDate: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Remarks</label>
                <textarea
                  value={editAttendanceForm.remarks}
                  onChange={(e) => setEditAttendanceForm({...editAttendanceForm, remarks: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  rows={3}
                  placeholder="Additional notes or comments"
                ></textarea>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={async () => {
                    if (!editAttendanceForm.status || !editAttendanceForm.meetingType || !editAttendanceForm.meetingDate) {
                      showToast('Please fill in all required fields', 'error');
                      return;
                    }
                    try {
                      const updateData = {
                        id: selectedAttendanceRecord.id,
                        status: editAttendanceForm.status,
                        meetingType: editAttendanceForm.meetingType,
                        meetingDate: editAttendanceForm.meetingDate,
                        remarks: editAttendanceForm.remarks
                      };

                      const res = await fetch('/api/attendance-records', {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                        body: JSON.stringify(updateData)
                      });

                      if (res.ok) {
                        showToast('Attendance record updated successfully', 'success');
                        setShowEditAttendanceModal(false);
                        const attendanceRes = await fetch('/api/attendance-records', { headers: getAuthHeaders() });
                        setAttendanceRecords(await attendanceRes.json());
                      } else {
                        showToast('Error updating attendance record', 'error');
                      }
                    } catch (error) {
                      showToast('Error updating attendance record', 'error');
                    }
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all"
                >
                  Update Record
                </button>
                <button
                  onClick={() => setShowEditAttendanceModal(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Message Modal */}
      {showEditMessageModal && selectedMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Edit Message</h2>
                <button 
                  onClick={() => setShowEditMessageModal(false)} 
                  className="text-white hover:bg-blue-800 p-2 rounded"
                >
                  <i className='bx bx-x text-3xl'></i>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={editMessageForm.title}
                  onChange={(e) => setEditMessageForm({...editMessageForm, title: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  placeholder="Message title (optional)"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Content *</label>
                <textarea
                  value={editMessageForm.content}
                  onChange={(e) => setEditMessageForm({...editMessageForm, content: e.target.value})}
                  rows={6}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none resize-none"
                  placeholder="Enter your message here..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Type</label>
                  <select
                    value={editMessageForm.type}
                    onChange={(e) => setEditMessageForm({...editMessageForm, type: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
                    <option value="GENERAL">General</option>
                    <option value="ANNOUNCEMENT">Announcement</option>
                    <option value="ALERT">Alert</option>
                    <option value="REMINDER">Reminder</option>
                    <option value="DISCIPLINARY">Disciplinary</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Priority</label>
                  <select
                    value={editMessageForm.priority}
                    onChange={(e) => setEditMessageForm({...editMessageForm, priority: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                  >
                    <option value="NORMAL">Normal</option>
                    <option value="HIGH">High</option>
                    <option value="URGENT">Urgent</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={async () => {
                    if (!editMessageForm.content) {
                      showToast('Content is required', 'error');
                      return;
                    }
                    try {
                      const res = await fetch('/api/messages', {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                        body: JSON.stringify({
                          id: selectedMessage.id,
                          title: editMessageForm.title,
                          content: editMessageForm.content,
                          type: editMessageForm.type,
                          priority: editMessageForm.priority
                        })
                      });
                      if (res.ok) {
                        showToast('Message updated successfully', 'success');
                        setShowEditMessageModal(false);
                        const user = JSON.parse(localStorage.getItem('adminUser') || '{}');
                        const messagesRes = await fetch(`/api/messages?userId=${user.id}`, { headers: getAuthHeaders() });
                        const data = await messagesRes.json();
                        setMessages(data.messages || []);
                      } else {
                        showToast('Error updating message', 'error');
                      }
                    } catch (error) {
                      showToast('Error updating message', 'error');
                    }
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all"
                >
                  Update Message
                </button>
                <button
                  onClick={() => setShowEditMessageModal(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${
          toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white flex items-center gap-2`}>
          <i className={`bx ${toast.type === 'success' ? 'bx-check-circle' : 'bx-error-circle'} text-xl`}></i>
          {toast.message}
        </div>
      )}
    </div>
  );
}
