import { motion } from 'motion/react';
import { Activity, HardHat, Zap, Microscope } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function TestingSlide() {
  const tests = [
    {
      icon: Activity,
      name: 'Tensile Test',
      description: 'Measures stress-strain relationship',
      color: 'bg-blue-500',
    },
    {
      icon: HardHat,
      name: 'Hardness Test',
      description: 'Resistance to indentation',
      color: 'bg-slate-600',
    },
    {
      icon: Zap,
      name: 'Impact Test',
      description: 'Measures toughness under impact',
      color: 'bg-amber-500',
    },
    {
      icon: Microscope,
      name: 'Microscopy (SEM/TEM)',
      description: 'Reveals microstructure details',
      color: 'bg-purple-600',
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
        Materials Testing & Characterization
      </motion.h2>

      <div className="grid grid-cols-2 gap-6 h-[calc(100%-5rem)]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 rounded-xl shadow-lg text-white">
            <h3 className="mb-2">Purpose</h3>
            <p className="text-blue-100">
              Determines performance and quality of materials for engineering applications
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {tests.map((test, index) => (
              <motion.div
                key={test.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow"
              >
                <div className={`${test.color} w-12 h-12 rounded-lg flex items-center justify-center mb-3`}>
                  <test.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-slate-800 mb-2">{test.name}</h4>
                <p className="text-slate-600 text-sm">{test.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Stress-Strain Graph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-white rounded-xl shadow-md p-6"
          >
            <h4 className="text-slate-800 mb-4">Stress-Strain Curve</h4>
            <svg viewBox="0 0 300 200" className="w-full">
              {/* Axes */}
              <line x1="40" y1="160" x2="260" y2="160" stroke="#334155" strokeWidth="2" />
              <line x1="40" y1="160" x2="40" y2="40" stroke="#334155" strokeWidth="2" />

              {/* Labels */}
              <text x="150" y="185" fill="#334155" textAnchor="middle" className="text-xs">Strain</text>
              <text x="20" y="100" fill="#334155" textAnchor="middle" className="text-xs" transform="rotate(-90 20 100)">Stress</text>

              {/* Curve */}
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 1 }}
                d="M 40 160 Q 100 140 140 80 T 220 50"
                stroke="#3b82f6"
                strokeWidth="3"
                fill="none"
              />

              {/* Key points */}
              <circle cx="100" cy="140" r="4" fill="#ef4444" />
              <text x="105" y="135" fill="#991b1b" className="text-xs">Yield</text>

              <circle cx="140" cy="80" r="4" fill="#ef4444" />
              <text x="145" y="75" fill="#991b1b" className="text-xs">Ultimate</text>

              <circle cx="220" cy="50" r="4" fill="#ef4444" />
              <text x="185" y="45" fill="#991b1b" className="text-xs">Fracture</text>
            </svg>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative rounded-xl overflow-hidden shadow-2xl"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1614308457932-e16d85c5d053?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNyb3Njb3BlJTIwbGFib3JhdG9yeSUyMHNjaWVuY2V8ZW58MXx8fHwxNzYyODMwNTE3fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Laboratory microscope"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h3 className="mb-2">Advanced Testing Equipment</h3>
            <p className="text-sm text-white/90">
              Modern instruments enable precise material characterization
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}