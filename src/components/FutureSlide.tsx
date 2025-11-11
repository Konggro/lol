import { motion } from 'motion/react';
import { Sparkles, Atom, Leaf, Brain } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function FutureSlide() {
  const innovations = [
    {
      icon: Sparkles,
      title: 'Smart Materials',
      description: 'Shape-memory alloys, self-healing materials',
      color: 'bg-gradient-to-br from-violet-500 to-purple-600',
    },
    {
      icon: Atom,
      title: 'Nanotechnology',
      description: 'Atoms engineered for precision performance',
      color: 'bg-gradient-to-br from-blue-500 to-cyan-600',
    },
    {
      icon: Leaf,
      title: 'Sustainable Materials',
      description: 'Recyclable composites, green polymers',
      color: 'bg-gradient-to-br from-green-500 to-emerald-600',
    },
    {
      icon: Brain,
      title: 'AI-Driven Design',
      description: 'Predicting properties using machine learning',
      color: 'bg-gradient-to-br from-orange-500 to-red-600',
    },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1540019961359-11757355801f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYW5vdGVjaG5vbG9neSUyMGZ1dHVyZSUyMG1hdGVyaWFsc3xlbnwxfHx8fDE3NjI4MzA1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Future materials technology"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 via-purple-900/85 to-blue-900/90" />
      </div>

      {/* Content */}
      <div className="relative h-full p-6 md:p-8 overflow-y-auto">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white mb-8"
        >
          Future of Materials Engineering
        </motion.h2>

        <div className="grid grid-cols-2 gap-6 mb-8">
          {innovations.map((innovation, index) => (
            <motion.div
              key={innovation.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition-all shadow-xl border border-white/20">
                <div className={`${innovation.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <innovation.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-white text-xl mb-3">{innovation.title}</h3>
                <p className="text-blue-100">{innovation.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-xl p-8 shadow-2xl"
        >
          <div className="flex items-center gap-6">
            <div className="flex-1">
              <h3 className="text-white text-2xl mb-3">Transforming Tomorrow</h3>
              <p className="text-white/90">
                The convergence of advanced materials, AI, and sustainability is revolutionizing
                industries and enabling innovations that were once impossible.
              </p>
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="hidden md:block"
            >
              <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Floating particles animation */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1, 0],
              y: [0, -100],
              x: Math.sin(i) * 50,
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.5,
            }}
            className="absolute bottom-0 w-2 h-2 bg-cyan-400 rounded-full"
            style={{ left: `${20 + i * 15}%` }}
          />
        ))}
      </div>
    </div>
  );
}