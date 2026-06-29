const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Post = require('../models/Post');
const Like = require('../models/Like');
const Comment = require('../models/Comment');
const Follow = require('../models/Follow');
const Reel = require('../models/Reel');
const Story = require('../models/Story');

// Unsplash image IDs for diverse avatars
const AVATAR_IDS = [
  '1507003211169-0a1dd7228f2d', '1494790108377-be9c29b29330', '1500648767791-00dcc994a43e',
  '1438761681033-6461ffad8d80', '1534528741775-53994a69daeb', '1506794778202-cad84cf45f1d',
  '1544005313-94ddf0286df2', '1522075469751-3a6694fb2f61', '1531746020798-e6953c6e8e04',
  '1508214751196-bcfd4ca60f91', '1504257473779-c33e445383c6', '1492562080023-ab3db95bfbce',
  '1531123897727-8f129e1688ce', '1527980965255-d3b416303d12', '1517841905240-472988babdf9',
  '1539571696357-5a69c17a67c6', '1501196354995-cbb51c65aaea', '1519085360753-af0119f7cbe7',
  '1488426862026-3ee34a7d66df', '1506803682981-6e718a9dd3ee'
];

// Unsplash cover links
const COVER_LINKS = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
  'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800',
  'https://images.unsplash.com/photo-1472214222541-d510753a4907?w=800'
];

const POST_IMAGES = [
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800',
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800',
  'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800',
  'https://images.unsplash.com/photo-1472214222541-d510753a4907?w=800',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
  'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800'
];

const REEL_VIDEOS = [
  // Lifestyle & Entertainment
  'https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-sign-smiling-39845-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-spinning-vinyl-record-player-42930-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-vertical-shot-of-a-dj-controlling-music-42932-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-dj-playing-music-at-a-club-42931-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-neon-light-glowing-in-the-night-42237-large.mp4',
  // Nature & Travel
  'https://assets.mixkit.co/videos/preview/mixkit-waves-breaking-on-the-shore-43022-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-43015-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-mountains-with-clouds-43003-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-rain-falling-in-a-forest-43006-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-view-from-a-cliff-on-the-sea-43011-large.mp4',
  // Food & Lifestyle
  'https://assets.mixkit.co/videos/preview/mixkit-coffee-pouring-into-a-cup-42223-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-woman-working-on-a-laptop-42211-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-person-holding-a-sparkler-42202-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-young-woman-vlogging-outdoors-42239-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-candles-burning-at-night-42215-large.mp4',
  // Tech & Urban
  'https://assets.mixkit.co/videos/preview/mixkit-computer-screen-with-code-42192-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-city-traffic-at-night-42172-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-bokeh-lights-effect-42158-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-bright-neon-lights-flashing-42155-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-hands-typing-on-laptop-keyboard-42240-large.mp4',
  // Sports & Fitness
  'https://assets.mixkit.co/videos/preview/mixkit-man-doing-push-ups-in-gym-42233-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-woman-running-outdoors-43024-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-basketball-player-dribbling-43038-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-football-player-kicking-ball-43040-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-man-swimming-in-a-pool-43010-large.mp4',
  // Creative
  'https://assets.mixkit.co/videos/preview/mixkit-painter-drawing-on-canvas-42228-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-woman-reading-book-at-home-42226-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-photo-shoot-with-a-smartphone-42209-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-cooking-food-on-a-kitchen-stove-42212-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-musician-playing-guitar-42198-large.mp4',
];

const NAMES = [
  "Rahul Sharma", "Priya Kapoor", "Alex Johnson", "John Doe", "Sneha Patel",
  "Aman Verma", "Neha Sen", "Ryan Carter", "Emma Watson", "Vikram Rathore",
  "Karan Johar", "Rohan Mehra", "Anjali Gupta", "Sunita Nair", "Aditya Roy",
  "Deepak Chawla", "Meera Joshi", "Sameer Sen", "Kriti Sanon", "Varun Dhawan",
  "Siddharth Malhotra", "Alia Bhatt", "Shraddha Kapoor", "Ranbir Kapoor", "Kareena Kapoor",
  "Karishma Kapoor", "Sonam Kapoor", "Arjun Kapoor", "Ranveer Singh", "Deepika Padukone",
  "Anushka Sharma", "Virat Kohli", "Rohit Sharma", "MS Dhoni", "Hardik Pandya",
  "Jasprit Bumrah", "KL Rahul", "Shikhar Dhawan", "Shreyas Iyer", "Rishabh Pant",
  "Ravindra Jadeja", "Yuzvendra Chahal", "Kuldeep Yadav", "Bhuvneshwar Kumar", "Mohammed Shami",
  "Ishant Sharma", "Umesh Yadav", "Ravichandran Ashwin", "Ajinkya Rahane", "Cheteshwar Pujara"
];

const BIOS = [
  "Frontend Developer | Tech Enthusiast 💻",
  "Travel Blogger ✈️ | Exploring the world",
  "UI/UX Designer | Crafting premium aesthetics 🎨",
  "Photography is my absolute passion 📸",
  "AI & ML Research Scientist 🤖",
  "Fitness Coach | Weightlifter 🏋️‍♂️",
  "Book Lover 📚 & Coffee Enthusiast ☕",
  "Music Producer | DJing my way through life 🎧",
  "Fashion Model | Style Icon ✨",
  "Gourmet Chef & Culinary Critic 🍔",
  "Software Architect @ TechCorp",
  "Always learning, growing, and coding",
  "Digital Creator | NFT artist",
  "Life is too short to write bad code",
  "Guitarist | Acoustic Session Player 🎸"
];

const CAPTIONS = [
  "Chasing sunsets all around the world 🌅 #travel #wanderlust #peace",
  "Just built an interactive React component. Coding feels like magic! 💻✨ #coding #ai #javascript",
  "Morning fuel to conquer the day ahead! ☕🥐 #morning #coffee #vibes",
  "Focus on the details, that's where the beauty lies 📸🔍 #photography #art #focus",
  "Who are you guys rooting for tonight? Match of the season! ⚽🏆 #football #sports #weekend",
  "Late night debugging session. Coffee level: Maximum ☕💻 #developer #coding #ai",
  "A quiet walk in the forest is the best therapy 🌊🍃 #peace #nature #outdoors",
  "Spinning some retro vinyl records. Absolute nostalgia! 🎶🔊 #retro #music #classic",
  "Always strive for excellence in everything you create. #inspiration #growth",
  "A perfect weekend getaway with friends. Memories forever! #friends #holiday #travel"
];

const MUSIC_TITLES = [
  "Original Audio",
  "Lo-Fi Beats for Coding 🎧",
  "Wanderlust Vibes - Chillmix",
  "Retro Beats - Vinyl Session",
  "Summer Anthems 2026 🔥",
  "Cyberpunk Neon Synth",
  "Acoustic Melodies - Instrumental"
];

async function seedData() {
  console.log('🌱 Starting database seeding process...');

  try {
    // Clear all existing tables
    await User.deleteMany({});
    await Post.deleteMany({});
    await Like.deleteMany({});
    await Comment.deleteMany({});
    await Follow.deleteMany({});
    await Reel.deleteMany({});
    await Story.deleteMany({});

    console.log('✅ Cleared existing database tables successfully');

    // Create 50 Users
    const users = [];
    const passwordHash = await bcrypt.hash('password123', 10);

    const EXPLORE_CREATORS = [
      { username: 'rahul_dev', fullName: 'Rahul Dev' },
      { username: 'priya_codes', fullName: 'Priya Kapoor' },
      { username: 'ankit.js', fullName: 'Ankit Sharma' },
      { username: 'sara_ml', fullName: 'Sara ML' },
      { username: 'vikram_ai', fullName: 'Vikram AI' },
      { username: 'neha.design', fullName: 'Neha Design' },
      { username: 'arun_cloud', fullName: 'Arun Cloud' },
      { username: 'deepika_dsa', fullName: 'Deepika DSA' },
      { username: 'ravi_data', fullName: 'Ravi Data' },
      { username: 'kritika_web', fullName: 'Kritika Web' },
      { username: 'suresh_ios', fullName: 'Suresh iOS' },
      { username: 'pooja_ux', fullName: 'Pooja UX' },
      { username: 'manish_devops', fullName: 'Manish DevOps' },
      { username: 'isha_cyber', fullName: 'Isha Cyber' },
      { username: 'arjun_fullstack', fullName: 'Arjun FS' },
      { username: 'kavya_sql', fullName: 'Kavya SQL' },
      { username: 'siddharth_go', fullName: 'Siddharth Go' },
      { username: 'nisha_react', fullName: 'Nisha React' },
      { username: 'karthik_py', fullName: 'Karthik Python' },
      { username: 'divya_ml', fullName: 'Divya ML' },
      { username: 'ayesha_nlp', fullName: 'Ayesha NLP' },
      { username: 'rohit_algo', fullName: 'Rohit Algo' },
      { username: 'sneha_figma', fullName: 'Sneha Figma' },
      { username: 'vivek_k8s', fullName: 'Vivek K8s' },
      { username: 'meera_vue', fullName: 'Meera Vue' },
      { username: 'arnav_cv', fullName: 'Arnav CV' },
      { username: 'tina_nlp', fullName: 'Tina NLP' },
      { username: 'harish_node', fullName: 'Harish Node' },
      { username: 'pallavi_ml', fullName: 'Pallavi ML' },
      { username: 'nikhil_aws', fullName: 'Nikhil AWS' }
    ];

    for (let i = 0; i < 50; i++) {
      let fullName, username;
      if (i < EXPLORE_CREATORS.length) {
        fullName = EXPLORE_CREATORS[i].fullName;
        username = EXPLORE_CREATORS[i].username;
      } else {
        fullName = NAMES[i];
        username = fullName.toLowerCase().replace(/\s+/g, '_');
      }
      
      const email = `${username}@gmail.com`;
      const avatarId = AVATAR_IDS[i % AVATAR_IDS.length];
      const profilePicture = `https://images.unsplash.com/photo-${avatarId}?w=150&h=150&fit=crop`;
      const coverImage = COVER_LINKS[i % COVER_LINKS.length];
      const bio = BIOS[i % BIOS.length];

      const user = await User.create({
        username,
        email,
        password: passwordHash,
        fullName,
        bio,
        profilePicture,
        coverImage,
        followersCount: 0,
        followingCount: 0,
        totalPosts: 0
      });
      users.push(user);
    }


    console.log(`✅ Seeded ${users.length} realistic User profiles`);

    // Create 100 Follow relationships
    const followPairs = new Set();
    while (followPairs.size < 120) {
      const followerIdx = Math.floor(Math.random() * 50);
      const followingIdx = Math.floor(Math.random() * 50);
      if (followerIdx !== followingIdx) {
        followPairs.add(`${followerIdx}-${followingIdx}`);
      }
    }

    for (const pair of followPairs) {
      const [followerIdx, followingIdx] = pair.split('-').map(Number);
      const follower = users[followerIdx];
      const following = users[followingIdx];

      await Follow.create({
        follower: follower._id,
        following: following._id
      });

      // Update counters
      await User.findByIdAndUpdate(follower._id, { $inc: { followingCount: 1 } });
      await User.findByIdAndUpdate(following._id, { $inc: { followersCount: 1 } });
    }
    console.log(`✅ Seeded ${followPairs.size} Follow relationships`);

    // Create 200 Posts
    const posts = [];
    for (let i = 0; i < 200; i++) {
      const author = users[Math.floor(Math.random() * 50)];
      const content = CAPTIONS[i % CAPTIONS.length];
      // Some posts don't have images
      const image = Math.random() > 0.3 ? POST_IMAGES[i % POST_IMAGES.length] : '';

      const post = await Post.create({
        author: author._id,
        content,
        image,
        likesCount: 0,
        commentsCount: 0,
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 30 * 24 * 3600 * 1000)) // Random date in last 30 days
      });
      posts.push(post);
      await User.findByIdAndUpdate(author._id, { $inc: { totalPosts: 1 } });
    }
    console.log(`✅ Seeded ${posts.length} Posts`);

    // Create 200 Reels (from diverse video URLs)
    const reels = [];
    const REEL_CAPTIONS_EXTENDED = [
      "This JavaScript trick will blow your mind! 💻 #coding #javascript #developer",
      "Machine learning model trained in 5 minutes! 🤖 #ai #machinelearning #python",
      "CSS animations you didn't know existed ✨ #webdev #css #frontend",
      "Why React hooks changed everything ⚛️ #react #javascript #webdev",
      "SQL query optimization secrets 📊 #sql #database #developer",
      "Chasing sunsets around the world 🌅 #travel #wanderlust #explore",
      "Morning routine for productive developers ☀️ #productivity #coding #developer",
      "Best gym workout for beginners 🏋️ #fitness #sports #health",
      "Street food tour in Mumbai 🍛 #food #travel #india",
      "Night photography tips for beginners 📸 #photography #nightphoto #art",
      "How I built a full-stack app in a weekend 🚀 #coding #fullstack #react",
      "Dynamic programming made easy 🧠 #dsa #algorithms #coding",
      "Binary search tree visualization 🌳 #dsa #datatstructures #leetcode",
      "Docker + Kubernetes in 60 seconds ☁️ #devops #cloud #docker",
      "How I got into FAANG with 2 years of experience 💼 #tech #career #coding",
      "Piano cover of a trending song 🎹 #music #piano #cover",
      "Acoustic guitar session by the beach 🎸 #music #guitar #vibes",
      "Cinematic travel vlog - Ladakh 🏔️ #travel #india #vlog",
      "How to build a neural network from scratch 🤖 #ml #python #deeplearning",
      "CSS glassmorphism UI in 30 seconds 🎨 #webdev #css #design",
    ];
    for (let i = 0; i < 200; i++) {
      const author = users[Math.floor(Math.random() * users.length)];
      const caption = REEL_CAPTIONS_EXTENDED[i % REEL_CAPTIONS_EXTENDED.length];
      const videoUrl = REEL_VIDEOS[i % REEL_VIDEOS.length];
      const musicTitle = MUSIC_TITLES[i % MUSIC_TITLES.length];

      const reel = await Reel.create({
        author: author._id,
        caption,
        videoUrl,
        musicTitle,
        likesCount: Math.floor(Math.random() * 5000) + 100,
        commentsCount: Math.floor(Math.random() * 500) + 10,
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 30 * 24 * 3600 * 1000))
      });
      reels.push(reel);
    }
    console.log(`✅ Seeded ${reels.length} Reels`);

    // Create 100 Stories
    const stories = [];
    for (let i = 0; i < 100; i++) {
      const author = users[Math.floor(Math.random() * 50)];
      const mediaUrl = POST_IMAGES[i % POST_IMAGES.length];

      const story = await Story.create({
        author: author._id,
        mediaUrl,
        createdAt: new Date() // Active now
      });
      stories.push(story);
    }
    console.log(`✅ Seeded ${stories.length} Stories`);

    // Create 1000 Likes (across Posts & Reels)
    let likesCount = 0;
    const likeSet = new Set();
    while (likeSet.size < 1000) {
      const userIdx = Math.floor(Math.random() * 50);
      const isReel = Math.random() > 0.7; // 30% likes on reels

      if (isReel) {
        const reelIdx = Math.floor(Math.random() * 50);
        const key = `user-${userIdx}-reel-${reelIdx}`;
        if (!likeSet.has(key)) {
          likeSet.add(key);
          const reel = reels[reelIdx];
          const userObj = users[userIdx];
          
          await Like.create({ post: reel._id, user: userObj._id });
          await Reel.findByIdAndUpdate(reel._id, { $inc: { likesCount: 1 } });
          likesCount++;
        }
      } else {
        const postIdx = Math.floor(Math.random() * 200);
        const key = `user-${userIdx}-post-${postIdx}`;
        if (!likeSet.has(key)) {
          likeSet.add(key);
          const post = posts[postIdx];
          const userObj = users[userIdx];

          await Like.create({ post: post._id, user: userObj._id });
          await Post.findByIdAndUpdate(post._id, { $inc: { likesCount: 1 } });
          likesCount++;
        }
      }
    }
    console.log(`✅ Seeded ${likesCount} Likes`);

    // Create 500 Comments (across Posts & Reels)
    const commentTexts = [
      "Wow, absolutely stunning capture! 😍",
      "Love the vibes here! Keep it up.",
      "Can you share the tutorial or workflow?",
      "Incredible tech. AI is moving so fast!",
      "Hahaha so true! Outstanding.",
      "Totally agree with this perspective.",
      "That morning coffee looks delicious ☕",
      "Beautiful scenery! Adding this to my bucket list.",
      "This is perfect! Thanks for posting.",
      "Amazing work, very inspirational.",
      "This is fire! 🔥🔥🔥",
      "Let's collab sometime!",
      "Super neat layout. Very clean.",
      "This is pure art."
    ];

    let commentsCount = 0;
    for (let i = 0; i < 500; i++) {
      const author = users[Math.floor(Math.random() * 50)];
      const isReel = Math.random() > 0.8; // 20% comments on reels
      const text = commentTexts[i % commentTexts.length];

      if (isReel) {
        const reel = reels[Math.floor(Math.random() * 50)];
        await Comment.create({
          post: reel._id,
          author: author._id,
          content: text
        });
        await Reel.findByIdAndUpdate(reel._id, { $inc: { commentsCount: 1 } });
        commentsCount++;
      } else {
        const post = posts[Math.floor(Math.random() * 200)];
        await Comment.create({
          post: post._id,
          author: author._id,
          content: text
        });
        await Post.findByIdAndUpdate(post._id, { $inc: { commentsCount: 1 } });
        commentsCount++;
      }
    }
    console.log(`✅ Seeded ${commentsCount} Comments`);
    console.log('🎉 Seeding successfully completed! 100% active demo database created.\n');

  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
  }
}

module.exports = seedData;

// Execute directly if run via command line
if (require.main === module) {
  const dbUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/connecthub';
  mongoose.connect(dbUri)
    .then(() => {
      console.log('💻 Connected to MongoDB for standalone seeding');
      return seedData();
    })
    .then(() => {
      mongoose.connection.close();
      console.log('👋 Standalone seeding complete, closed DB connection.');
      process.exit(0);
    })
    .catch(err => {
      console.error(err);
      process.exit(1);
    });
}
