import { v4 as uuidv4 } from 'uuid';
import videoData from './data.json';

const VIDEOS_KEY = 'tiktok_videos';
const USERS_KEY = 'tiktok_users';
const CURRENT_USER_KEY = 'tiktok_current_user';

function initializeData() {
  console.log('Démarrage de l\'initialisation des données...');
  try {
    const existingVideos = localStorage.getItem(VIDEOS_KEY);
    if (!existingVideos) {
      console.log('Aucune vidéo dans localStorage, initialisation avec data.json:', videoData);
      localStorage.setItem(VIDEOS_KEY, JSON.stringify(videoData));
    } else {
      console.log('Vidéos déjà présentes dans localStorage:', JSON.parse(existingVideos));
    }

    const existingUsers = localStorage.getItem(USERS_KEY);
    if (!existingUsers) {
      console.log('Aucun utilisateur dans localStorage, initialisation des utilisateurs');
      const sampleUsers = [
        { username: 'user1', password: 'pass1', videos: [] },
        { username: 'user2', password: 'pass2', videos: [] },
      ];
      localStorage.setItem(USERS_KEY, JSON.stringify(sampleUsers));
    } else {
      console.log('Utilisateurs déjà présents:', JSON.parse(existingUsers));
    }
  } catch (error) {
    console.error('Erreur lors de l\'initialisation des données:', error);
  }
}

function getVideos() {
  console.log('Récupération des vidéos...');
  try {
    initializeData();
    const videos = JSON.parse(localStorage.getItem(VIDEOS_KEY)) || [];
    console.log('Vidéos récupérées:', videos);
    if (videos.length === 0) {
      console.warn('Aucune vidéo trouvée dans localStorage');
    }
    return videos;
  } catch (error) {
    console.error('Erreur lors de la récupération des vidéos:', error);
    return [];
  }
}

function updateVideos(videos) {
  console.log('Mise à jour des vidéos...');
  try {
    console.log('Vidéos à mettre à jour:', videos);
    localStorage.setItem(VIDEOS_KEY, JSON.stringify(videos));
    console.log('Vidéos mises à jour avec succès');
  } catch (error) {
    console.error('Erreur lors de la mise à jour des vidéos:', error);
  }
}

function getUsers() {
  console.log('Récupération des utilisateurs...');
  try {
    initializeData();
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    console.log('Utilisateurs récupérés:', users);
    return users;
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs:', error);
    return [];
  }
}

function updateUsers(users) {
  console.log('Mise à jour des utilisateurs...');
  try {
    console.log('Utilisateurs à mettre à jour:', users);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    console.log('Utilisateurs mis à jour avec succès');
  } catch (error) {
    console.error('Erreur lors de la mise à jour des utilisateurs:', error);
  }
}

function getCurrentUser() {
  console.log('Récupération de l\'utilisateur actuel...');
  try {
    const user = JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
    console.log('Utilisateur actuel:', user);
    return user;
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'utilisateur actuel:', error);
    return null;
  }
}

function setCurrentUser(user) {
  console.log('Définition de l\'utilisateur actuel...');
  try {
    console.log('Utilisateur à définir:', user);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    console.log('Utilisateur actuel défini avec succès');
  } catch (error) {
    console.error('Erreur lors de la définition de l\'utilisateur actuel:', error);
  }
}

function clearCurrentUser() {
  console.log('Suppression de l\'utilisateur actuel...');
  try {
    localStorage.removeItem(CURRENT_USER_KEY);
    console.log('Utilisateur actuel supprimé');
  } catch (error) {
    console.error('Erreur lors de la suppression de l\'utilisateur actuel:', error);
  }
}

function addVideo(video) {
  console.log('Ajout d\'une nouvelle vidéo...');
  try {
    const videos = getVideos();
    const newVideo = { ...video, id: uuidv4() };
    videos.push(newVideo);
    console.log('Nouvelle vidéo ajoutée:', newVideo);
    updateVideos(videos);
    return newVideo;
  } catch (error) {
    console.error('Erreur lors de l\'ajout de la vidéo:', error);
    return null;
  }
}

export { getVideos, updateVideos, getUsers, updateUsers, getCurrentUser, setCurrentUser, clearCurrentUser, addVideo };