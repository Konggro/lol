import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ClassificationSlide() {
  const materials = [
    {
      name: 'Metals',
      description: 'High strength, ductile, good conductors',
      examples: 'steel, copper',
      color: 'from-slate-600 to-slate-800',
      image: 'https://images.unsplash.com/photo-1731317734838-12da6c9a6139?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMGFsbG95JTIwbWF0ZXJpYWxzfGVufDF8fHx8MTc2MjgzMDUxNXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Ceramics',
      description: 'Hard, brittle, heat-resistant',
      examples: 'glass, alumina',
      color: 'from-amber-600 to-orange-700',
      image: 'https://images.unsplash.com/photo-1695740639466-7baecca4224d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZXJhbWljJTIwbWF0ZXJpYWxzJTIwcG90dGVyeXxlbnwxfHx8fDE3NjI4MzA1MTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Polymers',
      description: 'Lightweight, flexible, insulating',
      examples: 'plastic, rubber',
      color: 'from-green-600 to-emerald-700',
      image: 'https://images.unsplash.com/photo-1633717176166-cccfe114e26b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2x5bWVyJTIwcGxhc3RpYyUyMG1hdGVyaWFsc3xlbnwxfHx8fDE3NjI4MzA1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Composites',
      description: 'Combined materials for strength and flexibility',
      examples: 'carbon fiber',
      color: 'from-blue-600 to-cyan-700',
      image: 'https://images.unsplash.com/photo-1595972424993-0cf6b1273a68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJib24lMjBmaWJlciUyMGNvbXBvc2l0ZXxlbnwxfHx8fDE3NjI4MzA1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Semiconductors',
      description: 'Control electrical conductivity',
      examples: 'silicon',
      color: 'from-purple-600 to-indigo-700',
      image: 'https://images.unsplash.com/photo-1540019961359-11757355801f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYW5vdGVjaG5vbG9neSUyMGZ1dHVyZSUyMG1hdGVyaWFsc3xlbnwxfHx8fDE3NjI4MzA1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <div className="h-full w-full bg-gradient-to-br from-slate-50 to-blue-50 p-6 md:p-8 overflow-y-auto">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-blue-900 mb-8"
      >
        Classification of Materials
      </motion.h2>

      <div className="grid grid-cols-5 gap-3 h-[calc(100%-5rem)]">
        {materials.map((material, index) => (
          <motion.div
            key={material.name}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
          >
            <div className="absolute inset-0">
              <ImageWithFallback
                src={material.image}
                alt={material.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-b ${material.color} opacity-70`} />
            </div>

            <div className="relative h-full flex flex-col justify-end p-4 text-white">
              <h3 className="text-xl mb-2">{material.name}</h3>
              <p className="text-sm text-white/90 mb-2">{material.description}</p>
              <p className="text-xs text-white/80">e.g., {material.examples}</p>
            </div>

            <div className={`absolute top-0 right-0 w-12 h-12 bg-gradient-to-br ${material.color} rounded-bl-3xl flex items-center justify-center text-white`}>
              {index + 1}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}