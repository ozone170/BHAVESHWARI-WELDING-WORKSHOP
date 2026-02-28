import React from 'react';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

const Contact = () => {
    return (
        <div className="pt-20 pb-24 bg-gray-50 min-h-screen">
            <div className="bg-dark text-white py-16 mb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white">Contact Us</h1>
                    <p className="text-xl text-gray-400">Get in touch with us for your fabrication needs</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <div>
                        <SectionTitle title="Get In Touch" subtitle="Contact Info" />
                        <div className="space-y-8 mt-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-white p-4 rounded-full shadow-md text-primary shrink-0">
                                    <Phone size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-heading font-bold text-dark mb-1">Phone</h3>
                                    <p className="text-gray-600 mb-2">Call us directly for quick response</p>
                                    <a href="tel:919742105525" className="text-lg font-semibold text-primary hover:text-red-800">+91 97421 05525</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-white p-4 rounded-full shadow-md text-green-500 shrink-0">
                                    <MessageCircle size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-heading font-bold text-dark mb-1">WhatsApp</h3>
                                    <p className="text-gray-600 mb-2">Send us a message with your requirements</p>
                                    <a href="https://wa.me/919742105525" target="_blank" rel="noreferrer" className="text-lg font-semibold text-green-600 hover:text-green-700">+91 97421 05525</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-white p-4 rounded-full shadow-md text-primary shrink-0">
                                    <MapPin size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-heading font-bold text-dark mb-1">Workshop Address</h3>
                                    <p className="text-gray-600">123 Industrial Area, Main Road,<br />City Name, State - 123456</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-white p-4 rounded-full shadow-md text-primary shrink-0">
                                    <Clock size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-heading font-bold text-dark mb-1">Working Hours</h3>
                                    <p className="text-gray-600">Monday - Saturday: 9:00 AM - 7:00 PM<br />Sunday: Closed</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Google Maps Embed */}
                    <div className="bg-white p-4 rounded-2xl shadow-xl h-[500px]">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.2613173278896!2d73.91411931541671!3d18.562253987384868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c147b8b3a3bf%3A0x6f0ef373e5a2dfdf!2sPhoenix%20Marketcity%20-%20Viman%20Nagar!5e0!3m2!1sen!2sin!4v1647416347101!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, borderRadius: '0.75rem' }}
                            allowFullScreen=""
                            loading="lazy"
                            title="Google Maps Location"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
