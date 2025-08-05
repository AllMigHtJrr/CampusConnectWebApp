import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Modal, { ModalFooter } from '../../../components/ui/Modal';

const CreateNoticeModal = ({ 
  isOpen = false,
  onClose = () => {},
  onSave = () => {},
  editingNotice = null,
  loading = false
}) => {
  const [formData, setFormData] = useState({
    title: editingNotice?.title || '',
    content: editingNotice?.content || '',
    category: editingNotice?.category || 'general',
    department: editingNotice?.department || '',
    isUrgent: editingNotice?.isUrgent || false,
    isPinned: editingNotice?.isPinned || false,
    scheduledFor: editingNotice?.scheduledFor || '',
    attachments: editingNotice?.attachments || []
  });

  const [attachmentFiles, setAttachmentFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});

  const categoryOptions = [
    { value: 'academics', label: 'Academics' },
    { value: 'events', label: 'Events' },
    { value: 'alerts', label: 'Alerts' },
    { value: 'general', label: 'General' }
  ];

  const departmentOptions = [
    { value: 'all', label: 'All Departments' },
    { value: 'cse', label: 'Computer Science' },
    { value: 'ece', label: 'Electronics' },
    { value: 'mech', label: 'Mechanical' },
    { value: 'civil', label: 'Civil' },
    { value: 'admin', label: 'Administration' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e?.target?.files);
    const newAttachments = files?.map(file => ({
      id: Date.now() + Math.random(),
      name: file?.name,
      size: `${(file?.size / 1024 / 1024)?.toFixed(2)} MB`,
      type: file?.type,
      file: file
    }));

    setAttachmentFiles(prev => [...prev, ...newAttachments]);
    
    // Simulate upload progress
    newAttachments?.forEach(attachment => {
      setUploadProgress(prev => ({ ...prev, [attachment?.id]: 0 }));
      
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          const currentProgress = prev?.[attachment?.id] || 0;
          if (currentProgress >= 100) {
            clearInterval(interval);
            return prev;
          }
          return { ...prev, [attachment?.id]: currentProgress + 10 };
        });
      }, 200);
    });
  };

  const removeAttachment = (attachmentId) => {
    setAttachmentFiles(prev => prev?.filter(file => file?.id !== attachmentId));
    setUploadProgress(prev => {
      const updated = { ...prev };
      delete updated?.[attachmentId];
      return updated;
    });
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    const noticeData = {
      ...formData,
      attachments: attachmentFiles?.map(file => ({
        name: file?.name,
        size: file?.size,
        type: file?.type
      })),
      id: editingNotice?.id || Date.now(),
      author: 'Dr. Sarah Johnson',
      createdAt: editingNotice?.createdAt || new Date()?.toISOString(),
      updatedAt: new Date()?.toISOString()
    };

    onSave(noticeData);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      category: 'general',
      department: '',
      isUrgent: false,
      isPinned: false,
      scheduledFor: '',
      attachments: []
    });
    setAttachmentFiles([]);
    setUploadProgress({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={editingNotice ? 'Edit Notice' : 'Create New Notice'}
      description="Fill in the details to create or update a campus notice"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <Input
          label="Notice Title"
          type="text"
          placeholder="Enter notice title"
          value={formData?.title}
          onChange={(e) => handleInputChange('title', e?.target?.value)}
          required
        />

        {/* Category and Department */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Category"
            options={categoryOptions}
            value={formData?.category}
            onChange={(value) => handleInputChange('category', value)}
            required
          />
          <Select
            label="Department"
            options={departmentOptions}
            value={formData?.department}
            onChange={(value) => handleInputChange('department', value)}
            required
          />
        </div>

        {/* Content */}
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-2">
            Notice Content *
          </label>
          <textarea
            className="w-full min-h-32 p-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-vertical"
            placeholder="Enter the full notice content..."
            value={formData?.content}
            onChange={(e) => handleInputChange('content', e?.target?.value)}
            required
          />
        </div>

        {/* Options */}
        <div className="space-y-3">
          <Checkbox
            label="Mark as Urgent"
            description="This notice will be highlighted as urgent"
            checked={formData?.isUrgent}
            onChange={(e) => handleInputChange('isUrgent', e?.target?.checked)}
          />
          <Checkbox
            label="Pin to Top"
            description="This notice will appear at the top of the list"
            checked={formData?.isPinned}
            onChange={(e) => handleInputChange('isPinned', e?.target?.checked)}
          />
        </div>

        {/* Schedule */}
        <Input
          label="Schedule Publication (Optional)"
          type="datetime-local"
          description="Leave empty to publish immediately"
          value={formData?.scheduledFor}
          onChange={(e) => handleInputChange('scheduledFor', e?.target?.value)}
        />

        {/* File Attachments */}
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-2">
            Attachments
          </label>
          <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
            <input
              type="file"
              multiple
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt"
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center gap-2"
            >
              <Icon name="Upload" size={32} className="text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Click to upload files or drag and drop
              </p>
              <p className="text-xs text-muted-foreground">
                PDF, DOC, Images up to 10MB each
              </p>
            </label>
          </div>

          {/* Uploaded Files */}
          {attachmentFiles?.length > 0 && (
            <div className="mt-4 space-y-2">
              {attachmentFiles?.map(file => (
                <div key={file?.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <Icon name="FileText" size={20} className="text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-card-foreground truncate">
                      {file?.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{file?.size}</p>
                    {uploadProgress?.[file?.id] !== undefined && uploadProgress?.[file?.id] < 100 && (
                      <div className="w-full bg-border rounded-full h-1.5 mt-1">
                        <div 
                          className="bg-accent h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress?.[file?.id]}%` }}
                        />
                      </div>
                    )}
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeAttachment(file?.id)}
                    className="h-8 w-8 text-error hover:text-error"
                  >
                    <Icon name="X" size={16} />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <ModalFooter>
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={loading}
            iconName="Save"
            iconPosition="left"
          >
            {editingNotice ? 'Update Notice' : 'Create Notice'}
          </Button>
        </ModalFooter>
      </form>
    </Modal>
  );
};

export default CreateNoticeModal;