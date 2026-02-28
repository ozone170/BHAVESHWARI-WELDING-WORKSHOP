import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hammer } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const links = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Enquiry', path: '/enquiry' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="bg-white shadow-md sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="bg-primary p-2 rounded-lg">
                                <Hammer className="text-white" size={24} />
                            </div>
                            <div>
                                <span className="font-heading font-bold text-xl md:text-2xl text-dark block leading-tight">Shree Bhaveshwari</span>
                                <span className="font-body text-xs text-primary font-semibold tracking-wider uppercase">Welding Workshop</span>
                            </div>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`${location.pathname === link.path
                                        ? 'text-primary border-b-2 border-primary'
                                        : 'text-gray-600 hover:text-primary transition-colors'
                                    } font-medium py-2`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a
                            href="tel:919999999999"
                            className="bg-primary hover:bg-red-800 text-white px-5 py-2.5 rounded-lg font-semibold transition-colors"
                        >
                            Call Now
                        </a>
                    </div>

                    <div className="flex md:hidden items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 hover:text-primary"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg">
                    <div className="px-4 pt-2 pb-6 space-y-1">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`${location.pathname === link.path
                                        ? 'bg-red-50 text-primary border-l-4 border-primary'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-primary'
                                    } block px-3 py-3 rounded-r-md text-base font-medium`}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
