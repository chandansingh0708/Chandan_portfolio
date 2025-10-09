import React from 'react';
import Video from './video';

export default function HomeTop() {
  return (
    <div className="flex flex-col font-[font2] uppercase text-center leading-tight px-2 sm:h-auto justify-center items-center h-screen bg-red-900 overflow-y-hidden">
      <div className='bg-yellow-600  mb-[50vw] sm:mb-0'>
              <span className="text-[10vw] sm:text-[8.5vw]">Building Ideas</span>
      <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 text-[10vw] sm:text-[8.5vw]">
        That
        <div className="w-[30vw] h-[15vw] sm:w-[15vw] sm:h-[7.5vw] rounded-full overflow-hidden">
          <Video />
        </div>
        Spark
      </div>
      <span className="text-[10vw] sm:text-[8.5vw]">Curiosity</span>
      </div>

    </div>
  );
}
