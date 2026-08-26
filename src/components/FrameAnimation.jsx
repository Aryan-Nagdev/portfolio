import React, { useRef, useEffect, useState } from 'react';

const FrameAnimation = () => {
  const canvasRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const totalFrames = 162;
  const imagesRef = useRef([]);
  const frameRef = useRef(0);
  const requestRef = useRef();
  
  const starsRef = useRef([]);
  const dustRef = useRef([]);
  const fragmentsRef = useRef([]); // Large debris pieces
  const scrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      scrollY.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    let loadedCount = 0;
    const images = [];

    // Optimized star system: Batch drawing
    const stars = [];
    for (let i = 0; i < 120; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random(),
        size: Math.random() * 1.2 + 0.1,
        opacity: Math.random(),
        speed: Math.random() * 0.005 + 0.002,
        depth: Math.random() * 4 + 1
      });
    }
    starsRef.current = stars;

    // Fragments: Large debris for depth feel (Matching Reference)
    const fragments = [];
    for (let i = 0; i < 15; i++) {
      fragments.push({
        x: Math.random(),
        y: Math.random(),
        size: Math.random() * 4 + 2,
        vx: (Math.random() - 0.5) * 0.001,
        vy: (Math.random() - 0.5) * 0.001,
        depth: Math.random() * 2 + 0.5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.01
      });
    }
    fragmentsRef.current = fragments;

    // Ambient space dust
    const dust = [];
    for (let i = 0; i < 40; i++) {
      dust.push({
        x: Math.random(),
        y: Math.random(),
        size: Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.0005,
        vy: (Math.random() - 0.5) * 0.0005,
        depth: Math.random() * 6 + 2
      });
    }
    dustRef.current = dust;

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(3, '0');
      img.src = `/Moon_frames/ezgif-frame-${frameNumber}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === totalFrames) setLoaded(true);
      };
      images.push(img);
    }
    imagesRef.current = images;

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false }); // Optimization: disable alpha
    let cw = window.innerWidth;
    let ch = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    
    const setCanvasSize = () => {
      cw = window.innerWidth;
      ch = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      canvas.style.width = `${cw}px`;
      canvas.style.height = `${ch}px`;
    };
    setCanvasSize();

    window.addEventListener('resize', setCanvasSize, { passive: true });

    let lastTime = 0;
    const fpsInterval = 1000 / 30; // Smooth 30 FPS playback

    const render = (time) => {
      const elapsed = time - lastTime;
      
      if (elapsed > fpsInterval) {
        lastTime = time - (elapsed % fpsInterval);
        
        ctx.save();
        ctx.scale(dpr, dpr);

        // Fast clear
        ctx.fillStyle = '#010103';
        ctx.fillRect(0, 0, cw, ch);
        
        const scrollOffset = scrollY.current;
        const timeFactor = time * 0.001;

        // Draw stars (Ultra fast fillRect batching for 0 lag)
        ctx.fillStyle = '#ffffff';
        const stars = starsRef.current;
        for (let i = 0; i < stars.length; i++) {
          const star = stars[i];
          star.opacity += star.speed;
          if (star.opacity > 1 || star.opacity < 0.2) star.speed *= -1;
          
          const sx = star.x * cw;
          let sy = (star.y * ch) - (scrollOffset / star.depth);
          sy = ((sy % ch) + ch) % ch;

          ctx.globalAlpha = Math.abs(star.opacity);
          ctx.fillRect(sx, sy, star.size, star.size);
        }
        ctx.globalAlpha = 1.0;

        // Draw Moon Frame - Crisp rendering without blending distortion
        const img = imagesRef.current[frameRef.current];
        if (img) {
          const imgRatio = img.width / img.height;
          const canvasRatio = cw / ch;
          
          let dw, dh;
          if (canvasRatio > imgRatio) {
            dw = cw;
            dh = cw / imgRatio;
          } else {
            dh = ch;
            dw = ch * imgRatio;
          }
          
          const camX = Math.sin(timeFactor * 0.5) * 4;
          const camY = Math.cos(timeFactor * 0.3) * 4;
          
          const moonScroll = scrollOffset * 0.1;
          const ox = ((cw - dw) / 2) + camX;
          const oy = ((ch - dh) / 2) + moonScroll + camY;

          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, Math.round(ox), Math.round(oy), Math.round(dw), Math.round(dh));
        }

        // Draw Large Debris Fragments over background
        ctx.fillStyle = '#44444a';
        const fragments = fragmentsRef.current;
        for (let i = 0; i < fragments.length; i++) {
          const f = fragments[i];
          f.x += f.vx;
          f.y += f.vy;
          f.rotation += f.rotationSpeed;
          
          const fx = f.x * cw;
          let fy = (f.y * ch) - (scrollOffset / f.depth);
          fy = ((fy % ch) + ch) % ch;

          ctx.save();
          ctx.translate(fx, fy);
          ctx.rotate(f.rotation);
          ctx.fillRect(-f.size / 2, -f.size / 2, f.size, f.size);
          ctx.restore();
        }

        // Ambient dust
        ctx.fillStyle = 'rgba(150, 170, 255, 0.2)';
        const dust = dustRef.current;
        for (let i = 0; i < dust.length; i++) {
          const d = dust[i];
          d.x += d.vx;
          d.y += d.vy;
          const dx = d.x * cw;
          let dy = (d.y * ch) - (scrollOffset / d.depth);
          dy = ((dy % ch) + ch) % ch;
          ctx.fillRect(dx, dy, d.size, d.size);
        }

        ctx.restore();

        frameRef.current = (frameRef.current + 1) % totalFrames;
      }

      requestRef.current = requestAnimationFrame(render);
    };

    requestRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      cancelAnimationFrame(requestRef.current);
    };
  }, [loaded]);

  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-none bg-black overflow-hidden">
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white/50 font-ui tracking-widest text-xs z-50 bg-[#010103]">
          <div className="w-10 h-10 border-2 border-white/5 border-t-primary rounded-full animate-spin mb-4"></div>
          <div>ESTABLISHING CINEMATIC ORBIT...</div>
        </div>
      )}
      <canvas 
        ref={canvasRef} 
        className="w-full h-full opacity-100 block" 
        style={{ willChange: 'transform', transform: 'translateZ(0)', filter: 'contrast(1.1) brightness(1.08)' }} 
      />
      {/* Dynamic Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)] pointer-events-none"></div>
    </div>
  );
};

export default FrameAnimation;
