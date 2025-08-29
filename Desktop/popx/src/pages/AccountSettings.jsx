import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getUser, removeUser, saveUser } from '../utils/userStorage';
import './AccountSettings.css';
import Profile from "../assets/Profile.jpeg";
import Camera from "../assets/camera.png";




const AccountSettings = () => {
  const navigate = useNavigate();
  const user = getUser();
  const [profileImage, setProfileImage] = React.useState(
    user?.profileImage || Profile
  );

  // Redirect to welcome if no user is logged in
  React.useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    removeUser();
    navigate('/');
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target.result;
        setProfileImage(imageUrl);
        
        // Update user data with new profile image
        const updatedUser = { ...user, profileImage: imageUrl };
        saveUser(updatedUser);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerImageUpload = () => {
    document.getElementById('imageUpload').click();
  };

  if (!user) {
    return null; 
  }

  return (
    <div className="account-container">
      <div className="account-content">
        <div className="account-header">
          <h1>Account Settings</h1>
        </div>

        <div className="profile-section">
          <div className="profile-info">
            <div className="profile-avatar">
              <input
                type="file"
                id="imageUpload"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
              />
              <img 
                src={profileImage}
                alt="Profile" 
                onClick={triggerImageUpload}
              />
              <div className="online-indicator" onClick={triggerImageUpload}><img src={Camera} alt="camera" style={{ width: 10, height: 10 ,fontWeight:500}}></img></div>
            </div>
            <div className="profile-details">
              <h2>{user.fullName}</h2>
              <p>{user.email}</p>
            </div>
          </div>
        </div>

        <div className="description-section">
       
          <p>
            Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>

        <div className="account-actions">
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;