import { motion } from 'framer-motion'
import { useRef } from 'react'

export default function Logo3D({ showGlow = true }) {
  return (
    <motion.div
      initial={{ rotateY: 0 }}
      animate={{ rotateY: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="w-full h-full flex items-center justify-center"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="relative">
        {/* Logo with 3D effect */}
        <motion.img
          src="/logo.png"
          alt="Aventious Official Logo"
          className="w-full h-full object-contain z-50"
          style={{ 
            transformStyle: "preserve-3d",
            filter: "drop-shadow(0 0 30px rgba(255,140,0,0.8)) drop-shadow(0 0 60px rgba(255,107,0,0.4)) drop-shadow(0 0 90px rgba(255,165,0,0.3))"
          }}
          animate={{
            rotateX: [0, 5, 0],
            rotateY: [0, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Mirrored Logo */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            transform: "translateY(100%) scaleY(-1)",
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 70%)",
            WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 70%)"
          }}
          animate={{
            rotateX: [0, 5, 0],
            rotateY: [0, 10, 0],
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img
            src="/logo.png"
            alt="Aventious Official Logo Mirror"
            className="w-full h-full object-contain"
            style={{
              filter: "brightness(0.9) contrast(1.1)"
            }}
          />
        </motion.div>
        
        {/* Glow effect */}
        {showGlow && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-primary/30 to-orange-600/30 blur-xl rounded-full"
            animate={{
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}
      </div>
    </motion.div>
  )
}
