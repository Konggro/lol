import { motion } from 'motion/react';

export function PhaseDiagramsSlide() {
  const microstructures = [
    { name: 'Ferrite', temp: 'Low C, ~800°C', color: 'bg-blue-400' },
    { name: 'Pearlite', temp: 'Eutectoid, 727°C', color: 'bg-slate-400' },
    { name: 'Martensite', temp: 'Rapid quench', color: 'bg-slate-700' },
  ];

  return (
    <div className="h-full w-full bg-gradient-to-br from-slate-50 to-blue-50 p-6 md:p-8 overflow-y-auto">
      <motion.h2
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="text-blue-900 mb-8"
      >
        Phase Diagrams & Microstructure
      </motion.h2>

      <div className="grid grid-cols-2 gap-6 h-[calc(100%-5rem)]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <div className="bg-white p-6 rounded-xl shadow-md">
            <p className="text-slate-700 leading-relaxed">
              Phase diagrams show how materials change state with{' '}
              <span className="text-blue-600">temperature</span> and{' '}
              <span className="text-blue-600">composition</span>.
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 rounded-xl shadow-lg">
            <h3 className="text-white mb-3">Iron-Carbon (Fe-C) Phase Diagram</h3>
            <p className="text-blue-100">
              Explains how steel microstructures form based on carbon content and heat treatment
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="text-slate-800 mb-4">Microstructure Types</h4>
            <div className="space-y-3">
              {microstructures.map((structure, index) => (
                <motion.div
                  key={structure.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className={`w-12 h-12 ${structure.color} rounded-lg`} />
                  <div>
                    <p className="text-slate-800">{structure.name}</p>
                    <p className="text-slate-500 text-sm">{structure.temp}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-xl">
            <p className="text-slate-700">
              <strong>Key Point:</strong> Grain size, phases, and boundaries determine strength
              and toughness
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-xl shadow-2xl p-8 flex items-center justify-center"
        >
          <div className="w-full space-y-6">
            <h3 className="text-center text-slate-800 mb-6">Fe-C Phase Diagram (Simplified)</h3>

            <svg viewBox="0 0 400 300" className="w-full">
              {/* Axes */}
              <line x1="50" y1="250" x2="350" y2="250" stroke="#334155" strokeWidth="2" />
              <line x1="50" y1="250" x2="50" y2="50" stroke="#334155" strokeWidth="2" />

              {/* Labels */}
              <text x="200" y="280" fill="#334155" textAnchor="middle" className="text-sm">
                Carbon Content (%)
              </text>
              <text x="20" y="150" fill="#334155" textAnchor="middle" className="text-sm" transform="rotate(-90 20 150)">
                Temperature (°C)
              </text>

              {/* Phase regions */}
              <motion.path
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 1, delay: 0.6 }}
                d="M 50 250 L 150 100 L 250 100 L 350 200 L 350 250 Z"
                fill="#60a5fa"
              />
              <text x="150" y="180" fill="#1e40af">Ferrite + Pearlite</text>

              <motion.path
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 1, delay: 0.8 }}
                d="M 150 100 L 250 100 L 250 50 L 150 50 Z"
                fill="#f59e0b"
              />
              <text x="200" y="80" fill="#92400e" textAnchor="middle">Austenite</text>

              {/* Eutectoid point */}
              <motion.circle
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                cx="200"
                cy="150"
                r="5"
                fill="#dc2626"
              />
              <text x="210" y="145" fill="#991b1b" className="text-xs">Eutectoid</text>
            </svg>
          </div>
        </motion.div>
      </div>
    </div>
  );
}