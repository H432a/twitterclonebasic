import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './TweetComposer.css';

const TweetComposer = ({ onTweetPosted }) => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() || isPosting) return;

    setIsPosting(true);
    try {
      await axios.post('/api/tweets', { content: content.trim() });
      setContent('');
      if (onTweetPosted) onTweetPosted();
    } catch (error) {
      console.error('Error posting tweet:', error);
      alert('Failed to post tweet. Please try again.');
    } finally {
      setIsPosting(false);
    }
  };

  const remainingChars = 280 - content.length;
  const isDisabled = !content.trim() || content.length > 280 || isPosting;

  return (
    <div className="tweet-composer">
      <div className="composer-avatar">
        {user?.avatar ? (
          <img src={user.avatar} alt={user.name} />
        ) : (
          <div className="avatar-placeholder">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
        )}
      </div>

      <form className="composer-form" onSubmit={handleSubmit}>
        <textarea
          className="composer-textarea"
          placeholder="What's happening?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={280}
          rows={3}
        />

        <div className="composer-footer">
          <div className="char-count" style={{ color: remainingChars < 0 ? '#f4212e' : '#71767b' }}>
            {remainingChars}
          </div>
          <button
            type="submit"
            className="composer-button"
            disabled={isDisabled}
          >
            {isPosting ? 'Posting...' : 'Tweet'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TweetComposer;

