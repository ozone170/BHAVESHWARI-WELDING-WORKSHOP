import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, Hammer } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-dark text-white pt-16 pb-24 md:pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="bg-primary p-2 rounded-lg">
                                <Hammer className="text-white" size={24} />
                            </div>
                            <div>
                                <span className="font-heading font-bold text-xl text-white block leading-tight">Shree Bhaveshwari</span>
                                <span className="font-body text-xs text-primary font-semibold tracking-wider uppercase">Welding Workshop</span>
                            </div>
                        </div>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Professional welding and fabrication services. We specialize in gates, grills, structural works, and tractor modifications with premium quality materials.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-heading font-bold text-xl mb-6 relative">
                            Quick Links
                            <span className="absolute bottom-[-8px] left-0 w-12 h-1 bg-primary rounded-full"></span>
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { name: 'Home', path: '/' },
                                { name: 'About Us', path: '/about' },
                                { name: 'Our Services', path: '/services' },
                                { name: 'Project Gallery', path: '/gallery' },
                                { name: 'Contact Us', path: '/contact' }
                            ].map(link => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-heading font-bold text-xl mb-6 relative">
                            Contact Info
                            <span className="absolute bottom-[-8px] left-0 w-12 h-1 bg-primary rounded-full"></span>
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-primary shrink-0 mt-1" size={20} />
                                <span className="text-gray-400">123 Industrial Area, Main Road, City, State - 123456</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-primary shrink-0" size={20} />
                                <a href="tel:919999999999" className="text-gray-400 hover:text-white transition-colors">+91 99999 99999</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <MessageCircle className="text-primary shrink-0" size={20} />
                                <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">WhatsApp Enquiry</a>
                            </li>
                        </ul>
                    </div>

                    {/* Map Info */}
                    <div>
                        <h3 className="font-heading font-bold text-xl mb-6 relative">
                            Our Location
                            <span className="absolute bottom-[-8px] left-0 w-12 h-1 bg-primary rounded-full"></span>
                        </h3>
                        <div className="w-full h-48 rounded-lg overflow-hidden border border-gray-800">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.2613173278896!2d73.91411931541671!3d18.562253987384868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c147b8b3a3bf%3A0x6f0ef373e5a2dfdf!2sPhoenix%20Marketcity%20-%20Viman%20Nagar!5e0!3m2!1sen!2sin!4v1647416347101!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Footer Google Maps"
                            ></iframe>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Shree Bhaveshwari Welding Workshop. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
