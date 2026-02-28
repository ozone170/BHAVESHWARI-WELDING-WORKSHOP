import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ServiceCard = ({ service }) => {
    return (
        <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
            <div className="relative overflow-hidden h-64">
                <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="p-6 relative z-10 bg-white">
                <h3 className="text-xl font-heading font-bold text-dark mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.desc}</p>
                <Link
                    to="/enquiry"
                    state={{ service: service.title }}
                    className="flex items-center text-primary font-semibold hover:text-dark transition-colors"
                >
                    Enquire Now <ArrowRight size={18} className="ml-2 group-hover:translate-x-2 transition-transform" />
                </Link>
            </div>
        </div>
    );
};

export default ServiceCard;
