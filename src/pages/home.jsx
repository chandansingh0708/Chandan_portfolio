import React from 'react';
import Video from '../components/home/video';
import HomeTop from '../components/home/homeTop';
import Logo from '../logo/logo';
import HomeBottom from '../components/home/homebottom';

export default function Home() {
  return (
    <main className="homePageContainer relative w-screen min-h-[100dvh] overflow-hidden">
      <Logo />

      <div className="videocontainer h-full w-full fixed top-0 left-0 -z-10">
        <Video />
      </div>

      <div className="hometop relative">
        <HomeTop />
      </div>

      <div className="homebottom absolute bottom-6 w-full">
        <HomeBottom />
      </div>
    </main>
  );
}
