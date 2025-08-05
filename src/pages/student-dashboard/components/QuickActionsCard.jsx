import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionsCard = () => {
  const quickActions = [
    {
      id: 1,
      title: "Browse Materials",
      description: "Access course materials and resources",
      icon: "BookOpen",
      color: "bg-accent",
      textColor: "text-accent",
      bgColor: "bg-accent/10",
      route: "/academic-materials-repository"
    },
    {
      id: 2,
      title: "View Timetable",
      description: "Check your class schedule",
      icon: "Calendar",
      color: "bg-success",
      textColor: "text-success",
      bgColor: "bg-success/10",
      route: "/timetable-calendar"
    },
    {
      id: 3,
      title: "Create Study Group",
      description: "Start a new study group",
      icon: "Users",
      color: "bg-warning",
      textColor: "text-warning",
      bgColor: "bg-warning/10",
      route: "#"
    },
    {
      id: 4,
      title: "Profile Settings",
      description: "Update your profile information",
      icon: "Settings",
      color: "bg-secondary",
      textColor: "text-secondary",
      bgColor: "bg-secondary/10",
      route: "/user-profile-settings"
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: "Downloaded",
      item: "CS301 Lecture Notes",
      time: "2 hours ago",
      icon: "Download"
    },
    {
      id: 2,
      action: "Joined",
      item: "Database Study Group",
      time: "5 hours ago",
      icon: "UserPlus"
    },
    {
      id: 3,
      action: "Viewed",
      item: "Assignment Submission",
      time: "1 day ago",
      icon: "Eye"
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Zap" size={20} className="text-accent" />
        <h2 className="text-lg font-semibold text-card-foreground">Quick Actions</h2>
      </div>
      {/* Quick Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {quickActions?.map((action) => (
          <Link
            key={action?.id}
            to={action?.route}
            className="block"
          >
            <div className={`p-4 rounded-lg border border-border hover:shadow-sm transition-all duration-150 ${action?.bgColor} hover:scale-[1.02]`}>
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${action?.color}`}>
                  <Icon name={action?.icon} size={20} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`text-sm font-semibold ${action?.textColor} mb-1`}>
                    {action?.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {action?.description}
                  </p>
                </div>
                <Icon name="ArrowRight" size={16} className="text-muted-foreground mt-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
      {/* Recent Activity Section */}
      <div className="border-t border-border pt-4">
        <h3 className="text-sm font-medium text-card-foreground mb-3 flex items-center gap-2">
          <Icon name="Activity" size={16} className="text-muted-foreground" />
          Recent Activity
        </h3>
        
        <div className="space-y-2">
          {recentActivities?.map((activity) => (
            <div key={activity?.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors duration-150">
              <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name={activity?.icon} size={12} className="text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-card-foreground">
                  <span className="font-medium">{activity?.action}</span> {activity?.item}
                </p>
                <p className="text-xs text-muted-foreground">{activity?.time}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-3">
          <Button variant="ghost" size="sm" className="w-full text-muted-foreground">
            View All Activity
            <Icon name="ArrowRight" size={14} className="ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickActionsCard;