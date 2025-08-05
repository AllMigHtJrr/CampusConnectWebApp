import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Modal from '../../../components/ui/Modal';

const UploadModal = ({ 
  isOpen = false,
  onClose = () => {},
  onUpload = () => {},
  departments = [],
  loading = false
}) => {
  const [uploadData, setUploadData] = useState({
    title: '',
    description: '',
    department: '',
    course: '',
    module: '',
    tags: '',
    accessLevel: 'public'
  });
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const accessLevelOptions = [
    { value: 'public', label: 'Public - All students can access' },
    { value: 'department', label: 'Department Only - Limited to department students' },
    { value: 'course', label: 'Course Only - Limited to specific course' }
  ];

  const handleInputChange = (field, value) => {
    setUploadData(prev => ({ ...prev, [field]: value }));
  };

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFiles(Array.from(e?.dataTransfer?.files));
    }
  };

  const handleFileSelect = (e) => {
    if (e?.target?.files) {
      handleFiles(Array.from(e?.target?.files));
    }
  };

  const handleFiles = (files) => {
    const validFiles = files?.filter(file => {
      const maxSize = 50 * 1024 * 1024; // 50MB
      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'image/jpeg',
        'image/png',
        'video/mp4',
        'audio/mpeg'
      ];
      
      return file?.size <= maxSize && allowedTypes?.includes(file?.type);
    });
    
    setSelectedFiles(prev => [...prev, ...validFiles]);
  };

  const removeFile = (index) => {
    setSelectedFiles(prev => prev?.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!uploadData?.title || !uploadData?.department || selectedFiles?.length === 0) {
      return;
    }
    
    const formData = {
      ...uploadData,
      files: selectedFiles,
      uploadDate: new Date()?.toISOString()
    };
    
    onUpload(formData);
  };

  const resetForm = () => {
    setUploadData({
      title: '',
      description: '',
      department: '',
      course: '',
      module: '',
      tags: '',
      accessLevel: 'public'
    });
    setSelectedFiles([]);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const selectedDepartment = departments?.find(dept => dept?.id === uploadData?.department);
  const courseOptions = selectedDepartment ? 
    selectedDepartment?.courses?.map(course => ({ value: course?.id, label: course?.name })) : [];

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Upload Academic Material"
      description="Share course materials with students"
      size="lg"
    >
      <div className="space-y-6">
        {/* File Upload Area */}
        <div
          className={`
            relative border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-150
            ${dragActive 
              ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
            }
          `}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileSelect}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.jpg,.jpeg,.png,.mp4,.mp3"
          />
          
          <div className="space-y-4">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
              <Icon name="Upload" size={32} className="text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium text-card-foreground">
                Drag and drop files here, or click to browse
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Supports PDF, DOC, PPT, XLS, Images, Videos (Max 50MB each)
              </p>
            </div>
          </div>
        </div>

        {/* Selected Files */}
        {selectedFiles?.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-card-foreground">Selected Files</h4>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {selectedFiles?.map((file, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <Icon name="File" size={16} className="text-accent" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-card-foreground truncate">
                      {file?.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(file?.size)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFile(index)}
                    className="h-8 w-8 text-error hover:text-error"
                  >
                    <Icon name="X" size={14} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Material Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Input
              label="Material Title"
              type="text"
              placeholder="Enter material title"
              value={uploadData?.title}
              onChange={(e) => handleInputChange('title', e?.target?.value)}
              required
            />
          </div>
          
          <Select
            label="Department"
            placeholder="Select department"
            options={departments?.map(dept => ({ value: dept?.id, label: dept?.name }))}
            value={uploadData?.department}
            onChange={(value) => handleInputChange('department', value)}
            required
          />
          
          <Select
            label="Course"
            placeholder="Select course"
            options={courseOptions}
            value={uploadData?.course}
            onChange={(value) => handleInputChange('course', value)}
            disabled={!uploadData?.department}
          />
          
          <Input
            label="Module/Chapter"
            type="text"
            placeholder="Enter module or chapter name"
            value={uploadData?.module}
            onChange={(e) => handleInputChange('module', e?.target?.value)}
          />
          
          <Select
            label="Access Level"
            options={accessLevelOptions}
            value={uploadData?.accessLevel}
            onChange={(value) => handleInputChange('accessLevel', value)}
          />
          
          <div className="md:col-span-2">
            <Input
              label="Description"
              type="text"
              placeholder="Brief description of the material"
              value={uploadData?.description}
              onChange={(e) => handleInputChange('description', e?.target?.value)}
            />
          </div>
          
          <div className="md:col-span-2">
            <Input
              label="Tags"
              type="text"
              placeholder="Enter tags separated by commas (e.g., lecture, notes, assignment)"
              value={uploadData?.tags}
              onChange={(e) => handleInputChange('tags', e?.target?.value)}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            variant="default"
            onClick={handleSubmit}
            loading={loading}
            disabled={!uploadData?.title || !uploadData?.department || selectedFiles?.length === 0}
          >
            Upload Material
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default UploadModal;