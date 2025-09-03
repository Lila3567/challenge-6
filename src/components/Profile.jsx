import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import ReactPlayer from 'react-player';
import { logout } from '../store/slices/authSlice';
import { addVideo } from '../store/slices/videosSlice';
import { clearCurrentUser } from '../data/localData';

const Profile = () => {
  const user = useSelector(state => state.auth.currentUser);
  const videos = useSelector(state => state.videos.videos.filter(v => v.username === user?.username));
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [caption, setCaption] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    clearCurrentUser();
    navigate('/login');
  };

  const handleUpload = () => {
    if (newVideoUrl && caption) {
      dispatch(addVideo({ url: newVideoUrl, caption, username: user.username }));
      setNewVideoUrl('');
      setCaption('');
    }
  };

  return (
    <div className="profile">
      <h2>@{user?.username}</h2>
      <button onClick={handleLogout}>Déconnexion</button>
      <div className="upload">
        <input 
          type="text" 
          placeholder="URL de la vidéo (par ex., locale ou hébergée)" 
          value={newVideoUrl} 
          onChange={(e) => setNewVideoUrl(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder="Légende" 
          value={caption} 
          onChange={(e) => setCaption(e.target.value)} 
        />
        <button onClick={handleUpload}>Télécharger la vidéo</button>
      </div>
      <div className="user-videos">
        {videos.map(video => (
          <div key={video.id} className="video-thumbnail">
            <ReactPlayer
              src={video.url}
              controls={true}
              volume={1.0}
              muted={false}
              width="250px"
              height="350px"
              onError={(e) => console.error('Profile ReactPlayer error:', e, 'URL:', video.url)}
            />
            <p>{video.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;