import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Modal from '../../../components/ui/Modal';

const NoticeDetailModal = ({ 
  isOpen = false,
  onClose = () => {},
  notice = null,
  userRole = 'student',
  onEdit = () => {},
  onDelete = () => {}
}) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!notice) return null;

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
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleEdit = () => {
    onEdit(notice);
    onClose();
  };

  const handleDelete = () => {
    onDelete(notice);
    onClose();
    setShowDeleteConfirm(false);
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size="lg"
        className="max-h-[90vh] overflow-hidden"
      >
        <div className="flex flex-col h-full max-h-[80vh]">
          {/* Header */}
          <div className="flex-shrink-0 pb-6 border-b border-border">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getCategoryColor(notice?.category)}`}>
                    {notice?.category}
                  </span>
                  {notice?.isPinned && (
                    <div className="flex items-center gap-1 text-warning">
                      <Icon name="Pin" size={16} />
                      <span className="text-sm font-medium">Pinned</span>
                    </div>
                  )}
                  {notice?.isUrgent && (
                    <span className="px-3 py-1 text-sm font-medium rounded-full bg-error/10 text-error border border-error/20">
                      Urgent
                    </span>
                  )}
                </div>
                <h1 className="text-2xl font-bold text-card-foreground mb-4">
                  {notice?.title}
                </h1>
              </div>

              {/* Action Buttons for Faculty */}
              {userRole === 'faculty' && (
                <div className="flex items-center gap-2 ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleEdit}
                    iconName="Edit2"
                    iconPosition="left"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowDeleteConfirm(true)}
                    iconName="Trash2"
                    iconPosition="left"
                    className="text-error hover:text-error border-error/20 hover:border-error"
                  >
                    Delete
                  </Button>
                </div>
              )}
            </div>

            {/* Meta Information */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Icon name="User" size={16} />
                <span>By {notice?.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Clock" size={16} />
                <span>{formatDate(notice?.createdAt)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Building" size={16} />
                <span>{notice?.department || 'All Departments'}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border">
              {notice?.views && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="Eye" size={16} />
                  <span>{notice?.views} views</span>
                </div>
              )}
              {notice?.attachments && notice?.attachments?.length > 0 && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="Paperclip" size={16} />
                  <span>{notice?.attachments?.length} attachments</span>
                </div>
              )}
              {notice?.updatedAt && notice?.updatedAt !== notice?.createdAt && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="Edit" size={16} />
                  <span>Updated {formatDate(notice?.updatedAt)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto py-6">
            <div className="prose prose-sm max-w-none">
              <div className="text-card-foreground leading-relaxed whitespace-pre-wrap">
                {notice?.content}
              </div>
            </div>

            {/* Attachments */}
            {notice?.attachments && notice?.attachments?.length > 0 && (
              <div className="mt-8 pt-6 border-t border-border">
                <h3 className="text-lg font-semibold text-card-foreground mb-4 flex items-center gap-2">
                  <Icon name="Paperclip" size={20} />
                  Attachments ({notice?.attachments?.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {notice?.attachments?.map((attachment, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 bg-muted rounded-lg border border-border hover:bg-muted/80 transition-colors duration-150">
                      <div className="flex-shrink-0">
                        <Icon name="FileText" size={24} className="text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-card-foreground truncate">
                          {attachment?.name}
                        </p>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span>{attachment?.size}</span>
                          <span>•</span>
                          <span>{attachment?.type}</span>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="Download"
                        iconPosition="left"
                      >
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex-shrink-0 pt-6 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Notice ID: {notice?.id}
              </div>
              <Button
                variant="outline"
                onClick={onClose}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        title="Delete Notice"
        description="Are you sure you want to delete this notice? This action cannot be undone."
        size="sm"
      >
        <div className="space-y-4">
          <div className="p-4 bg-error/10 border border-error/20 rounded-lg">
            <div className="flex items-center gap-3">
              <Icon name="AlertTriangle" size={20} className="text-error" />
              <div>
                <p className="font-medium text-error">This action is permanent</p>
                <p className="text-sm text-muted-foreground">
                  The notice "{notice?.title}" will be permanently deleted.
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-end gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowDeleteConfirm(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              iconName="Trash2"
              iconPosition="left"
            >
              Delete Notice
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default NoticeDetailModal;