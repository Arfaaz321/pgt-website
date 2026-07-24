"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const bgImages = [
  "people working image 1.jpeg",
  "people working image 2.jpeg",
  "people working image 3.jpeg",
  "people working image 4.jpeg",
  "people working image 5.jpeg",
  "people working image 6.avif",
  "people working image 7.jpg",
  "people working image 8.jpg",
  "people working image 9.jpg",
  "people working image 10.jpg",
  "people working image 11.avif",
  "people working image 12.jpeg",
  "people working image 13.jpeg",
  "people working image 14.avif",
  "people working image 15.jpg"
];

export default function GlobalBackground() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % bgImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -5, overflow: 'hidden' }}>
      
      {/* Dynamic Background Image Slider */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `url('/${bgImages[currentImageIndex].replace(/ /g, "%20")}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </AnimatePresence>
      
      {/* Strong Light gradient overlay so text remains readable and site feels like a light theme */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(255, 255, 255, 0.88)',
      }}></div>

    </div>
  );
}
