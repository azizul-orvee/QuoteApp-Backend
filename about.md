# Quotes App Backend - Project Overview

## 🎯 Project Description
A **Node.js backend API** for a quotes application where authenticated users can create, read, update, delete quotes and react to them with likes/dislikes. This is a full-featured REST API with user authentication, content management, and social interaction capabilities.

## 🏗️ Architecture & Tech Stack
- **Runtime**: Node.js with Express.js framework
- **Database**: MySQL with TypeORM integration
- **Authentication**: JWT (JSON Web Tokens) with bcrypt password hashing
- **Validation**: Joi for input validation and sanitization
- **Security**: CORS enabled, password hashing, JWT expiration
- **Performance**: MySQL connection pooling, optimized indexes, efficient pagination

## 🚀 Core Features

### 1. User Authentication System
- User registration and login with email/password
- JWT token-based authentication (7-day expiration)
- Password hashing with bcrypt (12 salt rounds)
- Profile management (view, update)
- Public profile access

### 2. Quotes Management (CRUD Operations)
- **Create**: Authenticated users can post new quotes
- **Read**: Public access to all quotes with pagination, search, and filtering
- **Update**: Quote owners can edit their quotes
- **Delete**: Quote owners can remove their quotes
- **Search**: Find quotes by content or author
- **User-specific**: Get quotes by specific user

### 3. Reactions System
- **Like/Unlike**: Users can like or remove likes from quotes
- **Dislike/Undislike**: Users can dislike or remove dislikes from quotes
- **Reaction tracking**: Counts stored for performance
- **Unique constraints**: One reaction per user per quote

### 4. Advanced Features
- **Pagination**: Configurable page size (default: 10, max: 100)
- **Sorting**: By creation date, likes count, update time
- **Filtering**: By user, date ranges, reaction counts
- **Search**: Full-text search across quote content and author names

## 📁 Project Structure
```
Backend/
├── config/
│   ├── database.js     # Database connection & TypeORM setup
│   └── db.js          # MySQL configuration
├── controllers/
│   ├── authController.js      # User authentication logic
│   ├── quoteController.js     # Quotes CRUD operations
│   └── reactionController.js  # Like/dislike management
├── middleware/
│   ├── auth.js               # JWT authentication middleware
│   └── validation.js         # Input validation with Joi
├── database/
│   └── schema.sql            # MySQL database schema
├── entities/                  # TypeORM entity definitions
│   ├── User.js
│   ├── Quote.js
│   └── Reaction.js
├── routes/
│   ├── auth.js               # Authentication endpoints
│   ├── quotes.js             # Quotes & reactions endpoints
│   └── reactions.js          # Reactions management
├── utils/
│   └── helpers.js            # Utility functions
├── index.js                  # Main server entry point
└── package.json              # Dependencies & scripts
```

## 🗄️ Database Schema

### Users Table
- `id` (Primary Key, Auto-increment)
- `username` (Unique, 50 chars)
- `email` (Unique, 100 chars)
- `password` (Hashed, 255 chars)
- `created_at`, `updated_at` (Timestamps)

### Quotes Table
- `id` (Primary Key, Auto-increment)
- `content` (Text content)
- `author_id` (Foreign key to users)
- `author_name` (Username for quick access)
- `likes_count`, `dislikes_count` (Performance counters)
- `created_at`, `updated_at` (Timestamps)

### Reactions Table
- `id` (Primary Key, Auto-increment)
- `user_id` (Foreign key to users)
- `quote_id` (Foreign key to quotes)
- `reaction_type` (ENUM: 'like' or 'dislike')
- `created_at` (Timestamp)
- **Unique constraint**: One reaction per user per quote

## 🔌 API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /register` - User registration
- `POST /login` - User login
- `GET /me` - Get current user profile (protected)
- `PUT /profile` - Update user profile (protected)
- `GET /profile/:userId` - Get public user profile

### Quotes Routes (`/api/quotes`)
- `GET /` - Get all quotes (public, with pagination/filtering)
- `POST /` - Create new quote (authenticated)
- `GET /:id` - Get specific quote (public)
- `PUT /:id` - Update quote (owner only)
- `DELETE /:id` - Delete quote (owner only)
- `GET /user/:userId` - Get quotes by user (public)
- `GET /search` - Search quotes (public)

### Reaction Routes (Integrated in quotes)
- `POST /:id/like` - Toggle like (authenticated)
- `POST /:id/dislike` - Toggle dislike (authenticated)
- `GET /:id/user-reaction` - Get user's reaction (authenticated)
- `GET /:id/reactions` - Get all reactions for quote (public)

## 🔧 Query Parameters

### Pagination
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)

### Sorting
- `sortBy` - Field: `created_at`, `likes_count`, `updated_at`
- `order` - Direction: `asc` or `desc`

### Search
- `q` - Search query (required for search endpoint)

## 🔒 Security Features
- **Password Security**: bcrypt hashing with 12 salt rounds
- **JWT Authentication**: 7-day token expiration
- **Input Validation**: Joi schema validation for all inputs
- **SQL Injection Prevention**: Parameterized queries via TypeORM
- **CORS Configuration**: Cross-origin request handling
- **Rate Limiting Ready**: Infrastructure prepared for implementation

## 🚀 Performance Features
- **Database Optimization**: MySQL indexes on frequently queried fields
- **Connection Pooling**: Efficient database connection management
- **Counter Columns**: Fast access to like/dislike counts
- **Pagination**: Efficient large dataset handling
- **Foreign Key Relationships**: Data integrity and performance

## 🛠️ Development & Deployment

### Environment Variables Required
```env
DB_HOST=localhost          # MySQL host
DB_USER=root              # MySQL username
DB_PASSWORD=your_password # MySQL password
DB_NAME=quotes_app        # Database name
DB_PORT=3306              # MySQL port
JWT_SECRET=your_secret    # JWT signing key
PORT=5000                 # Server port
NODE_ENV=development      # Environment mode
```

### Available Scripts
- `npm start` - Production server
- `npm run dev` - Development with nodemon
- `npm run typeorm` - TypeORM CLI commands

### Database Setup
1. Create MySQL database
2. Run `database/schema.sql` to create tables
3. Configure environment variables
4. Start server with `npm start`

## 🎯 Use Cases
- **Social Media Platform**: Users share and interact with inspirational quotes
- **Content Management**: Admin users manage quote collections
- **API Service**: Frontend applications consume quote data
- **Learning Platform**: Educational content with user engagement
- **Community Building**: Users connect through shared interests

## 🔮 Future Enhancements
- Rate limiting implementation
- User roles and permissions
- Quote categories and tags
- Advanced analytics and reporting
- Real-time notifications
- API documentation with Swagger
- Unit and integration tests
- Docker containerization
- Redis caching for performance
- WebSocket support for real-time features

## 📊 Current Status
✅ **Completed**: Core API, authentication, CRUD operations, reactions system
✅ **Completed**: Database schema, validation, error handling
✅ **Completed**: Pagination, search, filtering, sorting
🔄 **Ready for**: Rate limiting, testing, documentation
🔄 **Ready for**: Performance optimization, monitoring

This backend provides a solid foundation for a quotes application with full user management, content creation, and social interaction capabilities. The architecture is scalable and ready for production deployment with proper environment configuration.
