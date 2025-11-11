import { motion } from 'motion/react';
import { Gauge, Thermometer, Zap, Magnet, Eye } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function PropertiesSlide() {
  const properties = [
    {
      icon: Gauge,
      category: 'Mechanical',
      items: 'Strength, hardness, ductility, toughness',
      color: 'from-blue-500 to-blue-600',
      example: 'Bridge steel',
    },
    {
      icon: Thermometer,
      category: 'Thermal',
      items: 'Conductivity, expansion',
      color: 'from-red-500 to-orange-600',
      example: 'Heat sinks',
    },
    {
      icon: Zap,
      category: 'Electrical',
      items: 'Conductivity, resistivity',
      color: 'from-yellow-500 to-amber-600',
      example: 'Silicon chips',
    },
    {
      icon: Magnet,
      category: 'Magnetic',
      items: 'Ferromagnetism, paramagnetism',
      color: 'from-purple-500 to-indigo-600',
      example: 'Magnets',
    },
    {
      icon: Eye,
      category: 'Optical',
      items: 'Transparency, reflectivity',
      color: 'from-cyan-500 to-teal-600',
      example: 'Glass fiber',
    },
  ];

  return (
    <div className="h-full w-full bg-gradient-to-br from-slate-50 to-blue-50 p-6 md:p-8 overflow-y-auto">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-blue-900 mb-4"
      >
        Material Properties
      </motion.h2>

      <div className="grid grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 mb-4">
        {properties.map((prop, index) => (
          <motion.div
            key={prop.category}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
          >
            <div className={`bg-gradient-to-r ${prop.color} p-3 flex items-center gap-2`}>
              <prop.icon className="w-6 h-6 text-white flex-shrink-0" />
              <h3 className="text-white text-sm">{prop.category}</h3>
            </div>
            <div className="p-3 space-y-2">
              <p className="text-slate-700 text-sm">{prop.items}</p>
              <div className="flex items-center gap-1">
                <span className="text-xs text-slate-500">Example:</span>
                <span className="text-xs text-blue-600">{prop.example}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="grid grid-cols-2 gap-4 h-40 md:h-48"
      >
        <div className="relative rounded-xl overflow-hidden shadow-lg">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1696759106449-70e7d2ea67d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVlbCUyMGJyaWRnZSUyMGNvbnN0cnVjdGlvbnxlbnwxfHx8fDE3NjI4MzA1MTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Steel bridge construction"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <p className="absolute bottom-4 left-4 text-white">Real-world applications of material properties</p>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl p-6 flex items-center justify-center">
          <div className="text-white text-center space-y-3">
            <h3 className="text-2xl">Stress-Strain Behavior</h3>
            <p>Understanding how materials respond to forces is critical for engineering design</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}