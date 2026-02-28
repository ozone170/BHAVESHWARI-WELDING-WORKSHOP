import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Send } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { services } from '../data/servicesData';
import { sendWhatsApp } from '../utils/whatsappMessage';

const Enquiry = () => {
    const location = useLocation();
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        service: '',
        message: ''
    });

    useEffect(() => {
        // If navigated from a service card, pre-select the service
        if (location.state && location.state.service) {
            setFormData(prev => ({ ...prev, service: location.state.service }));
        }
    }, [location]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        sendWhatsApp(formData);
    };

    return (
        <div className="pt-20 pb-24 bg-gray-50 min-h-screen">
            <div className="bg-dark text-white py-16 mb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white">Enquiry Form</h1>
                    <p className="text-xl text-gray-400">Get a free quotation for your requirements</p>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl">
                    <SectionTitle title="Send Us a Message" subtitle="We'll reply via WhatsApp" />

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label htmlFor="mobile" className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number</label>
                            <input
                                type="tel"
                                id="mobile"
                                name="mobile"
                                required
                                value={formData.mobile}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                placeholder="9876543210"
                            />
                        </div>

                        <div>
                            <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">Service Required</label>
                            <select
                                id="service"
                                name="service"
                                required
                                value={formData.service}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-white"
                            >
                                <option value="">Select a service</option>
                                {services.map(s => (
                                    <option key={s.id} value={s.title}>{s.title}</option>
                                ))}
                                <option value="Other">Other / Custom Requirement</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Message Details</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="4"
                                required
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                                placeholder="Please describe your requirements..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                        >
                            <Send size={20} /> Send via WhatsApp
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Enquiry;
