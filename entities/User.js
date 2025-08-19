const { EntitySchema } = require('typeorm');

const User = new EntitySchema({
  name: 'User',
  tableName: 'users',
  columns: {
    id: {
      primary: true,
      type: 'int',
      generated: true
    },
    username: {
      type: 'varchar',
      length: 50,
      unique: true
    },
    email: {
      type: 'varchar',
      length: 100,
      unique: true
    },
    password: {
      type: 'varchar',
      length: 255
    },
    created_at: {
      type: 'timestamp',
      createDate: true
    },
    updated_at: {
      type: 'timestamp',
      updateDate: true
    }
  },
  relations: {
    quotes: {
      type: 'one-to-many',
      target: 'Quote',
      inverseSide: 'author'
    },
    reactions: {
      type: 'one-to-many',
      target: 'Reaction',
      inverseSide: 'user'
    }
  }
});

module.exports = { User };
