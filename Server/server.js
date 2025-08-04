const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection URI
// IMPORTANT: This connection string now includes your database name 'InstaDB'
const MONGODB_URI = 'mongodb+srv://230991:insta123@instacluster.qz9n3ba.mongodb.net/InstaDB';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB!'))
  .catch(err => console.error('Could not connect to MongoDB...', err));

// Mongoose Schema and Model for Posts
const postSchema = new mongoose.Schema({
  user: String,
  userImage: String,
  postImage: String,
  caption: String,
  timestamp: Number,
});

const Post = mongoose.model('Post', postSchema, 'posts');

// Routes
app.get('/api/posts', async (req, res) => {
  try {
    const posts = await Post.find({})
      .sort({ timestamp: -1 })
      .select('user userImage postImage caption timestamp')
      .exec();

    console.log('Posts found:', posts);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching posts from database', error: error.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});