import React, { useState, useEffect } from 'react';
import Layout from '../../common/Layout';
import { FaUserCircle } from "react-icons/fa";
import { MdOutlineCancel } from "react-icons/md";
import axios from "axios";
import { useAuth } from '../Auth/AuthContext';
import {useNavigate} from "react-router-dom"
import { Link } from 'react-router-dom';

const EditeProfile = () => {
  const { user, setUserData } = useAuth();
  const navigate= useNavigate();

  const [userName, setUserName] = useState(user?.name || "No name");
  const [bio, setBio] = useState(user?.bio || "");
  const [pictureUrl, setPictureUrl]=useState(user?.pictureUrl ||"");
  const [file, setFile]=useState(null);
  
  const handleFile =(e)=>{

    setFile(e.target.files[0]);
    
  }

  const handleEditSubmit = async (e) => {
    e.preventDefault();

    
   
    if(file)
    {
        const formData =new FormData();
        formData.append('file',file);
        try{
        
            const res = await axios.post(
                "/upload-image",
                formData,
                { headers: { "Content-Type": "multipart/form-data" }, withCredentials: true }
            );
            if (res.data.imageUrl) {
                setPictureUrl(res.data.imageUrl);  
                alert(res.data.imageUrl);
                const payload = {
                    userName: userName,
                    bio:bio,
                    pictureUrl:res.data.imageUrl
                };

                try {
                    const res = await axios.post( "/edite-profile",
                    payload,
                    { headers: { "Content-Type": "application/json" }, withCredentials: true }
                    );
                    if (res.status === 200) {
                    
                        const response = await axios.get("/my-info", { withCredentials: true });
                        if (response.status === 200) {
                        setUserData(response.data); // Update user data in context
                        navigate("/profile");
                        }                         
                    };
                
                    
                    
                } catch (err) {
                    console.log("Failed to edit profile", err);
                }
                
            }

        }catch(err){
            console.log("Failed to load file");
        }
   }
  
  };

  return (
    <div>
      <Layout>
        <div className="profile-container page-wrapper single">
                  
              <div className="backdrop-overlay">
                <form onSubmit={handleEditSubmit} className="login-register-form edit-profile-form">
                  <Link to="/profile" className="close-form-btn">
                    <MdOutlineCancel />
                  </Link>
                   <div className='form-row'>
                      <label htmlFor="pictureUrl">Username</label>
                      <input type='file' accept="image/*"  onChange={handleFile}/>
                   </div>
                  <div className="form-row">
                    <label htmlFor="name">Username</label>
                    <input
                      type="text"
                      id="userName"
                      name="userName"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      required
                      className="form-control"
                    />
                  </div>
                  <div className="form-row">
                    <label htmlFor="name">Bio</label>
                    <input
                      type="text"
                      id="Bio"
                      name="Bio"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      required
                      className="form-control"
                    />
                  </div>

                  <button type="submit" className="save-profile-btn">
                    Save Changes
                  </button>
                </form>
              </div>
           
        </div>
      </Layout>
    </div>
  );
};

export default EditeProfile;
