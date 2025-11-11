import { motion } from 'motion/react';
import { Plane, Cpu, Heart, Battery } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ApplicationsSlide() {
  const applications = [
    {
      icon: Plane,
      industry: 'Aerospace',
      materials: 'Lightweight alloys, composites',
      color: 'from-sky-500 to-blue-600',
      image: 'https://images.unsplash.com/photo-1628996796934-041d69fbc52c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZXJvc3BhY2UlMjBhaXJjcmFmdCUyMG1hdGVyaWFsc3xlbnwxfHx8fDE3NjI4MzA1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Cpu,
      industry: 'Electronics',
      materials: 'Semiconductors, nanomaterials',
      color: 'from-purple-500 to-indigo-600',
      image: 'https://images.unsplash.com/photo-1540019961359-11757355801f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYW5vdGVjaG5vbG9neSUyMGZ1dHVyZSUyMG1hdGVyaWFsc3xlbnwxfHx8fDE3NjI4MzA1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Heart,
      industry: 'Biomedical',
      materials: 'Implants, prosthetics, biopolymers',
      color: 'from-red-500 to-pink-600',
      image: 'https://images.unsplash.com/photo-1682391427624-61a45b5c7797?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdG9taWMlMjBzdHJ1Y3R1cmUlMjBtb2xlY3VsZXxlbnwxfHx8fDE3NjI4MzA1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Battery,
      industry: 'Energy',
      materials: 'Solar cells, fuel cells, batteries',
      color: 'from-green-500 to-emerald-600',
      image: 'https://images.unsplash.com/photo-1534842008514-5b3d9962e543?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbGxpYyUyMHN0cnVjdHVyZSUyMGNyeXN0YWx8ZW58MXx8fHwxNzYyODMwNTE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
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
        Applications of Materials Science
      </motion.h2>

      <div className="grid grid-cols-2 gap-4 h-[calc(100%-5rem)]">
        {applications.map((app, index) => (
          <motion.div
            key={app.industry}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
          >
            <div className="absolute inset-0">
              <ImageWithFallback
                src={app.image}
                alt={app.industry}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${app.color} opacity-80 group-hover:opacity-70 transition-opacity`} />
            </div>

            <div className="relative h-full flex flex-col justify-between p-6 text-white">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                  <app.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl">{app.industry}</h3>
              </div>

              <div className="space-y-2">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <p className="text-sm text-white/80 mb-1">Key Materials:</p>
                  <p className="text-white">{app.materials}</p>
                </div>
              </div>
            </div>

            {/* Animated corner accent */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="absolute top-0 right-0 w-20 h-20 bg-white/30 rounded-bl-full"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}