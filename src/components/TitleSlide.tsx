import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function TitleSlide() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1534842008514-5b3d9962e543?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbGxpYyUyMHN0cnVjdHVyZSUyMGNyeXN0YWx8ZW58MXx8fHwxNzYyODMwNTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Metallic crystal structure"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-slate-800/80 to-blue-950/90" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-12">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          <h1 className="text-white text-6xl tracking-tight">
            Materials Science and Engineering
          </h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-32 h-1 bg-gradient-to-r from-blue-400 to-cyan-300 mx-auto"
          />
          <p className="text-blue-100 text-2xl">
            Understanding the Materials That Shape Our World
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-20 text-white/80 space-y-1"
        >
          <p>Your Institution</p>
          <p>November 11, 2025</p>
        </motion.div>
      </div>
    </div>
  );
}
