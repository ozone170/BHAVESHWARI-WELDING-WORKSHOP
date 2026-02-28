import React from 'react';

const SectionTitle = ({ title, subtitle }) => {
    return (
        <div className="text-center mb-12">
            {subtitle && <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-2">{subtitle}</p>}
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark">{title}</h2>
            <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded-full"></div>
        </div>
    );
};

export default SectionTitle;
