import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UpcomingClassesCard = () => {
  const todayClasses = [
    {
      id: 1,
      subject: "Data Structures & Algorithms",
      code: "CS301",
      time: "09:00 AM - 10:30 AM",
      faculty: "Dr. Emily Rodriguez",
      location: "Room 204, CS Building",
      type: "Lecture",
      color: "bg-accent",
      status: "upcoming"
    },
    {
      id: 2,
      subject: "Database Management Systems",
      code: "CS302",
      time: "11:00 AM - 12:30 PM",
      faculty: "Prof. James Wilson",
      location: "Lab 3, CS Building",
      type: "Lab",
      color: "bg-success",
      status: "upcoming"
    },
    {
      id: 3,
      subject: "Software Engineering",
      code: "CS303",
      time: "02:00 PM - 03:30 PM",
      faculty: "Dr. Sarah Kim",
      location: "Room 301, CS Building",
      type: "Lecture",
      color: "bg-warning",
      status: "upcoming"
    },
    {
      id: 4,
      subject: "Computer Networks",
      code: "CS304",
      time: "04:00 PM - 05:30 PM",
      faculty: "Prof. David Brown",
      location: "Room 205, CS Building",
      type: "Tutorial",
      color: "bg-secondary",
      status: "upcoming"
    }
  ];

  const getCurrentTime = () => {
    return new Date()?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const isClassActive = (timeRange) => {
    const now = new Date();
    const currentTime = now?.getHours() * 60 + now?.getMinutes();
    
    const [startTime, endTime] = timeRange?.split(' - ');
    const parseTime = (time) => {
      const [timePart, period] = time?.split(' ');
      const [hours, minutes] = timePart?.split(':')?.map(Number);
      const adjustedHours = period === 'PM' && hours !== 12 ? hours + 12 : 
                           period === 'AM' && hours === 12 ? 0 : hours;
      return adjustedHours * 60 + minutes;
    };

    const start = parseTime(startTime);
    const end = parseTime(endTime);
    
    return currentTime >= start && currentTime <= end;
  };

  const getClassStatus = (classItem) => {
    if (isClassActive(classItem?.time)) {
      return { status: 'active', label: 'In Progress', color: 'text-success' };
    }
    return { status: 'upcoming', label: 'Upcoming', color: 'text-accent' };
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Lab':
        return 'Monitor';
      case 'Tutorial':
        return 'Users';
      default:
        return 'BookOpen';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="Calendar" size={20} className="text-accent" />
          <h2 className="text-lg font-semibold text-card-foreground">Today's Classes</h2>
        </div>
        <Link to="/timetable-calendar">
          <Button variant="ghost" size="sm" className="text-accent hover:text-accent">
            View Timetable
            <Icon name="ArrowRight" size={16} className="ml-1" />
          </Button>
        </Link>
      </div>
      <div className="space-y-3">
        {todayClasses?.map((classItem) => {
          const status = getClassStatus(classItem);
          return (
            <div
              key={classItem?.id}
              className={`p-4 rounded-lg border transition-all duration-150 hover:shadow-sm ${
                status.status === 'active' ?'bg-success/5 border-success/20' :'bg-background border-border hover:bg-muted/30'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-3 h-3 rounded-full ${classItem?.color} flex-shrink-0 mt-2`} />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-sm font-semibold text-card-foreground leading-tight">
                        {classItem?.subject}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {classItem?.code}
                      </p>
                    </div>
                    <span className={`text-xs font-medium ${status.color}`}>
                      {status.label}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Icon name="Clock" size={12} />
                      <span>{classItem?.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon name="MapPin" size={12} />
                      <span>{classItem?.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon name="User" size={12} />
                      <span>{classItem?.faculty}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon name={getTypeIcon(classItem?.type)} size={12} />
                      <span>{classItem?.type}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {todayClasses?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Calendar" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No classes scheduled for today</p>
        </div>
      )}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Current Time: {getCurrentTime()}</span>
          <span>{todayClasses?.length} classes today</span>
        </div>
      </div>
    </div>
  );
};

export default UpcomingClassesCard;