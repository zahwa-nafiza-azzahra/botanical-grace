import React from 'react';
import { motion } from 'framer-motion';
import { Wind, Sun, Droplets, Leaf } from 'lucide-react';

const features = [
    {
        icon: <Wind size={28} />,
        title: "Clean Air",
        description: "Plants that naturally filter toxins and improve air quality in your home."
    },
    {
        icon: <Sun size={28} />,
        title: "Light Loving",
        description: "Species curated to thrive in your specific lighting conditions."
    },
    {
        icon: <Droplets size={28} />,
        title: "Easy Care",
        description: "Detailed guides making plant parenting effortless and rewarding."
    },
    {
        icon: <Leaf size={28} />,
        title: "Sustainable",
        description: "Ethically sourced and grown with respect for the environment."
    }
];

const Features = () => {
    return (
        <section id="features" className="py-32 bg-primary-50 relative">
            <div className="container max-w-[1200px] mx-auto px-6 relative z-10">
                <div className="mb-20 text-center md:text-left">
                    <span className="text-primary-600 text-sm tracking-[0.2em] uppercase font-medium">Why Choose Us</span>
                    <h2 className="mt-4 text-4xl font-display text-charcoal">
                        Nature's <span className="italic text-blush">Toolkit</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} feature={feature} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const FeatureCard = ({ feature, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.6 }}
        whileHover={{ y: -8 }}
        className="bg-white/60 backdrop-blur-md p-8 rounded-[24px] shadow-soft border border-white/50 hover:bg-white hover:shadow-lg transition-all duration-300"
    >
        <div className="inline-flex p-4 rounded-2xl bg-primary-50 text-primary-500 mb-6 group-hover:scale-110 transition-transform duration-300">
            {feature.icon}
        </div>
        <h3 className="text-xl font-display text-charcoal mb-3">
            {feature.title}
        </h3>
        <p className="text-muted leading-relaxed text-sm">
            {feature.description}
        </p>
    </motion.div>
);

export default Features;
