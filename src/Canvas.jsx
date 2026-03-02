import { useEffect, useRef, useState } from "react";
import canvasImages from "./canvasimages";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Canvas({ details }) {
  const { startIndex, numImages, duration, size, top, left, zIndex } = details;
  const canvasRef = useRef(null);

  useGSAP(() => {
    const scale = window.devicePixelRatio;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const img = new Image();
    const index = { value: startIndex };
    let currentSrc = null;

    // Set canvas dimensions once on mount
    canvas.width = canvas.offsetWidth * scale;
    canvas.height = canvas.offsetHeight * scale;
    canvas.style.width = canvas.offsetWidth + "px";
    canvas.style.height = canvas.offsetHeight + "px";
    ctx.scale(scale, scale);

    gsap.to(index, {
      value: startIndex + numImages - 1,
      duration: duration,
      repeat: -1,
      ease: "linear",
      onUpdate: () => {
        const roundIndex = Math.round(index.value);
        const imgSrc = canvasImages[roundIndex];
        
        // Only update the image source if it has changed
        if (imgSrc && currentSrc !== imgSrc) {
          img.src = imgSrc;
          currentSrc = imgSrc;
        }

        // Draw only if the image is fully loaded
        if (img.complete && img.naturalHeight > 0) {
          ctx.drawImage(img, 0, 0, canvas.offsetWidth, canvas.offsetHeight);
        }
      },
    });
    
    gsap.from(canvasRef.current, {
      opacity: 0,
      duration: 1,
      ease: "power2.inOut",
    });
  }, { scope: canvasRef, dependencies: [startIndex, numImages, duration] });

  return (
    <canvas
      data-scroll
      data-scroll-speed={Math.random().toFixed(1)}
      ref={canvasRef}
      className="absolute"
      style={{
        width: `${size * 1.8}px`,
        height: `${size * 1.8}px`,
        top: `${top}%`,
        left: `${left}%`,
        zIndex: `${zIndex}`,
      }}
    ></canvas>
  );
}

export default Canvas;
