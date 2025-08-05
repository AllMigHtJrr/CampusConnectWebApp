import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Modal from '../../../components/ui/Modal';

const PreviewModal = ({ 
  isOpen = false,
  onClose = () => {},
  material = null,
  onDownload = () => {}
}) => {
  if (!material) return null;

  const getFileIcon = (fileType) => {
    const iconMap = {
      'pdf': 'FileText',
      'doc': 'FileText',
      'docx': 'FileText',
      'ppt': 'Presentation',
      'pptx': 'Presentation',
      'xls': 'FileSpreadsheet',
      'xlsx': 'FileSpreadsheet',
      'mp4': 'Video',
      'mp3': 'Music',
      'jpg': 'Image',
      'jpeg': 'Image',
      'png': 'Image',
      'zip': 'Archive',
      'rar': 'Archive'
    };
    return iconMap?.[fileType?.toLowerCase()] || 'File';
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const canPreviewInBrowser = (fileType) => {
    const previewableTypes = ['pdf', 'jpg', 'jpeg', 'png', 'mp4', 'mp3'];
    return previewableTypes?.includes(fileType?.toLowerCase());
  };

  const renderPreview = () => {
    const fileType = material?.fileType?.toLowerCase();
    
    if (fileType === 'pdf') {
      return (
        <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center">
            <Icon name="FileText" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">PDF Preview</p>
            <p className="text-xs text-muted-foreground mt-1">
              Click download to view full document
            </p>
          </div>
        </div>
      );
    }
    
    if (['jpg', 'jpeg', 'png']?.includes(fileType)) {
      return (
        <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center">
            <Icon name="Image" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">Image Preview</p>
            <p className="text-xs text-muted-foreground mt-1">
              {material?.title}
            </p>
          </div>
        </div>
      );
    }
    
    if (fileType === 'mp4') {
      return (
        <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center">
            <Icon name="Video" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">Video Preview</p>
            <p className="text-xs text-muted-foreground mt-1">
              Click download to play video
            </p>
          </div>
        </div>
      );
    }
    
    return (
      <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center">
        <div className="text-center">
          <Icon name={getFileIcon(material?.fileType)} size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Preview not available</p>
          <p className="text-xs text-muted-foreground mt-1">
            Download to view this file
          </p>
        </div>
      </div>
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Material Preview"
      size="xl"
    >
      <div className="space-y-6">
        {/* Material Header */}
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name={getFileIcon(material?.fileType)} size={32} className="text-accent" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-card-foreground mb-2">
              {material?.title}
            </h3>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Author:</span>
                <span className="text-card-foreground ml-2">{material?.author}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Department:</span>
                <span className="text-card-foreground ml-2">{material?.department}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Course:</span>
                <span className="text-card-foreground ml-2">{material?.course}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Module:</span>
                <span className="text-card-foreground ml-2">{material?.module || 'N/A'}</span>
              </div>
              <div>
                <span className="text-muted-foreground">File Type:</span>
                <span className="text-card-foreground ml-2">{material?.fileType?.toUpperCase()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">File Size:</span>
                <span className="text-card-foreground ml-2">{formatFileSize(material?.fileSize)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Uploaded:</span>
                <span className="text-card-foreground ml-2">{formatDate(material?.uploadDate)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Downloads:</span>
                <span className="text-card-foreground ml-2">{material?.downloadCount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        {material?.description && (
          <div>
            <h4 className="text-sm font-medium text-card-foreground mb-2">Description</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {material?.description}
            </p>
          </div>
        )}

        {/* Tags */}
        {material?.tags && material?.tags?.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-card-foreground mb-2">Tags</h4>
            <div className="flex flex-wrap gap-2">
              {material?.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Preview Area */}
        <div>
          <h4 className="text-sm font-medium text-card-foreground mb-3">Preview</h4>
          {renderPreview()}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Close
          </Button>
          <Button
            variant="default"
            onClick={() => onDownload(material)}
            iconName="Download"
            iconPosition="left"
          >
            Download
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default PreviewModal;