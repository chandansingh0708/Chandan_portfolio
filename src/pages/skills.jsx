import React, { useRef, useState, useEffect } from "react";
import Logo from "../logo/logo";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "../components/home/footer";

export default function Skills() {
  const imgArray = ["/image/chandu1.png", "/image/chandu2.png", "/image/chandu3.png"];
  const bigImg = useRef(null);
  const imgDiv = useRef(null);
  const imgcont = useRef(null);
  const educationCont = useRef(null);

  const [activeSection, setActiveSection] = useState("frontend"); 



   useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Image scroll animation
    ScrollTrigger.killAll(false, true); // Prevent duplicate triggers on hot reload

    const ctx = gsap.context(() => {
      gsap.to(imgDiv.current, {
        scrollTrigger: {
          trigger: imgDiv.current,
          pin: true,
          scrub: true,
          start: "top 7%",
          end: "top -78%",
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            const totalImages = imgArray.length;
            let newIndex = Math.floor(progress * totalImages);
            if (newIndex >= totalImages) newIndex = totalImages - 1;
            if (imgcont.current.src !== imgArray[newIndex]) {
              imgcont.current.src = imgArray[newIndex];
            }
          },
        },
      });

      // Big Image pin
      gsap.to(bigImg.current, {
        scrollTrigger: {
          trigger: bigImg.current,
          start: "top top",
          end: "bottom 80%",
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          scrub: 5,
          invalidateOnRefresh: true,
        },
      });

      // Education animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: educationCont.current,
          start: "top 90%",
          end: "top 0%",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        educationCont.current,
        { height: 0 },
        { height: "auto", duration: 1, ease: "power2.out" }
      );
    });

    return () => ctx.revert();
  }, []);


  // Skill arrays
  const frontendSkills = [
    "HTML5 & Semantic Tags",
    "CSS3, Tailwind, Bootstrap",
    "JavaScript & DOM Manipulation",
    "React.js & GSAP Animations",
    "Responsive Design & Accessibility",
  ];

  const backendSkills = [
    "Node.js & Express.js",
    "MongoDB & Mongoose",
    "RESTful API Development",
    "Authentication (JWT, OAuth)",
    "Cloud & Deployment (Render, Vercel)",
  ];

  const programmingSkills = [
    "C / C++",
    "JavaScript (ES6+)",
    "Python (Basics)",
    "Data Structures & Algorithms",
  ];

  // Animate skills section change
  useEffect(() => {
    gsap.fromTo(
      ".skillsContent",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    );
  }, [activeSection]);

  // Helper to render skill list
  const renderSkills = (skills) => (
    <ul className="skillsContent font-[font2] text-[1.3vw] text-center space-y-2 mt-5 text-black">
      {skills.map((skill, index) => (
        <li key={index} className="bg-white/70 rounded-full py-2 px-6 shadow-md hover:bg-white transition">
          {skill}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <section className="skill sm:pt-[0vw] pt-[12vw] w-full min-h-screen bg-black flex flex-col relative">
        <Logo />

        {/* Image scroll */}
        <div
          ref={imgDiv}
          className="myImage absolute w-[18vw] h-[18.5vw] bg-red-900 rounded-[2vw] left-[12.5vw] top-[4vw] overflow-hidden"
        >
          <img ref={imgcont} src={imgArray[0]} alt="" className="w-full h-full object-cover" />
        </div>

        {/* Name */}
        <div className="fullName font-[font2] relative text-[22.5vw] capitalize leading-[18vw] text-end mt-[13vw] pr-[2vw]">
          <p>chandan</p>
          <p>Kumar</p>
        </div>

        {/* About */}
        <div className="font-[font2] sm:text-[1.5vw] text-[2vw] pl-[32vw] pr-[3vw] text-justify text-white">
          <span>
            I am a passionate MERN Stack Developer with expertise in building modern, scalable, and
            responsive web applications. On the frontend, I specialize in React.js with Tailwind CSS,
            GSAP, and Framer Motion. On the backend, I work with Node.js, Express.js, and MongoDB to
            design secure APIs and handle data efficiently.
          </span>
        </div>

        {/* Education */}
        <div className="mainEducationcont w-screen h-[40vh]">
          <div
            ref={educationCont}
            className="education relative overflow-hidden bg-gradient-to-br from-zinc-900 to-black mt-[5vw] mx-[2vw] rounded-[3vw] shadow-xl flex flex-col md:flex-row px-[5vw] text-white"
          >
            <div className="collegeName font-[font2] space-y-2 md:w-1/2 my-[2.8vw]">
              <p className="text-2xl font-semibold">
                International Institute of Information Technology, Bhubaneswar
              </p>
              <p className="stream text-lg text-gray-300">
                B.Tech — Electrical & Electronics Engineering
              </p>
              <p className="graduationYear text-sm text-gray-400">Graduating May 2026</p>
            </div>

            <div
              className="titleEducation font-[font2] absolute left-0 w-[3vw] top-1/2 -translate-y-1/2 
              bg-red-600 text-white px-2 py-4 rounded-r-lg leading-[1.4vw] flex flex-col items-center"
            >
              {"EDUCATION".split("").map((ch, i) => (
                <span key={i}>{ch}</span>
              ))}
            </div>

            <div className="tools font-[font2] space-y-2 md:w-1/2 my-[2.8vw]">
              <p className="text-xl font-semibold border-b border-gray-700 pb-1">
                Tools & Databases
              </p>
              <p className="text-gray-300 leading-relaxed">
                Git, GitHub, VS Code, Postman, MongoDB, PostgreSQL, MySQL
              </p>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="skillsList w-full flex flex-col relative top-0 items-center gap-5  rounded-[5vw]  shadow-xl">
          <p className="font-[font2] text-[7vw]  text-white">Skills</p>

          {/* Toggle Buttons */}
          <div className="allbtn font-[font2] text-[1vw] flex flex-wrap justify-center gap-5 text-black">
            <button
              onClick={() => setActiveSection("frontend")}
              className={`border px-6 py-3 rounded-3xl transition ${
                activeSection === "frontend" ? "bg-black text-white" : "bg-white hover:bg-black hover:text-white"
              }`}
            >
              Frontend
            </button>
            <button
              onClick={() => setActiveSection("backend")}
              className={`border px-6 py-3 rounded-3xl transition ${
                activeSection === "backend" ? "bg-black text-white" : "bg-white hover:bg-black hover:text-white"
              }`}
            >
              Backend
            </button>
            <button
              onClick={() => setActiveSection("programming")}
              className={`border px-6 py-3 rounded-3xl transition ${
                activeSection === "programming" ? "bg-black text-white" : "bg-white hover:bg-black hover:text-white"
              }`}
            >
              Programming Languages
            </button>
          </div>

          {/* Skill Content */}
          <div className="frontedSkills  w-[70%] h-fit min-h-[40vh] rounded-[5vw] py-6 px-4">
            {activeSection === "frontend" && renderSkills(frontendSkills)}
            {activeSection === "backend" && renderSkills(backendSkills)}
            {activeSection === "programming" && renderSkills(programmingSkills)}
          </div>
        </div>
      </section>

      {/* Big Image */}
      <section
        ref={bigImg}
        className="mainbigImg min-h-screen relative bg-black flex items-center justify-center z-10"
      >
        <div className="bigmg w-[35vw] h-[80%] bg-red-600 rounded-[5vw] overflow-hidden">
          <img src="/image/chandu1.png" alt="" className="object-cover w-full h-full" />
        </div>

        <div className="movingContainer absolute top-[0%] -z-[1] w-full text-[#1F2121]">
          <div className="firstName flex text-[15vw] font-[font2] whitespace-nowrap">
            <p className="w-full min-w-full">Chandan</p>
            <p className="w-full min-w-full">Chandan</p>
          </div>
          <div className="lastName flex text-[15vw] font-[font2] whitespace-nowrap">
            <p className="w-full min-w-full text-end">
              Kumar{" "}
              <sub className="text-[2vw] -ml-[2vw]">Fullstack Developer</sub>
            </p>
            <p className="w-full min-w-full text-end">
              Kumar{" "}
              <sub className="text-[2vw] -ml-[2vw]">Fullstack Developer</sub>
            </p>
          </div>
        </div>
      </section>

      <div className="relative bottom-0 left-0 z-20">
        <Footer />
      </div>
    </>
  );
}
