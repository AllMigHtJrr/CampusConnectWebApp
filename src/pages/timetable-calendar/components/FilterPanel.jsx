import React from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ 
  selectedSubjects, 
  onSubjectChange, 
  selectedEventTypes, 
  onEventTypeChange,
  isExpanded,
  onToggleExpanded 
}) => {
  const subjects = [
    { id: 'Mathematics', label: 'Mathematics', color: 'bg-blue-500' },
    { id: 'Physics', label: 'Physics', color: 'bg-green-500' },
    { id: 'Chemistry', label: 'Chemistry', color: 'bg-purple-500' },
    { id: 'Computer Science', label: 'Computer Science', color: 'bg-orange-500' },
    { id: 'English', label: 'English', color: 'bg-pink-500' },
    { id: 'Biology', label: 'Biology', color: 'bg-emerald-500' }
  ];

  const eventTypes = [
    { id: 'class', label: 'Classes', icon: 'BookOpen' },
    { id: 'assignment', label: 'Assignments', icon: 'FileText' },
    { id: 'exam', label: 'Exams', icon: 'GraduationCap' },
    { id: 'event', label: 'Events', icon: 'Calendar' },
    { id: 'personal', label: 'Personal', icon: 'User' }
  ];

  const handleSubjectToggle = (subjectId) => {
    const newSelection = selectedSubjects?.includes(subjectId)
      ? selectedSubjects?.filter(id => id !== subjectId)
      : [...selectedSubjects, subjectId];
    onSubjectChange(newSelection);
  };

  const handleEventTypeToggle = (eventTypeId) => {
    const newSelection = selectedEventTypes?.includes(eventTypeId)
      ? selectedEventTypes?.filter(id => id !== eventTypeId)
      : [...selectedEventTypes, eventTypeId];
    onEventTypeChange(newSelection);
  };

  const clearAllFilters = () => {
    onSubjectChange([]);
    onEventTypeChange([]);
  };

  const hasActiveFilters = selectedSubjects?.length > 0 || selectedEventTypes?.length > 0;

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Filter Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Icon name="Filter" size={20} className="text-muted-foreground" />
          <h3 className="font-semibold text-foreground">Filters</h3>
          {hasActiveFilters && (
            <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
              {selectedSubjects?.length + selectedEventTypes?.length}
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-150"
            >
              Clear All
            </button>
          )}
          <button
            onClick={onToggleExpanded}
            className="p-1 text-muted-foreground hover:text-foreground transition-colors duration-150 lg:hidden"
          >
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
          </button>
        </div>
      </div>
      {/* Filter Content */}
      <div className={`${isExpanded ? 'block' : 'hidden'} lg:block`}>
        <div className="p-4 space-y-6">
          {/* Subject Filters */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Subjects</h4>
            <div className="space-y-2">
              {subjects?.map(subject => (
                <div key={subject?.id} className="flex items-center gap-3">
                  <Checkbox
                    checked={selectedSubjects?.includes(subject?.id)}
                    onChange={() => handleSubjectToggle(subject?.id)}
                  />
                  <div className="flex items-center gap-2 flex-1">
                    <div className={`w-3 h-3 rounded-full ${subject?.color}`}></div>
                    <span className="text-sm text-foreground">{subject?.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Event Type Filters */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Event Types</h4>
            <div className="space-y-2">
              {eventTypes?.map(eventType => (
                <div key={eventType?.id} className="flex items-center gap-3">
                  <Checkbox
                    checked={selectedEventTypes?.includes(eventType?.id)}
                    onChange={() => handleEventTypeToggle(eventType?.id)}
                  />
                  <div className="flex items-center gap-2 flex-1">
                    <Icon name={eventType?.icon} size={16} className="text-muted-foreground" />
                    <span className="text-sm text-foreground">{eventType?.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;