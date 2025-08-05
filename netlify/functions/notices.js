const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Mock database - In production, use a real database
let notices = [
  {
    id: 1,
    title: "Mid-Semester Examination Schedule Released",
    content: `The mid-semester examination schedule for all departments has been finalized and is now available for download.\n\nKey Details:\n• Examinations will commence from March 15, 2024\n• Duration: 2 hours per subject\n• Reporting time: 30 minutes before exam\n• Students must carry valid ID cards\n• Mobile phones are strictly prohibited\n\nPlease check the detailed schedule attached and plan your preparation accordingly. Any queries regarding the schedule should be directed to the respective department offices.`,
    category: "Academics",
    author: "Dr. Sarah Johnson",
    authorId: 2,
    department: "All Departments",
    createdAt: "2024-03-01T10:30:00Z",
    updatedAt: "2024-03-01T10:30:00Z",
    isPinned: true,
    isUrgent: false,
    views: 245,
    attachments: [
      {
        name: "Mid_Sem_Schedule_2024.pdf",
        size: "2.4 MB",
        type: "application/pdf",
        url: "https://example.com/files/mid-sem-schedule.pdf"
      }
    ]
  },
  {
    id: 2,
    title: "Library Extended Hours During Exam Period",
    content: `The Central Library will extend its operating hours during the examination period to support student preparation.\n\nExtended Hours:\n• Monday to Friday: 7:00 AM - 11:00 PM\n• Saturday: 8:00 AM - 10:00 PM\n• Sunday: 9:00 AM - 9:00 PM\n\nAdditional Services:\n• 24/7 reading room access for final year students\n• Extended computer lab hours\n• Group study rooms available on booking\n• Printing and scanning services till 10:30 PM\n\nStudents are requested to maintain silence and follow library guidelines.`,
    category: "General",
    author: "Library Administration",
    authorId: 3,
    department: "Administration",
    createdAt: "2024-02-28T14:15:00Z",
    updatedAt: "2024-02-28T14:15:00Z",
    isPinned: false,
    isUrgent: false,
    views: 189,
    attachments: []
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
    if (httpMethod === 'GET' && path.endsWith('/notices')) {
      return await handleGetNotices(queryStringParameters, headers);
    } else if (httpMethod === 'GET' && path.includes('/notices/')) {
      const noticeId = path.split('/').pop();
      return await handleGetNotice(noticeId, headers);
    } else if (httpMethod === 'POST' && path.endsWith('/notices')) {
      return await handleCreateNotice(body, event, headers);
    } else if (httpMethod === 'PUT' && path.includes('/notices/')) {
      const noticeId = path.split('/').pop();
      return await handleUpdateNotice(noticeId, body, event, headers);
    } else if (httpMethod === 'DELETE' && path.includes('/notices/')) {
      const noticeId = path.split('/').pop();
      return await handleDeleteNotice(noticeId, event, headers);
    } else if (httpMethod === 'POST' && path.includes('/notices/') && path.endsWith('/view')) {
      const noticeId = path.split('/')[path.split('/').length - 2];
      return await handleIncrementViews(noticeId, headers);
    }

    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({ error: 'Endpoint not found' })
    };

  } catch (error) {
    console.error('Notices function error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};

async function handleGetNotices(queryParams, headers) {
  let filteredNotices = [...notices];

  // Apply filters
  if (queryParams?.category) {
    filteredNotices = filteredNotices.filter(notice => 
      notice.category.toLowerCase() === queryParams.category.toLowerCase()
    );
  }

  if (queryParams?.department) {
    filteredNotices = filteredNotices.filter(notice => 
      notice.department.toLowerCase().includes(queryParams.department.toLowerCase())
    );
  }

  if (queryParams?.urgent === 'true') {
    filteredNotices = filteredNotices.filter(notice => notice.isUrgent);
  }

  if (queryParams?.pinned === 'true') {
    filteredNotices = filteredNotices.filter(notice => notice.isPinned);
  }

  if (queryParams?.search) {
    const searchTerm = queryParams.search.toLowerCase();
    filteredNotices = filteredNotices.filter(notice =>
      notice.title.toLowerCase().includes(searchTerm) ||
      notice.content.toLowerCase().includes(searchTerm) ||
      notice.author.toLowerCase().includes(searchTerm)
    );
  }

  // Sort by pinned first, then by date
  filteredNotices.sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  // Pagination
  const page = parseInt(queryParams?.page) || 1;
  const limit = parseInt(queryParams?.limit) || 10;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedNotices = filteredNotices.slice(startIndex, endIndex);

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({
      notices: paginatedNotices,
      pagination: {
        page,
        limit,
        total: filteredNotices.length,
        totalPages: Math.ceil(filteredNotices.length / limit)
      }
    })
  };
}

async function handleGetNotice(noticeId, headers) {
  const notice = notices.find(n => n.id === parseInt(noticeId));
  
  if (!notice) {
    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({ error: 'Notice not found' })
    };
  }

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({ notice })
  };
}

async function handleCreateNotice(body, event, headers) {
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
        body: JSON.stringify({ error: 'Only faculty can create notices' })
      };
    }

    const { title, content, category, department, isUrgent, isPinned, attachments } = body;

    if (!title || !content || !category) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Title, content, and category are required' })
      };
    }

    const newNotice = {
      id: notices.length + 1,
      title,
      content,
      category,
      author: decoded.name || 'Faculty Member',
      authorId: decoded.userId,
      department: department || 'All Departments',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isPinned: isPinned || false,
      isUrgent: isUrgent || false,
      views: 0,
      attachments: attachments || []
    };

    notices.unshift(newNotice);

    return {
      statusCode: 201,
      headers,
      body: JSON.stringify({ notice: newNotice })
    };
  } catch (error) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'Invalid token' })
    };
  }
}

async function handleUpdateNotice(noticeId, body, event, headers) {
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
    const noticeIndex = notices.findIndex(n => n.id === parseInt(noticeId));
    
    if (noticeIndex === -1) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Notice not found' })
      };
    }

    const notice = notices[noticeIndex];
    
    // Check if user is the author or has faculty role
    if (notice.authorId !== decoded.userId && decoded.role !== 'faculty') {
      return {
        statusCode: 403,
        headers,
        body: JSON.stringify({ error: 'Not authorized to edit this notice' })
      };
    }

    const updatedNotice = {
      ...notice,
      ...body,
      updatedAt: new Date().toISOString()
    };

    notices[noticeIndex] = updatedNotice;

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ notice: updatedNotice })
    };
  } catch (error) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'Invalid token' })
    };
  }
}

async function handleDeleteNotice(noticeId, event, headers) {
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
    const noticeIndex = notices.findIndex(n => n.id === parseInt(noticeId));
    
    if (noticeIndex === -1) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Notice not found' })
      };
    }

    const notice = notices[noticeIndex];
    
    // Check if user is the author or has faculty role
    if (notice.authorId !== decoded.userId && decoded.role !== 'faculty') {
      return {
        statusCode: 403,
        headers,
        body: JSON.stringify({ error: 'Not authorized to delete this notice' })
      };
    }

    notices.splice(noticeIndex, 1);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ message: 'Notice deleted successfully' })
    };
  } catch (error) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'Invalid token' })
    };
  }
}

async function handleIncrementViews(noticeId, headers) {
  const noticeIndex = notices.findIndex(n => n.id === parseInt(noticeId));
  
  if (noticeIndex === -1) {
    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({ error: 'Notice not found' })
    };
  }

  notices[noticeIndex].views += 1;

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({ views: notices[noticeIndex].views })
  };
} 