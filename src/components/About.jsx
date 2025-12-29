import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Sun, Droplets } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-32 bg-cream overflow-hidden">
            <div className="container max-w-[1200px] mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

                    {/* Text Side (Left - 5 cols) */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-5 space-y-8"
                    >
                        <div>
                            <span className="text-primary-600 text-sm tracking-[0.2em] uppercase font-medium">Our Philosophy</span>
                            <h2 className="mt-4 text-5xl font-display leading-tight text-charcoal">
                                Cultivating <span className="italic text-blush">Beauty</span> in Every Detail
                            </h2>
                        </div>

                        <p className="text-muted text-lg leading-relaxed font-light">
                            We believe that digital spaces should be as organic and restorative as nature itself.
                            Our approach combines clean architecture with the chaotic beauty of fluid animations,
                            creating an ecosystem where users can truly bloom.
                        </p>

                        <div className="pt-4 space-y-6">
                            <FeatureRow icon={<Sprout size={20} />} title="Organic Growth" desc="Sustainable rendering" />
                            <FeatureRow icon={<Sun size={20} />} title="Radiant Design" desc="Light-focused aesthetics" />
                            <FeatureRow icon={<Droplets size={20} />} title="Fluid Motion" desc="Seamless interactions" />
                        </div>
                    </motion.div>

                    {/* Image Side (Right - 7 cols) with Asymmetry */}
                    <div className="lg:col-span-7 relative pl-8 pt-12">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 1 }}
                            className="relative z-10 aspect-[4/5] rounded-[24px] overflow-hidden shadow-soft"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1200&q=80"
                                alt="Close up of a flower"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1.5s]"
                            />
                        </motion.div>

                        {/* Decorative Background Element */}
                        <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-primary-100 rounded-[32px] -z-0"></div>
                    </div>

                </div>
            </div>
        </section>
    );
};

const FeatureRow = ({ icon, title, desc }) => (
    <div className="flex items-start gap-4 group">
        <div className="mt-1 p-2 rounded-full bg-white text-primary-500 shadow-sm group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300">
            {icon}
        </div>
        <div>
            <h4 className="font-display text-lg text-charcoal">{title}</h4>
            <p className="text-sm text-muted">{desc}</p>
        </div>
    </div>
);

export default About;
