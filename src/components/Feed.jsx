import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import ReactPlayer from 'react-player';
import { likeVideo, shareVideo, addComment } from '../store/slices/videosSlice';

const Feed = () => {
  const videos = useSelector(state => state.videos.videos);
  const dispatch = useDispatch();

  console.log('Feed rendering, videos:', videos);

  return (
    <div className="feed">
      {videos.length === 0 ? (
        <p>Aucune vidéo disponible. Vérifiez localStorage et data.json.</p>
      ) : (
        videos.map(video => (
          <div key={video.id} className="video-container">
            <ReactPlayer
              src={video.url}
              controls={true}
              volume={1.0}
              muted={false}
              width="100%"
              height="100%"
              config={{ file: { attributes: { controlsList: 'nodownload' } } }}
              onError={(e) => console.error('ReactPlayer error:', e, 'URL:', video.url)}
              onReady={() => console.log('Feed ReactPlayer ready for video', video.id, 'URL:', video.url)}
              onStart={() => console.log('Feed ReactPlayer started for video', video.id)}
              onBuffer={() => console.log('Feed ReactPlayer buffering for video', video.id)}
              onPlay={() => console.log('Feed ReactPlayer playing for video', video.id)}
            />
            <div className="video-overlay">
              <p>@{video.username}</p>
              <p>{video.caption}</p>
              <button onClick={() => dispatch(likeVideo(video.id))}>
                ❤️  ({video.likes}) K
              </button>
              <button onClick={() => dispatch(shareVideo(video.id))}>
                ↗️  ({video.shares}) K
              </button>
              <input
                placeholder="Ajouter un commentaire"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    dispatch(addComment({ videoId: video.id, comment: e.target.value }));
                    e.target.value = '';
                  }
                }}
              />
              <ul>
                {video.comments.map((comment, index) => (
                  <li key={index}>{comment}</li>
                ))}
              </ul>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Feed;