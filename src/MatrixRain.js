// ============================================
// MATRIX RAIN EFFECT
// Ye component Matrix movie jaisa falling green
// characters ka background banata hai
// ============================================

import { useEffect, useRef } from 'react';

function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Canvas ko full screen size dena
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Matrix rain characters - Japanese katakana + numbers
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789';
    const fontSize = 14; // Character size
    const columns = Math.floor(canvas.width / fontSize); // Kitne columns banenge

    // Har column ke liye drop position (starting from random y)
    const drops = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * canvas.height;
    }

    // Drawing function - har frame pe call hoga
    function draw() {
      // Black background with slight opacity for trail effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Green text color for the rain
      ctx.fillStyle = '#00ff41';
      ctx.font = `${fontSize}px monospace`;

      // Har column me ek character draw karo
      for (let i = 0; i < drops.length; i++) {
        // Random character pick karo
        const char = chars[Math.floor(Math.random() * chars.length)];
        
        // Screen pe draw karo
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);

        // Jab drop screen ke neeche pahunch jaaye to reset
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        // Drop ko neeche badhao
        drops[i]++;
      }
    }

    // Har 33ms (~30 FPS) pe draw function call karo
    const interval = setInterval(draw, 33);

    // Window resize handle karna
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Cleanup - component unmount hone pe interval clear
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} id="matrix-canvas" />;
}

export default MatrixRain;