const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getUserRepository } = require('../config/database');
const { formatResponse, formatError } = require('../utils/helpers');

class AuthController {
  /**
   * User registration
   */
  static async register(req, res) {
    try {
      const { username, email, password } = req.body;
      const userRepository = getUserRepository();

      // Check if user already exists
      const existingUser = await userRepository.findOne({
        where: [
          { username },
          { email }
        ]
      });

      if (existingUser) {
        const { response, statusCode } = formatError(
          'Username or email already exists',
          null,
          409
        );
        return res.status(statusCode).json(response);
      }

      // Hash password
      const saltRounds = 12;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      // Create user
      const user = userRepository.create({
        username,
        email,
        password: hashedPassword
      });

      const savedUser = await userRepository.save(user);

      // Generate JWT token
      const token = jwt.sign(
        { userId: savedUser.id },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      const response = formatResponse(
        true,
        'User registered successfully',
        {
          user: {
            id: savedUser.id,
            username: savedUser.username,
            email: savedUser.email,
            created_at: savedUser.created_at
          },
          token
        }
      );

      res.status(201).json(response);
    } catch (error) {
      console.error('Registration error:', error);
      const { response, statusCode } = formatError(
        'Failed to register user',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }

  /**
   * User login
   */
  static async login(req, res) {
    try {
      const { email, password } = req.body;
      const userRepository = getUserRepository();

      // Find user by email
      const user = await userRepository.findOne({
        where: { email }
      });

      if (!user) {
        const { response, statusCode } = formatError(
          'Invalid email or password',
          null,
          401
        );
        return res.status(statusCode).json(response);
      }

      // Check password
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        const { response, statusCode } = formatError(
          'Invalid email or password',
          null,
          401
        );
        return res.status(statusCode).json(response);
      }

      // Generate JWT token
      const token = jwt.sign(
        { userId: user.id },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      const response = formatResponse(
        true,
        'Login successful',
        {
          user: {
            id: user.id,
            username: user.username,
            email: user.email
          },
          token
        }
      );

      res.json(response);
    } catch (error) {
      console.error('Login error:', error);
      const { response, statusCode } = formatError(
        'Failed to login',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }

  /**
   * Get current user profile
   */
  static async getProfile(req, res) {
    try {
      const userId = req.user.id;
      const userRepository = getUserRepository();

      const user = await userRepository.findOne({
        where: { id: userId },
        select: ['id', 'username', 'email', 'created_at', 'updated_at']
      });

      if (!user) {
        const { response, statusCode } = formatError(
          'User not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      const response = formatResponse(
        true,
        'Profile retrieved successfully',
        user
      );

      res.json(response);
    } catch (error) {
      console.error('Get profile error:', error);
      const { response, statusCode } = formatError(
        'Failed to get profile',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }

  /**
   * Update user profile
   */
  static async updateProfile(req, res) {
    try {
      const userId = req.user.id;
      const { username, email } = req.body;
      const userRepository = getUserRepository();

      // Check if username or email already exists (excluding current user)
      if (username || email) {
        const whereConditions = [];
        if (username) whereConditions.push({ username });
        if (email) whereConditions.push({ email });

        const existingUser = await userRepository.findOne({
          where: whereConditions
        });

        if (existingUser && existingUser.id !== userId) {
          const { response, statusCode } = formatError(
            'Username or email already exists',
            null,
            409
          );
          return res.status(statusCode).json(response);
        }
      }

      if (!username && !email) {
        const { response, statusCode } = formatError(
          'No fields to update',
          null,
          400
        );
        return res.status(statusCode).json(response);
      }

      // Update user
      await userRepository.update(userId, { username, email });

      // Get updated user
      const updatedUser = await userRepository.findOne({
        where: { id: userId },
        select: ['id', 'username', 'email', 'created_at', 'updated_at']
      });

      const response = formatResponse(
        true,
        'Profile updated successfully',
        updatedUser
      );

      res.json(response);
    } catch (error) {
      console.error('Update profile error:', error);
      const { response, statusCode } = formatError(
        'Failed to update profile',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }

  /**
   * Get public user profile
   */
  static async getPublicProfile(req, res) {
    try {
      const { userId } = req.params;
      const userRepository = getUserRepository();

      const user = await userRepository.findOne({
        where: { id: userId },
        select: ['id', 'username', 'created_at']
      });

      if (!user) {
        const { response, statusCode } = formatError(
          'User not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      const response = formatResponse(
        true,
        'Profile retrieved successfully',
        user
      );

      res.json(response);
    } catch (error) {
      console.error('Get public profile error:', error);
      const { response, statusCode } = formatError(
        'Failed to get profile',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }
}

module.exports = AuthController;
