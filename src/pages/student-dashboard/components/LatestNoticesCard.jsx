import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LatestNoticesCard = () => {
  const notices = [
    {
      id: 1,
      title: "Mid-Semester Examination Schedule Released",
      category: "Academics",
      author: "Dr. Sarah Johnson",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      isUnread: true,
      priority: "high"
    },
    {
      id: 2,
      title: "Annual Tech Fest Registration Open",
      category: "Events",
      author: "Prof. Michael Chen",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      isUnread: true,
      priority: "medium"
    },
    {
      id: 3,
      title: "Library Timing Changes - Weekend Hours",
      category: "General",
      author: "Admin Office",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      isUnread: false,
      priority: "low"
    },
    {
      id: 4,
      title: "Scholarship Application Deadline Extended",
      category: "Academics",
      author: "Financial Aid Office",
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      isUnread: false,
      priority: "high"
    }
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Academics':
        return 'bg-accent/10 text-accent border-accent/20';
      case 'Events':
        return 'bg-success/10 text-success border-success/20';
      case 'General':
        return 'bg-secondary/10 text-secondary border-secondary/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return 'AlertTriangle';
      case 'medium':
        return 'Info';
      default:
        return 'Bell';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="Bell" size={20} className="text-accent" />
          <h2 className="text-lg font-semibold text-card-foreground">Latest Notices</h2>
        </div>
        <Link to="/notices-management">
          <Button variant="ghost" size="sm" className="text-accent hover:text-accent">
            View All
            <Icon name="ArrowRight" size={16} className="ml-1" />
          </Button>
        </Link>
      </div>
      <div className="space-y-3">
        {notices?.slice(0, 4)?.map((notice) => (
          <div
            key={notice?.id}
            className={`p-3 rounded-lg border transition-colors duration-150 hover:bg-muted/50 ${
              notice?.isUnread ? 'bg-accent/5 border-accent/20' : 'bg-background border-border'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <Icon 
                  name={getPriorityIcon(notice?.priority)} 
                  size={16} 
                  className={notice?.priority === 'high' ? 'text-warning' : 'text-muted-foreground'} 
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className={`text-sm font-medium leading-tight ${
                    notice?.isUnread ? 'text-card-foreground' : 'text-muted-foreground'
                  }`}>
                    {notice?.title}
                  </h3>
                  {notice?.isUnread && (
                    <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0 mt-1" />
                  )}
                </div>
                
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getCategoryColor(notice?.category)}`}>
                    {notice?.category}
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>By {notice?.author}</span>
                  <span>{formatTimeAgo(notice?.timestamp)}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {notices?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Bell" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No notices available</p>
        </div>
      )}
    </div>
  );
};

export default LatestNoticesCard;