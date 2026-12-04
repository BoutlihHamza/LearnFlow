import React, { useState } from 'react';
import Layout from '../../common/Layout';
import { FaUserCircle } from "react-icons/fa";

import { useAuth } from '../Auth/AuthContext';
import {useNavigate} from "react-router-dom"
import { Link } from 'react-router-dom';

const Profile = () => {
  

  const { user } = useAuth();
  const imageUrl = user?.pictureUrl || '';


  return (
    <div>
      <Layout>
        <div className="profile-container page-wrapper single">
          <div className="profile-header">
            {imageUrl ? (
              <img src={imageUrl} alt="User Avatar" className="profile-avatar" />
            ) : (
              <div className="profile-avatar">
                <FaUserCircle size={143} />
              </div>
            )}
            <h1 className="profile-name">{user?.name || "No name"}</h1>
            <p className="profile-email">{user?.email || "No email"}</p>
            <Link to="/edite-profile" className="edit-profile-btn">Edit Profile</Link>
          </div>

          
            <div className="profile-details">
              <div className="details-section">
                <h2>Personal Information</h2>
                <p><strong>Bio:</strong> {user?.bio || "No name"}</p>
                
              </div>
            </div>
          
        </div>
      </Layout>
    </div>
  );
};

export default Profile;
