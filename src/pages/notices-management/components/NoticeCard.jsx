import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NoticeCard = ({ 
  notice, 
  userRole = 'student',
  onEdit = () => {},
  onDelete = () => {},
  onView = () => {}
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case 'academics':
        return 'bg-accent/10 text-accent border-accent/20';
      case 'events':
        return 'bg-success/10 text-success border-success/20';
      case 'alerts':
        return 'bg-error/10 text-error border-error/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateText = (text, maxLength = 150) => {
    if (text?.length <= maxLength) return text;
    return text?.substring(0, maxLength) + '...';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getCategoryColor(notice?.category)}`}>
              {notice?.category}
            </span>
            {notice?.isPinned && (
              <Icon name="Pin" size={16} className="text-warning" />
            )}
            {notice?.isUrgent && (
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-error/10 text-error border border-error/20">
                Urgent
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold text-card-foreground mb-2 line-clamp-2">
            {notice?.title}
          </h3>
        </div>

        {/* Actions for Faculty */}
        {userRole === 'faculty' && (
          <div className="flex items-center gap-2 ml-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(notice)}
              className="h-8 w-8"
            >
              <Icon name="Edit2" size={16} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(notice)}
              className="h-8 w-8 text-error hover:text-error"
            >
              <Icon name="Trash2" size={16} />
            </Button>
          </div>
        )}
      </div>
      {/* Author and Date */}
      <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Icon name="User" size={16} />
          <span>{notice?.author}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="Clock" size={16} />
          <span>{formatDate(notice?.createdAt)}</span>
        </div>
      </div>
      {/* Content */}
      <div className="mb-4">
        <p className="text-muted-foreground leading-relaxed">
          {isExpanded ? notice?.content : truncateText(notice?.content)}
        </p>
        {notice?.content?.length > 150 && (
          <Button
            variant="link"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-0 h-auto mt-2"
          >
            {isExpanded ? 'Show less' : 'Read more'}
          </Button>
        )}
      </div>
      {/* Attachments */}
      {notice?.attachments && notice?.attachments?.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Paperclip" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium text-card-foreground">
              Attachments ({notice?.attachments?.length})
            </span>
          </div>
          <div className="space-y-2">
            {notice?.attachments?.map((attachment, index) => (
              <div key={index} className="flex items-center gap-3 p-2 bg-muted rounded-lg">
                <Icon name="FileText" size={16} className="text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-card-foreground truncate">
                    {attachment?.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {attachment?.size} • {attachment?.type}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                >
                  <Icon name="Download" size={16} />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          {notice?.views && (
            <div className="flex items-center gap-1">
              <Icon name="Eye" size={16} />
              <span>{notice?.views} views</span>
            </div>
          )}
          {notice?.department && (
            <div className="flex items-center gap-1">
              <Icon name="Building" size={16} />
              <span>{notice?.department}</span>
            </div>
          )}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onView(notice)}
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default NoticeCard;