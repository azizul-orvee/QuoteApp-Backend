const { EntitySchema } = require('typeorm');

const Reaction = new EntitySchema({
  name: 'Reaction',
  tableName: 'reactions',
  columns: {
    id: {
      primary: true,
      type: 'int',
      generated: true
    },
    user_id: {
      type: 'int'
    },
    quote_id: {
      type: 'int'
    },
    reaction_type: {
      type: 'enum',
      enum: ['like', 'dislike'],
      default: 'like'
    },
    created_at: {
      type: 'timestamp',
      createDate: true
    }
  },
  relations: {
    user: {
      type: 'many-to-one',
      target: 'User',
      joinColumn: { name: 'user_id' },
      inverseSide: 'reactions'
    },
    quote: {
      type: 'many-to-one',
      target: 'Quote',
      joinColumn: { name: 'quote_id' },
      inverseSide: 'reactions'
    }
  },
  indices: [
    {
      name: 'unique_user_quote',
      unique: true,
      columns: ['user_id', 'quote_id']
    }
  ]
});

module.exports = { Reaction };
