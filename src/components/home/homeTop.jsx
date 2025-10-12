import React from 'react';
import Video from './video';

export default function HomeTop() {
  return (
    <div className="flex flex-col font-[font2] uppercase text-center leading-tight px-2 mt-[28vw] sm:mt-0">
      <div className='all-text'>
        <div className="flex sm:flex-row justify-center sm:gap-5 flex-col  ">
             <span className="text-[12vw] sm:text-[8.5vw]">Building </span>
            <span className="text-[12vw] sm:text-[8.5vw]">Ideas</span>
        </div>
         
            
            
            <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-2 sm:gap-4 text-[12vw] sm:text-[8.5vw]">
                
              
                <div className=" w-[39vw] h-[19vw]  sm:w-[15vw] sm:h-[7.5vw] rounded-full overflow-hidden order-1 sm:order-2">
                    <Video />
                </div>

               
                <div className="flex flex-row justify-center gap-2 sm:gap-4 order-2 sm:order-none sm:contents">
                    <span className="sm:order-1">That</span>
                    <span className="sm:order-3">Spark</span>
                </div>

            </div>
            
            <span className="text-[12vw] sm:text-[8.5vw]">Curiosity</span>
      </div>
    </div>
  );
}