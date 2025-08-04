const mongoose = require('mongoose');

// IMPORTANT: Ensure this is the correct connection string with your password and database name
const MONGODB_URI = 'mongodb+srv://230991:insta123@instacluster.qz9n3ba.mongodb.net/InstaDB';

// Mongoose Schema and Model for Posts
const postSchema = new mongoose.Schema({
  user: String,
  userImage: String,
  postImage: String,
  caption: String,
  timestamp: Number,
});

const Post = mongoose.model('Post', postSchema);

const testConnection = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB!');
    
    // Find all posts and log the result
    const posts = await Post.find({});
    console.log('Posts found in the database:', posts);

    // Close the connection
    await mongoose.connection.close();
  } catch (error) {
    console.error('An error occurred:', error);
  }
};

testConnection();