import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UpcomingDeadlines = ({ deadlines, onDeadlineClick, onSetReminder }) => {
  const getPriorityColor = (priority) => {
    const colors = {
      'high': 'bg-red-100 border-red-300 text-red-800',
      'medium': 'bg-yellow-100 border-yellow-300 text-yellow-800',
      'low': 'bg-green-100 border-green-300 text-green-800'
    };
    return colors?.[priority] || 'bg-gray-100 border-gray-300 text-gray-800';
  };

  const getPriorityIcon = (priority) => {
    const icons = {
      'high': 'AlertTriangle',
      'medium': 'Clock',
      'low': 'CheckCircle'
    };
    return icons?.[priority] || 'Clock';
  };

  const getDaysRemaining = (dueDate) => {
    const today = new Date();
    const deadline = new Date(dueDate);
    const diffTime = deadline - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { text: `${Math.abs(diffDays)} days overdue`, isOverdue: true };
    if (diffDays === 0) return { text: 'Due today', isOverdue: false };
    if (diffDays === 1) return { text: 'Due tomorrow', isOverdue: false };
    return { text: `${diffDays} days left`, isOverdue: false };
  };

  const getTypeIcon = (type) => {
    const icons = {
      'assignment': 'FileText',
      'exam': 'GraduationCap',
      'project': 'Folder',
      'quiz': 'HelpCircle'
    };
    return icons?.[type] || 'Calendar';
  };

  if (deadlines?.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="text-center">
          <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">All Caught Up!</h3>
          <p className="text-muted-foreground">No upcoming deadlines at the moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Icon name="Clock" size={20} className="text-muted-foreground" />
          <h3 className="font-semibold text-foreground">Upcoming Deadlines</h3>
          <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
            {deadlines?.length}
          </span>
        </div>
      </div>
      {/* Deadlines List */}
      <div className="divide-y divide-border">
        {deadlines?.map((deadline) => {
          const daysInfo = getDaysRemaining(deadline?.dueDate);
          
          return (
            <div
              key={deadline?.id}
              className="p-4 hover:bg-muted/50 transition-colors duration-150 cursor-pointer"
              onClick={() => onDeadlineClick(deadline)}
            >
              <div className="flex items-start gap-3">
                {/* Type Icon */}
                <div className="flex-shrink-0 p-2 bg-muted rounded-lg">
                  <Icon name={getTypeIcon(deadline?.type)} size={16} className="text-muted-foreground" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-medium text-foreground truncate">
                      {deadline?.title}
                    </h4>
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(deadline?.priority)}`}>
                      <Icon name={getPriorityIcon(deadline?.priority)} size={12} />
                      <span className="capitalize">{deadline?.priority}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <div className="flex items-center gap-1">
                      <Icon name="BookOpen" size={14} />
                      <span>{deadline?.subject}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon name="User" size={14} />
                      <span>{deadline?.faculty}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className={`text-sm font-medium ${daysInfo?.isOverdue ? 'text-error' : 'text-foreground'}`}>
                      {daysInfo?.text}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Due: {new Date(deadline.dueDate)?.toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>

                  {/* Progress Bar for assignments */}
                  {deadline?.type === 'assignment' && deadline?.progress !== undefined && (
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                        <span>Progress</span>
                        <span>{deadline?.progress}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${deadline?.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="flex-shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e?.stopPropagation();
                      onSetReminder(deadline);
                    }}
                    className="h-8 w-8"
                  >
                    <Icon name="Bell" size={14} />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* View All Button */}
      {deadlines?.length > 5 && (
        <div className="p-4 border-t border-border">
          <Button variant="outline" className="w-full">
            View All Deadlines
          </Button>
        </div>
      )}
    </div>
  );
};

export default UpcomingDeadlines;