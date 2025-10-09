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
  className="w-full h-full object-cover"
>
  <source src="/video/home.mp4" type="video/mp4" />
</video>

    </div>
  );
}
