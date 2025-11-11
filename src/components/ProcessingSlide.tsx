import { useState } from 'react';
import { motion } from 'motion/react';
import { Flame, Hammer, Layers, Printer } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProcessingSlide() {
  const processes = [
    {
      icon: Flame,
      name: 'Casting',
      description: 'Pouring molten material into molds',
      color: 'from-orange-500 to-red-600',
      image: 'https://images.unsplash.com/photo-1682587835746-a25ea1dc1068?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN0aW5nJTIwbW9sdGVuJTIwbWV0YWx8ZW58MXx8fHwxNzYyODMyMjE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      details: 'Used for complex shapes. Metal is melted and poured into a mold cavity.',
    },
    {
      icon: Hammer,
      name: 'Forging',
      description: 'Shaping by compressive forces',
      color: 'from-slate-500 to-slate-700',
      image: 'https://images.unsplash.com/photo-1624382497262-ac34d499d15b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3JnaW5nJTIwaGFtbWVyJTIwbWV0YWx8ZW58MXx8fHwxNzYyODMyMjE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      details: 'Applies compressive forces to shape metal. Improves grain structure and strength.',
    },
    {
      icon: Layers,
      name: 'Extrusion',
      description: 'Forcing through a die to make rods/tubes',
      color: 'from-blue-500 to-cyan-600',
      image: 'https://images.unsplash.com/photo-1560883123-04646fef95df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleHRydXNpb24lMjBtZXRhbCUyMHBpcGV8ZW58MXx8fHwxNzYyODMyMjE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      details: 'Material is forced through a shaped die opening to create uniform cross-sections.',
    },
    {
      icon: Flame,
      name: 'Heat Treatment',
      description: 'Altering hardness/toughness by heating/cooling',
      color: 'from-amber-500 to-orange-600',
      image: 'https://images.unsplash.com/photo-1547186577-a3f4fa07c2ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWF0JTIwdHJlYXRtZW50JTIwZnVybmFjZXxlbnwxfHx8fDE3NjI4MzIyMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      details: 'Controlled heating and cooling cycles modify material properties like hardness.',
    },
    {
      icon: Printer,
      name: '3D Printing',
      description: 'Layer-by-layer material deposition',
      color: 'from-purple-500 to-indigo-600',
      image: 'https://images.unsplash.com/photo-1730858550309-ad76ee190417?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMHByaW50aW5nJTIwbWV0YWx8ZW58MXx8fHwxNzYyODMyMjE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      details: 'Additive manufacturing builds parts layer by layer from digital models.',
    },
  ];

  const [selectedProcess, setSelectedProcess] = useState(processes[0]);

  return (
    <div className="h-full w-full bg-gradient-to-br from-slate-50 to-blue-50 p-6 md:p-8 overflow-y-auto">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-blue-900 mb-8"
      >
        Materials Processing
      </motion.h2>

      <div className="grid grid-cols-2 gap-6 h-[calc(100%-5rem)]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-xl overflow-hidden shadow-2xl"
        >
          <motion.div
            key={selectedProcess.name}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <ImageWithFallback
              src={selectedProcess.image}
              alt={selectedProcess.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className={`bg-gradient-to-r ${selectedProcess.color} p-3 rounded-lg`}>
                <selectedProcess.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl">{selectedProcess.name}</h3>
            </div>
            <p className="text-white/90">{selectedProcess.details}</p>
          </div>
          <div className="absolute top-6 left-6">
            <div className={`bg-gradient-to-r ${selectedProcess.color} px-4 py-2 rounded-full text-white shadow-lg backdrop-blur-sm`}>
              Currently Viewing
            </div>
          </div>
        </motion.div>

        <div className="space-y-3 overflow-y-auto">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-5 rounded-xl shadow-lg text-white sticky top-0 z-10">
            <h3 className="mb-1">Select a Process</h3>
            <p className="text-blue-100 text-sm">Click to learn more about each technique</p>
          </div>

          {processes.map((process, index) => (
            <motion.button
              key={process.name}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              onClick={() => setSelectedProcess(process)}
              className={`w-full bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all ${
                selectedProcess.name === process.name ? 'ring-4 ring-blue-400 shadow-xl' : ''
              }`}
            >
              <div className={`bg-gradient-to-r ${process.color} p-4 flex items-center gap-3`}>
                <process.icon className="w-7 h-7 text-white" />
                <h4 className="text-white flex-1 text-left">{process.name}</h4>
                {selectedProcess.name === process.name && (
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                )}
              </div>
              <div className="p-4 text-left">
                <p className="text-slate-700">{process.description}</p>
              </div>

              {/* Process flow indicator */}
              {index < processes.length - 1 && selectedProcess.name !== process.name && (
                <div className="px-4 pb-2">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="h-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full origin-left"
                  />
                </div>
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
