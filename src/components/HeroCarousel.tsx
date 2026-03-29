import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80',
    title: 'Modern Agency',
    description: 'We are digital agency that helps immersive and engaging user experiences that captivate audiences and drive meaningful results.',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&q=80',
    title: 'Creative Studio',
    description: 'Transforming brands through innovative design strategies and cutting-edge digital solutions that push boundaries.',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80',
    title: 'Digital Experts',
    description: 'Crafting memorable digital experiences with precision, creativity, and a relentless pursuit of excellence.',
  },
]

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Auto-advance carousel every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 3000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative w-full min-h-[100dvh] overflow-hidden bg-dark-950">
      {/* Background Images with Crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />
        </motion.div>
      </AnimatePresence>

      {/* Content Container */}
      <div className="relative z-10 w-full min-h-[100dvh] flex flex-col justify-center px-6 md:px-12 lg:px-20">
        <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Content - Title & Description */}
          <div className="lg:col-span-8 space-y-6 md:space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`title-${currentSlide}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white leading-[0.9] tracking-tighter">
                  {slides[currentSlide].title.split(' ')[0]}
                  <br />
                  {slides[currentSlide].title.split(' ')[1]}
                </h1>
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={`desc-${currentSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-base md:text-lg text-white/70 max-w-xl leading-relaxed font-light"
              >
                {slides[currentSlide].description}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Right Content - Circular CTA Button */}
          <div className="lg:col-span-4 flex justify-start lg:justify-end items-center mt-8 lg:mt-0">
            <motion.a
              href="#contact"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="group relative flex items-center justify-center w-32 h-32 md:w-40 md:h-40 rounded-full bg-neon cursor-pointer transition-transform duration-300"
            >
              <span className="text-center text-xs md:text-sm font-bold text-black leading-tight tracking-wide uppercase">
                Let's Talk<br />With Us
              </span>
              
              {/* Hover ring effect */}
              <div className="absolute inset-0 rounded-full border-2 border-neon opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
            </motion.a>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-6 md:left-12 lg:left-20 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-12 h-1 rounded-full transition-all duration-500 ${
              index === currentSlide ? 'bg-white' : 'bg-white/30'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
