import React, { useState } from 'react';
import ImageModal from './ImageModal';

const GalleryGrid = ({ images, limit }) => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [activeCategory, setActiveCategory] = useState("All");

    const categories = ["All", ...new Set(images.map(img => img.category))];

    const filteredImages = activeCategory === "All"
        ? images
        : images.filter(img => img.category === activeCategory);

    const displayImages = limit ? filteredImages.slice(0, limit) : filteredImages;

    // Prevent scrolling when modal is open
    React.useEffect(() => {
        if (selectedImage) {
            document.body.classList.add('modal-open');
        } else {
            document.body.classList.remove('modal-open');
        }
        return () => document.body.classList.remove('modal-open');
    }, [selectedImage]);

    return (
        <div>
            {!limit && (
                <div className="flex flex-wrap justify-center gap-2 mb-8">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-4 py-2 rounded-full font-medium transition-colors ${activeCategory === category
                                    ? 'bg-primary text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-200'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {displayImages.map((img) => (
                    <div
                        key={img.id}
                        className="group relative h-64 md:h-80 rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all"
                        onClick={() => setSelectedImage(img)}
                    >
                        <img
                            src={img.url}
                            alt={img.category}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="text-white font-medium bg-primary/90 px-4 py-2 rounded-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                View {img.category}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
        </div>
    );
};

export default GalleryGrid;
