# Quotes App Backend API

A Node.js backend API for a quotes application where authenticated users can create, read, update, delete quotes and react to them with likes/dislikes.

## 🚀 Features

- **User Authentication**: Register, login, and profile management with JWT
- **Quotes Management**: Full CRUD operations with pagination and search
- **Reactions System**: Like/unlike and dislike/undislike quotes
- **Advanced Features**: Pagination, search, filtering, and sorting
- **Security**: Password hashing, JWT tokens, input validation
- **Performance**: MySQL with optimized queries and indexes

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL with mysql2 driver
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcrypt
- **Validation**: Joi
- **CORS**: Enable cross-origin requests

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   # Database Configuration
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=quotes_app
   DB_PORT=3306

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

   # Server Configuration
   PORT=5000
   NODE_ENV=development
   ```

4. **Set up MySQL database**
   ```bash
   # Connect to MySQL
   mysql -u root -p

   # Run the schema file
   source database/schema.sql
   ```

5. **Start the server**
   ```bash
   npm start
   ```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile
- `GET /api/auth/profile/:userId` - Get public user profile

### Quotes
- `GET /api/quotes` - Get all quotes (with pagination, sorting, filtering)
- `POST /api/quotes` - Create new quote (authenticated)
- `GET /api/quotes/:id` - Get specific quote
- `PUT /api/quotes/:id` - Update quote (owner only)
- `DELETE /api/quotes/:id` - Delete quote (owner only)
- `GET /api/quotes/user/:userId` - Get quotes by specific user
- `GET /api/quotes/search` - Search quotes by content or author

### Reactions
- `POST /api/reactions/quotes/:id/like` - Like/unlike quote
- `POST /api/reactions/quotes/:id/dislike` - Dislike/undislike quote
- `GET /api/reactions/quotes/:id/user-reaction` - Get user's reaction
- `GET /api/reactions/quotes/:id/reactions` - Get all reactions for a quote

## 🔧 Query Parameters

### Pagination
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)

### Sorting
- `sortBy` - Field to sort by (`created_at`, `likes_count`, `updated_at`)
- `order` - Sort order (`asc`, `desc`)

### Search
- `q` - Search query (required)

## 📝 Usage Examples

### User Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### User Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Quote
```bash
curl -X POST http://localhost:5000/api/quotes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "content": "Be the change you wish to see in the world."
  }'
```

### Get Quotes with Pagination
```bash
curl "http://localhost:5000/api/quotes?page=1&limit=5&sortBy=created_at&order=desc"
```

### Search Quotes
```bash
curl "http://localhost:5000/api/quotes/search?q=change&page=1&limit=10"
```

### Like a Quote
```bash
curl -X POST http://localhost:5000/api/reactions/quotes/1/like \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🗄️ Database Schema

### Users Table
- `id` - Primary key
- `username` - Unique username
- `email` - Unique email
- `password` - Hashed password
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### Quotes Table
- `id` - Primary key
- `content` - Quote text
- `author_id` - Foreign key to users
- `author_name` - Author's username
- `likes_count` - Number of likes
- `dislikes_count` - Number of dislikes
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### Reactions Table
- `id` - Primary key
- `user_id` - Foreign key to users
- `quote_id` - Foreign key to quotes
- `reaction_type` - 'like' or 'dislike'
- `created_at` - Creation timestamp

## 🔒 Security Features

- Password hashing with bcrypt (12 salt rounds)
- JWT token authentication with 7-day expiration
- Input validation and sanitization
- SQL injection prevention
- CORS configuration
- Rate limiting ready

## 🚀 Performance Features

- MySQL connection pooling
- Optimized database indexes
- Efficient pagination queries
- Counter columns for fast access
- Proper foreign key relationships

## 🧪 Testing

Test the API endpoints using tools like:
- Postman
- Insomnia
- cURL
- Thunder Client (VS Code extension)

## 📁 Project Structure

```
Backend/
├── config/
│   └── db.js              # Database configuration
├── controllers/
│   ├── authController.js   # Authentication logic
│   ├── quoteController.js  # Quotes CRUD operations
│   └── reactionController.js # Reactions management
├── middleware/
│   ├── auth.js            # JWT authentication
│   └── validation.js      # Input validation
├── database/
│   └── schema.sql         # Database schema
├── routes/
│   ├── auth.js            # Authentication routes
│   ├── quotes.js          # Quotes routes
│   └── reactions.js       # Reactions routes
├── utils/
│   └── helpers.js         # Utility functions
├── index.js               # Main server file
├── package.json           # Dependencies
└── README.md              # This file
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues or have questions:
1. Check the console logs for error messages
2. Verify your MySQL connection settings
3. Ensure all environment variables are set correctly
4. Check that the database schema has been created

## 🔮 Future Enhancements

- Rate limiting implementation
- User roles and permissions
- Quote categories and tags
- Advanced analytics and reporting
- Real-time notifications
- API documentation with Swagger
- Unit and integration tests
- Docker containerization
