import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import Feed from './components/Feed';
import Profile from './components/Profile';
import Login from './components/Login';
import TestPlayer from './components/TestPlayer';
import { useSelector } from 'react-redux';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/profile" element={<ProtectedProfile />} />
          <Route path="/login" element={<Login />} />
         
       
        </Routes>
        <NavBar />
      </div>
    </Router>
  );
}

const ProtectedProfile = () => {
  const navigate = useNavigate();
  const user = useSelector(state => state.auth.currentUser);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  return user ? <Profile /> : null;
};

const NavBar = () => {
  const location = useLocation();
  if (location.pathname === '/login') return null;

  return (
    <nav className="navbar">
      <Link to="/">Acceuil</Link>
      <Link to="/profile">Profil</Link>
   
     
    </nav>
  );
};

export default App;