import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
import { getVideos, updateVideos } from '../../data/localData';

const initialState = {
  videos: getVideos(),
};

const videosSlice = createSlice({
  name: 'videos',
  initialState,
  reducers: {
    likeVideo: (state, action) => {
      const video = state.videos.find(v => v.id === action.payload);
      if (video) {
        video.likes += 1;
        updateVideos(state.videos);
      }
    },
    shareVideo: (state, action) => {
      const video = state.videos.find(v => v.id === action.payload);
      if (video) {
        video.shares += 1;
        updateVideos(state.videos);
      }
    },
    addComment: (state, action) => {
      const { videoId, comment } = action.payload;
      const video = state.videos.find(v => v.id === videoId);
      if (video && comment.trim()) {
        video.comments.push(comment);
        updateVideos(state.videos);
      }
    },
    addVideo: (state, action) => {
      const { url, caption, username } = action.payload;
      const newVideo = {
        id: uuidv4(),
        url,
        likes: 0,
        shares: 0,
        comments: [],
        username,
        caption,
      };
      state.videos.push(newVideo);
      updateVideos(state.videos);
    },
  },
});

export const { likeVideo, shareVideo, addComment, addVideo } = videosSlice.actions;
export default videosSlice.reducer;