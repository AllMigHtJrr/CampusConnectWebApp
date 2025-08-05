import React from 'react';
import Icon from '../../../components/AppIcon';

const WeeklyTimetable = ({ 
  currentWeek, 
  timetableData, 
  onTimeSlotClick, 
  selectedSubjects,
  onPrevWeek,
  onNextWeek 
}) => {
  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', 
    '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const getSubjectColor = (subject) => {
    const colors = {
      'Mathematics': 'bg-blue-100 border-blue-300 text-blue-800',
      'Physics': 'bg-green-100 border-green-300 text-green-800',
      'Chemistry': 'bg-purple-100 border-purple-300 text-purple-800',
      'Computer Science': 'bg-orange-100 border-orange-300 text-orange-800',
      'English': 'bg-pink-100 border-pink-300 text-pink-800',
      'Biology': 'bg-emerald-100 border-emerald-300 text-emerald-800'
    };
    return colors?.[subject] || 'bg-gray-100 border-gray-300 text-gray-800';
  };

  const getClassForTimeSlot = (day, time) => {
    return timetableData?.find(item => 
      item?.day === day && 
      item?.time === time &&
      (selectedSubjects?.length === 0 || selectedSubjects?.includes(item?.subject))
    );
  };

  const formatWeekRange = () => {
    const startDate = new Date(currentWeek);
    const endDate = new Date(currentWeek);
    endDate?.setDate(startDate?.getDate() + 6);
    
    return `${startDate?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endDate?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Week Navigation Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <button
          onClick={onPrevWeek}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors duration-150"
        >
          <Icon name="ChevronLeft" size={16} />
          <span className="hidden sm:inline">Previous</span>
        </button>
        
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground">Weekly Timetable</h3>
          <p className="text-sm text-muted-foreground">{formatWeekRange()}</p>
        </div>
        
        <button
          onClick={onNextWeek}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors duration-150"
        >
          <span className="hidden sm:inline">Next</span>
          <Icon name="ChevronRight" size={16} />
        </button>
      </div>
      {/* Timetable Grid */}
      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Header Row */}
          <div className="grid grid-cols-8 border-b border-border">
            <div className="p-3 text-sm font-medium text-muted-foreground bg-muted/50">
              Time
            </div>
            {weekDays?.map(day => (
              <div key={day} className="p-3 text-sm font-medium text-center text-foreground bg-muted/50 border-l border-border">
                <div className="hidden sm:block">{day}</div>
                <div className="sm:hidden">{day?.slice(0, 3)}</div>
              </div>
            ))}
          </div>

          {/* Time Slots */}
          {timeSlots?.map(time => (
            <div key={time} className="grid grid-cols-8 border-b border-border last:border-b-0">
              <div className="p-3 text-sm font-medium text-muted-foreground bg-muted/20 flex items-center">
                {time}
              </div>
              {weekDays?.map(day => {
                const classInfo = getClassForTimeSlot(day, time);
                return (
                  <div 
                    key={`${day}-${time}`} 
                    className="border-l border-border min-h-[60px] p-2 hover:bg-muted/50 transition-colors duration-150 cursor-pointer"
                    onClick={() => onTimeSlotClick(day, time, classInfo)}
                  >
                    {classInfo && (
                      <div className={`h-full rounded-md border-2 p-2 ${getSubjectColor(classInfo?.subject)}`}>
                        <div className="text-xs font-semibold truncate">
                          {classInfo?.subject}
                        </div>
                        <div className="text-xs opacity-80 truncate">
                          {classInfo?.room}
                        </div>
                        <div className="text-xs opacity-70 truncate">
                          {classInfo?.faculty}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      {/* Mobile Scroll Hint */}
      <div className="sm:hidden p-3 text-center">
        <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
          <Icon name="ArrowLeftRight" size={12} />
          Scroll horizontally to view all days
        </p>
      </div>
    </div>
  );
};

export default WeeklyTimetable;