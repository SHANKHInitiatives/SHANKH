import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageIcon } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { div } from 'framer-motion/client';

const GalleryPage = () => {
  // Sample event images (replace with your actual images)
  const events = [
    { id: 1, title: 'Diwali Celebration 2023', image: '/eve1.jpeg', category: 'Event 1' },
    { id: 2, title: 'Holi Event', image: '/eve12.jpeg', category: 'Event 1' },
    { id: 3, title: 'Cultural Workshop', image: '/eve13.jpeg', category: 'Event 1' },
    { id: 4, title: 'Community Gathering', image: '/eve14.jpeg', category: 'Event 1' },
    { id: 5, title: 'Yoga Day', image: '/eve15.jpeg', category: 'Event 1' },
    { id: 6, title: 'Traditional Dance Performance', image: '/eve17.jpg', category: 'Event 1' },
    { id: 7, title: 'Traditional Dance Performance', image: '/eve18.jpg', category: 'Event 1' },
    { id: 8, title: 'Temple Rituals and Offerings', image: '/eve19.jpg', category: 'Event 1' },
  { id: 9, title: 'Sacred Fire Ceremony', image: '/i9.jpg', category: 'Event 1' },
  { id: 10, title: 'Classical Bharatanatyam Recital', image: '/eve191.jpg', category: 'Event 1' },
  { id: 11, title: 'Colorful Rangoli Art', image: '/i11.jpg', category: 'Event 2' },
  { id: 12, title: 'Lord Krishna Janmashtami Celebration', image: '/i12.jpg', category: 'Event 2' },
  { id: 13, title: 'Vedic Chanting by Priests', image: '/i13.jpg', category: 'Event 2' },
  { id: 14, title: 'Ganga Aarti at Varanasi', image: '/eve21.jpg', category: 'Event 2' },
  { id: 15, title: 'Diya Lighting for Deepavali', image: '/i3.jpeg', category: 'Event 2' },
  { id: 16, title: 'Sanskrit Scriptures Recitation', image: '/i4.jpeg', category: 'Event 2' },
  { id: 17, title: 'Hanuman Jayanti Festivities', image: '/i5.jpeg', category: 'Event 3' },
  { id: 18, title: 'Kumbh Mela Holy Dip', image: '/eve31.jpeg', category: 'Event 3' },
  { id: 19, title: 'Ramayana Storytelling Performance', image: '/eve32.jpeg', category: 'Event 3' },
  { id: 20, title: 'Diya Lighting for Deepavali', image: '/i3.jpeg', category: 'Event 4' },
  { id: 21, title: 'Sanskrit Scriptures Recitation', image: '/i4.jpeg', category: 'Event 4' },
  { id: 22, title: 'Hanuman Jayanti Festivities', image: '/i5.jpeg', category: 'Event 4' },
  { id: 23, title: 'Kumbh Mela Holy Dip', image: '/eve31.jpeg', category: 'Event 3' },
  { id: 24, title: 'Ramayana Storytelling Performance', image: '/eve32.jpeg', category: 'Event 4' }

  ];

  const [selectedCategory, setSelectedCategory] = useState('All');

  // Get unique categories
  const categories = ['All', ...new Set(events.map(event => event.category))];

  // Filter events based on selected category
  const filteredEvents = selectedCategory === 'All' 
    ? events 
    : events.filter(event => event.category === selectedCategory);

  return (
   <div>
    <Navbar/>
     <div className="bg-gray-900 min-h-screen p-6 mt-20">
       
       <div className="container mx-auto">
         {/* Title */}
         <motion.h1 
           initial={{ opacity: 0, y: -50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           className="text-4xl font-bold text-center text-orange-500 mb-8"
         >
           Sangh Gallery
         </motion.h1>
 
         {/* Category Filter */}
         <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 0.3 }}
           className="flex flex-wrap justify-center gap-4 mb-8"
         >
           {categories.map(category => (
             <button
               key={category}
               onClick={() => setSelectedCategory(category)}
               className={`
                 px-4 py-2 rounded-full transition-all duration-300
                 ${selectedCategory === category 
                   ? 'bg-orange-500 text-gray-900' 
                   : 'bg-gray-700 text-orange-300 hover:bg-gray-600'}
               `}
             >
               {category}
             </button>
           ))}
         </motion.div>
 
         {/* Gallery Grid */}
         <motion.div 
           layout
           className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
         >
           <AnimatePresence>
             {filteredEvents.map(event => (
               <motion.div
                 key={event.id}
                 layout
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.9 }}
                 transition={{ duration: 0.3 }}
                 whileHover={{ scale: 1.05 }}
                 className="bg-gray-800 rounded-xl overflow-hidden shadow-lg"
               >
                 {/* Image */}
                 <div className="relative overflow-hidden">
                   <img 
                     src={event.image} 
                     alt={event.title}
                     className="w-full h-64 object-cover transform transition-transform duration-300 hover:scale-110"
                   />
                   {/* Image Overlay */}
                   {/* <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                     <div className="text-center">
                       <h3 className="text-white text-xl font-semibold">{event.title}</h3>
                       <p className="text-orange-200">{event.category}</p>
                     </div>
                   </div> */}
                 </div>
               </motion.div>
             ))}
           </AnimatePresence>
         </motion.div>
 
         {/* Empty State */}
         {filteredEvents.length === 0 && (
           <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="flex flex-col items-center justify-center text-orange-300 mt-12"
           >
             <ImageIcon size={64} className="mb-4 text-gray-600" />
             <p className="text-2xl">No images found in this category</p>
           </motion.div>
         )}
       </div>
       
     </div>
     <Footer/>
   </div>
  );
};

export default GalleryPage;