import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MaterialCard = ({ 
  material, 
  viewMode = 'grid', 
  userRole = 'student',
  onDownload = () => {},
  onEdit = () => {},
  onDelete = () => {},
  onPreview = () => {}
}) => {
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
      month: 'short',
      day: 'numeric'
    });
  };

  if (viewMode === 'list') {
    return (
      <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:shadow-sm transition-shadow duration-150">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name={getFileIcon(material?.fileType)} size={20} className="text-accent" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-card-foreground truncate">
            {material?.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            By {material?.author} • {formatDate(material?.uploadDate)}
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span>{material?.fileType?.toUpperCase()}</span>
          <span>{formatFileSize(material?.fileSize)}</span>
          <span>{material?.downloadCount} downloads</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onPreview(material)}
            className="h-8 w-8"
          >
            <Icon name="Eye" size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDownload(material)}
            className="h-8 w-8"
          >
            <Icon name="Download" size={16} />
          </Button>
          {userRole === 'faculty' && material?.canEdit && (
            <>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(material)}
                className="h-8 w-8"
              >
                <Icon name="Edit" size={16} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(material)}
                className="h-8 w-8 text-error hover:text-error"
              >
                <Icon name="Trash2" size={16} />
              </Button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-sm transition-shadow duration-150">
      <div className="flex items-start justify-between mb-3">
        <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name={getFileIcon(material?.fileType)} size={24} className="text-accent" />
        </div>
        {userRole === 'faculty' && material?.canEdit && (
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(material)}
              className="h-8 w-8"
            >
              <Icon name="Edit" size={14} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(material)}
              className="h-8 w-8 text-error hover:text-error"
            >
              <Icon name="Trash2" size={14} />
            </Button>
          </div>
        )}
      </div>
      <h3 className="text-sm font-medium text-card-foreground mb-2 line-clamp-2">
        {material?.title}
      </h3>
      <div className="space-y-2 mb-4">
        <p className="text-xs text-muted-foreground">
          By {material?.author}
        </p>
        <p className="text-xs text-muted-foreground">
          {formatDate(material?.uploadDate)}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{material?.fileType?.toUpperCase()}</span>
          <span>{formatFileSize(material?.fileSize)}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPreview(material)}
          className="flex-1"
        >
          <Icon name="Eye" size={14} className="mr-2" />
          Preview
        </Button>
        <Button
          variant="default"
          size="sm"
          onClick={() => onDownload(material)}
          className="flex-1"
        >
          <Icon name="Download" size={14} className="mr-2" />
          Download
        </Button>
      </div>
      <div className="mt-3 pt-3 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          {material?.downloadCount} downloads
        </p>
      </div>
    </div>
  );
};

export default MaterialCard;