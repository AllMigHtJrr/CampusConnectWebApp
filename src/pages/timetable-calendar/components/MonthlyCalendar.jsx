import React from 'react';
import Icon from '../../../components/AppIcon';

const MonthlyCalendar = ({ 
  currentMonth, 
  calendarEvents, 
  onDateClick, 
  onPrevMonth, 
  onNextMonth,
  selectedEventTypes 
}) => {
  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0)?.getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1)?.getDay();
  };

  const formatMonthYear = () => {
    return currentMonth?.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const getEventsForDate = (date) => {
    const dateStr = `${currentMonth?.getFullYear()}-${String(currentMonth?.getMonth() + 1)?.padStart(2, '0')}-${String(date)?.padStart(2, '0')}`;
    return calendarEvents?.filter(event => 
      event.date === dateStr &&
      (selectedEventTypes?.length === 0 || selectedEventTypes?.includes(event.type))
    );
  };

  const getEventTypeColor = (type) => {
    const colors = {
      'class': 'bg-blue-500',
      'assignment': 'bg-red-500',
      'exam': 'bg-purple-500',
      'event': 'bg-green-500',
      'personal': 'bg-orange-500'
    };
    return colors?.[type] || 'bg-gray-500';
  };

  const isToday = (date) => {
    const today = new Date();
    return today?.getDate() === date && 
           today?.getMonth() === currentMonth?.getMonth() && 
           today?.getFullYear() === currentMonth?.getFullYear();
  };

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i);

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Month Navigation Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <button
          onClick={onPrevMonth}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors duration-150"
        >
          <Icon name="ChevronLeft" size={16} />
          <span className="hidden sm:inline">Previous</span>
        </button>
        
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground">Monthly Calendar</h3>
          <p className="text-sm text-muted-foreground">{formatMonthYear()}</p>
        </div>
        
        <button
          onClick={onNextMonth}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors duration-150"
        >
          <span className="hidden sm:inline">Next</span>
          <Icon name="ChevronRight" size={16} />
        </button>
      </div>
      {/* Calendar Grid */}
      <div className="p-4">
        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']?.map(day => (
            <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty days for month start */}
          {emptyDays?.map(day => (
            <div key={`empty-${day}`} className="aspect-square p-1"></div>
          ))}

          {/* Month days */}
          {days?.map(date => {
            const events = getEventsForDate(date);
            const todayClass = isToday(date) ? 'bg-primary text-primary-foreground' : 'hover:bg-muted';
            
            return (
              <div
                key={date}
                className={`aspect-square p-1 border border-border rounded-lg cursor-pointer transition-colors duration-150 ${todayClass}`}
                onClick={() => onDateClick(date, events)}
              >
                <div className="h-full flex flex-col">
                  <div className={`text-sm font-medium mb-1 ${isToday(date) ? 'text-primary-foreground' : 'text-foreground'}`}>
                    {date}
                  </div>
                  
                  {/* Event indicators */}
                  <div className="flex-1 space-y-1">
                    {events?.slice(0, 3)?.map((event, index) => (
                      <div
                        key={index}
                        className={`w-full h-1 rounded-full ${getEventTypeColor(event.type)}`}
                        title={event.title}
                      />
                    ))}
                    {events?.length > 3 && (
                      <div className="text-xs text-muted-foreground text-center">
                        +{events?.length - 3}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Legend */}
      <div className="px-4 pb-4">
        <div className="flex flex-wrap gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-muted-foreground">Classes</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-muted-foreground">Assignments</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <span className="text-muted-foreground">Exams</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-muted-foreground">Events</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <span className="text-muted-foreground">Personal</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthlyCalendar;