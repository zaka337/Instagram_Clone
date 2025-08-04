import React, { useState } from 'react';
import { Modal, Form, Button, Image } from 'react-bootstrap';
import { usePosts } from '../hooks/usePosts';
import { useAuth } from '../hooks/useAuth';

// Helper function to convert a file to a Base64 string
const toBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

const CreatePostModal = ({ show, handleClose }) => {
  const { user } = useAuth();
  const { handleCreatePost } = usePosts(user?.id);
  const [fileToUpload, setFileToUpload] = useState(null);
  const [caption, setCaption] = useState('');

  const handleFileChange = (e) => {
    setFileToUpload(e.target.files[0]);
  };

  const handlePost = async () => {
    if (fileToUpload && user) {
      try {
        const base64Image = await toBase64(fileToUpload);
        const newPost = {
          id: Date.now(),
          image: base64Image, // Save the Base64 string instead of a temporary URL
          caption: caption,
          timestamp: new Date().getTime(),
        };
        handleCreatePost(newPost);
        setFileToUpload(null);
        setCaption('');
        handleClose();
      } catch (error) {
        console.error("Error converting file to Base64:", error);
      }
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Create New Post</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          {fileToUpload ? (
            <div className="text-center mb-3">
              <Image src={URL.createObjectURL(fileToUpload)} fluid />
            </div>
          ) : (
            <Form.Group controlId="formFile" className="mb-3">
              <Form.Label>Select an image to post</Form.Label>
              <Form.Control type="file" accept="image/*" onChange={handleFileChange} />
            </Form.Group>
          )}
          {fileToUpload && (
            <Form.Group controlId="formCaption" className="mb-3">
              <Form.Control 
                type="text" 
                placeholder="Write a caption..." 
                value={caption} 
                onChange={(e) => setCaption(e.target.value)} 
              />
            </Form.Group>
          )}
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button 
          variant="primary" 
          onClick={handlePost} 
          disabled={!fileToUpload}
        >
          Post
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CreatePostModal;