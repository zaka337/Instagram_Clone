import React, { useState, useRef } from 'react';
import { Modal, Form, Button } from 'react-bootstrap';
import { FaTrash, FaRegHeart, FaRegPaperPlane } from 'react-icons/fa';
import { useStories } from '../hooks/useStories';
import { useAuth } from '../hooks/useAuth.jsx';
import '../App.css';

const mockStories = [
    {
        user: 'explore_nature',
        userImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop&q=80',
        userStories: [
            { id: 101, image: 'https://images.unsplash.com/photo-1502675135487-e2fd51c5155f?w=1080&h=1920&fit=crop&q=80', isSeen: false },
            { id: 102, image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1080&h=1920&fit=crop&q=80', isSeen: false },
        ],
    },
    {
        user: 'cozy_reader',
        userImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop&q=80',
        userStories: [
            { id: 103, image: 'https://images.unsplash.com/photo-1503376780353-7e6616781930?w=1080&h=1920&fit=crop&q=80', isSeen: false },
        ],
    },
];

const Stories = () => {
    const { user } = useAuth();
    // This hook is not implemented yet, so we will comment it out for now.
    // const { userStories, handleUploadStory, handleDeleteStory } = useStories(user);

    const userStories = []; // Placeholder for now
    const handleUploadStory = () => { };
    const handleDeleteStory = () => { };

    const [showModal, setShowModal] = useState(false);
    const [showStoryViewer, setShowStoryViewer] = useState(false);
    const [currentStoryUserIndex, setCurrentStoryUserIndex] = useState(0);
    const [currentStorySegmentIndex, setCurrentStorySegmentIndex] = useState(0);
    const [fileToUpload, setFileToUpload] = useState(null);
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);

    // This is the key fix: don't render if the user is null
    if (!user) {
        return null;
    }

    const myStoryCollection = {
        user: user.username,
        userImage: 'https://images.unsplash.com/photo-1531746020795-81432f913d76?w=50&h=50&fit=crop&q=80',
        userStories,
    };

    const allStoryCollections = userStories.length > 0
        ? [myStoryCollection, ...mockStories]
        : mockStories;

    const handleOpenViewer = (userIndex) => {
        setCurrentStoryUserIndex(userIndex);
        setCurrentStorySegmentIndex(0);
        setShowStoryViewer(true);
    };

    const handleViewerClose = () => {
        setShowStoryViewer(false);
        setCurrentStoryUserIndex(0);
        setCurrentStorySegmentIndex(0);
    };

    const handleNextStory = () => {
        const currentCollection = allStoryCollections[currentStoryUserIndex];
        if (currentStorySegmentIndex < currentCollection.userStories.length - 1) {
            setCurrentStorySegmentIndex((prev) => prev + 1);
        } else if (currentStoryUserIndex < allStoryCollections.length - 1) {
            setCurrentStoryUserIndex((prev) => prev + 1);
            setCurrentStorySegmentIndex(0);
        } else {
            handleViewerClose();
        }
    };

    const handlePreviousStory = () => {
        if (currentStorySegmentIndex > 0) {
            setCurrentStorySegmentIndex((prev) => prev - 1);
        } else if (currentStoryUserIndex > 0) {
            setCurrentStoryUserIndex((prev) => prev - 1);
            const prevCollection = allStoryCollections[currentStoryUserIndex - 1];
            setCurrentStorySegmentIndex(prevCollection.userStories.length - 1);
        } else {
            // Do nothing or close viewer
        }
    };

    const handleTouchStart = (e) => {
        touchStartX.current = e.targetTouches[0].clientX;
    };

    const handleTouchMove = (e) => {
        touchEndX.current = e.targetTouches[0].clientX;
    };

    const handleTouchEnd = () => {
        if (touchStartX.current - touchEndX.current > 50) {
            handleNextStory();
        }
        if (touchEndX.current - touchStartX.current > 50) {
            handlePreviousStory();
        }
    };

    const handleFileChange = (e) => {
        setFileToUpload(e.target.files[0]);
    };

    const handleUploadClick = async () => {
        if (fileToUpload) {
            await handleUploadStory(fileToUpload);
            setFileToUpload(null);
            setShowModal(false);
        }
    };

    const handleDeleteAndClose = () => {
        const currentStory = allStoryCollections[currentStoryUserIndex].userStories[currentStorySegmentIndex];
        handleDeleteStory(currentStory.id);
        setShowStoryViewer(false);
    };

    const currentStoryData = allStoryCollections[currentStoryUserIndex];
    const currentStory = currentStoryData?.userStories[currentStorySegmentIndex];

    return (
        <>
            <div className="stories-container">
                {userStories.length > 0 ? (
                    <div className="story-item" onClick={() => handleOpenViewer(0)}>
                        <div className="story-image-container">
                            <img src={myStoryCollection.userImage} alt={myStoryCollection.user} className="story-image" />
                        </div>
                        <div className="story-user-label">Your Story</div>
                    </div>
                ) : (
                    <div className="story-item add-story" onClick={() => setShowModal(true)}>
                        <div className="story-image-container">
                            <span className="plus-icon">+</span>
                        </div>
                        <div className="story-user-label">Your Story</div>
                    </div>
                )}

                {mockStories.map((storyCollection, index) => (
                    <div
                        key={storyCollection.user}
                        className="story-item"
                        onClick={() => handleOpenViewer(userStories.length > 0 ? index + 1 : index)}
                    >
                        <div className="story-image-container">
                            <img src={storyCollection.userImage} alt={storyCollection.user} className="story-image" />
                        </div>
                        <div className="story-user-label">{storyCollection.user}</div>
                    </div>
                ))}
            </div>

            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Upload a Story</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group controlId="formFile" className="mb-3">
                            <Form.Label>Select an image to upload</Form.Label>
                            <Form.Control type="file" accept="image/*" onChange={handleFileChange} />
                        </Form.Group>
                        {fileToUpload && (
                            <div className="text-center mb-3">
                                <p>Selected file: <strong>{fileToUpload.name}</strong></p>
                                <img src={URL.createObjectURL(fileToUpload)} alt="Preview" className="img-fluid" style={{ maxHeight: '200px' }} />
                            </div>
                        )}
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>
                        Close
                    </Button>
                    <Button
                        variant="primary"
                        onClick={handleUploadClick}
                        disabled={!fileToUpload}
                    >
                        Upload
                    </Button>
                </Modal.Footer>
            </Modal>

            <Modal
                show={showStoryViewer}
                onHide={handleViewerClose}
                dialogClassName="story-viewer-modal"
                fullscreen
            >
                <Modal.Header closeButton className="story-viewer-header">
                    {currentStoryData && (
                        <div className="story-progress-segments">
                            {currentStoryData.userStories.map((_, index) => (
                                <div
                                    key={index}
                                    className={`segment ${index <= currentStorySegmentIndex ? 'active' : ''}`}
                                ></div>
                            ))}
                        </div>
                    )}
                    {currentStoryData && (
                        <div className="story-viewer-user-info">
                            <img src={currentStoryData.userImage} alt="" className="story-viewer-user-img" />
                            <span>{currentStoryData.user}</span>
                        </div>
                    )}
                    {currentStoryData && user?.username === currentStoryData.user && (
                        <Button variant="danger" onClick={handleDeleteAndClose} className="delete-story-btn">
                            <FaTrash />
                        </Button>
                    )}
                </Modal.Header>
                <Modal.Body>
                    <div
                        className="story-viewer-content"
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        {currentStory && (
                            <img src={currentStory.image} alt="Current Story" className="img-fluid" />
                        )}
                        <div className="story-viewer-nav-buttons">
                            <Button onClick={handlePreviousStory}>&lt;</Button>
                            <Button onClick={handleNextStory}>&gt;</Button>
                        </div>
                    </div>
                </Modal.Body>
                <Modal.Footer className="story-viewer-footer">
                    <div className="d-flex align-items-center w-100">
                        <input
                            type="text"
                            placeholder="Send a message..."
                            className="form-control me-2"
                        />
                        <Button variant="link" className="p-0 me-2"><FaRegHeart /></Button>
                        <Button variant="link" className="p-0"><FaRegPaperPlane /></Button>
                    </div>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default Stories;