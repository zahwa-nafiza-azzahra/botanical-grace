import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={ref} id="home" className="relative h-screen overflow-hidden flex items-center justify-center bg-cream" style={{ position: 'relative' }}>
            {/* Parallax Background with Premium Gradient Overlay */}
            <motion.div
                style={{ y, opacity }}
                className="absolute inset-0 z-0"
            >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-transparent z-10" />
                <div className="absolute inset-0 bg-overlay z-10 mix-blend-multiply" />
                <img
                    src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=2000&q=80"
                    alt="Woman in garden"
                    className="w-full h-full object-cover"
                />
            </motion.div>

            {/* Editorial Content Layout */}
            <div className="relative z-20 container max-w-[1200px] mx-auto px-6 h-full flex flex-col justify-center items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} // Elegant easing
                    className="space-y-8"
                >
                    <span className="inline-block text-cream/90 text-sm tracking-[0.2em] uppercase font-sans border-b border-cream/30 pb-2">
                        Est. 2024 • Botanical Grace
                    </span>

                    <h1 className="font-display font-medium text-white leading-tight">
                        <span className="block text-[3.5rem] md:text-[5rem] lg:text-[6rem]">Bloom with</span>
                        <span className="block text-[3.5rem] md:text-[5rem] lg:text-[6rem] italic text-blush">Grace</span>
                    </h1>

                    <p className="max-w-xl mx-auto text-lg md:text-xl text-cream/90 font-light leading-relaxed font-sans">
                        Experience the serenity of nature through a curated digital journey.
                        Where organic beauty meets editorial design.
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.03, backgroundColor: '#FAF8F3', color: '#8FAF9F' }}
                        whileTap={{ scale: 0.98 }}
                        className="bg-primary-400 text-white px-10 py-4 rounded-full text-sm tracking-widest uppercase font-medium transition-all duration-300 shadow-soft border border-transparent hover:border-primary-400"
                    >
                        Explore Collection
                    </motion.button>
                </motion.div>
            </div>

            {/* Refined Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] uppercase tracking-widest text-white/70">Scroll</span>
                <div className="w-[1px] h-12 bg-white/30"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
