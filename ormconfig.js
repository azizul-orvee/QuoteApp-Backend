const { DataSource } = require('typeorm');
require('dotenv').config();

const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'quotes_app',
  synchronize: process.env.NODE_ENV === 'development',
  logging: process.env.NODE_ENV === 'development',
  entities: [
    require('./entities/User').User,
    require('./entities/Quote').Quote,
    require('./entities/Reaction').Reaction
  ],
  migrations: ['migrations/**/*.js'],
  subscribers: ['subscribers/**/*.js'],
});

module.exports = AppDataSource;
