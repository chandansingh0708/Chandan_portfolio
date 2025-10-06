import React from 'react';

export default function Video() {
  return (
    <div className="videocontainer h-full w-full">
      <video 
        autoPlay 
        loop 
        muted 
        preload="auto" 
        playsInline 
        className="object-cover h-full w-full" 
        src="/video/home.mp4"
      ></video>
    </div>
  );
}
