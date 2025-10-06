import { useLocation } from "react-router-dom";
import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Stair({ children }) {
  const location = useLocation();
  const stairs = useRef(null);
  const [showStairs, setShowStairs] = useState(true);

  useEffect(() => {
    setShowStairs(true);
  }, [location]);

  useGSAP(() => {
    if (!showStairs) return;

    const tl = gsap.timeline({
      onComplete: () => setShowStairs(false),
    });

    tl.to(".animatedStairs", {
      height: 0,
      duration: 0.4,
      ease: "power4.inOut",
      transformOrigin: "top right",
      stagger: {
        each: 0.05,
        from: "end",
      },
    });
  }, [showStairs, location]);

  return (
    <div className="relative w-screen h-screen">
      {showStairs && (
        <div
          ref={stairs}
          className="stairs absolute inset-0 flex z-[999]"
        >
          <div className="animatedStairs flex-1 h-full bg-rose-500"></div>
          <div className="animatedStairs flex-1 h-full bg-rose-500"></div>
          <div className="animatedStairs flex-1 h-full bg-rose-500"></div>
          <div className="animatedStairs flex-1 h-full bg-rose-500"></div>
          <div className="animatedStairs flex-1 h-full bg-rose-500"></div>
          <div className="animatedStairs flex-1 h-full bg-rose-500"></div>
          <div className="animatedStairs flex-1 h-full bg-rose-500"></div>
        </div>
      )}
      <div className="relative z-0">{children}</div>
    </div>
  );
}
