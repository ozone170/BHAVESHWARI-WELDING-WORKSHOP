import React from 'react';
import { Target, Award, Users } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

const About = () => {
    return (
        <div className="pt-20">
            <div className="bg-dark text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white">About Us</h1>
                    <p className="text-xl text-gray-400">Your trusted partner in premium welding and fabrication</p>
                </div>
            </div>

            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <SectionTitle title="Shree Bhaveshwari Welding Workshop" subtitle="Our Story" />
                            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                                <p>
                                    At Shree Bhaveshwari Welding Workshop, we pride ourselves on delivering top-notch welding and fabrication services tailored to our local community's needs. With years of hands-on experience, we have built a reputation for quality, durability, and reliability.
                                </p>
                                <p>
                                    Whether it's designing custom safety grills, building heavy-duty entrance gates, or tackling complex tractor modifications for agricultural use, our skilled team approaches every project with the same dedication to excellence.
                                </p>
                                <p>
                                    We believe in using only high-grade materials combined with expert craftsmanship to ensure our work stands the test of time, weather, and heavy usage.
                                </p>
                            </div>
                        </div>
                        <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800"
                                alt="Welding Workshop"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="bg-white p-8 rounded-xl shadow-md">
                            <Award className="w-16 h-16 text-primary mx-auto mb-6" />
                            <h3 className="text-2xl font-heading font-bold mb-4 text-dark">Years of Experience</h3>
                            <p className="text-gray-600 text-lg">Decades of combined expertise ensuring precision in every weld.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-md">
                            <Target className="w-16 h-16 text-primary mx-auto mb-6" />
                            <h3 className="text-2xl font-heading font-bold mb-4 text-dark">Our Mission</h3>
                            <p className="text-gray-600 text-lg">To provide durable, aesthetic, and functional fabrication solutions.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-md">
                            <Users className="w-16 h-16 text-primary mx-auto mb-6" />
                            <h3 className="text-2xl font-heading font-bold mb-4 text-dark">Local Trusted</h3>
                            <p className="text-gray-600 text-lg">A trusted name in our community for all residential and commercial works.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
