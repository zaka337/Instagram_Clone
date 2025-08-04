import { useState, useEffect } from 'react';

const LOCAL_STORAGE_KEY_PREFIX = 'stories_';

const resizeImage = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 1080;
        const MAX_HEIGHT = 1920;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg'));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
};

export const useStories = (user) => {
  const [userStories, setUserStories] = useState([]);

  const storiesKey = user?.id ? `${LOCAL_STORAGE_KEY_PREFIX}${user.id}` : null;
  console.log('useStories hook: Current user ID is', user?.id);

  // This useEffect now handles loading stories whenever the user becomes available
  useEffect(() => {
    console.log('useEffect (loading) triggered. storiesKey:', storiesKey);
    if (!storiesKey) {
      setUserStories([]);
      return;
    }
    const storedStories = JSON.parse(localStorage.getItem(storiesKey)) || [];
    console.log('Loaded from local storage:', storedStories);
    const now = new Date().getTime();
    const validStories = storedStories.filter(
      (story) => now - story.timestamp < 24 * 60 * 60 * 1000,
    );
    setUserStories(validStories);
  }, [storiesKey]);

  // This useEffect saves stories whenever the state changes
  useEffect(() => {
    console.log('useEffect (saving) triggered. userStories:', userStories.length > 0 ? 'exists' : 'empty');
    if (!storiesKey) return;
    localStorage.setItem(storiesKey, JSON.stringify(userStories));
    console.log('Saved to local storage. New stories count:', userStories.length);
  }, [userStories, storiesKey]);

  // Handle automatic story deletion after 24 hours
  useEffect(() => {
    if (!storiesKey) return;
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const updatedStories = userStories.filter(
        (story) => now - story.timestamp < 24 * 60 * 60 * 1000,
      );
      if (updatedStories.length !== userStories.length) {
        setUserStories(updatedStories);
      }
    }, 60000); 
    return () => clearInterval(interval);
  }, [userStories, storiesKey]);

  const handleUploadStory = async (file) => {
    if (file) {
      const base64Image = await resizeImage(file);
      const newStory = {
        id: Date.now(),
        image: base64Image,
        timestamp: new Date().getTime(),
      };
      setUserStories([newStory, ...userStories]);
    }
  };

  const handleDeleteStory = (storyId) => {
    const updatedStories = userStories.filter(story => story.id !== storyId);
    setUserStories(updatedStories);
  };

  return {
    userStories,
    handleUploadStory,
    handleDeleteStory
  };
};