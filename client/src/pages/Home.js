import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import MenuButton from '../components/MenuButton';
import TweetComposer from '../components/TweetComposer';
import Tweet from '../components/Tweet';
import './Home.css';

const Home = () => {
  const [tweets, setTweets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTweets();
  }, []);

  const fetchTweets = async () => {
    try {
      const response = await axios.get('/api/tweets');
      setTweets(response.data);
    } catch (error) {
      console.error('Error fetching tweets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTweetPosted = () => {
    fetchTweets();
  };

  return (
    <div className="home-container">
      <Sidebar />
      <div className="home-main">
        <div className="home-header">
          <MenuButton />
          <h1>Home</h1>
        </div>
        <TweetComposer onTweetPosted={handleTweetPosted} />
        {loading ? (
          <div className="loading">Loading tweets...</div>
        ) : tweets.length === 0 ? (
          <div className="no-tweets">No tweets yet. Be the first to tweet!</div>
        ) : (
          <div className="tweets-list">
            {tweets.map(tweet => (
              <Tweet key={tweet._id} tweet={tweet} onUpdate={fetchTweets} />
            ))}
          </div>
        )}
      </div>
      <div className="home-sidebar-right">
        <div className="trends-box">
          <h2>Trends for you</h2>
          <p style={{ color: '#71767b', padding: '12px' }}>Coming soon</p>
        </div>
      </div>
    </div>
  );
};

export default Home;

