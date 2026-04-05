import { useEffect, useRef, useState } from "react";
import canvasImages from "./canvasimages";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Canvas({ details, isMobile }) {
  const { startIndex, numImages, duration, size, top, left, zIndex } = details;
  const canvasRef = useRef(null);
  const [imageCache, setImageCache] = useState({});

  // Pre-load images to avoid latency
  useEffect(() => {
    if (!isMobile) {
      const preloadImages = () => {
        const imagesToLoad = [];
        for (let i = startIndex; i < startIndex + numImages; i++) {
          if (canvasImages[i]) {
            imagesToLoad.push(
              new Promise((resolve) => {
                const img = new Image();
                img.onload = () => {
                  setImageCache((prev) => ({
                    ...prev,
                    [canvasImages[i]]: img,
                  }));
                  resolve();
                };
                img.src = canvasImages[i];
              })
            );
          }
        }
        Promise.all(imagesToLoad).catch(() => {
          // Handle load errors gracefully
        });
      };
      preloadImages();
    }
  }, [startIndex, numImages, isMobile]);

  useGSAP(() => {
    if (isMobile) return; // Skip canvas animations on mobile for performance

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
  }, { scope: canvasRef, dependencies: [startIndex, numImages, duration, isMobile] });

  return (
    <canvas
      data-scroll
      data-scroll-speed={isMobile ? 0 : Math.random().toFixed(1)}
      ref={canvasRef}
      className="absolute"
      style={{
        width: isMobile ? `${size * 0.5}px` : `${size * 1.8}px`,
        height: isMobile ? `${size * 0.5}px` : `${size * 1.8}px`,
        top: `${top}%`,
        left: `${left}%`,
        zIndex: `${zIndex}`,
        display: isMobile ? "none" : "block",
      }}
    ></canvas>
  );
}

export default Canvas;
