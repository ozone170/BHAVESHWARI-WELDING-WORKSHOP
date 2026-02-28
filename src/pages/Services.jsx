import React from 'react';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/servicesData';

const Services = () => {
    return (
        <div className="pt-20 pb-24 bg-gray-50 min-h-screen">
            <div className="bg-dark text-white py-16 mb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white">Our Services</h1>
                    <p className="text-xl text-gray-400">Comprehensive welding and fabrication solutions</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionTitle title="What We Can Build For You" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map(service => (
                        <ServiceCard key={service.id} service={service} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
