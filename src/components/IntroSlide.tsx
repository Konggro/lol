import { motion } from 'motion/react';
import { Atom, Microscope, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function IntroSlide() {
  const features = [
    { icon: Atom, text: 'Structure & Properties Relationship' },
    { icon: Microscope, text: 'Material Performance Analysis' },
    { icon: Zap, text: 'Innovation in Multiple Industries' },
  ];

  return (
    <div className="h-full w-full bg-gradient-to-br from-slate-50 to-blue-50 p-6 md:p-8 overflow-y-auto">
      <motion.h2
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="text-blue-900 mb-8"
      >
        Introduction to Materials Science
      </motion.h2>

      <div className="grid grid-cols-2 gap-6 h-[calc(100%-5rem)]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <div className="bg-white p-6 rounded-xl shadow-md">
            <p className="text-slate-700 leading-relaxed">
              Materials Science is the study of the relationship between the{' '}
              <span className="text-blue-600">structure of materials</span> and their{' '}
              <span className="text-blue-600">properties</span>, and how these properties
              determine performance and applications.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <p className="text-slate-700 leading-relaxed">
              Engineers use this knowledge to design new materials with desired characteristics.
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 rounded-xl shadow-lg">
            <p className="text-white">
              <strong>Importance:</strong> It bridges physics, chemistry, and engineering to
              create innovations in electronics, transportation, medicine, and energy.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center gap-2 text-center"
              >
                <feature.icon className="w-8 h-8 text-blue-600" />
                <p className="text-slate-700 text-sm">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative rounded-xl overflow-hidden shadow-2xl"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1731317734838-12da6c9a6139?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMGFsbG95JTIwbWF0ZXJpYWxzfGVufDF8fHx8MTc2MjgzMDUxNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Metal alloy materials"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </div>
  );
}