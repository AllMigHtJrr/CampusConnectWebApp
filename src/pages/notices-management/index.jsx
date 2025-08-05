import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import NotificationToast, { useNotificationToast } from '../../components/ui/NotificationToast';

// Import components
import NoticeCard from './components/NoticeCard';
import NoticeFilters from './components/NoticeFilters';
import CreateNoticeModal from './components/CreateNoticeModal';
import SearchBar from './components/SearchBar';
import QuickFilters from './components/QuickFilters';
import NoticeDetailModal from './components/NoticeDetailModal';

const NoticesManagement = () => {
  const navigate = useNavigate();
  const { notifications, addNotification, removeNotification } = useNotificationToast();

  // State management
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [editingNotice, setEditingNotice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickFilters, setQuickFilters] = useState([]);
  const [filters, setFilters] = useState({
    categories: [],
    dateRange: { start: '', end: '' },
    departments: [],
    hasAttachments: false
  });

  // Mock user data
  const [user] = useState({
    name: 'Alex Johnson',
    avatar: null,
    role: 'student' // Change to 'student' to test student view
  });

  // Mock notifications
  const [userNotifications] = useState({
    notices: 3,
    messages: 1,
    groups: 0
  });

  // Mock notices data
  const [notices, setNotices] = useState([
    {
      id: "1",
      title: "Mid-Semester Examination Schedule Released",
      content: `The mid-semester examination schedule for all departments has been finalized and is now available for download.\n\nKey Details:\n• Examinations will commence from March 15, 2024\n• Duration: 2 hours per subject\n• Reporting time: 30 minutes before exam\n• Students must carry valid ID cards\n• Mobile phones are strictly prohibited\n\nPlease check the detailed schedule attached and plan your preparation accordingly. Any queries regarding the schedule should be directed to the respective department offices.`,
      category: "Academics",
      author: "Dr. Sarah Johnson",
      department: "All Departments",
      createdAt: "2024-03-01T10:30:00Z",
      updatedAt: "2024-03-01T10:30:00Z",
      isPinned: true,
      isUrgent: false,
      views: 245,
      attachments: [
        {
          name: "Mid_Sem_Schedule_2024.pdf",
          size: "2.4 MB",
          type: "application/pdf"
        }
      ]
    },
    {
      id: "2",
      title: "Library Extended Hours During Exam Period",
      content: `The Central Library will extend its operating hours during the examination period to support student preparation.\n\nExtended Hours:\n• Monday to Friday: 7:00 AM - 11:00 PM\n• Saturday: 8:00 AM - 10:00 PM\n• Sunday: 9:00 AM - 9:00 PM\n\nAdditional Services:\n• 24/7 reading room access for final year students\n• Extended computer lab hours\n• Group study rooms available on booking\n• Printing and scanning services till 10:30 PM\n\nStudents are requested to maintain silence and follow library guidelines.`,
      category: "General",
      author: "Library Administration",
      department: "Administration",
      createdAt: "2024-02-28T14:15:00Z",
      isPinned: false,
      isUrgent: false,
      views: 189,
      attachments: []
    },
    {
      id: "3",
      title: "Campus Network Maintenance - Service Interruption",
      content: `Scheduled network maintenance will cause temporary internet service interruption across the campus.\n\nMaintenance Details:\n• Date: March 10, 2024\n• Time: 2:00 AM - 6:00 AM\n• Affected Areas: All academic buildings, hostels, and administrative offices\n• Duration: Approximately 4 hours\n\nServices Affected:\n• Internet connectivity\n• Campus WiFi\n• Online learning platforms\n• Email services\n• Digital library access\n\nWe apologize for any inconvenience caused. Emergency contact: IT Helpdesk - 1234`,
      category: "Alerts",
      author: "IT Department",
      department: "Administration",
      createdAt: "2024-02-27T16:45:00Z",
      isPinned: false,
      isUrgent: true,
      views: 312,
      attachments: []
    },
    {
      id: "4",
      title: "Annual Cultural Fest 'Technovanza 2024' - Call for Participation",
      content: `Get ready for the most awaited event of the year! Technovanza 2024 is here with exciting competitions, workshops, and performances.\n\nEvent Highlights:\n• Technical competitions and hackathons\n• Cultural performances and talent shows\n• Industry expert workshops\n• Startup showcase and networking\n• Food festival and entertainment\n\nRegistration Details:\n• Online registration opens: March 5, 2024\n• Early bird discount: 20% off till March 12\n• Team registrations welcome\n• Multiple category participation allowed\n\nPrizes worth ₹5 lakhs to be won! Don't miss this opportunity to showcase your talents and network with industry professionals.`,
      category: "Events",
      author: "Cultural Committee",
      department: "Student Affairs",
      createdAt: "2024-02-26T11:20:00Z",
      isPinned: true,
      isUrgent: false,
      views: 428,
      attachments: [
        {
          name: "Technovanza_2024_Brochure.pdf",
          size: "5.2 MB",
          type: "application/pdf"
        },
        {
          name: "Registration_Form.docx",
          size: "1.1 MB",
          type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        }
      ]
    },
    {
      id: "5",
      title: "Scholarship Application Deadline Extended",
      content: `The deadline for merit-based scholarship applications has been extended due to high demand and technical issues with the online portal.\n\nRevised Timeline:\n• Original deadline: March 1, 2024\n• Extended deadline: March 15, 2024\n• Portal maintenance: March 2-3, 2024\n\nEligible Students:\n• CGPA above 8.5\n• Family income below ₹5 lakhs per annum\n• No pending academic dues\n• Active participation in extracurricular activities\n\nRequired Documents:\n• Academic transcripts\n• Income certificate\n• Bank account details\n• Recommendation letters\n\nFor assistance, contact the Financial Aid Office during working hours.`,
      category: "Academics",
      author: "Financial Aid Office",
      department: "Administration",
      createdAt: "2024-02-25T09:30:00Z",
      isPinned: false,
      isUrgent: false,
      views: 156,
      attachments: [
        {
          name: "Scholarship_Guidelines.pdf",
          size: "1.8 MB",
          type: "application/pdf"
        }
      ]
    },
    {
      id: "6",
      title: "Guest Lecture: 'Future of Artificial Intelligence in Healthcare'",
      content: `Join us for an enlightening guest lecture by renowned AI researcher Dr. Priya Sharma on the transformative role of AI in healthcare.\n\nLecture Details:\n• Speaker: Dr. Priya Sharma, Senior Research Scientist, Google Health\n• Topic: Future of Artificial Intelligence in Healthcare\n• Date: March 20, 2024\n• Time: 3:00 PM - 4:30 PM\n• Venue: Main Auditorium\n• Mode: Hybrid (In-person + Online)\n\nTopics Covered:\n• AI in medical diagnosis and treatment\n• Machine learning for drug discovery\n• Ethical considerations in healthcare AI\n• Career opportunities in health-tech\n• Q&A session with the expert\n\nOpen to all students and faculty. Registration required for online attendance.`,
      category: "Events",
      author: "Computer Science Department",
      department: "Computer Science",
      createdAt: "2024-02-24T13:45:00Z",
      isPinned: false,
      isUrgent: false,
      views: 203,
      attachments: []
    }
  ]);

  // Filter and search logic
  const getFilteredNotices = () => {
    let filtered = [...notices];

    // Search query filter
    if (searchQuery?.trim()) {
      const query = searchQuery?.toLowerCase();
      filtered = filtered?.filter(notice =>
        notice?.title?.toLowerCase()?.includes(query) ||
        notice?.content?.toLowerCase()?.includes(query) ||
        notice?.author?.toLowerCase()?.includes(query)
      );
    }

    // Quick filters
    if (quickFilters?.includes('urgent')) {
      filtered = filtered?.filter(notice => notice?.isUrgent);
    }
    if (quickFilters?.includes('pinned')) {
      filtered = filtered?.filter(notice => notice?.isPinned);
    }
    if (quickFilters?.includes('today')) {
      const today = new Date()?.toDateString();
      filtered = filtered?.filter(notice => 
        new Date(notice.createdAt)?.toDateString() === today
      );
    }
    if (quickFilters?.includes('this-week')) {
      const weekAgo = new Date();
      weekAgo?.setDate(weekAgo?.getDate() - 7);
      filtered = filtered?.filter(notice => 
        new Date(notice.createdAt) >= weekAgo
      );
    }

    // Category filters
    if (filters?.categories?.length > 0) {
      filtered = filtered?.filter(notice =>
        filters?.categories?.includes(notice?.category?.toLowerCase())
      );
    }

    // Department filters
    if (filters?.departments?.length > 0) {
      filtered = filtered?.filter(notice =>
        filters?.departments?.some(dept => 
          notice?.department?.toLowerCase()?.includes(dept) ||
          dept === 'all'
        )
      );
    }

    // Date range filter
    if (filters?.dateRange?.start) {
      filtered = filtered?.filter(notice =>
        new Date(notice.createdAt) >= new Date(filters.dateRange.start)
      );
    }
    if (filters?.dateRange?.end) {
      filtered = filtered?.filter(notice =>
        new Date(notice.createdAt) <= new Date(filters.dateRange.end)
      );
    }

    // Attachments filter
    if (filters?.hasAttachments) {
      filtered = filtered?.filter(notice =>
        notice?.attachments && notice?.attachments?.length > 0
      );
    }

    // Apply quick category filters
    const categoryQuickFilters = quickFilters?.filter(f => 
      ['academics', 'events', 'alerts']?.includes(f)
    );
    if (categoryQuickFilters?.length > 0) {
      filtered = filtered?.filter(notice =>
        categoryQuickFilters?.includes(notice?.category?.toLowerCase())
      );
    }

    // Sort by pinned first, then by date
    return filtered?.sort((a, b) => {
      if (a?.isPinned && !b?.isPinned) return -1;
      if (!a?.isPinned && b?.isPinned) return 1;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  };

  const filteredNotices = getFilteredNotices();

  // Event handlers
  const handleLogout = () => {
    addNotification({
      type: 'info',
      title: 'Logged Out',
      message: 'You have been successfully logged out.'
    });
    navigate('/login-screen');
  };

  const handleCreateNotice = () => {
    setEditingNotice(null);
    setCreateModalOpen(true);
  };

  const handleEditNotice = (notice) => {
    setEditingNotice(notice);
    setCreateModalOpen(true);
  };

  const handleDeleteNotice = (notice) => {
    setNotices(prev => prev?.filter(n => n?.id !== notice?.id));
    addNotification({
      type: 'success',
      title: 'Notice Deleted',
      message: `"${notice?.title}" has been deleted successfully.`
    });
  };

  const handleSaveNotice = (noticeData) => {
    setLoading(true);
    
    setTimeout(() => {
      if (editingNotice) {
        // Update existing notice
        setNotices(prev => prev?.map(notice =>
          notice?.id === editingNotice?.id ? { ...noticeData, id: editingNotice?.id } : notice
        ));
        addNotification({
          type: 'success',
          title: 'Notice Updated',
          message: `"${noticeData?.title}" has been updated successfully.`
        });
      } else {
        // Create new notice
        const newNotice = {
          ...noticeData,
          id: Date.now()?.toString(),
          views: 0,
          createdAt: new Date()?.toISOString()
        };
        setNotices(prev => [newNotice, ...prev]);
        addNotification({
          type: 'success',
          title: 'Notice Created',
          message: `"${noticeData?.title}" has been published successfully.`
        });
      }
      
      setCreateModalOpen(false);
      setEditingNotice(null);
      setLoading(false);
    }, 1500);
  };

  const handleViewNotice = (notice) => {
    setSelectedNotice(notice);
    setDetailModalOpen(true);
    
    // Increment view count
    setNotices(prev => prev?.map(n =>
      n?.id === notice?.id ? { ...n, views: (n?.views || 0) + 1 } : n
    ));
  };

  const getActiveFiltersCount = () => {
    return filters?.categories?.length + 
           filters?.departments?.length + 
           (filters?.dateRange?.start ? 1 : 0) +
           (filters?.hasAttachments ? 1 : 0) +
           quickFilters?.length;
  };

  const clearAllFilters = () => {
    setFilters({
      categories: [],
      dateRange: { start: '', end: '' },
      departments: [],
      hasAttachments: false
    });
    setQuickFilters([]);
    setSearchQuery('');
  };

  // Mobile detection
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header
        user={user}
        notifications={userNotifications}
        onLogout={handleLogout}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        isSidebarOpen={sidebarOpen}
      />
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        user={user}
      />
      {/* Main Content */}
      <div className="lg:ml-64 pt-16">
        <div className="max-w-7xl mx-auto p-4 lg:p-6">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
                  Notices Management
                </h1>
                <p className="text-muted-foreground mt-1">
                  Stay updated with latest campus announcements
                </p>
              </div>

              {/* Create Notice Button - Faculty Only */}
              {user?.role === 'faculty' && (
                <Button
                  onClick={handleCreateNotice}
                  iconName="Plus"
                  iconPosition="left"
                  className="hidden sm:flex"
                >
                  Create Notice
                </Button>
              )}
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="bg-accent/10 p-2 rounded-lg">
                    <Icon name="Bell" size={20} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-card-foreground">{notices?.length}</p>
                    <p className="text-sm text-muted-foreground">Total Notices</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="bg-success/10 p-2 rounded-lg">
                    <Icon name="Pin" size={20} className="text-success" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-card-foreground">
                      {notices?.filter(n => n?.isPinned)?.length}
                    </p>
                    <p className="text-sm text-muted-foreground">Pinned</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="bg-error/10 p-2 rounded-lg">
                    <Icon name="AlertTriangle" size={20} className="text-error" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-card-foreground">
                      {notices?.filter(n => n?.isUrgent)?.length}
                    </p>
                    <p className="text-sm text-muted-foreground">Urgent</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="bg-warning/10 p-2 rounded-lg">
                    <Icon name="Eye" size={20} className="text-warning" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-card-foreground">
                      {notices?.reduce((sum, n) => sum + (n?.views || 0), 0)}
                    </p>
                    <p className="text-sm text-muted-foreground">Total Views</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="space-y-4 mb-6">
            <SearchBar
              searchQuery={searchQuery}
              onSearch={setSearchQuery}
              onFilterToggle={() => setFiltersOpen(true)}
              activeFiltersCount={getActiveFiltersCount()}
            />
            
            <QuickFilters
              activeFilters={quickFilters}
              onFilterChange={setQuickFilters}
              onClearAll={clearAllFilters}
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters Sidebar - Desktop */}
            <div className="hidden lg:block">
              <NoticeFilters
                filters={filters}
                onFiltersChange={setFilters}
                isMobile={false}
              />
            </div>

            {/* Notices List */}
            <div className="lg:col-span-3">
              {filteredNotices?.length > 0 ? (
                <div className="space-y-6">
                  {filteredNotices?.map(notice => (
                    <NoticeCard
                      key={notice?.id}
                      notice={notice}
                      userRole={user?.role}
                      onEdit={handleEditNotice}
                      onDelete={handleDeleteNotice}
                      onView={handleViewNotice}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">
                    No notices found
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {searchQuery || getActiveFiltersCount() > 0
                      ? 'Try adjusting your search or filters' :'No notices have been posted yet'
                    }
                  </p>
                  {(searchQuery || getActiveFiltersCount() > 0) && (
                    <Button
                      variant="outline"
                      onClick={clearAllFilters}
                    >
                      Clear Filters
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Filters */}
      <NoticeFilters
        isOpen={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        filters={filters}
        onFiltersChange={setFilters}
        isMobile={true}
      />
      {/* Create/Edit Notice Modal */}
      <CreateNoticeModal
        isOpen={createModalOpen}
        onClose={() => {
          setCreateModalOpen(false);
          setEditingNotice(null);
        }}
        onSave={handleSaveNotice}
        editingNotice={editingNotice}
        loading={loading}
      />
      {/* Notice Detail Modal */}
      <NoticeDetailModal
        isOpen={detailModalOpen}
        onClose={() => {
          setDetailModalOpen(false);
          setSelectedNotice(null);
        }}
        notice={selectedNotice}
        userRole={user?.role}
        onEdit={handleEditNotice}
        onDelete={handleDeleteNotice}
      />
      {/* Floating Action Button - Mobile Faculty */}
      {user?.role === 'faculty' && isMobile && (
        <Button
          onClick={handleCreateNotice}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50"
          size="icon"
        >
          <Icon name="Plus" size={24} />
        </Button>
      )}
      {/* Notifications */}
      <NotificationToast
        notifications={notifications}
        onDismiss={removeNotification}
      />
    </div>
  );
};

export default NoticesManagement;