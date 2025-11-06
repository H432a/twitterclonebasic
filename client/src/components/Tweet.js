import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Tweet.css';

const Tweet = ({ tweet, onUpdate }) => {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(tweet.likes?.some(like => like._id === user?.id || like === user?.id) || false);
  const [isRetweeted, setIsRetweeted] = useState(tweet.retweets?.some(rt => rt._id === user?.id || rt === user?.id) || false);
  const [likesCount, setLikesCount] = useState(tweet.likes?.length || 0);
  const [retweetsCount, setRetweetsCount] = useState(tweet.retweets?.length || 0);

  const formatDate = (date) => {
    const now = new Date();
    const tweetDate = new Date(date);
    const diff = now - tweetDate;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d`;
    if (hours > 0) return `${hours}h`;
    if (minutes > 0) return `${minutes}m`;
    return `${seconds}s`;
  };

  const handleLike = async () => {
    try {
      const response = await axios.put(`/api/tweets/${tweet._id}/like`);
      setIsLiked(!isLiked);
      setLikesCount(response.data.likes.length);
    } catch (error) {
      console.error('Error liking tweet:', error);
    }
  };

  const handleRetweet = async () => {
    try {
      const response = await axios.put(`/api/tweets/${tweet._id}/retweet`);
      setIsRetweeted(!isRetweeted);
      setRetweetsCount(response.data.retweets.length);
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Error retweeting:', error);
    }
  };

  return (
    <div className="tweet">
      <Link to={`/profile/${tweet.author?._id || tweet.author}`} className="tweet-avatar">
        {tweet.author?.avatar ? (
          <img src={tweet.author.avatar} alt={tweet.author.name} />
        ) : (
          <div className="avatar-placeholder">
            {tweet.author?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
        )}
      </Link>

      <div className="tweet-content">
        <div className="tweet-header">
          <Link to={`/profile/${tweet.author?._id || tweet.author}`} className="tweet-author">
            <span className="author-name">{tweet.author?.name || 'Unknown'}</span>
            <span className="author-username">@{tweet.author?.username || 'unknown'}</span>
            <span className="tweet-time">· {formatDate(tweet.createdAt)}</span>
          </Link>
        </div>

        <div className="tweet-text">{tweet.content}</div>

        <div className="tweet-actions">
          <button className="tweet-action reply-action">
            <svg viewBox="0 0 24 24" className="action-icon">
              <g>
                <path d="M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01zm8.005-6c-3.317 0-6.005 2.69-6.005 6 0 3.37 2.77 6.15 6.138 6.23l.351-.01h1.761v2.3l5.087-2.81c1.951-1.08 3.163-3.13 3.163-5.36 0-3.39-2.744-6.15-6.129-6.15H9.756z"></path>
              </g>
            </svg>
          </button>

          <button 
            className={`tweet-action retweet-action ${isRetweeted ? 'active' : ''}`}
            onClick={handleRetweet}
          >
            <svg viewBox="0 0 24 24" className="action-icon">
              <g>
                <path d="M4.75 3.79l4.603 4.3-1.706 1.82L6 8.38v7.37c0 .97.784 1.75 1.75 1.75H13V20H7.75c-2.347 0-4.25-1.9-4.25-4.25V8.38L1.853 9.91.147 8.09l4.603-4.3zm11.5 2.71H11V4h5.25c2.347 0 4.25 1.9 4.25 4.25v7.37l1.647-1.53 1.706 1.82-4.603 4.3-4.603-4.3 1.706-1.82L18 15.62V8.25c0-.97-.784-1.75-1.75-1.75z"></path>
              </g>
            </svg>
            {retweetsCount > 0 && <span>{retweetsCount}</span>}
          </button>

          <button 
            className={`tweet-action like-action ${isLiked ? 'active' : ''}`}
            onClick={handleLike}
          >
            <svg viewBox="0 0 24 24" className="action-icon">
              <g>
                {isLiked ? (
                  <path d="M20.884 13.19c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"></path>
                ) : (
                  <path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.52 1.02-.464 2.15.17 3.07C5.16 11.25 6.914 13.01 8.661 14.86c.896.99 1.815 2.01 2.77 3.05.75.84 1.73 1.84 2.78 2.78.41.35 1.01.35 1.42 0 .38-.33.75-.66 1.11-1 .36-.34.72-.68 1.06-1.03 1.75-1.85 3.5-3.61 5.1-5.38.63-.92.69-2.05.17-3.07-.56-1.13-1.67-1.84-2.91-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"></path>
                )}
              </g>
            </svg>
            {likesCount > 0 && <span>{likesCount}</span>}
          </button>

          <button className="tweet-action share-action">
            <svg viewBox="0 0 24 24" className="action-icon">
              <g>
                <path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41L7.71 9.71 6.3 8.29 12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"></path>
              </g>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tweet;

