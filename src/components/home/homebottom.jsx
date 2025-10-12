import React from 'react';
import { Link } from 'react-router-dom';

export default function HomeBottom() {
  return (
    <div className="flex flex-wrap gap-4 sm:mb-0 mb-[7vw] font-[font2]  sm:gap-[3vw]  justify-center items-center text-[6vw] sm:text-[3vw] uppercase">
      <Link 
        className="border  border-2 sm:border-4 sm:text-[4vw] text-[6vw] border-5 border-white rounded-full px-4 sm:px-8 py-1 sm:py-2 
        hover:border-green-200 hover:text-[#D3FD50] transition-all"
        to="/skills"
      >
        Skills
      </Link>
      <Link 
        className="border sm:border-2 sm:border-4 sm:text-[4vw] text-[6vw] border-5  border-white rounded-full px-4 sm:px-8 py-1 sm:py-2
        hover:border-green-200 hover:text-[#D3FD50] transition-all"
        to="/projects"
      >
        Projects
      </Link>
    </div>
  );
}
