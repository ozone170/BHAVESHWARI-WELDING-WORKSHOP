import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const ContactButtons = () => {
    const phoneNumber = "919742105525";

    return (
        <>
            {/* Floating WhatsApp for Desktop & Tablets */}
            <a
                href={`https://wa.me/${phoneNumber}`}
                target="_blank"
                rel="noreferrer"
                className="hidden md:flex fixed bottom-8 right-8 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 hover:scale-110 transition-all z-50 items-center justify-center group"
            >
                <MessageCircle size={32} />
                <span className="absolute right-full mr-4 bg-dark text-white text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    Chat with us
                </span>
            </a>

            {/* Sticky Bottom Bar for Mobile Only */}
            <div className="md:hidden fixed bottom-0 left-0 w-full z-50 flex shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
                <a
                    href={`tel:${phoneNumber}`}
                    className="flex-1 bg-dark text-white py-3.5 flex items-center justify-center gap-2 font-semibold"
                >
                    <Phone size={20} /> Call Now
                </a>
                <a
                    href={`https://wa.me/${phoneNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-green-500 text-white py-3.5 flex items-center justify-center gap-2 font-semibold"
                >
                    <MessageCircle size={20} /> WhatsApp
                </a>
            </div>
        </>
    );
};

export default ContactButtons;
