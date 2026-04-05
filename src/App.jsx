import "./index.css";
import Canvas from "./Canvas";
import data from "./data";
import LocomotiveScroll from "locomotive-scroll";
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

function App() {
  const [showCanvas, setShowCanvas] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const headingref = useRef(null);
  const growingSpan = useRef(null);

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Only initialize LocomotiveScroll on desktop devices for better mobile performance
    if (!isMobile) {
      const locomotiveScroll = new LocomotiveScroll();
      return () => {
        locomotiveScroll.destroy();
      };
    }
  }, [isMobile]);

  useEffect(() => {
    const handleEvent = (e) => {
      setShowCanvas((prevShowCanvas) => {
        if (!prevShowCanvas) {
          const y = e.touches ? e.touches[0].clientY : e.clientY;
          const x = e.touches ? e.touches[0].clientX : e.clientX;

          gsap.set(growingSpan.current, {
            top: y,
            left: x,
          });

          gsap.to("body", {
            color: "#000",
            backgroundColor: "#fd2c2a",
            duration: isMobile ? 0.6 : 1.2,
            ease: "power2.inOut",
          });

          gsap.to(growingSpan.current, {
            scale: 1000,
            duration: isMobile ? 1 : 2,
            ease: "power2.inOut",
            onComplete: () => {
              gsap.set(growingSpan.current, {
                scale: 0,
                clearProps: "all",
              });
            },
          });
        } else {
          gsap.to("body", {
            color: "#fff",
            backgroundColor: "#000",
            duration: isMobile ? 0.6 : 1.2,
            ease: "power2.inOut",
          });
        }

        return !prevShowCanvas;
      });
    };

    const headingElement = headingref.current;
    headingElement.addEventListener("click", handleEvent);
    headingElement.addEventListener("touchend", handleEvent);

    // Clean up event listeners on unmount
    return () => {
      headingElement.removeEventListener("click", handleEvent);
      headingElement.removeEventListener("touchend", handleEvent);
    };
  }, [isMobile]);

  return (
    <>
      <span
        ref={growingSpan}
        className="growing rounded-full block fixed top-[-20px] left-[-20px] w-5 h-5"
      ></span>
      <div className="w-full relative min-h-screen font-['Helvetica_Now_Display']">
        {showCanvas &&
          data[0].map((canvasdets, index) => (
            <Canvas key={index} details={canvasdets} />
          ))}
        <div className="w-full relative z-[1] h-screen">
          <nav className="w-full p-4 md:p-8 flex justify-between z-50 flex-wrap">
            <div className="brand text-xl md:text-2xl font-md">thirtysixstudios</div>
            <div className="links flex gap-4 md:gap-10 flex-wrap justify-end">
              {[
                "What we do",
                "Who we are",
                "How we give back",
                "Talk to us",
              ].map((link, index) => (
                <a
                  key={index}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm md:text-md hover:text-gray-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </nav>
          <div className="textcontainer w-full px-6 md:px-[20%]">
            <div className="text w-full md:w-[50%]">
              <h3 className="text-2xl md:text-4xl leading-[1.2]">
                At Thirtysixstudio, we build immersive digital experiences for
                brands with a purpose.
              </h3>
              <p className="text-sm md:text-lg w-full md:w-[80%] mt-6 md:mt-10 font-normal">
                We are a team of designers, developers, and strategists who are
                passionate about creating digital experiences that are both
                beautiful and functional.
              </p>
              <p className="text-md mt-10">scroll</p>
            </div>
          </div>
          <div className="w-full absolute bottom-0 left-0">
            <h1
              ref={headingref}
              className="text-[5rem] md:text-[10rem] lg:text-[17rem] font-normal tracking-tight leading-none pl-2 md:pl-5"
            >
              Thirtysixstudios
            </h1>
          </div>
        </div>
      </div>
      <div className="w-full relative h-screen mt-16 md:mt-32 px-4 md:px-10">
        {showCanvas && !isMobile &&
          data[1].map((canvasdets, index) => (
            <Canvas key={index} details={canvasdets} isMobile={isMobile} />
          ))}
        <h1 className="text-4xl md:text-6xl lg:text-8xl tracking-tighter">about the brand</h1>
        <p className="text-lg md:text-2xl lg:text-4xl leading-[1.8] w-full md:w-[80%] mt-6 md:mt-10 font-light">
          we are a team of designers, developers, and strategists who are
          passionate about creating digital experiences that are both beautiful
          and functional, we are a team of designers, developers, and
          strategists who are passionate about creating digital experiences that
          are both beautiful and functional.
        </p>

        <img
          className="w-full md:w-[80%] mt-6 md:mt-10"
          src="https://directus.funkhaus.io/assets/b3b5697d-95a0-4af5-ba59-b1d423411b1c?withoutEnlargement=true&fit=outside&width=1400&height=1400"
          alt="about"
        />
      </div>
    </>
  );
}

export default App;
