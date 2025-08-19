# Quotes App Backend API - Development Plan

## Project Overview
A Node.js backend API for a quotes application where authenticated users can create, read, update, delete quotes and react to them with likes/dislikes.

## Core Features
1. **User Authentication & Authorization**
   - User registration and login
   - JWT token-based authentication
   - Password hashing with bcrypt

2. **Quotes Management**
   - Create new quotes (authenticated users only)
   - Read all quotes (public - homepage)
   - Update quotes (owner only)
   - Delete quotes (owner only)
   - Get quotes by user

3. **Reactions System**
   - Like/unlike quotes (authenticated users)
   - Dislike/undislike quotes (authenticated users)
   - Track reaction counts per quote

## Technical Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL with mysql2 driver
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcrypt
- **Validation**: Joi or express-validator
- **CORS**: Enable cross-origin requests
- **Environment**: dotenv for configuration

## API Endpoints Structure

### Authentication Routes
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile
- `GET /api/auth/profile/:userId` - Get public user profile

### Quotes Routes
- `GET /api/quotes` - Get all quotes (public) with pagination, search, and filtering
- `POST /api/quotes` - Create new quote (authenticated)
- `GET /api/quotes/:id` - Get specific quote
- `PUT /api/quotes/:id` - Update quote (owner only)
- `DELETE /api/quotes/:id` - Delete quote (owner only)
- `GET /api/quotes/user/:userId` - Get quotes by specific user with pagination
- `GET /api/quotes/search` - Search quotes by content or author

### Reactions Routes
- `POST /api/quotes/:id/like` - Like/unlike quote
- `POST /api/quotes/:id/dislike` - Dislike/undislike quote

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Quotes Table
```sql
CREATE TABLE quotes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  content TEXT NOT NULL,
  author_id INT NOT NULL,
  author_name VARCHAR(50) NOT NULL,
  likes_count INT DEFAULT 0,
  dislikes_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### Reactions Table
```sql
CREATE TABLE reactions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  quote_id INT NOT NULL,
  reaction_type ENUM('like', 'dislike') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (quote_id) REFERENCES quotes(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_quote (user_id, quote_id)
);
```

### Indexes for Performance
```sql
CREATE INDEX idx_quotes_author ON quotes(author_id);
CREATE INDEX idx_quotes_created ON quotes(created_at);
CREATE INDEX idx_reactions_user ON reactions(user_id);
CREATE INDEX idx_reactions_quote ON reactions(quote_id);
```

## Security Features
- Password hashing with bcrypt
- JWT token expiration
- Input validation and sanitization
- Rate limiting (optional)
- CORS configuration

## File Structure
```
Backend/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── quoteController.js
│   └── reactionController.js
├── middleware/
│   ├── auth.js
│   └── validation.js
├── database/
│   ├── schema.sql
│   └── migrations/
├── routes/
│   ├── auth.js
│   ├── quotes.js
│   └── reactions.js
├── utils/
│   └── helpers.js
├── .env
├── .gitignore
├── index.js
├── package.json
└── PLANS.md
```

## Development Phases
1. **Phase 1**: Basic Express server setup and MongoDB connection
2. **Phase 2**: User authentication system (register, login, JWT)
3. **Phase 3**: Quotes CRUD operations
4. **Phase 4**: Reactions system (likes/dislikes)
5. **Phase 5**: Input validation and error handling
6. **Phase 6**: Testing and optimization

## Dependencies to Install
- express
- mysql2
- bcryptjs
- jsonwebtoken
- cors
- dotenv
- joi (for validation)
- express-rate-limit (optional)

## Environment Variables
- `DB_HOST` - MySQL host (default: localhost)
- `DB_USER` - MySQL username
- `DB_PASSWORD` - MySQL password
- `DB_NAME` - MySQL database name
- `DB_PORT` - MySQL port (default: 3306)
- `JWT_SECRET` - Secret key for JWT tokens
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
