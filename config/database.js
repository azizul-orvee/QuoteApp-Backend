const AppDataSource = require('../ormconfig');
require('reflect-metadata');

// Initialize TypeORM connection
const initializeDatabase = async () => {
  try {
    await AppDataSource.initialize();
    console.log('✅ Database connected successfully with TypeORM');
    
    // Sync database schema in development
    if (process.env.NODE_ENV === 'development') {
      await AppDataSource.synchronize();
      console.log('🔄 Database schema synchronized');
    }
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

// Get repository functions
const getUserRepository = () => AppDataSource.getRepository(require('../entities/User').User);
const getQuoteRepository = () => AppDataSource.getRepository(require('../entities/Quote').Quote);
const getReactionRepository = () => AppDataSource.getRepository(require('../entities/Reaction').Reaction);

module.exports = {
  AppDataSource,
  initializeDatabase,
  getUserRepository,
  getQuoteRepository,
  getReactionRepository
};
