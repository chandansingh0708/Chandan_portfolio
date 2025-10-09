import React, { useRef } from "react";
import Logo from "../logo/logo";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "../components/home/footer";

export default function Skills() {
  const imgArray = ["/image/chandu1.png", "/image/chandu2.png", "/image/chandu3.png"];
  const bigImg=useRef(null);

  gsap.registerPlugin(ScrollTrigger);

  const imgDiv = useRef(null);
  const imgcont = useRef(null);

  useGSAP(() => {
    gsap.to(imgDiv.current, {
      scrollTrigger: {
        trigger: imgDiv.current,
        pin: true,
        scrub: true,
        start: "top 7%",
        end: "top -78%",
        onUpdate: (self) => {
          const progress = self.progress;
          const totalImages = imgArray.length;

          let newIndex = Math.floor(progress * totalImages);
          if (newIndex >= totalImages) {
            newIndex = totalImages - 1;
          }

          if (imgcont.current.src !== imgArray[newIndex]) {
            imgcont.current.src = imgArray[newIndex];
          }
        },
      },
    });
  }, [imgArray]);

  // for BigImg...
useGSAP(() => {
  gsap.to(bigImg.current, {
    scrollTrigger: {
      trigger: bigImg.current,
      start: "top top",
      end: "bottom 80%",
      pin: true,
      pinSpacing: false,
      anticipatePin:true,
      scrub: 5,
  
    },
  });
});

  // for backgroundcolor 
useGSAP(()=>{
  gsap.fromTo(
  ".allSkills",
  { backgroundColor: "black" },
  {
    backgroundColor: "white",
    color:"black",
    scrollTrigger: {
      trigger: bigImg.current,
      start: "top 30%",
      end: "90% 90%",
     
      scrub: 1,
    },
  }
);
});
useGSAP(()=>{
  gsap.fromTo(
  bigImg.current,
  { backgroundColor: "black" },
  {
    backgroundColor: "white",
    color:"black",
    scrollTrigger: {
      trigger: bigImg.current,
      start: "top 30%",
      end: "90% 90%",
      scrub: 1,
    },
  }
);
})


// education Container

const educationCont=useRef(null);

useGSAP(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: educationCont.current,
      start: "top 90%",
      end:"top 0%",
      scrub:true,
  
     
    }
  });

  tl.fromTo(
    educationCont.current,
    { height: 0 },
    { height: "auto", duration: 1, ease: "power2.out" }
  );
});


  return (
    <>
    <section className="skill sm:pt-[0vw] pt-[12vw] w-full min-h-screen bg-black pt-1 flex flex-col relative">

      <Logo />

      {/* Image that changes on scroll */}
      <div
        ref={imgDiv}
        className="myImage absolute w-[18vw] h-[18.5vw] bg-red-900 rounded-[2vw] left-[12.5vw] top-[4vw] overflow-hidden"
      >
        <img
          ref={imgcont}
          src={imgArray[0]}
          alt=""
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Big Name */}
      <div className="fullName font-[font2] relative text-[22.5vw] capitalize leading-[18vw] text-end mt-[13vw] pr-[2vw]">
         <p className="w-full">chandan</p>
        <p>Kumar</p>
      </div>

      {/* About Text */}
      <div className="font-[font2] sm:text-[1.5vw] text-[2vw] pl-[32vw] sm:pr-[2vw] pr-[3vw] text-justify break-words">
        <span>
          I am a passionate MERN Stack Developer with expertise in building modern, scalable, and
          responsive web applications. On the frontend, I specialize in React.js with Tailwind CSS,
          GSAP, and Framer Motion to deliver engaging and interactive user experiences. On the
          backend, I work with Node.js, Express.js, and MongoDB to design secure APIs and handle
          data efficiently. I focus on writing clean, maintainable code and enjoy combining creative
          UI design with solid backend architecture to create applications that are both visually
          appealing and technically strong.
        </span>
      </div>
      <div className="mainEducationcont w-screen h-[40vh]">
        <div
  ref={educationCont}
  className="education relative overflow-hidden bg-gradient-to-br from-zinc-900 to-black mt-[5vw] mx-[2vw] rounded-[3vw] shadow-xl flex flex-col md:flex-row px-[5vw] text-white"
>
  {/* College Info */}
  <div className="collegeName font-[font2] space-y-2 md:w-1/2 my-[2.8vw]">
    <p className="text-2xl font-semibold">International Institute of Information Technology, Bhubaneswar</p>
    <p className="stream text-lg text-gray-300">B.Tech — Electrical & Electronics Engineering</p>
    <p className="graduationYear text-sm text-gray-400">Graduating May 2026</p>
  </div>

<div  className="titleEducation font-[font2] absolute left-0 w-[3vw]  top-1/2 -translate-y-1/2 
  bg-red-600 text-white px-2 py-4 rounded-r-lg leading-[1.4vw] flex flex-col items-center ">
  <span>E</span>
  <span>D</span>
  <span>U</span>
  <span>C</span>
  <span>A</span>
  <span>T</span>
  <span>I</span>
  <span>O</span>
  <span>N</span>
</div>


  {/* Tools & Databases */}
  <div className="tools font-[font2] space-y-2 md:w-1/2 my-[2.8vw]">
    <p className="text-xl font-semibold border-b border-gray-700 pb-1">Tools & Databases</p>
    <p className="text-gray-300 leading-relaxed">
      Git, GitHub, VS Code, Postman, MongoDB, PostgreSQL, MySQL
    </p>
  </div>

</div>
      </div>


      {/* Skills */}
      <div className="allSkills  py-[5vh]  h-fit w-full" >
        <span className="font-[font2] relative text-[15vw] text-center pl-[5vw] leading-[20vw]">My Skills</span>
        <div className="listSkills capitalize font-[font1]   px-[7vw] relative -top-[2vw] text-[1.5vw] grid sm:grid-cols-[repeat(3,minmax(100px,1fr))]
 text-center grid-cols-[repeat(2,minmax(100px,1fr))]  gap-x-5 pt-4">
          <div className="frontend w-full  p-4  rounded-[5vw] hover:scale-105 transition-transform duration-300 " style={{
    boxShadow: 'rgba(31, 223, 223, 0.34) 0px -50px 36px -28px inset',
  }}>
    <h2 className="text-xl font-semibold mb-4 border-b  pb-2">Frontend Stack</h2>
    <ol className="list-decimal list-inside space-y-2">
      <li>HTML</li>
      <li>CSS / Tailwind CSS / Bootstrap</li>
      <li>JavaScript</li>
      <li>React.js</li>
      <li>GSAP Animations</li>
      <li>Framer Motion</li>
    </ol>
  </div>

  {/* Backend Section */}
  <div className="backend w-full  p-4 rounded-[5vw] hover:scale-105 transition-transform duration-300" style={{
    boxShadow: 'rgba(31, 223, 223, 0.34) 0px -50px 36px -28px inset',
  }}>
    <h2 className="text-xl font-semibold mb-4 border-b pb-2">Backend Stack</h2>
    <ol className="list-decimal list-inside space-y-2">
      <li>Node.js</li>
      <li>Express.js</li>
      <li>MongoDB</li>
      <li>SQL (Schema Design & Optimization)</li>
      <li>REST APIs</li>
      <li>Passport.js</li>
    </ol>
  </div>
   <div className="backend w-full  p-4  rounded-[5vw] hover:scale-105 transition-transform duration-300"   style={{
    boxShadow: 'rgba(31, 223, 223, 0.34) 0px -50px 36px -28px inset',
  }}
>
    <h2 className="text-xl font-semibold mb-4 border-b  pb-1">Programming Language</h2>
    <ol className="list-decimal list-inside space-y-2">
       <li>JavaScript</li>
    <li>C++</li>
    <li>Python</li>

    </ol>
  </div>

          
        </div>
      </div>

    </section>
 

       <section
        ref={bigImg}
        className="mainbigImg min-h-screen relative bg-black h-[100vh] flex items-center justify-center z-10"
      >
        <div className="bigmg w-[35vw] h-[80%] bg-red-600 rounded-[5vw] overflow-hidden">
          <img src="/image/chandu1.png" alt="" className="object-cover w-full h-full" />
        </div>
        <div className="movingContainer absolute top-[0%] -z-[1]  w-full text-[#1F2121]">

          <div className="firstName flex text-[15vw] font-[font2] whitespace-nowrap">
           <p className="w-full min-w-full">Chandan</p>
           <p className="w-full min-w-full">Chandan</p> 
          </div>
             <div className="lastName flex  text-[15vw] font-[font2] whitespace-nowrap">
           <p className="w-full min-w-full text-end">Kumar <sub className="text-[2vw] -ml-[2vw]">Fullstack Developer</sub></p>
           <p className="w-full min-w-full text-end">Kumar <sub className="text-[2vw] -ml-[2vw]">Fullstack Developer</sub></p>
          </div>

       
        </div>
      </section>

      {/* Footer */}
      <div className="relative bottom-0 left-0 z-20 ">
        <Footer />
      </div>

    </>
  );
}
