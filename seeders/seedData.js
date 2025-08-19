const bcrypt = require('bcryptjs');
const { AppDataSource } = require('../config/database');

// Sample data for realistic users - generating 200 users
const sampleUsers = [];

// Generate 200 realistic users with systematic naming
const firstNames = [
  'John', 'Sarah', 'Mike', 'Emma', 'Alex', 'Lisa', 'David', 'Anna', 'Tom', 'Rachel',
  'James', 'Emily', 'Michael', 'Jessica', 'Christopher', 'Ashley', 'Daniel', 'Amanda', 'Matthew', 'Nicole',
  'Joshua', 'Brittany', 'Andrew', 'Samantha', 'Ryan', 'Stephanie', 'Brandon', 'Lauren', 'Justin', 'Megan',
  'Robert', 'Kayla', 'Tyler', 'Chelsea', 'Nicholas', 'Katherine', 'Anthony', 'Alexis', 'Jonathan', 'Hannah',
  'William', 'Victoria', 'Kevin', 'Rebecca', 'Steven', 'Rachel', 'Brian', 'Lindsay', 'Timothy', 'Amber',
  'Jason', 'Danielle', 'Jeffrey', 'Courtney', 'Mark', 'Christina', 'Paul', 'Laura', 'Donald', 'Heather',
  'Kenneth', 'Shannon', 'Ronald', 'Tiffany', 'Edward', 'Melissa', 'George', 'Kimberly', 'Thomas', 'Crystal',
  'Christopher', 'Michelle', 'Charles', 'Jennifer', 'Joseph', 'Amanda', 'Andrew', 'Stephanie', 'Daniel', 'Nicole',
  'Matthew', 'Elizabeth', 'Anthony', 'Megan', 'Mark', 'Lauren', 'Donald', 'Ashley', 'Steven', 'Brittany',
  'Paul', 'Samantha', 'Andrew', 'Jessica', 'Kenneth', 'Stephanie', 'Joshua', 'Amanda', 'Kevin', 'Nicole',
  'Brian', 'Megan', 'George', 'Lauren', 'Timothy', 'Ashley', 'Ronald', 'Brittany', 'Jason', 'Samantha',
  'Jeffrey', 'Jessica', 'Ryan', 'Stephanie', 'Jacob', 'Amanda', 'Gary', 'Nicole', 'Nicholas', 'Megan',
  'Eric', 'Lauren', 'Stephen', 'Ashley', 'Jonathan', 'Brittany', 'Larry', 'Samantha', 'Justin', 'Jessica',
  'Scott', 'Stephanie', 'Brandon', 'Amanda', 'Benjamin', 'Nicole', 'Samuel', 'Megan', 'Frank', 'Lauren',
  'Gregory', 'Ashley', 'Raymond', 'Brittany', 'Alexander', 'Samantha', 'Patrick', 'Jessica', 'Jack', 'Stephanie',
  'Dennis', 'Amanda', 'Jerry', 'Nicole', 'Tyler', 'Megan', 'Aaron', 'Lauren', 'Jose', 'Ashley',
  'Adam', 'Brittany', 'Nathan', 'Samantha', 'Henry', 'Jessica', 'Douglas', 'Stephanie', 'Zachary', 'Amanda',
  'Peter', 'Nicole', 'Kyle', 'Megan', 'Walter', 'Lauren', 'Noah', 'Ashley', 'Jeremy', 'Brittany',
  'Christian', 'Samantha', 'Keith', 'Jessica', 'Roger', 'Stephanie', 'Terry', 'Amanda', 'Austin', 'Nicole',
  'Sean', 'Megan', 'Gerald', 'Lauren', 'Carl', 'Ashley', 'Harold', 'Brittany', 'Dylan', 'Samantha',
  'Arthur', 'Jessica', 'Lawrence', 'Stephanie', 'Jordan', 'Amanda', 'Jesse', 'Nicole', 'Bryan', 'Megan',
  'Billy', 'Lauren', 'Bruce', 'Ashley', 'Willie', 'Brittany', 'Gabriel', 'Samantha', 'Alan', 'Jessica',
  'Juan', 'Stephanie', 'Logan', 'Amanda', 'Wayne', 'Nicole', 'Roy', 'Megan', 'Ralph', 'Lauren',
  'Randy', 'Ashley', 'Eugene', 'Brittany', 'Vincent', 'Samantha', 'Russell', 'Jessica', 'Elijah', 'Stephanie',
  'Louis', 'Amanda', 'Bobby', 'Nicole', 'Philip', 'Megan', 'Johnny', 'Lauren', 'Earl', 'Ashley'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
  'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson',
  'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
  'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts',
  'Gomez', 'Kim', 'Cheng', 'Wong', 'Singh', 'Patel', 'Kumar', 'Sharma', 'Gupta', 'Malhotra',
  'Cohen', 'Rosenberg', 'Goldberg', 'Silverstein', 'Katz', 'Weiss', 'Schwartz', 'Friedman', 'Levine', 'Berger',
  'Murphy', 'O\'Connor', 'Walsh', 'O\'Brien', 'Sullivan', 'Byrne', 'Ryan', 'O\'Neill', 'McCarthy', 'Gallagher',
  'Kennedy', 'Fitzgerald', 'O\'Sullivan', 'Quinn', 'Reilly', 'Boyle', 'Casey', 'Foley', 'Healy', 'Mahoney',
  'Chen', 'Wang', 'Li', 'Zhang', 'Liu', 'Yang', 'Wu', 'Zhou', 'Xu', 'Sun',
  'Tanaka', 'Sato', 'Suzuki', 'Takahashi', 'Watanabe', 'Ito', 'Yamamoto', 'Nakamura', 'Kobayashi', 'Kato',
  'Yamada', 'Sasaki', 'Yamaguchi', 'Saito', 'Matsumoto', 'Inoue', 'Kimura', 'Hayashi', 'Shimizu', 'Yamazaki',
  'Mori', 'Ikeda', 'Hashimoto', 'Yamashita', 'Ishikawa', 'Nakajima', 'Maeda', 'Fujita', 'Ogawa', 'Goto',
  'Hasegawa', 'Murakami', 'Kondo', 'Ishii', 'Saito', 'Sakamoto', 'Endo', 'Aoki', 'Fujii', 'Nishimura',
  'Fukuda', 'Ota', 'Miura', 'Okada', 'Nakayama', 'Kaneko', 'Fujiwara', 'Matsuda', 'Nakano', 'Harada',
  'Ono', 'Tamura', 'Takeuchi', 'Nakata', 'Ando', 'Ito', 'Sakamoto', 'Morita', 'Hara', 'Shibata',
  'Yokoyama', 'Miyazaki', 'Miyamoto', 'Ueda', 'Sugiyama', 'Matsui', 'Iwasaki', 'Tsuji', 'Nishida', 'Kikuchi',
  'Masuda', 'Fujimoto', 'Okamoto', 'Matsumoto', 'Nakagawa', 'Hasegawa', 'Kimura', 'Sasaki', 'Sato', 'Tanaka'
];

// Generate 200 unique users
for (let i = 0; i < 200; i++) {
  const firstName = firstNames[i];
  const lastName = lastNames[i];
  
  // Ensure we have valid names
  if (firstName && lastName) {
    const username = `${firstName.toLowerCase()}_${lastName.toLowerCase()}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`;
    
    sampleUsers.push({
      username,
      email,
      firstName,
      lastName
    });
  }
}

console.log(`✅ Generated ${sampleUsers.length} unique users`);

// Collection of meaningful quotes from famous sources
const famousQuotes = [
  // Life & Wisdom
  { content: "Be the change you wish to see in the world.", author: "Mahatma Gandhi" },
  { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { content: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { content: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { content: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { content: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { content: "The journey of a thousand miles begins with one step.", author: "Lao Tzu" },
  { content: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar" },
  { content: "The only limit to our realization of tomorrow will be our doubts of today.", author: "Franklin D. Roosevelt" },
  { content: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  
  // Success & Achievement
  { content: "Success is walking from failure to failure with no loss of enthusiasm.", author: "Winston Churchill" },
  { content: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { content: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { content: "The only place where success comes before work is in the dictionary.", author: "Vidal Sassoon" },
  { content: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
  { content: "The secret of success is to do the common thing uncommonly well.", author: "John D. Rockefeller" },
  { content: "Success is not the key to happiness. Happiness is the key to success.", author: "Albert Schweitzer" },
  { content: "I find that the harder I work, the more luck I seem to have.", author: "Thomas Jefferson" },
  { content: "The difference between ordinary and extraordinary is that little extra.", author: "Jimmy Johnson" },
  { content: "Success is going from failure to failure without losing your enthusiasm.", author: "Winston Churchill" },
  
  // Motivation & Inspiration
  { content: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { content: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { content: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
  { content: "The mind is everything. What you think you become.", author: "Buddha" },
  { content: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson" },
  { content: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
  { content: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { content: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela" },
  { content: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { content: "The only way to achieve the impossible is to believe it is possible.", author: "Charles Kingsleigh" },
  
  // Creativity & Innovation
  { content: "Creativity is intelligence having fun.", author: "Albert Einstein" },
  { content: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
  { content: "The creative adult is the child who survived.", author: "Ursula K. Le Guin" },
  { content: "Every artist was first an amateur.", author: "Ralph Waldo Emerson" },
  { content: "Creativity takes courage.", author: "Henri Matisse" },
  { content: "The world is but a canvas to the imagination.", author: "Henry David Thoreau" },
  { content: "Art is not what you see, but what you make others see.", author: "Edgar Degas" },
  { content: "Imagination is more important than knowledge.", author: "Albert Einstein" },
  { content: "Creativity is inventing, experimenting, growing, taking risks, breaking rules, making mistakes, and having fun.", author: "Mary Lou Cook" },
  { content: "The best ideas come as jokes. Make your thinking as funny as possible.", author: "David Ogilvy" },
  
  // Learning & Growth
  { content: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela" },
  { content: "The more that you read, the more things you will know. The more that you learn, the more places you'll go.", author: "Dr. Seuss" },
  { content: "Learning never exhausts the mind.", author: "Leonardo da Vinci" },
  { content: "The beautiful thing about learning is that nobody can take it away from you.", author: "B.B. King" },
  { content: "Education is not preparation for life; education is life itself.", author: "John Dewey" },
  { content: "The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice.", author: "Brian Herbert" },
  { content: "Live as if you were to die tomorrow. Learn as if you were to live forever.", author: "Mahatma Gandhi" },
  { content: "The expert in anything was once a beginner.", author: "Helen Hayes" },
  { content: "Learning is a treasure that will follow its owner everywhere.", author: "Chinese Proverb" },
  { content: "The only source of knowledge is experience.", author: "Albert Einstein" },
  
  // Relationships & Love
  { content: "The greatest happiness of life is the conviction that we are loved; loved for ourselves, or rather, loved in spite of ourselves.", author: "Victor Hugo" },
  { content: "Love is composed of a single soul inhabiting two bodies.", author: "Aristotle" },
  { content: "The best and most beautiful things in the world cannot be seen or even touched - they must be felt with the heart.", author: "Helen Keller" },
  { content: "Love is not about how many days, months, or years you have been together. Love is about how much you love each other every single day.", author: "Anonymous" },
  { content: "A friend is someone who knows all about you and still loves you.", author: "Elbert Hubbard" },
  { content: "The meeting of two personalities is like the contact of two chemical substances: if there is any reaction, both are transformed.", author: "Carl Jung" },
  { content: "Friendship is born at that moment when one person says to another, 'What! You too? I thought I was the only one.'", author: "C.S. Lewis" },
  { content: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud.", author: "Bible" },
  { content: "The greatest gift of life is friendship, and I have received it.", author: "Hubert H. Humphrey" },
  { content: "A real friend is one who walks in when the rest of the world walks out.", author: "Walter Winchell" },
  
  // Courage & Strength
  { content: "Courage is not the absence of fear, but rather the assessment that something else is more important than fear.", author: "Franklin D. Roosevelt" },
  { content: "The bravest sight in the world is to see a great man struggling against adversity.", author: "Seneca" },
  { content: "Courage is what it takes to stand up and speak; courage is also what it takes to sit down and listen.", author: "Winston Churchill" },
  { content: "It takes courage to grow up and become who you really are.", author: "E.E. Cummings" },
  { content: "The only way to deal with an unfree world is to become so absolutely free that your very existence is an act of rebellion.", author: "Albert Camus" },
  { content: "Courage doesn't always roar. Sometimes courage is the quiet voice at the end of the day saying, 'I will try again tomorrow.'", author: "Mary Anne Radmacher" },
  { content: "The strongest people are not those who show strength in front of us but those who win battles we know nothing about.", author: "Anonymous" },
  { content: "Courage is resistance to fear, mastery of fear, not absence of fear.", author: "Mark Twain" },
  { content: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
  { content: "The human spirit is stronger than anything that can happen to it.", author: "C.C. Scott" },
  
  // Time & Purpose
  { content: "Time is what we want most, but what we use worst.", author: "William Penn" },
  { content: "The two most important days in your life are the day you are born and the day you find out why.", author: "Mark Twain" },
  { content: "Purpose is not something to be found, but something to be created.", author: "Anonymous" },
  { content: "Time is the most valuable coin in your life. You and you alone will determine how that coin will be spent.", author: "Carl Sandburg" },
  { content: "The purpose of life is not to be happy. It is to be useful, to be honorable, to be compassionate, to have it make some difference that you have lived and lived well.", author: "Ralph Waldo Emerson" },
  { content: "Yesterday is history, tomorrow is a mystery, today is a gift of God, which is why we call it the present.", author: "Bil Keane" },
  { content: "Time flies over us, but leaves its shadow behind.", author: "Nathaniel Hawthorne" },
  { content: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { content: "Time is a created thing. To say 'I don't have time,' is like saying, 'I don't want to.'", author: "Lao Tzu" },
  { content: "The meaning of life is to find your gift. The purpose of life is to give it away.", author: "Pablo Picasso" },
  
  // Happiness & Joy
  { content: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { content: "The happiness of your life depends upon the quality of your thoughts.", author: "Marcus Aurelius" },
  { content: "Joy is the simplest form of gratitude.", author: "Karl Barth" },
  { content: "Happiness is when what you think, what you say, and what you do are in harmony.", author: "Mahatma Gandhi" },
  { content: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { content: "Happiness is not a goal; it is a by-product.", author: "Eleanor Roosevelt" },
  { content: "The greatest happiness you can have is knowing that you do not necessarily require happiness.", author: "William Saroyan" },
  { content: "Happiness is not the absence of problems, it's the ability to deal with them.", author: "Steve Maraboli" },
  { content: "Joy does not simply happen to us. We have to choose joy and keep choosing it every day.", author: "Henri Nouwen" },
  { content: "The secret of happiness is not in doing what one likes, but in liking what one does.", author: "J.M. Barrie" }
];

// Function to get random items from an array
function getRandomItems(array, count) {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

// Function to get random number between min and max
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Function to generate random date within the last year
function getRandomDate() {
  const now = new Date();
  const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
  const randomTime = oneYearAgo.getTime() + Math.random() * (now.getTime() - oneYearAgo.getTime());
  return new Date(randomTime);
}

// Main seeding function
async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Initialize database connection
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
      console.log('✅ Database connected successfully');
    }
    
    const connection = AppDataSource;
    
    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('🧹 Clearing existing data...');
    await connection.query('DELETE FROM reactions');
    await connection.query('DELETE FROM quotes');
    await connection.query('DELETE FROM users');
    
    // Reset auto-increment counters
    await connection.query('ALTER TABLE users AUTO_INCREMENT = 1');
    await connection.query('ALTER TABLE quotes AUTO_INCREMENT = 1');
    await connection.query('ALTER TABLE reactions AUTO_INCREMENT = 1');
    
    console.log('👥 Creating users...');
    const createdUsers = [];
    
    for (const userData of sampleUsers) {
      const hashedPassword = await bcrypt.hash('password123', 12);
      
      const user = await connection.query(
        'INSERT INTO users (username, email, password, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())',
        [userData.username, userData.email, hashedPassword]
      );
      
      createdUsers.push({
        id: user.insertId,
        username: userData.username,
        firstName: userData.firstName,
        lastName: userData.lastName
      });
      
      console.log(`✅ Created user: ${userData.username}`);
    }
    
    console.log('💬 Creating quotes...');
    const createdQuotes = [];
    
    // Distribute 50,000 quotes among 200 users with realistic variation
    // Some users will be more active than others (power users vs casual users)
    const totalQuotes = 50000;
    const userCount = createdUsers.length;
    
    // Create a realistic distribution pattern
    // 20% of users (40 users) will be power users with many quotes
    // 60% of users (120 users) will be regular users with moderate quotes  
    // 20% of users (40 users) will be casual users with few quotes
    
    const powerUserCount = Math.floor(userCount * 0.2); // 40 users
    const regularUserCount = Math.floor(userCount * 0.6); // 120 users
    const casualUserCount = userCount - powerUserCount - regularUserCount; // 40 users
    
    // Calculate quotes per user category
    const powerUserQuotes = Math.floor(totalQuotes * 0.6 / powerUserCount); // 60% of quotes to power users
    const regularUserQuotes = Math.floor(totalQuotes * 0.35 / regularUserCount); // 35% of quotes to regular users
    const casualUserQuotes = Math.floor(totalQuotes * 0.05 / casualUserCount); // 5% of quotes to casual users
    
    console.log(`📊 Quote distribution plan:`);
    console.log(`   Power users (${powerUserCount}): ~${powerUserQuotes} quotes each`);
    console.log(`   Regular users (${regularUserCount}): ~${regularUserQuotes} quotes each`);
    console.log(`   Casual users (${casualUserCount}): ~${casualUserQuotes} quotes each`);
    
    let quoteIndex = 0;
    
    // Assign quotes to power users first
    for (let i = 0; i < powerUserCount; i++) {
      const user = createdUsers[i];
      const quotesForThisUser = powerUserQuotes + getRandomNumber(-50, 50); // Add some variation
      
      for (let j = 0; j < quotesForThisUser; j++) {
        // Reuse quotes from the famousQuotes array (cycling through them)
        const quoteData = famousQuotes[j % famousQuotes.length];
        const randomDate = getRandomDate();
        
        const quote = await connection.query(
          'INSERT INTO quotes (content, author_id, author_name, likes_count, dislikes_count, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [
            quoteData.content,
            user.id,
            user.username,
            getRandomNumber(0, 100), // Higher likes for power users
            getRandomNumber(0, 20),  // Some dislikes
            randomDate,
            randomDate
          ]
        );
        
        createdQuotes.push({
          id: quote.insertId,
          author_id: user.id,
          content: quoteData.content,
          original_author: quoteData.author
        });
        
        quoteIndex++;
      }
      
      if (i % 10 === 0) { // Log progress every 10 users
        console.log(`✅ Created quotes for power user ${i + 1}/${powerUserCount}: ${user.username}`);
      }
    }
    
    // Assign quotes to regular users
    for (let i = powerUserCount; i < powerUserCount + regularUserCount; i++) {
      const user = createdUsers[i];
      const quotesForThisUser = regularUserQuotes + getRandomNumber(-20, 20); // Add some variation
      
      for (let j = 0; j < quotesForThisUser; j++) {
        const quoteData = famousQuotes[j % famousQuotes.length];
        const randomDate = getRandomDate();
        
        const quote = await connection.query(
          'INSERT INTO quotes (content, author_id, author_name, likes_count, dislikes_count, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [
            quoteData.content,
            user.id,
            user.username,
            getRandomNumber(0, 50), // Moderate likes for regular users
            getRandomNumber(0, 10), // Some dislikes
            randomDate,
            randomDate
          ]
        );
        
        createdQuotes.push({
          id: quote.insertId,
          author_id: user.id,
          content: quoteData.content,
          original_author: quoteData.author
        });
        
        quoteIndex++;
      }
      
      if ((i - powerUserCount) % 20 === 0) { // Log progress every 20 users
        console.log(`✅ Created quotes for regular user ${i - powerUserCount + 1}/${regularUserCount}: ${user.username}`);
      }
    }
    
    // Assign quotes to casual users
    for (let i = powerUserCount + regularUserCount; i < userCount; i++) {
      const user = createdUsers[i];
      const quotesForThisUser = casualUserQuotes + getRandomNumber(-5, 5); // Add some variation
      
      for (let j = 0; j < quotesForThisUser; j++) {
        const quoteData = famousQuotes[j % famousQuotes.length];
        const randomDate = getRandomDate();
        
        const quote = await connection.query(
          'INSERT INTO quotes (content, author_id, author_name, likes_count, dislikes_count, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [
            quoteData.content,
            user.id,
            user.username,
            getRandomNumber(0, 25), // Lower likes for casual users
            getRandomNumber(0, 5),  // Few dislikes
            randomDate,
            randomDate
          ]
        );
        
        createdQuotes.push({
          id: quote.insertId,
          author_id: user.id,
          content: quoteData.content,
          original_author: quoteData.author
        });
        
        quoteIndex++;
      }
      
      if ((i - powerUserCount - regularUserCount) % 10 === 0) { // Log progress every 10 users
        console.log(`✅ Created quotes for casual user ${i - powerUserCount - regularUserCount + 1}/${casualUserCount}: ${user.username}`);
      }
    }
    
    console.log(`✅ Total quotes created: ${createdQuotes.length}`);
    
    console.log('❤️ Creating realistic reactions...');
    
    // Create realistic reactions for the larger dataset
    // Users can only react to quotes from OTHER users
    let reactionsCreated = 0;
    const targetReactions = Math.floor(createdQuotes.length * 0.3); // 30% of quotes get reactions
    
    console.log(`🎯 Target reactions: ${targetReactions.toLocaleString()}`);
    
    for (let i = 0; i < targetReactions; i++) {
      const randomUser = createdUsers[getRandomNumber(0, createdUsers.length - 1)];
      const randomQuote = createdQuotes[getRandomNumber(0, createdQuotes.length - 1)];
      
      // Users cannot react to their own quotes (realistic behavior)
      if (randomUser.id === randomQuote.author_id) {
        continue;
      }
      
      const reactionType = Math.random() > 0.85 ? 'dislike' : 'like'; // 85% likes, 15% dislikes (more realistic)
      
      try {
        await connection.query(
          'INSERT INTO reactions (user_id, quote_id, reaction_type, created_at) VALUES (?, ?, ?, NOW())',
          [randomUser.id, randomQuote.id, reactionType]
        );
        reactionsCreated++;
        
        // Log progress every 1000 reactions
        if (reactionsCreated % 1000 === 0) {
          console.log(`❤️ Created ${reactionsCreated.toLocaleString()} reactions...`);
        }
      } catch (error) {
        // Ignore duplicate reaction errors (unique constraint)
        if (!error.message.includes('Duplicate entry')) {
          throw error;
        }
      }
    }
    
    console.log(`✅ Reactions creation completed: ${reactionsCreated.toLocaleString()} reactions created`);
    
    console.log('🎉 Database seeding completed successfully!');
    console.log(`📊 Summary:`);
    console.log(`   👥 Users created: ${createdUsers.length.toLocaleString()}`);
    console.log(`   💬 Quotes created: ${createdQuotes.length.toLocaleString()}`);
    console.log(`   ❤️ Reactions created: ${reactionsCreated.toLocaleString()}`);
    console.log(`\n🔑 Default password for all users: password123`);
    console.log(`\n📝 User distribution:`);
    console.log(`   Power users: ${Math.floor(createdUsers.length * 0.2)} (high activity)`);
    console.log(`   Regular users: ${Math.floor(createdUsers.length * 0.6)} (moderate activity)`);
    console.log(`   Casual users: ${Math.floor(createdUsers.length * 0.2)} (low activity)`);
    console.log(`\n💡 Users can now log in with their email and password 'password123'`);
    console.log(`💡 Each user has created quotes and can react to quotes from other users`);
    console.log(`💡 The dataset now represents a large, active quotes community!`);
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seeder if this file is executed directly
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('✅ Seeding completed!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Seeding failed:', error);
      process.exit(1);
    });
}

module.exports = { seedDatabase };
