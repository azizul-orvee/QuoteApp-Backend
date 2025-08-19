const bcrypt = require('bcryptjs');
const { getUserRepository, getQuoteRepository } = require('../config/database');

// Funny quotes data
const funnyQuotes = [
  "I'm not lazy, I'm just conserving energy for important things like breathing and blinking.",
  "I don't need Google, my wife knows everything!",
  "I'm not arguing, I'm just explaining why I'm right.",
  "I'm not procrastinating, I'm just prioritizing my procrastination.",
  "I'm not short, I'm just concentrated awesome.",
  "I'm not a morning person, I'm a coffee person.",
  "I'm not clumsy, the floor just hates me, the table and chairs are bullies, and the walls get in my way.",
  "I'm not weird, I'm just limited edition.",
  "I'm not antisocial, I'm just selectively social.",
  "I'm not late, everyone else is just early."
];

// Seeder function
const seedData = async (username = 'cursor') => {
  try {
    console.log('🌱 Starting data seeding...');
    
    const userRepository = getUserRepository();
    const quoteRepository = getQuoteRepository();

    // Check if user already exists
    let user = await userRepository.findOne({
      where: { username }
    });

    if (user) {
      console.log(`👤 User '${username}' already exists, skipping user creation.`);
    } else {
      // Create user
      const hashedPassword = await bcrypt.hash('password123', 12);
      user = userRepository.create({
        username,
        email: `${username}@example.com`,
        password: hashedPassword
      });
      
      user = await userRepository.save(user);
      console.log(`✅ User '${username}' created successfully with ID: ${user.id}`);
    }

    // Check if quotes already exist for this user
    const existingQuotes = await quoteRepository.count({
      where: { author_id: user.id }
    });

    if (existingQuotes > 0) {
      console.log(`💬 User '${username}' already has ${existingQuotes} quotes, skipping quote creation.`);
    } else {
      // Create quotes
      const quotesToCreate = funnyQuotes.map((content, index) => ({
        content,
        author_id: user.id,
        author_name: username,
        likes_count: Math.floor(Math.random() * 50) + 1, // Random likes 1-50
        dislikes_count: Math.floor(Math.random() * 10) // Random dislikes 0-9
      }));

      const savedQuotes = await quoteRepository.save(quotesToCreate);
      console.log(`✅ Created ${savedQuotes.length} funny quotes for user '${username}'`);
      
      // Display created quotes
      console.log('\n📝 Created Quotes:');
      savedQuotes.forEach((quote, index) => {
        console.log(`${index + 1}. "${quote.content}"`);
        console.log(`   Likes: ${quote.likes_count}, Dislikes: ${quote.dislikes_count}\n`);
      });
    }

    console.log('🎉 Data seeding completed successfully!');
    console.log(`\n🔗 You can now test the API:`);
    console.log(`   - View all quotes: GET /api/quotes`);
    console.log(`   - View user's quotes: GET /api/quotes/user/${user.id}`);
    console.log(`   - Login with: ${username}@example.com / password123`);
    
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    throw error;
  }
};

// Export the seeder function
module.exports = { seedData };
