import { useEffect, useRef } from 'react';

const StarField = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const starsRef = useRef([]);
  const frameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width, height;

    const initStars = (w, h) => {
      let count = Math.floor((w * h) / 4000);
      count = Math.max(150, count); // минимум 150 звёзд на маленьких экранах
      const stars = [];
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          radius: Math.random() * 1.5 + 0.5,
          originalX: Math.random() * w,
          originalY: Math.random() * h,
          speed: 0.02 + Math.random() * 0.03,
        });
      }
      return stars;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      starsRef.current = initStars(width, height);
    };

    const updatePosition = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (clientX - rect.left) / width,
        y: (clientY - rect.top) / height,
      };
    };

    const handleMouseMove = (e) => {
      updatePosition(e.clientX, e.clientY);
    };

    const handleTouchMove = (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      if (touch) {
        updatePosition(touch.clientX, touch.clientY);
      }
    };

    const updateStars = () => {
      const mouseX = mouseRef.current.x * width;
      const mouseY = mouseRef.current.y * height;
      const influenceRadius = 150;

      starsRef.current.forEach(star => {
        const dx = star.x - mouseX;
        const dy = star.y - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < influenceRadius) {
          const angle = Math.atan2(dy, dx);
          const force = (influenceRadius - distance) / influenceRadius * 3;
          star.x += Math.cos(angle) * force;
          star.y += Math.sin(angle) * force;
        } else {
          star.x += (star.originalX - star.x) * star.speed;
          star.y += (star.originalY - star.y) * star.speed;
        }
      });
    };

    const drawStars = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#ffffff';
      starsRef.current.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const animate = () => {
      updateStars();
      drawStars();
      frameRef.current = requestAnimationFrame(animate);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchstart', handleTouchMove);
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleTouchMove);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10"
      style={{ touchAction: 'none' }}
    />
  );
};

export default StarField;