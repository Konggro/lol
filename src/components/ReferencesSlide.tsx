import { motion } from 'motion/react';
import { BookOpen, Users, Image, Award } from 'lucide-react';

export function ReferencesSlide() {
  const references = [
    {
      icon: BookOpen,
      title: 'Callister, W.D.',
      subtitle: 'Materials Science and Engineering: An Introduction',
      color: 'text-blue-600',
    },
    {
      icon: BookOpen,
      title: 'Ashby & Jones',
      subtitle: 'Engineering Materials',
      color: 'text-cyan-600',
    },
  ];

  const acknowledgements = [
    {
      icon: Image,
      text: 'Images sourced from Unsplash',
    },
    {
      icon: Users,
      text: 'Academic research communities',
    },
    {
      icon: Award,
      text: 'Educational institutions worldwide',
    },
  ];

  return (
    <div className="h-full w-full bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 p-6 md:p-8 overflow-y-auto">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-white mb-12"
      >
        References & Acknowledgements
      </motion.h2>

      <div className="grid grid-cols-2 gap-6 h-[calc(100%-5rem)]">
        {/* References */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-white mb-6">Key References</h3>
            <div className="space-y-4">
              {references.map((ref, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <ref.icon className={`w-6 h-6 ${ref.color} flex-shrink-0 mt-1`} />
                    <div>
                      <p className="text-white">{ref.title}</p>
                      <p className="text-blue-200 text-sm mt-1">{ref.subtitle}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-6"
          >
            <p className="text-white text-center">
              Additional academic and technical sources consulted throughout this presentation
            </p>
          </motion.div>
        </motion.div>

        {/* Acknowledgements */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-6"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-white mb-6">Acknowledgements</h3>
            <div className="space-y-4">
              {acknowledgements.map((ack, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  className="bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <ack.icon className="w-6 h-6 text-cyan-400" />
                    <p className="text-blue-100">{ack.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/20 flex items-center justify-center"
          >
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mx-auto flex items-center justify-center">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-white text-xl mb-2">Thank You</p>
                <p className="text-blue-200">For your attention and interest in Materials Science</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="text-center text-blue-300 text-sm"
          >
            <p>Questions & Discussion</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}