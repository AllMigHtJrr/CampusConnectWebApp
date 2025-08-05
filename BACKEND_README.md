# Campus Connect Backend Implementation

This document provides a comprehensive guide to the backend implementation for the Campus Connect application, built using Netlify Functions for serverless deployment.

## 🏗️ Architecture Overview

The backend is implemented as a serverless architecture using **Netlify Functions**, which provides:

- **Scalability**: Automatic scaling based on demand
- **Cost-effectiveness**: Pay only for actual usage
- **Global CDN**: Fast response times worldwide
- **Easy deployment**: Direct integration with Netlify hosting

### Technology Stack

- **Runtime**: Node.js (Netlify Functions)
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **API Design**: RESTful endpoints
- **CORS**: Cross-Origin Resource Sharing support
- **Error Handling**: Comprehensive error responses

## 📁 File Structure

```
netlify/
├── functions/
│   ├── auth.js          # Authentication endpoints
│   ├── notices.js       # Notices management
│   └── materials.js     # Academic materials management
├── .env                 # Environment variables (local)
└── netlify.toml         # Netlify configuration

src/
├── services/
│   └── api.js          # Frontend API service layer
└── pages/
    ├── login-screen/   # Updated login integration
    ├── notices-management/  # Updated with API calls
    └── academic-materials-repository/  # Updated with API calls
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Netlify CLI (if not already installed)

```bash
npm install -g netlify-cli
```

### 3. Start Development Server

```bash
# Start the full application with Netlify Functions
npm run dev

# Or start functions separately
npm run functions:serve
```

### 4. Build for Production

```bash
npm run build
npm run functions:build
```

## 🔧 API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/login` | User login |
| POST | `/register` | User registration |
| POST | `/refresh` | Refresh access token |
| GET | `/profile` | Get user profile |
| PUT | `/profile` | Update user profile |
| POST | `/logout` | User logout |

### Notices (`/api/notices`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all notices (with filtering) |
| POST | `/` | Create new notice (faculty only) |
| GET | `/:id` | Get specific notice |
| PUT | `/:id` | Update notice (faculty only) |
| DELETE | `/:id` | Delete notice (faculty only) |
| POST | `/:id/views` | Increment view count |

### Materials (`/api/materials`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all materials (with filtering) |
| POST | `/` | Upload new material (faculty only) |
| GET | `/:id` | Get specific material |
| PUT | `/:id` | Update material (faculty only) |
| DELETE | `/:id` | Delete material (faculty only) |
| GET | `/:id/download` | Download material file |

## 🔐 Authentication System

### JWT Token Structure

```javascript
// Access Token (short-lived)
{
  "userId": "user123",
  "email": "student@university.edu",
  "role": "student",
  "iat": 1640995200,
  "exp": 1640998800  // 1 hour
}

// Refresh Token (long-lived)
{
  "userId": "user123",
  "tokenId": "refresh123",
  "iat": 1640995200,
  "exp": 1643587200  // 30 days
}
```

### Authentication Flow

1. **Login**: User provides credentials → Server validates → Returns access + refresh tokens
2. **API Calls**: Frontend includes access token in Authorization header
3. **Token Refresh**: When access token expires → Use refresh token to get new access token
4. **Logout**: Invalidate refresh token on server

### Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **Token Expiration**: Short-lived access tokens (1 hour)
- **Refresh Tokens**: Long-lived but revocable
- **CORS Protection**: Configured for specific origins
- **Input Validation**: Request body validation
- **Role-based Access**: Faculty vs Student permissions

## 📊 Data Models

### User Model

```javascript
{
  id: "user123",
  email: "student@university.edu",
  password: "hashedPassword",
  name: "Alex Johnson",
  role: "student", // "student" | "faculty"
  department: "Computer Science",
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-01T00:00:00Z"
}
```

### Notice Model

```javascript
{
  id: "notice123",
  title: "Campus Library Extended Hours",
  content: "The main library will now be open until 11 PM...",
  category: "Academic",
  priority: "medium", // "low" | "medium" | "high"
  status: "active", // "active" | "archived"
  author: "Library Administration",
  authorId: "user123",
  createdAt: "2024-01-15T10:00:00Z",
  updatedAt: "2024-01-15T10:00:00Z",
  views: 245,
  tags: ["library", "academic", "hours"]
}
```

### Material Model

```javascript
{
  id: "material123",
  title: "Introduction to Data Structures",
  description: "Comprehensive guide to fundamental data structures...",
  subject: "Data Structures",
  department: "Computer Science",
  type: "Lecture Notes", // "Lecture Notes" | "Assignment" | "Lab Manual" | "Exam"
  year: "2024",
  author: "Dr. Sarah Johnson",
  authorId: "user123",
  fileSize: "2.4 MB",
  fileType: "PDF",
  fileUrl: "https://storage.example.com/materials/file123.pdf",
  uploadDate: "2024-01-15T10:00:00Z",
  downloads: 156,
  tags: ["data structures", "algorithms", "computer science"]
}
```

## 🔄 Frontend Integration

### API Service Layer

The frontend uses a centralized API service layer (`src/services/api.js`) that provides:

- **Axios Instance**: Configured with base URL and interceptors
- **Token Management**: Automatic token refresh on 401 errors
- **Error Handling**: Consistent error responses
- **Request/Response Interceptors**: Logging and token injection

### Usage Example

```javascript
import { authAPI, noticesAPI, materialsAPI } from '../services/api';

// Login
const loginResponse = await authAPI.login({
  email: 'student@university.edu',
  password: 'password123'
});

// Get notices with filters
const noticesResponse = await noticesAPI.getNotices({
  page: 1,
  limit: 10,
  category: 'Academic',
  search: 'library'
});

// Upload material (faculty only)
const materialResponse = await materialsAPI.uploadMaterial({
  title: 'New Lecture Notes',
  description: 'Updated content...',
  file: fileObject
});
```

## 🛠️ Development Workflow

### Local Development

1. **Start Netlify Dev**: `npm run dev`
2. **Functions URL**: `http://localhost:8888/.netlify/functions`
3. **Frontend URL**: `http://localhost:5173` (Vite default)

### Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:8888/.netlify/functions

# JWT Configuration (for development only)
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-in-production

# Environment
NODE_ENV=development
```

### Testing API Endpoints

You can test the API endpoints using tools like Postman or curl:

```bash
# Login
curl -X POST http://localhost:8888/.netlify/functions/auth \
  -H "Content-Type: application/json" \
  -d '{"email":"student@university.edu","password":"password123"}'

# Get notices
curl -X GET http://localhost:8888/.netlify/functions/notices \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## 🚀 Deployment

### Netlify Deployment

1. **Connect Repository**: Link your GitHub repository to Netlify
2. **Build Settings**: Configure build commands in `netlify.toml`
3. **Environment Variables**: Set production environment variables in Netlify dashboard
4. **Deploy**: Push to main branch triggers automatic deployment

### Production Environment Variables

Set these in your Netlify dashboard:

```env
JWT_SECRET=your-production-jwt-secret
JWT_REFRESH_SECRET=your-production-refresh-secret
NODE_ENV=production
```

### Custom Domain (Optional)

1. **Add Domain**: In Netlify dashboard → Site settings → Domain management
2. **SSL Certificate**: Automatically provisioned by Netlify
3. **DNS Configuration**: Update your domain's DNS records

## 📈 Performance Optimization

### Function Optimization

- **Cold Start Reduction**: Keep functions lightweight
- **Connection Pooling**: Reuse database connections
- **Caching**: Implement Redis for frequently accessed data
- **Compression**: Enable gzip compression

### Frontend Optimization

- **Lazy Loading**: Load components on demand
- **Pagination**: Implement server-side pagination
- **Caching**: Cache API responses in localStorage
- **Error Boundaries**: Graceful error handling

## 🔍 Monitoring and Logging

### Netlify Analytics

- **Function Invocations**: Monitor function usage
- **Response Times**: Track performance metrics
- **Error Rates**: Identify and fix issues
- **Cost Analysis**: Optimize function usage

### Custom Logging

```javascript
// In your functions
console.log('Function invoked:', {
  function: 'auth',
  method: 'POST',
  path: '/login',
  timestamp: new Date().toISOString()
});
```

## 🔒 Security Best Practices

### Production Security

1. **Environment Variables**: Never commit secrets to version control
2. **JWT Secrets**: Use strong, unique secrets for production
3. **CORS Configuration**: Restrict to specific domains
4. **Rate Limiting**: Implement API rate limiting
5. **Input Validation**: Validate all user inputs
6. **HTTPS Only**: Enforce HTTPS in production

### Database Security (When Implementing)

1. **Connection Encryption**: Use SSL/TLS for database connections
2. **Parameterized Queries**: Prevent SQL injection
3. **Access Control**: Implement proper database user permissions
4. **Backup Strategy**: Regular automated backups

## 🐛 Troubleshooting

### Common Issues

1. **CORS Errors**: Check CORS configuration in functions
2. **Token Expiration**: Verify JWT secret and expiration times
3. **Function Timeout**: Optimize function performance
4. **Environment Variables**: Ensure variables are set correctly

### Debug Mode

Enable debug logging by setting `NODE_ENV=development` and checking Netlify function logs.

### Error Responses

All API endpoints return consistent error responses:

```javascript
{
  "error": true,
  "message": "Error description",
  "code": "ERROR_CODE",
  "details": {} // Additional error details
}
```

## 🔄 Database Migration (Future)

When implementing a real database:

1. **Choose Database**: MongoDB Atlas, Supabase, PlanetScale, or Fauna
2. **Schema Design**: Design optimized database schemas
3. **Migration Scripts**: Create database migration scripts
4. **Connection Pooling**: Implement connection management
5. **Backup Strategy**: Set up automated backups

## 📚 Additional Resources

- [Netlify Functions Documentation](https://docs.netlify.com/functions/overview/)
- [JWT.io](https://jwt.io/) - JWT token debugging
- [bcryptjs Documentation](https://github.com/dcodeIO/bcrypt.js/)
- [Axios Documentation](https://axios-http.com/)

## 🤝 Contributing

1. **Fork Repository**: Create your own fork
2. **Feature Branch**: Create a feature branch
3. **Code Review**: Submit a pull request
4. **Testing**: Ensure all tests pass
5. **Documentation**: Update relevant documentation

---

This backend implementation provides a solid foundation for the Campus Connect application with room for future enhancements and scaling. 