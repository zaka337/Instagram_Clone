import React, { useState } from 'react';
import { Container, Image, Row, Col, Button } from 'react-bootstrap';
import '../App.css';
import { useAuth } from '../hooks/useAuth';
import { usePosts } from '../hooks/usePosts';
import CreatePostModal from './CreatePostModal';

const UserProfile = () => {
  const { user, logout } = useAuth();
  const { userPosts } = usePosts(user?.id);
  const [showModal, setShowModal] = useState(false);
  
  if (!user) {
    return null;
  }

  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  return (
    <Container className="profile-page my-4">
      <Row className="align-items-center mb-4">
        <Col xs={4} className="text-center">
          <Image src="https://via.placeholder.com/150" roundedCircle className="profile-pic" />
        </Col>
        <Col xs={8}>
          <div className="d-flex align-items-center justify-content-between mb-2">
            <h4>{user.username}</h4>
            <Button variant="outline-secondary" size="sm" onClick={logout}>Log out</Button>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <div><strong>{userPosts.length}</strong> posts</div>
            <div><strong>345</strong> followers</div>
            <div><strong>120</strong> following</div>
          </div>
          <p className="mb-0">This is my bio!</p>
        </Col>
      </Row>

      <div className="text-center mb-4">
        <Button variant="primary" onClick={handleShowModal}>
          Create Post
        </Button>
      </div>

      <div className="profile-posts-grid">
        {userPosts.map(post => (
          <div key={post.id} className="profile-post-item">
            <Image src={post.image} fluid />
          </div>
        ))}
      </div>
      
      <CreatePostModal show={showModal} handleClose={handleCloseModal} />
    </Container>
  );
};

export default UserProfile;