import React, { useRef } from "react";
import Logo from "../logo/logo";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Project() {
  const container = useRef(null);
  const redRef = useRef(null);
  const yellowRef = useRef(null);
  const greenRef = useRef(null); // Ref for the green card

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(
    () => {
      const cards = [redRef.current, yellowRef.current, greenRef.current];

      // PINNING ANIMATIONS
      ScrollTrigger.create({
        trigger: cards[0],
        start: "top 48%",
        end: "bottom -10%",
        pin: true,
        scrub: true,
        pinSpacing: false,
        anticipatePin: 1,
      });

      ScrollTrigger.create({
        trigger: cards[1],
        start: "top 48%",
        end: "top -10%",
        pin: true,
        scrub: true,
        anticipatePin: 1,
      });

      // CONTENT ENTRY ANIMATIONS
      cards.forEach((card) => {
        gsap.from(card.querySelectorAll(".card-content > *"), {
          y: 60,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      className="project relative bg-[black] w-screen min-h-screen flex flex-col items-center overflow-hidden"
    >
      <div className="Logo fixed left-1 ">
        <Logo />
      </div>

      <div className="projectCont fixed top-5 z-10">
        <p className="ProjectText font-[font2] text-[9vw] uppercase text-center relative">
          Projects
        </p>
      </div>

      {/* red card... */}
      <div
        ref={redRef}
        className="card w-[100vw] h-[52vh] bg-gradient-to-br from-red-500 to-red-800 mt-[48vh] rounded-t-[3vw] z-10 p-6 md:p-8 flex flex-col justify-center items-center text-white overflow-hidden"
      >
        <div className="card-content text-center max-w-4xl mx-auto">
          <span className="inline-block bg-black bg-opacity-25 text-white text-xs font-semibold px-4 py-1 rounded-full mb-4 uppercase tracking-widest">
            Full-Stack Application
          </span>
          <h2
            className="text-4xl md:text-6xl font-bold text-white tracking-tight"
            style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.5)" }}
          >
            Hotel Booking Website
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-base md:text-lg text-red-100 font-light">
            A comprehensive web application for browsing, booking, and managing
            hotel reservations, featuring secure user authentication and a
            dynamic interface.
          </p>
          <div className="mt-6">
            <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4">
              <span className="tech-pill">EJS</span>
              <span className="tech-pill">Express</span>
              <span className="tech-pill">Node.js</span>
              <span className="tech-pill">MongoDB</span>
              <span className="tech-pill">Passport.js</span>
              <span className="tech-pill">Tailwind CSS</span>
            </div>
          </div>
          <div className="mt-8 flex justify-center gap-4">
            <a href="#" className="action-btn">
              Live Demo
            </a>
            <a href="#" className="action-btn">
              Source Code
            </a>
          </div>
        </div>
      </div>

      {/* yellow card... */}
      <div
        ref={yellowRef}
        className="card w-[100vw] h-[52vh] bg-gradient-to-br from-yellow-400 to-amber-500 rounded-t-[3vw] z-20 relative p-6 md:p-8 flex flex-col justify-center items-center text-white overflow-hidden"
      >
        <div className="card-content text-center max-w-4xl mx-auto">
          <span className="inline-block bg-black bg-opacity-25 text-white text-xs font-semibold px-4 py-1 rounded-full mb-4 uppercase tracking-widest">
            Full-Stack Application
          </span>
          <h2
            className="text-4xl md:text-6xl font-bold text-white tracking-tight"
            style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.5)" }}
          >
            Employee Task Management System
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-base md:text-lg text-amber-100 font-light">
            A platform where admins assign tasks to employees, who can
            accept, reject, or mark tasks as complete, streamlining workflow
            and accountability.
          </p>
          <div className="mt-6">
            <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4">
              <span className="tech-pill">React</span>
              <span className="tech-pill">Node.js</span>
              <span className="tech-pill">Express</span>
              <span className="tech-pill">MongoDB</span>
              <span className="tech-pill">Tailwind CSS</span>
            </div>
          </div>
          <div className="mt-8 flex justify-center gap-4">
            <a href="#" className="action-btn">
              Live Demo
            </a>
            <a href="#" className="action-btn">
              Source Code
            </a>
          </div>
        </div>
      </div>

      {/* green card... */}
      <div
        ref={greenRef}
        className="card w-[100vw] h-[52vh] bg-gradient-to-br from-green-500 to-emerald-700 rounded-t-[3vw] z-30 relative p-6 md:p-8 flex flex-col justify-center items-center text-white overflow-hidden"
      >
        <div className="card-content text-center max-w-4xl mx-auto">
          <span className="inline-block bg-black bg-opacity-25 text-white text-xs font-semibold px-4 py-1 rounded-full mb-4 uppercase tracking-widest">
            Frontend Project
          </span>
          <h2
            className="text-4xl md:text-6xl font-bold text-white tracking-tight"
            style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.5)" }}
          >
            IIIT-BH E-Summit '25
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-base md:text-lg text-emerald-100 font-light">
            A fully responsive official website for the E-Summit '25 event,
            featuring dynamic animations powered by GSAP and deployed globally
            on Vercel.
          </p>
          <div className="mt-6">
            <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4">
              <span className="tech-pill">HTML</span>
              <span className="tech-pill">CSS</span>
              <span className="tech-pill">JavaScript</span>
              <span className="tech-pill">GSAP</span>
              <span className="tech-pill">Vercel</span>
            </div>
          </div>
          <div className="mt-8 flex justify-center gap-4">
            <a href="#" className="action-btn">
              Live Demo
            </a>
            <a href="#" className="action-btn">
              Source Code
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
