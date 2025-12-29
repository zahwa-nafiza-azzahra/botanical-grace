import React from 'react';
import { Facebook, Instagram, Twitter, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary-50 py-20 border-t border-primary-100">
            <div className="container max-w-[1200px] mx-auto px-6 flex flex-col items-center text-center">

                <h3 className="text-3xl font-display font-medium text-charcoal mb-6">Bloom.</h3>

                <p className="text-muted max-w-md mb-8 font-light leading-relaxed">
                    Cultivating digital beauty, one pixel at a time.
                    Join our community of nature enthusiasts and design lovers.
                </p>

                <div className="flex items-center space-x-8 mb-12">
                    <SocialLink href="#" icon={<Instagram size={20} />} />
                    <SocialLink href="#" icon={<Twitter size={20} />} />
                    <SocialLink href="#" icon={<Facebook size={20} />} />
                </div>

                <div className="text-xs tracking-widest uppercase text-muted/60 flex items-center gap-2">
                    <span>© {new Date().getFullYear()} Bloom with Grace</span>
                    <span>•</span>
                    <span>Designed by aprilov</span>
                </div>
            </div>
        </footer>
    );
};

const SocialLink = ({ href, icon }) => (
    <a
        href={href}
        className="p-3 rounded-full bg-white text-primary-400 shadow-sm hover:bg-primary-400 hover:text-white transition-all duration-300 transform hover:-translate-y-1"
    >
        {icon}
    </a>
);

export default Footer;
