import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import NotificationToast, { useNotificationToast } from '../../components/ui/NotificationToast';
import MaterialCard from './components/MaterialCard';
import FilterSidebar from './components/FilterSidebar';
import UploadModal from './components/UploadModal';
import PreviewModal from './components/PreviewModal';
import BreadcrumbNavigation from './components/BreadcrumbNavigation';

const AcademicMaterialsRepository = () => {
  const navigate = useNavigate();
  const { notifications, addNotification, removeNotification } = useNotificationToast();
  
  // State management
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filterSidebarOpen, setFilterSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [currentPath, setCurrentPath] = useState([]);
  const [filters, setFilters] = useState({
    department: '',
    course: '',
    fileTypes: [],
    dateRange: { start: '', end: '' },
    quickFilter: ''
  });

  // Mock user data
  const currentUser = {
    name: "Alex Johnson",
    avatar: null,
    role: "student"
  };

  // Mock departments data
  const departments = [
    {
      id: "cs",
      name: "Computer Science",
      courses: [
        { id: "cs101", name: "Introduction to Programming" },
        { id: "cs201", name: "Data Structures" },
        { id: "cs301", name: "Database Systems" },
        { id: "cs401", name: "Machine Learning" }
      ]
    },
    {
      id: "math",
      name: "Mathematics",
      courses: [
        { id: "math101", name: "Calculus I" },
        { id: "math201", name: "Linear Algebra" },
        { id: "math301", name: "Statistics" }
      ]
    },
    {
      id: "phy",
      name: "Physics",
      courses: [
        { id: "phy101", name: "General Physics" },
        { id: "phy201", name: "Quantum Mechanics" },
        { id: "phy301", name: "Thermodynamics" }
      ]
    }
  ];

  // Mock file types data
  const fileTypes = [
    { value: 'pdf', label: 'PDF Documents', count: 156 },
    { value: 'doc', label: 'Word Documents', count: 89 },
    { value: 'ppt', label: 'Presentations', count: 67 },
    { value: 'xls', label: 'Spreadsheets', count: 34 },
    { value: 'mp4', label: 'Videos', count: 23 },
    { value: 'jpg', label: 'Images', count: 45 }
  ];

  // Mock materials data
  const [materials, setMaterials] = useState([
    {
      id: "1",
      title: "Introduction to React Hooks - Complete Guide",
      author: "Dr. Sarah Johnson",
      department: "Computer Science",
      course: "Web Development",
      module: "Frontend Frameworks",
      description: "Comprehensive guide covering useState, useEffect, and custom hooks with practical examples.",
      fileType: "pdf",
      fileSize: 2456789,
      uploadDate: "2024-12-01T10:30:00Z",
      downloadCount: 234,
      tags: ["react", "hooks", "frontend", "javascript"],
      canEdit: true,
      accessLevel: "public"
    },
    {
      id: "2",
      title: "Database Design Principles and Best Practices",
      author: "Prof. Michael Chen",
      department: "Computer Science",
      course: "Database Systems",
      module: "Database Design",
      description: "Essential principles for designing efficient and scalable database systems.",
      fileType: "ppt",
      fileSize: 5678901,
      uploadDate: "2024-11-28T14:15:00Z",
      downloadCount: 189,
      tags: ["database", "design", "sql", "normalization"],
      canEdit: false,
      accessLevel: "department"
    },
    {
      id: "3",
      title: "Linear Algebra Problem Set Solutions",
      author: "Dr. Emily Rodriguez",
      department: "Mathematics",
      course: "Linear Algebra",
      module: "Problem Sets",
      description: "Detailed solutions to weekly problem sets with step-by-step explanations.",
      fileType: "pdf",
      fileSize: 1234567,
      uploadDate: "2024-11-25T09:45:00Z",
      downloadCount: 156,
      tags: ["mathematics", "linear algebra", "solutions", "problems"],
      canEdit: false,
      accessLevel: "course"
    },
    {
      id: "4",
      title: "Machine Learning Algorithms Implementation",
      author: "Dr. Sarah Johnson",
      department: "Computer Science",
      course: "Machine Learning",
      module: "Algorithms",
      description: "Python implementations of popular ML algorithms with detailed comments and examples.",
      fileType: "zip",
      fileSize: 8901234,
      uploadDate: "2024-11-20T16:20:00Z",
      downloadCount: 298,
      tags: ["machine learning", "python", "algorithms", "implementation"],
      canEdit: true,
      accessLevel: "public"
    },
    {
      id: "5",
      title: "Quantum Mechanics Lecture Recording - Wave Functions",
      author: "Prof. David Wilson",
      department: "Physics",
      course: "Quantum Mechanics",
      module: "Wave Functions",
      description: "Recorded lecture explaining wave functions and their mathematical properties.",
      fileType: "mp4",
      fileSize: 156789012,
      uploadDate: "2024-11-18T11:00:00Z",
      downloadCount: 87,
      tags: ["physics", "quantum mechanics", "lecture", "wave functions"],
      canEdit: false,
      accessLevel: "course"
    },
    {
      id: "6",
      title: "Statistical Analysis with R - Lab Manual",
      author: "Dr. Lisa Park",
      department: "Mathematics",
      course: "Statistics",
      module: "Lab Exercises",
      description: "Hands-on lab manual for statistical analysis using R programming language.",
      fileType: "doc",
      fileSize: 3456789,
      uploadDate: "2024-11-15T13:30:00Z",
      downloadCount: 123,
      tags: ["statistics", "r programming", "lab manual", "analysis"],
      canEdit: false,
      accessLevel: "department"
    }
  ]);

  // Filter materials based on search and filters
  const filteredMaterials = materials?.filter(material => {
    const matchesSearch = material?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         material?.author?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         material?.tags?.some(tag => tag?.toLowerCase()?.includes(searchQuery?.toLowerCase()));
    
    const matchesDepartment = !filters?.department || material?.department === getDepartmentName(filters?.department);
    const matchesCourse = !filters?.course || material?.course === getCourseName(filters?.course);
    const matchesFileType = filters?.fileTypes?.length === 0 || filters?.fileTypes?.includes(material?.fileType);
    
    let matchesQuickFilter = true;
    if (filters?.quickFilter === 'recent') {
      const weekAgo = new Date();
      weekAgo?.setDate(weekAgo?.getDate() - 7);
      matchesQuickFilter = new Date(material.uploadDate) > weekAgo;
    } else if (filters?.quickFilter === 'popular') {
      matchesQuickFilter = material?.downloadCount > 150;
    } else if (filters?.quickFilter === 'myUploads') {
      matchesQuickFilter = material?.author === currentUser?.name;
    }
    
    return matchesSearch && matchesDepartment && matchesCourse && matchesFileType && matchesQuickFilter;
  });

  // Helper functions
  const getDepartmentName = (deptId) => {
    const dept = departments?.find(d => d?.id === deptId);
    return dept ? dept?.name : '';
  };

  const getCourseName = (courseId) => {
    for (const dept of departments) {
      const course = dept?.courses?.find(c => c?.id === courseId);
      if (course) return course?.name;
    }
    return '';
  };

  // Event handlers
  const handleLogout = () => {
    console.log('Logging out...');
    navigate('/login-screen');
  };

  const handleFilterChange = (filterType, value) => {
    if (filterType === 'clear') {
      setFilters({
        department: '',
        course: '',
        fileTypes: [],
        dateRange: { start: '', end: '' },
        quickFilter: ''
      });
    } else {
      setFilters(prev => ({ ...prev, [filterType]: value }));
    }
  };

  const handleMaterialDownload = (material) => {
    // Simulate download
    setMaterials(prev => prev?.map(m => 
      m?.id === material?.id 
        ? { ...m, downloadCount: m?.downloadCount + 1 }
        : m
    ));
    
    addNotification({
      type: 'success',
      title: 'Download Started',
      message: `${material?.title} is being downloaded.`
    });
  };

  const handleMaterialPreview = (material) => {
    setSelectedMaterial(material);
    setPreviewModalOpen(true);
  };

  const handleMaterialEdit = (material) => {
    addNotification({
      type: 'info',
      title: 'Edit Material',
      message: `Edit functionality for ${material?.title} would open here.`
    });
  };

  const handleMaterialDelete = (material) => {
    setMaterials(prev => prev?.filter(m => m?.id !== material?.id));
    addNotification({
      type: 'success',
      title: 'Material Deleted',
      message: `${material?.title} has been removed from the repository.`
    });
  };

  const handleUpload = async (uploadData) => {
    setUploadLoading(true);
    
    setTimeout(() => {
      const newMaterial = {
        id: Date.now()?.toString(),
        title: uploadData?.title,
        author: currentUser?.name,
        department: getDepartmentName(uploadData?.department),
        course: getCourseName(uploadData?.course),
        module: uploadData?.module,
        description: uploadData?.description,
        fileType: uploadData?.files?.[0]?.name?.split('.')?.pop(),
        fileSize: uploadData?.files?.[0]?.size,
        uploadDate: new Date()?.toISOString(),
        downloadCount: 0,
        tags: uploadData?.tags?.split(',')?.map(tag => tag?.trim())?.filter(tag => tag),
        canEdit: true,
        accessLevel: uploadData?.accessLevel
      };
      
      setMaterials(prev => [newMaterial, ...prev]);
      setUploadLoading(false);
      setUploadModalOpen(false);
      
      addNotification({
        type: 'success',
        title: 'Upload Successful',
        message: `${uploadData?.title} has been uploaded successfully.`
      });
    }, 2000);
  };

  const handleBreadcrumbNavigate = (path) => {
    setCurrentPath(path);
  };

  const handleClearPath = () => {
    setCurrentPath([]);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header
        user={currentUser}
        notifications={{ notices: 2, messages: 1, groups: 0 }}
        onLogout={handleLogout}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        isSidebarOpen={sidebarOpen}
      />
      {/* Main Layout */}
      <div className="flex">
        {/* Navigation Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          user={currentUser}
        />

        {/* Content Area */}
        <main className="flex-1 lg:ml-64">
          <div className="flex">
            {/* Filter Sidebar */}
            <div className="hidden lg:block w-80 border-r border-border">
              <FilterSidebar
                isOpen={true}
                filters={filters}
                onFilterChange={handleFilterChange}
                departments={departments}
                fileTypes={fileTypes}
              />
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6">
              {/* Page Header */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">Academic Materials Repository</h1>
                    <p className="text-muted-foreground mt-1">
                      Access course materials and resources
                    </p>
                  </div>
                  
                  {currentUser?.role === 'faculty' && (
                    <Button
                      variant="default"
                      onClick={() => setUploadModalOpen(true)}
                      iconName="Plus"
                      iconPosition="left"
                    >
                      Upload Material
                    </Button>
                  )}
                </div>

                {/* Breadcrumb Navigation */}
                <BreadcrumbNavigation
                  currentPath={currentPath}
                  onNavigate={handleBreadcrumbNavigate}
                  onClearPath={handleClearPath}
                />
              </div>

              {/* Search and Controls */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 max-w-md">
                  <Input
                    type="search"
                    placeholder="Search materials, authors, or tags..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e?.target?.value)}
                  />
                </div>
                
                <Button
                  variant="outline"
                  onClick={() => setFilterSidebarOpen(true)}
                  className="lg:hidden"
                  iconName="Filter"
                  iconPosition="left"
                >
                  Filters
                </Button>
                
                <div className="flex items-center gap-2 border border-border rounded-lg p-1">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Icon name="Grid3X3" size={16} />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                  >
                    <Icon name="List" size={16} />
                  </Button>
                </div>
              </div>

              {/* Results Summary */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredMaterials?.length} of {materials?.length} materials
                </p>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>Sort by:</span>
                  <select className="bg-background border border-border rounded px-2 py-1 text-sm">
                    <option value="recent">Most Recent</option>
                    <option value="popular">Most Downloaded</option>
                    <option value="title">Title A-Z</option>
                    <option value="author">Author A-Z</option>
                  </select>
                </div>
              </div>

              {/* Materials Grid/List */}
              {filteredMaterials?.length > 0 ? (
                <div className={
                  viewMode === 'grid' 
                    ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" :"space-y-4"
                }>
                  {filteredMaterials?.map((material) => (
                    <MaterialCard
                      key={material?.id}
                      material={material}
                      viewMode={viewMode}
                      userRole={currentUser?.role}
                      onDownload={handleMaterialDownload}
                      onPreview={handleMaterialPreview}
                      onEdit={handleMaterialEdit}
                      onDelete={handleMaterialDelete}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-card-foreground mb-2">No materials found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search criteria or filters
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery('');
                      handleFilterChange('clear');
                    }}
                  >
                    Clear Search & Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
      {/* Mobile Filter Sidebar */}
      <FilterSidebar
        isOpen={filterSidebarOpen}
        onClose={() => setFilterSidebarOpen(false)}
        filters={filters}
        onFilterChange={handleFilterChange}
        departments={departments}
        fileTypes={fileTypes}
      />
      {/* Upload Modal */}
      <UploadModal
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        onUpload={handleUpload}
        departments={departments}
        loading={uploadLoading}
      />
      {/* Preview Modal */}
      <PreviewModal
        isOpen={previewModalOpen}
        onClose={() => setPreviewModalOpen(false)}
        material={selectedMaterial}
        onDownload={handleMaterialDownload}
      />
      {/* Notifications */}
      <NotificationToast
        notifications={notifications}
        onDismiss={removeNotification}
      />
    </div>
  );
};

export default AcademicMaterialsRepository;