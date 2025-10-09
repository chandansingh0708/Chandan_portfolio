import React from 'react';

export default function Logo() {
  return (
   <a href="/"><div className="logo absolute top-4 left-4 z-10 
      w-12 h-12 sm:w-[70px] sm:h-[70px] 
      flex items-center justify-center 
      text-[4vw] sm:text-[2vw] font-[font2] text-white
      bg-gradient-to-br from-white/40 to-white/10 
      backdrop-blur-md border border-white/30 
      rounded-full shadow-lg">
      CK
    </div></a>
  );
}
