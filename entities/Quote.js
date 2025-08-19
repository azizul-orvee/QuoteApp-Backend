const { EntitySchema } = require('typeorm');

const Quote = new EntitySchema({
  name: 'Quote',
  tableName: 'quotes',
  columns: {
    id: {
      primary: true,
      type: 'int',
      generated: true
    },
    content: {
      type: 'text'
    },
    author_id: {
      type: 'int'
    },
    author_name: {
      type: 'varchar',
      length: 50
    },
    likes_count: {
      type: 'int',
      default: 0
    },
    dislikes_count: {
      type: 'int',
      default: 0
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
    author: {
      type: 'many-to-one',
      target: 'User',
      joinColumn: { name: 'author_id' },
      inverseSide: 'quotes'
    },
    reactions: {
      type: 'one-to-many',
      target: 'Reaction',
      inverseSide: 'quote'
    }
  }
});

module.exports = { Quote };
