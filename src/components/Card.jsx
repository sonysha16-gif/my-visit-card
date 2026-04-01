import FeatheredImage from './FeatheredImage';
import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaTelegramPlane } from 'react-icons/fa';
import Skills from './Skills';
import photo from '../assets/photo.png';

const Card = () => {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(springY, [-100, 100], [15, -15]);
  const rotateY = useTransform(springX, [-100, 100], [-15, 15]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseMove = (e) => {
    if (isMobile) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
    x.set(0);
    y.set(0);
  };

  const handlePan = (event, info) => {
    if (!isMobile) return;
    x.set(info.offset.x);
    y.set(info.offset.y);
  };

  const handlePanEnd = () => {
    if (!isMobile) return;
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onPan={isMobile ? handlePan : undefined}
      onPanEnd={isMobile ? handlePanEnd : undefined}
      style={{
        backgroundImage: `url('/metal-texture.jpg')`, // путь к текстуре в папке public
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay',
        boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.3), 0 8px 20px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,255,255,0.2)',
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="relative w-[85%] max-w-sm md:max-w-2xl p-6 md:p-10 rounded-2xl backdrop-blur-sm border border-cyan-500/30 shadow-2xl"
    >
      {/* Цветной слой для оттенка (холодный металл) */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          backgroundColor: 'rgba(30, 40, 60, 0.4)', // синеватый оттенок — можно менять
          mixBlendMode: 'multiply',
        }}
      />
      
      {/* Текстура шума (лёгкая зернистость) */}
      <div 
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '100px 100px',
        }}
      />
      
      <div className="flex justify-center mb-6 md:mb-8 relative z-10">
        <div className="relative w-48 h-48 md:w-64 md:h-64">
          <FeatheredImage
            src={photo}
            alt="Арих Софья"
            className="w-full h-full rounded-full object-cover object-top"
            featherRadius={55}
          />
        </div>
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-white via-cyan-300 to-cyan-400 bg-clip-text text-transparent mb-2 relative z-10"
      >
        Арих Софья
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-center text-gray-300 text-xl md:text-2xl mb-3 md:mb-4 relative z-10"
      >
        Разработчик
      </motion.p>

      <div className="mb-5 md:mb-6 mt-1 md:mt-2 relative z-10">
        <Skills />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="flex flex-col gap-2 md:gap-3 relative z-10"
      >
        <motion.a
          href="https://t.me/sofi_arih"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center gap-2 py-2.5 md:py-3 px-4 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium text-sm md:text-base transition-all shadow-lg hover:shadow-cyan-500/25"
        >
          <FaTelegramPlane size={18} />
          Написать мне
        </motion.a>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)' }}
          whileTap={{ scale: 0.95 }}
          className="py-2.5 md:py-3 px-4 rounded-lg border border-cyan-500/50 bg-transparent text-cyan-400 font-medium text-sm md:text-base transition-all hover:bg-cyan-500/10 hover:border-cyan-400"
        >
          Портфолио
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default Card;