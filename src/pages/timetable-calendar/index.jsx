import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import NotificationToast, { useNotificationToast } from '../../components/ui/NotificationToast';
import WeeklyTimetable from './components/WeeklyTimetable';
import MonthlyCalendar from './components/MonthlyCalendar';
import FilterPanel from './components/FilterPanel';
import EventDetailsModal from './components/EventDetailsModal';
import UpcomingDeadlines from './components/UpcomingDeadlines';

import Button from '../../components/ui/Button';

const TimetableCalendar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('weekly'); // 'weekly' or 'monthly'
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [selectedEventTypes, setSelectedEventTypes] = useState([]);
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);

  const { notifications, addNotification, removeNotification } = useNotificationToast();

  // Mock user data
  const user = {
    name: "Alex Johnson",
    avatar: null,
    role: "student"
  };

  const notifications_data = {
    notices: 2,
    messages: 1,
    groups: 0
  };

  // Mock timetable data
  const timetableData = [
    {
      id: 1,
      day: "Monday",
      time: "09:00",
      subject: "Mathematics",
      faculty: "Dr. Smith",
      room: "Room 101",
      type: "class"
    },
    {
      id: 2,
      day: "Monday",
      time: "11:00",
      subject: "Physics",
      faculty: "Prof. Johnson",
      room: "Lab 201",
      type: "class"
    },
    {
      id: 3,
      day: "Tuesday",
      time: "10:00",
      subject: "Chemistry",
      faculty: "Dr. Brown",
      room: "Lab 301",
      type: "class"
    },
    {
      id: 4,
      day: "Tuesday",
      time: "14:00",
      subject: "Computer Science",
      faculty: "Prof. Davis",
      room: "Computer Lab",
      type: "class"
    },
    {
      id: 5,
      day: "Wednesday",
      time: "09:00",
      subject: "English",
      faculty: "Ms. Wilson",
      room: "Room 205",
      type: "class"
    },
    {
      id: 6,
      day: "Thursday",
      time: "11:00",
      subject: "Biology",
      faculty: "Dr. Taylor",
      room: "Bio Lab",
      type: "class"
    },
    {
      id: 7,
      day: "Friday",
      time: "13:00",
      subject: "Mathematics",
      faculty: "Dr. Smith",
      room: "Room 101",
      type: "class"
    }
  ];

  // Mock calendar events
  const calendarEvents = [
    {
      id: 1,
      date: "2025-01-08",
      title: "Mathematics Assignment Due",
      type: "assignment",
      subject: "Mathematics",
      faculty: "Dr. Smith",
      dueDate: "2025-01-08T23:59:00",
      priority: "high",
      description: "Complete exercises 1-15 from Chapter 3: Calculus fundamentals",
      submissionType: "Online submission via portal",
      maxMarks: "50",
      instructions: "Show all working steps clearly",
      progress: 75
    },
    {
      id: 2,
      date: "2025-01-10",
      title: "Physics Lab Session",
      type: "class",
      subject: "Physics",
      faculty: "Prof. Johnson",
      location: "Physics Lab 201",
      time: "14:00",
      description: "Experiment on electromagnetic induction"
    },
    {
      id: 3,
      date: "2025-01-12",
      title: "Chemistry Mid-term Exam",
      type: "exam",
      subject: "Chemistry",
      faculty: "Dr. Brown",
      location: "Exam Hall A",
      time: "10:00",
      duration: "2 hours",
      examType: "Written",
      syllabus: "Chapters 1-5: Organic Chemistry basics"
    },
    {
      id: 4,
      date: "2025-01-15",
      title: "Computer Science Project Presentation",
      type: "assignment",
      subject: "Computer Science",
      faculty: "Prof. Davis",
      dueDate: "2025-01-15T15:00:00",
      priority: "medium",
      description: "Present your web development project to the class",
      progress: 60
    },
    {
      id: 5,
      date: "2025-01-18",
      title: "College Annual Day",
      type: "event",
      title: "Annual Cultural Festival",
      location: "Main Auditorium",
      time: "18:00",
      description: "Join us for performances, awards, and celebrations"
    },
    {
      id: 6,
      date: "2025-01-20",
      title: "Study Group Meeting",
      type: "personal",
      subject: "Mathematics",
      location: "Library Room 3",
      time: "16:00",
      description: "Group study session for upcoming calculus exam"
    }
  ];

  // Mock upcoming deadlines
  const upcomingDeadlines = [
    {
      id: 1,
      title: "Mathematics Assignment - Calculus Problems",
      type: "assignment",
      subject: "Mathematics",
      faculty: "Dr. Smith",
      dueDate: "2025-01-08T23:59:00",
      priority: "high",
      progress: 75,
      description: "Complete exercises 1-15 from Chapter 3"
    },
    {
      id: 2,
      title: "Physics Lab Report Submission",
      type: "assignment",
      subject: "Physics",
      faculty: "Prof. Johnson",
      dueDate: "2025-01-10T17:00:00",
      priority: "medium",
      progress: 40,
      description: "Submit lab report on electromagnetic induction experiment"
    },
    {
      id: 3,
      title: "Chemistry Mid-term Examination",
      type: "exam",
      subject: "Chemistry",
      faculty: "Dr. Brown",
      dueDate: "2025-01-12T10:00:00",
      priority: "high",
      description: "Comprehensive exam covering organic chemistry fundamentals"
    },
    {
      id: 4,
      title: "Computer Science Project Demo",
      type: "project",
      subject: "Computer Science",
      faculty: "Prof. Davis",
      dueDate: "2025-01-15T15:00:00",
      priority: "medium",
      progress: 60,
      description: "Present web development project with live demonstration"
    },
    {
      id: 5,
      title: "English Essay Submission",
      type: "assignment",
      subject: "English",
      faculty: "Ms. Wilson",
      dueDate: "2025-01-22T23:59:00",
      priority: "low",
      progress: 20,
      description: "Write a 1500-word essay on modern literature themes"
    }
  ];

  const handleLogout = () => {
    addNotification({
      type: 'info',
      title: 'Logged Out',
      message: 'You have been successfully logged out.',
      action: { label: 'Login Again', onClick: () => {} }
    });
    navigate('/login-screen');
  };

  const handleTimeSlotClick = (day, time, classInfo) => {
    if (classInfo) {
      setSelectedEvent({
        ...classInfo,
        date: getCurrentWeekDate(day),
        time: time,
        type: 'class',
        location: classInfo?.room,
        description: `${classInfo?.subject} class with ${classInfo?.faculty}`
      });
      setIsEventModalOpen(true);
    } else {
      addNotification({
        type: 'info',
        message: `No class scheduled for ${day} at ${time}`
      });
    }
  };

  const handleDateClick = (date, events) => {
    if (events?.length > 0) {
      setSelectedEvent(events?.[0]);
      setIsEventModalOpen(true);
    } else {
      addNotification({
        type: 'info',
        message: `No events scheduled for ${currentMonth?.toLocaleDateString('en-US', { month: 'long' })} ${date}`
      });
    }
  };

  const handleDeadlineClick = (deadline) => {
    setSelectedEvent({
      ...deadline,
      date: deadline?.dueDate?.split('T')?.[0],
      time: deadline?.dueDate?.split('T')?.[1]?.substring(0, 5) || '23:59',
      location: 'Online Submission',
      type: deadline?.type
    });
    setIsEventModalOpen(true);
  };

  const handleSetReminder = (eventData) => {
    addNotification({
      type: 'success',
      title: 'Reminder Set',
      message: `Reminder set for ${eventData?.title}`,
      action: { label: 'View Reminders', onClick: () => {} }
    });
    setIsEventModalOpen(false);
  };

  const handleAccessMaterials = (eventData) => {
    addNotification({
      type: 'info',
      title: 'Redirecting',
      message: `Opening materials for ${eventData?.subject}`,
      action: { label: 'Go to Materials', onClick: () => {} }
    });
    setIsEventModalOpen(false);
  };

  const getCurrentWeekDate = (dayName) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayIndex = days?.indexOf(dayName);
    const currentWeekStart = new Date(currentWeek);
    currentWeekStart?.setDate(currentWeek?.getDate() - currentWeek?.getDay() + dayIndex);
    return currentWeekStart?.toISOString()?.split('T')?.[0];
  };

  const handlePrevWeek = () => {
    const newWeek = new Date(currentWeek);
    newWeek?.setDate(currentWeek?.getDate() - 7);
    setCurrentWeek(newWeek);
  };

  const handleNextWeek = () => {
    const newWeek = new Date(currentWeek);
    newWeek?.setDate(currentWeek?.getDate() + 7);
    setCurrentWeek(newWeek);
  };

  const handlePrevMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth?.setMonth(currentMonth?.getMonth() - 1);
    setCurrentMonth(newMonth);
  };

  const handleNextMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth?.setMonth(currentMonth?.getMonth() + 1);
    setCurrentMonth(newMonth);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e?.ctrlKey || e?.metaKey) {
        switch (e?.key) {
          case 'w':
            e?.preventDefault();
            setCurrentView('weekly');
            break;
          case 'm':
            e?.preventDefault();
            setCurrentView('monthly');
            break;
          case 'f':
            e?.preventDefault();
            setIsFilterExpanded(!isFilterExpanded);
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isFilterExpanded]);

  return (
    <div className="min-h-screen bg-background">
      <Header
        user={user}
        notifications={notifications_data}
        onLogout={handleLogout}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
      />
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        user={user}
      />
      <main className="lg:ml-64 pt-16">
        <div className="p-4 lg:p-6 max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Timetable & Calendar</h1>
                <p className="text-muted-foreground">
                  Manage your schedule, track deadlines, and stay organized
                </p>
              </div>

              {/* View Toggle */}
              <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
                <Button
                  variant={currentView === 'weekly' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setCurrentView('weekly')}
                  iconName="Calendar"
                  iconPosition="left"
                >
                  Weekly
                </Button>
                <Button
                  variant={currentView === 'monthly' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setCurrentView('monthly')}
                  iconName="CalendarDays"
                  iconPosition="left"
                >
                  Monthly
                </Button>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Left Sidebar - Filters & Deadlines */}
            <div className="xl:col-span-1 space-y-6">
              <FilterPanel
                selectedSubjects={selectedSubjects}
                onSubjectChange={setSelectedSubjects}
                selectedEventTypes={selectedEventTypes}
                onEventTypeChange={setSelectedEventTypes}
                isExpanded={isFilterExpanded}
                onToggleExpanded={() => setIsFilterExpanded(!isFilterExpanded)}
              />

              <UpcomingDeadlines
                deadlines={upcomingDeadlines}
                onDeadlineClick={handleDeadlineClick}
                onSetReminder={handleSetReminder}
              />
            </div>

            {/* Main Content Area */}
            <div className="xl:col-span-3">
              {currentView === 'weekly' ? (
                <WeeklyTimetable
                  currentWeek={currentWeek}
                  timetableData={timetableData}
                  onTimeSlotClick={handleTimeSlotClick}
                  selectedSubjects={selectedSubjects}
                  onPrevWeek={handlePrevWeek}
                  onNextWeek={handleNextWeek}
                />
              ) : (
                <MonthlyCalendar
                  currentMonth={currentMonth}
                  calendarEvents={calendarEvents}
                  onDateClick={handleDateClick}
                  onPrevMonth={handlePrevMonth}
                  onNextMonth={handleNextMonth}
                  selectedEventTypes={selectedEventTypes}
                />
              )}
            </div>
          </div>

          {/* Keyboard Shortcuts Help */}
          <div className="hidden lg:block fixed bottom-4 right-4">
            <div className="bg-card border border-border rounded-lg p-3 shadow-modal">
              <div className="text-xs text-muted-foreground space-y-1">
                <div className="font-medium mb-2">Keyboard Shortcuts:</div>
                <div>Ctrl+W: Weekly View</div>
                <div>Ctrl+M: Monthly View</div>
                <div>Ctrl+F: Toggle Filters</div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Event Details Modal */}
      <EventDetailsModal
        isOpen={isEventModalOpen}
        onClose={() => setIsEventModalOpen(false)}
        eventData={selectedEvent}
        onSetReminder={handleSetReminder}
        onAccessMaterials={handleAccessMaterials}
      />
      {/* Notification Toast */}
      <NotificationToast
        notifications={notifications}
        onDismiss={removeNotification}
        onAction={(notification) => notification?.action?.onClick()}
      />
    </div>
  );
};

export default TimetableCalendar;