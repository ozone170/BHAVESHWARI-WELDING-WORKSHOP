import React from 'react';
import SectionTitle from '../components/SectionTitle';
import GalleryGrid from '../components/GalleryGrid';
import { galleryImages } from '../data/galleryData';

const Gallery = () => {
    return (
        <div className="pt-20 pb-24 bg-white min-h-screen">
            <div className="bg-dark text-white py-16 mb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white">Project Gallery</h1>
                    <p className="text-xl text-gray-400">Take a look at our recent fabrication works</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionTitle title="Our Recent Projects" />
                <GalleryGrid images={galleryImages} />
            </div>
        </div>
    );
};

export default Gallery;
