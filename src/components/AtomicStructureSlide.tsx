import { useState } from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AtomicStructureSlide() {
  const bonds = [
    {
      name: 'Ionic',
      description: 'Electron transfer',
      color: 'bg-red-500',
      image: 'https://images.unsplash.com/photo-1708979444029-09cbae425d46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpb25pYyUyMGJvbmRpbmclMjBjcnlzdGFsfGVufDF8fHx8MTc2MjgzMjIxNHww&ixlib=rb-4.1.0&q=80&w=1080',
      details: 'Common in salts like NaCl. Strong electrostatic forces between oppositely charged ions.',
    },
    {
      name: 'Covalent',
      description: 'Electron sharing',
      color: 'bg-blue-500',
      image: 'https://images.unsplash.com/photo-1708979444029-09cbae425d46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3ZhbGVudCUyMGJvbmRpbmclMjBkaWFtb25kfGVufDF8fHx8MTc2MjgzMjIxNHww&ixlib=rb-4.1.0&q=80&w=1080',
      details: 'Found in polymers, ceramics, and diamonds. Strong directional bonds.',
    },
    {
      name: 'Metallic',
      description: 'Electron cloud',
      color: 'bg-amber-500',
      image: 'https://images.unsplash.com/photo-1639244111451-d90cd346b972?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbGxpYyUyMGJvbmRpbmclMjBtZXRhbHxlbnwxfHx8fDE3NjI4MzIyMTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      details: 'Delocalized electrons allow conductivity and ductility in metals.',
    },
  ];

  const [selectedBond, setSelectedBond] = useState(bonds[0]);

  return (
    <div className="h-full w-full bg-gradient-to-br from-slate-50 to-blue-50 p-6 md:p-8 overflow-y-auto">
      <motion.h2
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="text-blue-900 mb-8"
      >
        Atomic Structure & Bonding
      </motion.h2>

      <div className="grid grid-cols-2 gap-6 h-[calc(100%-5rem)]">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-xl overflow-hidden shadow-2xl"
        >
          <motion.div
            key={selectedBond.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <ImageWithFallback
              src={selectedBond.image}
              alt={selectedBond.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-white text-2xl mb-2">{selectedBond.name} Bonding</h3>
            <p className="text-white/90">{selectedBond.details}</p>
          </div>
          <div className="absolute top-6 right-6">
            <div className={`${selectedBond.color} px-4 py-2 rounded-full text-white shadow-lg`}>
              Selected
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-6"
        >
          <div className="bg-white p-6 rounded-xl shadow-md">
            <p className="text-slate-700 leading-relaxed">
              Materials are made of <span className="text-blue-600">atoms</span> arranged in
              regular or irregular patterns.
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 rounded-xl shadow-lg">
            <h3 className="text-white mb-2">Types of Bonding</h3>
            <p className="text-blue-100 text-sm">Click on a bonding type to explore</p>
          </div>

          <div className="space-y-3">
            {bonds.map((bond, index) => (
              <motion.button
                key={bond.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                onClick={() => setSelectedBond(bond)}
                className={`w-full bg-white p-5 rounded-xl shadow-md flex items-center gap-4 transition-all hover:shadow-lg hover:scale-105 ${
                  selectedBond.name === bond.name ? 'ring-4 ring-blue-400 shadow-xl' : ''
                }`}
              >
                <div className={`w-16 h-16 ${bond.color} rounded-lg flex items-center justify-center text-white transition-transform ${
                  selectedBond.name === bond.name ? 'scale-110' : ''
                }`}>
                  <div className="w-4 h-4 bg-white rounded-full" />
                </div>
                <div className="text-left flex-1">
                  <h4 className="text-slate-800">{bond.name}</h4>
                  <p className="text-slate-600">{bond.description}</p>
                </div>
                {selectedBond.name === bond.name && (
                  <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
                )}
              </motion.button>
            ))}
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-xl">
            <p className="text-slate-700">
              <strong>Key Insight:</strong> The bonding type determines mechanical, thermal, and
              electrical behavior.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
