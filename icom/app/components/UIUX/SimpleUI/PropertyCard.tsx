"use client";

import React from "react";
import { Phone, Heart } from "lucide-react";

function WhatsAppIcon() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 32 32"
            fill="#25D366"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M16.001 3.2c-7.037 0-12.8 5.637-12.8 12.574..." />
        </svg>
    );
}

function IconCircle({ children }: { children: React.ReactNode }) {
    return (
        <div className="h-8 w-8 bg-white rounded-full shadow flex items-center justify-center">
            {children}
        </div>
    );
}

export default function PropertyCard({
    imageSrc = "/images/badya1.jpg",
}: {
    imageSrc?: string;
}) {
    return (
        <article className="relative w-full rounded-xl bg-white pb-40 overflow-visible
    shadow-md transition-all duration-300 ease-out
    hover:-translate-y-2 hover:shadow-2xl">

            
            <div className="group relative h-60 w-full rounded-xl overflow-hidden">
                <img
                    src={imageSrc}
                    alt="property"
                    className="h-full w-full object-cover  transition-transform duration-300 group-hover:scale-105"
                />

                
                <div className="absolute top-3 left-3 flex gap-2">
                    <IconCircle>
                        <Phone size={16} color="#d03030" />
                    </IconCircle>

                    <IconCircle>
                        <WhatsAppIcon />
                    </IconCircle>
                </div>

                
                <div className="absolute top-3 right-3">
                    <IconCircle>
                        <Heart size={16} color="#d03030" />
                    </IconCircle>
                </div>
            </div>

            
            <div className="absolute left-4 right-4 -bottom-24 bg-white rounded-2xl shadow-xl p-5">

                
                <h3 className="text-xl md:text-2xl font-bold text-red-600">
                    5,000,000 L.E
                </h3>

                
                <p className="font-semibold text-gray-900 mt-1 text-lg md:text-xl">
                    Elegant Sea View Villa
                </p>

                
                <p className="text-gray-500 text-sm md:text-base mt-2 leading-relaxed">
                    A chic and fully-furnished 2-bedroom apartment with panoramic city
                    views.
                </p>

                
                <p className="text-gray-700 text-sm mt-3">Alexandria, Egypt</p>

                
                <div className="grid grid-cols-3 text-center mt-4">
                    <div>
                        <p className="font-bold">400</p>
                        <p className="text-xs text-gray-500">Sq.ft</p>
                    </div>
                    <div>
                        <p className="font-bold">6</p>
                        <p className="text-xs text-gray-500">Rooms</p>
                    </div>
                    <div>
                        <p className="font-bold">3</p>
                        <p className="text-xs text-gray-500">Bath</p>
                    </div>
                </div>

                
                <button className="mt-4 w-full bg-red-600 text-white py-2 rounded-md md:rounded-lg font-semibold hover:bg-red-700 transition">
                    View Property Details
                </button>
            </div>
        </article>
    );
}
