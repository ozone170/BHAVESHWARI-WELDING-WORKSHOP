import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, CheckCircle, ThumbsUp, Wrench, MapPin, Phone, MessageCircle, DollarSign, Users } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import GalleryGrid from '../components/GalleryGrid';
import { services } from '../data/servicesData';
import { galleryImages } from '../data/galleryData';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center pt-20">
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1920')" }}
                >
                    <div className="absolute inset-0 bg-dark/70"></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                        Premium Welding & <span className="text-accent">Fabrication</span> Services
                    </h1>
                    <p className="text-xl text-gray-200 mb-10 font-body">
                        All Types of Welding, Gates, Grills & Tractor Modification Works
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="tel:919742105525"
                            className="bg-primary hover:bg-red-800 text-white px-8 py-3.5 rounded-lg font-semibold text-lg transition-all hover:-translate-y-1 shadow-lg"
                        >
                            Call Now
                        </a>
                        <a
                            href="https://wa.me/919742105525"
                            target="_blank"
                            rel="noreferrer"
                            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3.5 rounded-lg font-semibold text-lg transition-all hover:-translate-y-1 shadow-lg border-2 border-green-500"
                        >
                            WhatsApp Enquiry
                        </a>
                    </div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <SectionTitle title="Our Services" subtitle="What We Do" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.slice(0, 3).map(service => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <Link
                            to="/services"
                            className="inline-flex items-center text-primary font-bold hover:text-dark transition-colors text-lg"
                        >
                            View All Services <ArrowRight className="ml-2" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-dark text-white px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <SectionTitle title="Why Choose Us" subtitle="Our Expertise" />
                    <div className="flex flex-wrap justify-center gap-8">
                        {[
                            { icon: Users, title: "Experienced Workers", desc: "Skilled welders with years of hands-on expertise." },
                            { icon: Wrench, title: "Custom Design Work", desc: "Tailor-made fabrication crafted exactly to your needs." },
                            { icon: Shield, title: "Durable Materials", desc: "Top-grade steel and iron used for maximum longevity." },
                            { icon: DollarSign, title: "Affordable Pricing", desc: "Premium quality work at the best local rates." },
                            { icon: CheckCircle, title: "On-site Work Available", desc: "We bring our tools to you for large-scale installations." }
                        ].map((feature, idx) => (
                            <div key={idx} className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-accent transition-colors w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)]">
                                <feature.icon className="text-accent mb-6" size={48} />
                                <h3 className="text-xl font-heading font-bold mb-3">{feature.title}</h3>
                                <p className="text-gray-400">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Preview */}
            <section className="py-20 bg-white px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <SectionTitle title="Our Recent Work" subtitle="Portfolio" />
                    <GalleryGrid images={galleryImages} limit={6} />
                    <div className="text-center mt-12">
                        <Link
                            to="/gallery"
                            className="inline-block bg-dark hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                        >
                            View Full Gallery
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="bg-primary py-16 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">Need Welding Work Done?</h2>
                    <p className="text-xl text-red-100 mb-8">Contact us today for a free quotation and expert consultation.</p>
                    <Link
                        to="/contact"
                        className="inline-block bg-white text-primary px-8 py-3.5 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
                    >
                        Contact Us Today
                    </Link>
                </div>
            </section>

            {/* Contact Quick Section */}
            <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
                        <div className="p-8 md:p-12 lg:w-1/2 flex flex-col justify-center">
                            <h2 className="text-3xl font-heading font-bold text-dark mb-6">Visit Our Workshop</h2>
                            <p className="text-gray-600 mb-8">We are open and ready to assist you. Drop by our workshop or reach out via phone or WhatsApp.</p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="bg-red-50 p-3 rounded-full text-primary">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dark">Address</h4>
                                        <p className="text-gray-600">123 Industrial Area, Main Road, City, 123456</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="bg-red-50 p-3 rounded-full text-primary">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dark">Phone</h4>
                                        <a href="tel:919742105525" className="text-gray-600 hover:text-primary transition-colors">+91 97421 05525</a>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 mt-6">
                                    <a
                                        href="https://wa.me/919742105525"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-bold transition-all shadow-md w-full sm:w-auto"
                                    >
                                        <MessageCircle size={20} /> WhatsApp Us
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2 min-h-[400px]">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.2613173278896!2d73.91411931541671!3d18.562253987384868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c147b8b3a3bf%3A0x6f0ef373e5a2dfdf!2sPhoenix%20Marketcity%20-%20Viman%20Nagar!5e0!3m2!1sen!2sin!4v1647416347101!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Google Maps Location"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
