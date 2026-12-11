import { useRef } from 'react';

import './VideoPlayerDemo.css';

export default function VideoPlayerDemo() {
  const videoRef = useRef(null);

  const play = ()=> {
    videoRef.current?.play();
  }

  const pause = ()=> {
    videoRef.current?.pause();
  }

  const restart = ()=> {
    if(videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play()
    }
  }

  return (
    <section className="demo-card" aria-labelledby="video-title">
      <h2 id="video-title">Custom video player</h2>

      <div className="video-player">
        <video
        ref={videoRef}
          className="video-preview"
          aria-label="Close-up of a flower"
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          poster={`${import.meta.env.BASE_URL}flower-poster.jpg`}
          preload="auto"
          playsInline
        />

        <div className="video-toolbar">
          <div className="demo-actions" role="group" aria-label="Playback">
            <button className="demo-button demo-button--primary" type="button" onClick={play}>Play</button>
            <button className="demo-button" type="button" onClick={pause}>Pause</button>
            <button className="demo-button" type="button" onClick={restart}>Restart</button>
            <button className="demo-button" type="button">−10 sec</button>
            <button className="demo-button" type="button">+10 sec</button>
          </div>

          <div className="video-audio" role="group" aria-label="Audio">
            <div className="demo-actions">
              <button className="demo-button" type="button">Mute</button>
              <button className="demo-button" type="button">Unmute</button>
            </div>

            <div className="video-volume">
              <label htmlFor="video-volume">Volume</label>
              <input id="video-volume" type="range" min="0" max="100" defaultValue="100" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
