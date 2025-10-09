import React from 'react';
import Video from '../components/home/video';
import HomeTop from '../components/home/homeTop';
import Logo from '../logo/logo';
import HomeBottom from '../components/home/homebottom';

export default function Home() {
  return (
<main className="homePageContainer relative w-screen h-[100dvh] overflow-hidden">

      <Logo />

      <div className="videocontainer fixed inset-0 w-full h-full -z-10 overflow-hidden">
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
