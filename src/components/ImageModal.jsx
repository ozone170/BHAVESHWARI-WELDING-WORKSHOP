import React from 'react';
import { X } from 'lucide-react';

const ImageModal = ({ image, onClose }) => {
    if (!image) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/90 backdrop-blur-sm" onClick={onClose}>
            <button
                onClick={onClose}
                className="absolute top-6 right-6 text-white hover:text-accent transition-colors z-50 p-2"
            >
                <X size={32} />
            </button>
            <div
                className="relative max-w-4xl w-full max-h-[80vh] bg-dark rounded-lg overflow-hidden flex justify-center shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <img
                    src={image.url}
                    alt={image.category}
                    className="w-auto h-auto max-w-full max-h-[80vh] object-contain"
                />
            </div>
        </div>
    );
};

export default ImageModal;
