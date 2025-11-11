import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TitleSlide } from './components/TitleSlide';
import { IntroSlide } from './components/IntroSlide';
import { ClassificationSlide } from './components/ClassificationSlide';
import { AtomicStructureSlide } from './components/AtomicStructureSlide';
import { PropertiesSlide } from './components/PropertiesSlide';
import { PhaseDiagramsSlide } from './components/PhaseDiagramsSlide';
import { ProcessingSlide } from './components/ProcessingSlide';
import { TestingSlide } from './components/TestingSlide';
import { ApplicationsSlide } from './components/ApplicationsSlide';
import { FutureSlide } from './components/FutureSlide';
import { ReferencesSlide } from './components/ReferencesSlide';

const slides = [
  { id: 0, component: TitleSlide },
  { id: 1, component: IntroSlide },
  { id: 2, component: ClassificationSlide },
  { id: 3, component: AtomicStructureSlide },
  { id: 4, component: PropertiesSlide },
  { id: 5, component: PhaseDiagramsSlide },
  { id: 6, component: ProcessingSlide },
  { id: 7, component: TestingSlide },
  { id: 8, component: ApplicationsSlide },
  { id: 9, component: FutureSlide },
  { id: 10, component: ReferencesSlide },
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = (newDirection: number) => {
    const newSlide = currentSlide + newDirection;
    if (newSlide >= 0 && newSlide < slides.length) {
      setDirection(newDirection);
      setCurrentSlide(newSlide);
    }
  };

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-2 md:p-4">
      <div className="w-full h-[95vh] max-w-[95vw] bg-white rounded-xl shadow-2xl overflow-hidden relative">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 1000 : -1000 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -1000 : 1000 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls */}
        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-10">
          <button
            onClick={() => paginate(-1)}
            disabled={currentSlide === 0}
            className="bg-white/90 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed p-3 rounded-full shadow-lg transition-all hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6 text-slate-800" />
          </button>

          <div className="flex items-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentSlide ? 1 : -1);
                  setCurrentSlide(index);
                }}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? 'w-8 bg-blue-600'
                    : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => paginate(1)}
            disabled={currentSlide === slides.length - 1}
            className="bg-white/90 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed p-3 rounded-full shadow-lg transition-all hover:scale-110"
          >
            <ChevronRight className="w-6 h-6 text-slate-800" />
          </button>
        </div>

        {/* Slide Counter */}
        <div className="absolute top-6 right-6 bg-white/90 px-4 py-2 rounded-full shadow-md">
          <span className="text-slate-700">
            {currentSlide + 1} / {slides.length}
          </span>
        </div>
      </div>
    </div>
  );
}