import React, { useState, useEffect } from 'react';
import { Container, Image, Spinner } from 'react-bootstrap';
import '../App.css';

// Mock data for posts to be displayed on the discover page
const mockDiscoverPosts = [
  { id: 1, image: 'https://images.unsplash.com/photo-1542838183-f3f2d26f7c81?w=600&h=600&fit=crop&q=80' },
  { id: 2, image: 'https://images.unsplash.com/photo-1518779578993-90631885f80b?w=600&h=600&fit=crop&q=80' },
  { id: 3, image: 'https://images.unsplash.com/photo-1621575035254-8c805202860d?w=600&h=600&fit=crop&q=80' },
  { id: 4, image: 'https://images.unsplash.com/photo-1533105079361-9c606132717e?w=600&h=600&fit=crop&q=80' },
  { id: 5, image: 'https://images.unsplash.com/photo-1629838029059-d8e236e76cf5?w=600&h=600&fit=crop&q=80' },
  { id: 6, image: 'https://images.unsplash.com/photo-1522204523234-8729aa6e993f?w=600&h=600&fit=crop&q=80' },
  { id: 7, image: 'https://images.unsplash.com/photo-1542838183-f3f2d26f7c81?w=600&h=600&fit=crop&q=80' },
  { id: 8, image: 'https://images.unsplash.com/photo-1518779578993-90631885f80b?w=600&h=600&fit=crop&q=80' },
  { id: 9, image: 'https://images.unsplash.com/photo-1621575035254-8c805202860d?w=600&h=600&fit=crop&q=80' },
  { id: 10, image: 'https://images.unsplash.com/photo-1533105079361-9c606132717e?w=600&h=600&fit=crop&q=80' },
  { id: 11, image: 'https://images.unsplash.com/photo-1629838029059-d8e236e76cf5?w=600&h=600&fit=crop&q=80' },
  { id: 12, image: 'https://images.unsplash.com/photo-1522204523234-8729aa6e993f?w=600&h=600&fit=crop&q=80' },
];

const Discover = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPosts(mockDiscoverPosts);
      setLoading(false);
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" />
        <p className="mt-3">Loading posts...</p>
      </Container>
    );
  }

  return (
    <Container className="profile-page my-4">
      <h2 className="mb-4">Discover</h2>
      <div className="profile-posts-grid">
        {posts.map(post => (
          <div key={post.id} className="profile-post-item">
            <Image src={post.image} fluid />
          </div>
        ))}
      </div>
    </Container>
  );
};

export default Discover;