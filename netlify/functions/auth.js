const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Mock database - In production, use a real database
const users = [
  {
    id: 1,
    name: "Alex Johnson",
    email: "alex.johnson@campusconnect.edu",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
    role: "student",
    department: "Computer Science",
    semester: "6th Semester",
    studentId: "CS2021001",
    avatar: null,
    createdAt: "2024-01-15T10:00:00Z"
  },
  {
    id: 2,
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@campusconnect.edu",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
    role: "faculty",
    department: "Computer Science",
    avatar: null,
    createdAt: "2024-01-10T10:00:00Z"
  }
];

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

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
    const { httpMethod, path } = event;
    const body = event.body ? JSON.parse(event.body) : {};

    // Route handling
    if (httpMethod === 'POST' && path.endsWith('/login')) {
      return await handleLogin(body, headers);
    } else if (httpMethod === 'POST' && path.endsWith('/register')) {
      return await handleRegister(body, headers);
    } else if (httpMethod === 'POST' && path.endsWith('/logout')) {
      return await handleLogout(headers);
    } else if (httpMethod === 'GET' && path.endsWith('/profile')) {
      return await handleGetProfile(event, headers);
    } else if (httpMethod === 'PUT' && path.endsWith('/profile')) {
      return await handleUpdateProfile(body, event, headers);
    } else if (httpMethod === 'POST' && path.endsWith('/refresh')) {
      return await handleRefreshToken(body, headers);
    }

    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({ error: 'Endpoint not found' })
    };

  } catch (error) {
    console.error('Auth function error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};

async function handleLogin(body, headers) {
  const { email, password } = body;

  if (!email || !password) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: 'Email and password are required' })
    };
  }

  const user = users.find(u => u.email === email);
  if (!user) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'Invalid credentials' })
    };
  }

  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'Invalid credentials' })
    };
  }

  const token = jwt.sign(
    { 
      userId: user.id, 
      email: user.email, 
      role: user.role 
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  const refreshToken = jwt.sign(
    { userId: user.id },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  // Remove password from response
  const { password: _, ...userWithoutPassword } = user;

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({
      user: userWithoutPassword,
      token,
      refreshToken
    })
  };
}

async function handleRegister(body, headers) {
  const { name, email, password, role, department, studentId } = body;

  if (!name || !email || !password || !role) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: 'Name, email, password, and role are required' })
    };
  }

  // Check if user already exists
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return {
      statusCode: 409,
      headers,
      body: JSON.stringify({ error: 'User already exists' })
    };
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create new user
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password: hashedPassword,
    role,
    department: department || null,
    studentId: studentId || null,
    avatar: null,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);

  const token = jwt.sign(
    { 
      userId: newUser.id, 
      email: newUser.email, 
      role: newUser.role 
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  const { password: _, ...userWithoutPassword } = newUser;

  return {
    statusCode: 201,
    headers,
    body: JSON.stringify({
      user: userWithoutPassword,
      token
    })
  };
}

async function handleLogout(headers) {
  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({ message: 'Logged out successfully' })
  };
}

async function handleGetProfile(event, headers) {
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
    const user = users.find(u => u.id === decoded.userId);
    
    if (!user) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'User not found' })
      };
    }

    const { password: _, ...userWithoutPassword } = user;

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ user: userWithoutPassword })
    };
  } catch (error) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'Invalid token' })
    };
  }
}

async function handleUpdateProfile(body, event, headers) {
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
    const userIndex = users.findIndex(u => u.id === decoded.userId);
    
    if (userIndex === -1) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'User not found' })
      };
    }

    // Update user data
    const updatedUser = { ...users[userIndex], ...body };
    users[userIndex] = updatedUser;

    const { password: _, ...userWithoutPassword } = updatedUser;

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ user: userWithoutPassword })
    };
  } catch (error) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'Invalid token' })
    };
  }
}

async function handleRefreshToken(body, headers) {
  const { refreshToken } = body;

  if (!refreshToken) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: 'Refresh token is required' })
    };
  }

  try {
    const decoded = jwt.verify(refreshToken, JWT_SECRET);
    const user = users.find(u => u.id === decoded.userId);
    
    if (!user) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'User not found' })
      };
    }

    const newToken = jwt.sign(
      { 
        userId: user.id, 
        email: user.email, 
        role: user.role 
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ token: newToken })
    };
  } catch (error) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: 'Invalid refresh token' })
    };
  }
} 