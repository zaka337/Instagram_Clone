import React, { useState, useEffect } from 'react';
import { Container, Card, Image, Button, Spinner, Form, Alert } from 'react-bootstrap';
import { FaRegHeart, FaHeart, FaRegComment, FaRegPaperPlane, FaEllipsisH } from 'react-icons/fa';
import Stories from './Stories';
import { useAuth } from '../hooks/useAuth.jsx';
import { usePosts } from '../hooks/usePosts.jsx'; // Ensure this is the placeholder version for now
import '../App.css';

const HomeFeed = () => {
  const { user } = useAuth();
  // We're using the placeholder usePosts for now, so userPosts will be empty.
  // This is intentional to ensure the main feed fetches from the backend.
  const { userPosts } = usePosts(); 

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likedPosts, setLikedPosts] = useState({});
  const [comments, setComments] = useState({});

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/posts');
        
        if (!response.ok) {
          // If the response is not OK (e.g., 404, 500), throw an error
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const fetchedPosts = await response.json();
        
        // Combine fetched posts with any local user posts (though userPosts is empty for now)
        const combinedPosts = [...fetchedPosts, ...userPosts];
        
        // Sort posts by timestamp, newest first
        combinedPosts.sort((a, b) => b.timestamp - a.timestamp);
        
        setPosts(combinedPosts);
        setLoading(false);
      } catch (e) {
        console.error('Failed to fetch posts from the backend:', e);
        setError('Failed to load posts. Please ensure your backend server is running and accessible.');
        setLoading(false);
      }
    };

    fetchPosts();
  }, [userPosts]); // Add userPosts as a dependency to re-fetch if local posts change

  const handleLike = (postId) => {
    setLikedPosts(prevLikedPosts => ({
      ...prevLikedPosts,
      [postId]: !prevLikedPosts[postId]
    }));
  };

  const handleComment = (e, postId) => {
    e.preventDefault();
    const newComment = e.target.comment.value;
    if (newComment.trim()) {
      // Use a placeholder user for comments until real user management is implemented
      const commentUser = user ? user.username : 'Guest'; 
      setComments(prevComments => ({
        ...prevComments,
        [postId]: [...(prevComments[postId] || []), { user: commentUser, text: newComment }]
      }));
      e.target.comment.value = '';
    }
  };

  if (loading) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" />
        <p className="mt-3">Loading feed...</p>
      </Container>
    );
  }
  
  if (error) {
      return <Alert variant="danger" className="m-3">{error}</Alert>;
  }

  if (posts.length === 0) {
      return (
          <>
            <Stories />
            <Container className="text-center my-5">
              <p>No posts to display. Please ensure your MongoDB Atlas database has documents in the 'posts' collection of 'InstaDB'.</p>
            </Container>
          </>
      );
  }

  return (
    <>
      <Stories />
      <Container className="my-4 p-0">
        {posts.map((post) => (
          <Card key={post.id} className="mb-4 post-card">
            <Card.Header className="d-flex align-items-center justify-content-between bg-white border-0">
              <div className="d-flex align-items-center">
                <Image 
                  src={post.userImage} 
                  roundedCircle 
                  className="me-2" 
                  style={{ width: '32px', height: '32px' }} 
                />
                <strong>{post.user}</strong>
              </div>
              <Button variant="link" className="text-dark p-0">
                <FaEllipsisH />
              </Button>
            </Card.Header>
            <Card.Img variant="top" src={post.postImage} />
            <Card.Body>
              <div className="d-flex justify-content-between mb-2 action-icons">
                <div>
                  <Button variant="link" className="p-0 me-2" onClick={() => handleLike(post.id)}>
                    {likedPosts[post.id] ? <FaHeart color="red" /> : <FaRegHeart />}
                  </Button>
                  <Button variant="link" className="p-0 me-2"><FaRegComment /></Button>
                  <Button variant="link" className="p-0"><FaRegPaperPlane /></Button>
                </div>
              </div>
              <Card.Text>
                <strong>{post.user}</strong> {post.caption}
              </Card.Text>
              
              <div className="comments-section mt-3">
                {comments[post.id]?.map((comment, index) => (
                  <div key={index}>
                    <strong>{comment.user}</strong> {comment.text}
                  </div>
                ))}
              </div>

              <Form onSubmit={(e) => handleComment(e, post.id)} className="mt-3">
                <div className="d-flex">
                  <Form.Control
                    type="text"
                    name="comment"
                    placeholder="Add a comment..."
                    className="me-2"
                  />
                  <Button variant="primary" type="submit">Post</Button>
                </div>
              </Form>

            </Card.Body>
          </Card>
        ))}
      </Container>
    </>
  );
};

export default HomeFeed;