"use client";

import { motion } from "framer-motion";
import PropertyCard from "./PropertyCard";

export default function SimpleUI() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}     
            animate={{ opacity: 1, y: 0 }}     
            transition={{ duration: 0.6 }}       
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
            


            <div className="mb-10">
                <h2 className="text-3xl font-bold text-black">Discover The</h2>
                <h3 className="text-3xl font-semibold text-red-500 italic">Newest Real Estate Offerings</h3>
                <p className="text-gray-500 mt-2">Stay ahead with our newest real estate opportunities.</p>
            </div>



            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                

                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                    <PropertyCard imageSrc="/images/badya1.jpg" />
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
                    <PropertyCard imageSrc="/images/badya2.jpg" />
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>
                    <PropertyCard imageSrc="/images/badya3.jpg" />
                </motion.div>
            </div>


            <div className="mt-6 flex justify-end">
                <a href="#" className="text-sm font-semibold text-black hover:underline flex items-center gap-2">See All Properties →</a>
            </div>

        </motion.section>
    );
}
