import React from 'react';
import { motion } from 'framer-motion';

const images = [
    {
        url: "https://images.unsplash.com/photo-1549298240-0d8e60513026?auto=format&fit=crop&w=800&q=80",
        title: "Morning Mist",
        size: "large"
    },
    {
        url: "https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&w=800&q=80",
        title: "Forest Light",
        size: "small"
    },
    {
        url: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
        title: "Urban Leaf",
        size: "small"
    },
    {
        url: "https://images.unsplash.com/photo-1534710961216-75c88202f43e?auto=format&fit=crop&w=800&q=80",
        title: "Serenity",
        size: "wide"
    },
    {
        url: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=800&q=80",
        title: "Desert Bloom",
        size: "small"
    },
    {
        url: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=800&q=80",
        title: "Dark Garden",
        size: "large"
    }
];

const Gallery = () => {
    return (
        <section id="gallery" className="py-32 bg-white">
            <div className="container max-w-[1200px] mx-auto px-6">
                <div className="text-center mb-20">
                    <span className="text-primary-600 text-sm tracking-[0.2em] uppercase font-medium">The Collection</span>
                    <h2 className="mt-4 text-4xl md:text-5xl font-display text-charcoal">
                        Captured <span className="italic text-primary-400">Moments</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[250px]">
                    {images.map((img, index) => (
                        <GalleryItem key={index} image={img} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const GalleryItem = ({ image, index }) => {
    const spanClass =
        image.size === 'large' ? 'md:col-span-2 md:row-span-2' :
            image.size === 'wide' ? 'md:col-span-2' :
                image.size === 'tall' ? 'md:row-span-2' : '';

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: index * 0.05, duration: 0.8 }}
            className={`relative group overflow-hidden rounded-[16px] cursor-pointer shadow-sm ${spanClass}`}
        >
            <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-[1s] group-hover:scale-105"
                loading="lazy"
            />
            {/* Elegant Overlay */}
            <div className="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/20 transition-colors duration-500" />

            <div className="absolute bottom-0 left-0 w-full p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <p className="font-display text-lg tracking-wide">{image.title}</p>
            </div>
        </motion.div>
    );
};

export default Gallery;
