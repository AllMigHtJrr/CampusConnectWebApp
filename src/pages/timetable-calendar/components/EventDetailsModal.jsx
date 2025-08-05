import React from 'react';
import Modal from '../../../components/ui/Modal';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EventDetailsModal = ({ 
  isOpen, 
  onClose, 
  eventData, 
  onSetReminder, 
  onAccessMaterials 
}) => {
  if (!eventData) return null;

  const getEventTypeIcon = (type) => {
    const icons = {
      'class': 'BookOpen',
      'assignment': 'FileText',
      'exam': 'GraduationCap',
      'event': 'Calendar',
      'personal': 'User'
    };
    return icons?.[type] || 'Calendar';
  };

  const getEventTypeColor = (type) => {
    const colors = {
      'class': 'text-blue-600 bg-blue-100',
      'assignment': 'text-red-600 bg-red-100',
      'exam': 'text-purple-600 bg-purple-100',
      'event': 'text-green-600 bg-green-100',
      'personal': 'text-orange-600 bg-orange-100'
    };
    return colors?.[type] || 'text-gray-600 bg-gray-100';
  };

  const formatDateTime = (date, time) => {
    if (date && time) {
      return `${new Date(date)?.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })} at ${time}`;
    }
    return 'Date and time not specified';
  };

  const getDaysUntilDeadline = () => {
    if (!eventData?.dueDate) return null;
    
    const today = new Date();
    const deadline = new Date(eventData.dueDate);
    const diffTime = deadline - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `${diffDays} days remaining`;
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Event Details"
      size="lg"
    >
      <div className="space-y-6">
        {/* Event Header */}
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-lg ${getEventTypeColor(eventData?.type)}`}>
            <Icon name={getEventTypeIcon(eventData?.type)} size={24} />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {eventData?.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon name="Clock" size={16} />
              <span>{formatDateTime(eventData?.date, eventData?.time)}</span>
            </div>
          </div>
        </div>

        {/* Event Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {eventData?.location && (
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Icon name="MapPin" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Location</p>
                <p className="text-sm text-muted-foreground">{eventData?.location}</p>
              </div>
            </div>
          )}

          {eventData?.faculty && (
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Icon name="User" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Faculty</p>
                <p className="text-sm text-muted-foreground">{eventData?.faculty}</p>
              </div>
            </div>
          )}

          {eventData?.subject && (
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Icon name="BookOpen" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Subject</p>
                <p className="text-sm text-muted-foreground">{eventData?.subject}</p>
              </div>
            </div>
          )}

          {eventData?.type === 'assignment' && eventData?.dueDate && (
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Icon name="Calendar" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Due Date</p>
                <p className="text-sm text-muted-foreground">{getDaysUntilDeadline()}</p>
              </div>
            </div>
          )}
        </div>

        {/* Description */}
        {eventData?.description && (
          <div>
            <h4 className="text-sm font-medium text-foreground mb-2">Description</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {eventData?.description}
            </p>
          </div>
        )}

        {/* Assignment Details */}
        {eventData?.type === 'assignment' && (
          <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Icon name="AlertTriangle" size={16} className="text-warning" />
              <h4 className="text-sm font-medium text-foreground">Assignment Details</h4>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              {eventData?.submissionType && (
                <p><span className="font-medium">Submission:</span> {eventData?.submissionType}</p>
              )}
              {eventData?.maxMarks && (
                <p><span className="font-medium">Max Marks:</span> {eventData?.maxMarks}</p>
              )}
              {eventData?.instructions && (
                <p><span className="font-medium">Instructions:</span> {eventData?.instructions}</p>
              )}
            </div>
          </div>
        )}

        {/* Exam Details */}
        {eventData?.type === 'exam' && (
          <div className="bg-error/10 border border-error/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Icon name="AlertCircle" size={16} className="text-error" />
              <h4 className="text-sm font-medium text-foreground">Exam Information</h4>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              {eventData?.duration && (
                <p><span className="font-medium">Duration:</span> {eventData?.duration}</p>
              )}
              {eventData?.examType && (
                <p><span className="font-medium">Type:</span> {eventData?.examType}</p>
              )}
              {eventData?.syllabus && (
                <p><span className="font-medium">Syllabus:</span> {eventData?.syllabus}</p>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={() => onSetReminder(eventData)}
            iconName="Bell"
            iconPosition="left"
            className="flex-1"
          >
            Set Reminder
          </Button>
          
          {(eventData?.type === 'class' || eventData?.type === 'assignment') && (
            <Button
              variant="outline"
              onClick={() => onAccessMaterials(eventData)}
              iconName="BookOpen"
              iconPosition="left"
              className="flex-1"
            >
              Access Materials
            </Button>
          )}
          
          <Button
            variant="ghost"
            onClick={onClose}
            className="flex-1 sm:flex-none"
          >
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default EventDetailsModal;