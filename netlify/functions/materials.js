const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Mock database - In production, use a real database
let materials = [
  {
    id: "1",
    title: "Introduction to React Hooks - Complete Guide",
    author: "Dr. Sarah Johnson",
    authorId: 2,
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
    accessLevel: "public",
    fileUrl: "https://example.com/files/react-hooks-guide.pdf"
  },
  {
    id: "2",
    title: "Data Structures and Algorithms - Lecture Notes",
    author: "Dr. Michael Chen",
    authorId: 4,
    department: "Computer Science",
    course: "Data Structures",
    module: "Core Algorithms",
    description: "Complete lecture notes covering fundamental data structures and algorithms with implementation examples.",
    fileType: "pdf",
    fileSize: 1890456,
    uploadDate: "2024-11-28T14:20:00Z",
    downloadCount: 156,
    tags: ["algorithms", "data-structures", "programming"],
    canEdit: true,
    accessLevel: "department",
    fileUrl: "https://example.com/files/dsa-notes.pdf"
  }
];

exports.handler = async (event, context) => {
  // Enable CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS'
  };

  // Handle preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }

  try {
    const { httpMethod, path, queryStringParameters } = event;
    const body = event.body ? JSON.parse(event.body) : {};

    // Route handling
    if (httpMethod === 'GET' && path.endsWith('/materials')) {
      return await handleGetMaterials(queryStringParameters, headers);
    } else if (httpMethod === 'GET' && path.includes('/materials/')) {
      const materialId = path.split('/').pop();
      return await handleGetMaterial(materialId, headers);
    } else if (httpMethod === 'POST' && path.endsWith('/materials')) {
      return await handleUploadMaterial(body, event, headers);
    } else if (httpMethod === 'PUT' && path.includes('/materials/')) {
      const materialId = path.split('/').pop();
      return await handleUpdateMaterial(materialId, body, event, headers);
    } else if (httpMethod === 'DELETE' && path.includes('/materials/')) {
      const materialId = path.split('/').pop();
      return await handleDeleteMaterial(materialId, event, headers);
    } else if (httpMethod === 'POST' && path.includes('/materials/') && path.endsWith('/download')) {
      const materialId = path.split('/')[path.split('/').length - 2];
      return await handleDownloadMaterial(materialId, headers);
    }

    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({ error: 'Endpoint not found' })
    };

  } catch (error) {
    console.error('Materials function error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};

async function handleGetMaterials(queryParams, headers) {
  let filteredMaterials = [...materials];

  // Apply filters
  if (queryParams?.department) {
    filteredMaterials = filteredMaterials.filter(material => 
      material.department.toLowerCase() === queryParams.department.toLowerCase()
    );
  }

  if (queryParams?.course) {
    filteredMaterials = filteredMaterials.filter(material => 
      material.course.toLowerCase().includes(queryParams.course.toLowerCase())
    );
  }

  if (queryParams?.fileType) {
    const fileTypes = queryParams.fileType.split(',');
    filteredMaterials = filteredMaterials.filter(material => 
      fileTypes.includes(material.fileType.toLowerCase())
    );
  }

  if (queryParams?.search) {
    const searchTerm = queryParams.search.toLowerCase();
    filteredMaterials = filteredMaterials.filter(material =>
      material.title.toLowerCase().includes(searchTerm) ||
      material.description.toLowerCase().includes(searchTerm) ||
      material.author.toLowerCase().includes(searchTerm) ||
      material.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  }

  if (queryParams?.dateFrom) {
    filteredMaterials = filteredMaterials.filter(material =>
      new Date(material.uploadDate) >= new Date(queryParams.dateFrom)
    );
  }

  if (queryParams?.dateTo) {
    filteredMaterials = filteredMaterials.filter(material =>
      new Date(material.uploadDate) <= new Date(queryParams.dateTo)
    );
  }

  // Sort options
  const sortBy = queryParams?.sortBy || 'uploadDate';
  const sortOrder = queryParams?.sortOrder || 'desc';

  filteredMaterials.sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'author':
        comparison = a.author.localeCompare(b.author);
        break;
      case 'uploadDate':
        comparison = new Date(a.uploadDate) - new Date(b.uploadDate);
        break;
      case 'downloadCount':
        comparison = a.downloadCount - b.downloadCount;
        break;
      default:
        comparison = new Date(a.uploadDate) - new Date(b.uploadDate);
    }

    return sortOrder === 'desc' ? -comparison : comparison;
  });

  // Pagination
  const page = parseInt(queryParams?.page) || 1;
  const limit = parseInt(queryParams?.limit) || 12;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedMaterials = filteredMaterials.slice(startIndex, endIndex);

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({
      materials: paginatedMaterials,
      pagination: {
        page,
        limit,
        total: filteredMaterials.length,
        totalPages: Math.ceil(filteredMaterials.length / limit)
      }
    })
  };
}

async function handleGetMaterial(materialId, headers) {
  const material = materials.find(m => m.id === materialId);
  
  if (!material) {
    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({ error: 'Material not found' })
    };
  }

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({ material })
  };
}

async function handleUploadMaterial(body, event, headers) {
  const token = event.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'No token provided' })
    };
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Check if user is faculty
    if (decoded.role !== 'faculty') {
      return {
        statusCode: 403,
        headers,
        body: JSON.stringify({ error: 'Only faculty can upload materials' })
      };
    }

    const { 
      title, 
      description, 
      department, 
      course, 
      module, 
      tags, 
      accessLevel,
      fileType,
      fileSize,
      fileUrl
    } = body;

    if (!title || !description || !department || !fileType || !fileSize) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Title, description, department, fileType, and fileSize are required' })
      };
    }

    const newMaterial = {
      id: Date.now().toString(),
      title,
      author: decoded.name || 'Faculty Member',
      authorId: decoded.userId,
      department,
      course: course || '',
      module: module || '',
      description,
      fileType: fileType.toLowerCase(),
      fileSize: parseInt(fileSize),
      uploadDate: new Date().toISOString(),
      downloadCount: 0,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      canEdit: true,
      accessLevel: accessLevel || 'public',
      fileUrl: fileUrl || `https://example.com/files/${Date.now()}.${fileType}`
    };

    materials.unshift(newMaterial);

    return {
      statusCode: 201,
      headers,
      body: JSON.stringify({ material: newMaterial })
    };
  } catch (error) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'Invalid token' })
    };
  }
}

async function handleUpdateMaterial(materialId, body, event, headers) {
  const token = event.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'No token provided' })
    };
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const materialIndex = materials.findIndex(m => m.id === materialId);
    
    if (materialIndex === -1) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Material not found' })
      };
    }

    const material = materials[materialIndex];
    
    // Check if user is the author or has faculty role
    if (material.authorId !== decoded.userId && decoded.role !== 'faculty') {
      return {
        statusCode: 403,
        headers,
        body: JSON.stringify({ error: 'Not authorized to edit this material' })
      };
    }

    const updatedMaterial = {
      ...material,
      ...body,
      updatedAt: new Date().toISOString()
    };

    materials[materialIndex] = updatedMaterial;

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ material: updatedMaterial })
    };
  } catch (error) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'Invalid token' })
    };
  }
}

async function handleDeleteMaterial(materialId, event, headers) {
  const token = event.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'No token provided' })
    };
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const materialIndex = materials.findIndex(m => m.id === materialId);
    
    if (materialIndex === -1) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Material not found' })
      };
    }

    const material = materials[materialIndex];
    
    // Check if user is the author or has faculty role
    if (material.authorId !== decoded.userId && decoded.role !== 'faculty') {
      return {
        statusCode: 403,
        headers,
        body: JSON.stringify({ error: 'Not authorized to delete this material' })
      };
    }

    materials.splice(materialIndex, 1);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ message: 'Material deleted successfully' })
    };
  } catch (error) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'Invalid token' })
    };
  }
}

async function handleDownloadMaterial(materialId, headers) {
  const materialIndex = materials.findIndex(m => m.id === materialId);
  
  if (materialIndex === -1) {
    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({ error: 'Material not found' })
    };
  }

  materials[materialIndex].downloadCount += 1;

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({ 
      downloadUrl: materials[materialIndex].fileUrl,
      downloadCount: materials[materialIndex].downloadCount
    })
  };
} 