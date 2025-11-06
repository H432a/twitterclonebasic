import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import MenuButton from '../components/MenuButton';
import Tweet from '../components/Tweet';
import './Profile.css';

const Profile = () => {
  const { userId } = useParams();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [tweets, setTweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`/api/users/${userId}`);
      setProfile(response.data.user);
      setTweets(response.data.tweets);
      setIsFollowing(response.data.user.isFollowing);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    if (followLoading) return;
    setFollowLoading(true);
    try {
      const response = await axios.put(`/api/users/${userId}/follow`);
      setIsFollowing(response.data.isFollowing);
      fetchProfile();
    } catch (error) {
      console.error('Error following user:', error);
    } finally {
      setFollowLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-container">
        <Sidebar />
        <div className="profile-main">
          <div className="loading">Loading profile...</div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="profile-container">
        <Sidebar />
        <div className="profile-main">
          <div className="error">User not found</div>
        </div>
      </div>
    );
  }

  const isOwnProfile = currentUser?.id === userId;

  return (
    <div className="profile-container">
      <Sidebar />
      <div className="profile-main">
        <div className="profile-header-top">
          <MenuButton />
          <h2 className="profile-header-title">{profile.name}</h2>
        </div>
        <div className="profile-header">
          <div className="profile-cover"></div>
          <div className="profile-info">
            <div className="profile-avatar-large">
              {profile.avatar ? (
                <img src={profile.avatar} alt={profile.name} />
              ) : (
                <div className="avatar-placeholder-large">
                  {profile.name?.charAt(0).toUpperCase() || 'U'}
                </div>
              )}
            </div>
            {!isOwnProfile && (
              <button
                className={`follow-button ${isFollowing ? 'following' : ''}`}
                onClick={handleFollow}
                disabled={followLoading}
              >
                {followLoading
                  ? '...'
                  : isFollowing
                  ? 'Following'
                  : 'Follow'}
              </button>
            )}
            <h1 className="profile-name">{profile.name}</h1>
            <p className="profile-username">@{profile.username}</p>
            {profile.bio && <p className="profile-bio">{profile.bio}</p>}
            <div className="profile-stats">
              <span>
                <strong>{profile.followingCount || 0}</strong> Following
              </span>
              <span>
                <strong>{profile.followersCount || 0}</strong> Followers
              </span>
            </div>
          </div>
        </div>

        <div className="profile-tabs">
          <div className="tab active">Tweets</div>
        </div>

        <div className="profile-tweets">
          {tweets.length === 0 ? (
            <div className="no-tweets">No tweets yet</div>
          ) : (
            tweets.map(tweet => (
              <Tweet key={tweet._id} tweet={tweet} onUpdate={fetchProfile} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

