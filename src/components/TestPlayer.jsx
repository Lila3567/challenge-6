import React from 'react';
import ReactPlayer from 'react-player';

const TestPlayer = () => {


  return (
    <div style={{ padding: '20px', backgroundColor: '#000', color: '#fff', textAlign: 'center' }}>
     
 

      <h3>Test 2 : Vidéo publique</h3>
      <ReactPlayer
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        controls={true}
        muted={true}
        playing={false}
        width="400px"
        height="600px"
        onError={(e) => console.error('ReactPlayer public video error:', e)}
        onReady={() => console.log('ReactPlayer public video ready')}
        onStart={() => console.log('ReactPlayer public video started')}
        onBuffer={() => console.log('ReactPlayer public video buffering')}
        onPlay={() => console.log('ReactPlayer public video playing')}
      />
     
    </div>
  );
};

export default TestPlayer;