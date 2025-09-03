import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../store/slices/authSlice';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = () => {
    dispatch(login({ username, password }));
    const user = { username, password }; 
    if (username === 'user1' && password === 'pass1' || username === 'user2' && password === 'pass2') {
      navigate('/profile');
    } else {
      setError('Identifiants invalides');
    }
  };

  return (
    <div className="login">
      <h2>Connectez-vous à votre compte</h2>
      <input 
        type="text" 
        placeholder="Nom d'utilisateur" 
        value={username} 
        onChange={(e) => setUsername(e.target.value)} 
      />
      <input 
        type="password" 
        placeholder="Mot de passe" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
      />
      <button onClick={handleLogin}>Connexion</button>
      {error && <p>{error}</p>}
    </div>
  );
};

export default Login;