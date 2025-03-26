import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageIcon, NewspaperIcon } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const GalleryPage = () => {
  // Sample event images (same as before)
  const events = [
    { id: 5, title: 'Yoga Day', image: '/eve15.jpeg', category: 'Event 1' },
    { id: 1, title: 'Diwali Celebration 2023', image: '/eve1.jpeg', category: 'Event 1' },
    { id: 6, title: 'Traditional Dance Performance', image: '/eve17.jpg', category: 'Event 1' },
    { id: 2, title: 'Holi Event', image: '/eve12.jpeg', category: 'Event 1' },
    { id: 7, title: 'Traditional Dance Performance', image: '/eve18.jpg', category: 'Event 1' },
    { id: 3, title: 'Cultural Workshop', image: '/eve13.jpeg', category: 'Event 1' },
    { id: 8, title: 'Temple Rituals and Offerings', image: '/eve19.jpg', category: 'Event 1' },
    { id: 4, title: 'Community Gathering', image: '/eve14.jpeg', category: 'Event 1' },
    
    
   

  { id: 9, title: 'Sacred Fire Ceremony', image: '/i9.jpg', category: 'Event 1' },
  { id: 10, title: 'Classical Bharatanatyam Recital', image: '/eve191.jpg', category: 'Event 1' },
  { id: 11, title: 'Colorful Rangoli Art', image: '/i11.jpg', category: 'Event 2' },
  { id: 12, title: 'Lord Krishna Janmashtami Celebration', image: '/i12.jpg', category: 'Event 2' },
  { id: 13, title: 'Vedic Chanting by Priests', image: '/i13.jpg', category: 'Event 2' },
  { id: 14, title: 'Ganga Aarti at Varanasi', image: '/eve21.jpg', category: 'Event 2' },
  { id: 15, title: 'Diya Lighting for Deepavali', image: '/i3.jpeg', category: 'Event 2' },
  { id: 16, title: 'Sanskrit Scriptures Recitation', image: '/i4.jpeg', category: 'Event 2' },
  { id: 17, title: 'Hanuman Jayanti Festivities', image: '/i5.jpeg', category: 'Event 3' },
  { id: 25, title: 'Ramayana Storytelling Performance', image: '/eve35.jpg', category: 'Event 3' },
  
  { id: 18, title: 'Kumbh Mela Holy Dip', image: '/eve31.jpeg', category: 'Event 3' },
  { id: 26, title: 'Ramayana Storytelling Performance', image: '/eve36.jpg', category: 'Event 3' },
  { id: 19, title: 'Ramayana Storytelling Performance', image: '/eve32.jpeg', category: 'Event 3' },
  { id: 21, title: 'Ramayana Storytelling ', image: '/eve31.jpg', category: 'Event 3' },
  { id: 22, title: 'Ramayana Storytelling Performance', image: '/eve32.jpg', category: 'Event 3' },
  { id: 23, title: 'Ramayana Storytelling Performance', image: '/eve33.jpg', category: 'Event 3' },
  { id: 24, title: 'Ramayana Storytelling Performance', image: '/eve34.jpg', category: 'Event 3' },
  
  { id: 27, title: 'Sacred Fire Ritual', image: '/eve41.jpg', category: 'Event 4' },
  { id: 28, title: 'Grand Temple Procession', image: '/eve42.jpg', category: 'Event 4' },
  { id: 29, title: 'Spiritual Discourse on Upanishads', image: '/eve43.jpg', category: 'Event 4' },
  { id: 30, title: 'Traditional Folk Dance Festival', image: '/eve44.jpg', category: 'Event 4' },
  { id: 31, title: 'Ratha Yatra Celebration', image: '/eve45.jpg', category: 'Event 4' },
  { id: 32, title: 'Evening Bhajan Sandhya', image: '/eve46.jpg', category: 'Event 4' },
  { id: 33, title: 'Gita Recitation Ceremony', image: '/eve47.jpg', category: 'Event 4' },
  { id: 34, title: 'Ancient Temple Architecture Tour', image: '/eve48.jpeg', category: 'Event 4' },
  { id: 35, title: 'Pujan for Planetary Blessings', image: '/eve49.jpeg', category: 'Event 4' },
  { id: 36, title: 'Deepotsav: Festival of Lights', image: '/eve50.jpeg', category: 'Event 4' },
  { id: 37, title: 'Deepotsav: Festival of Lights', image: '/eve51.jpeg', category: 'Event 4' }

  

  ];


  // Article links for each event category
  const articleLinks = {
    'Event 1': [
    { title: "India's Vision: A Seminar on Global Positioning", url: "https://www.livehindustan.com/uttar-pradesh/prayagraj/story-india-s-vision-a-seminar-on-india-s-global-positioning-201729347840496.html" },
    { title: "Conch Dialogue Programme to Reassimilate Indianness", url: "https://livevns.news/uttar-pradesh/conch-dialogue-programme-to-reassimilate-indiannesphp/cid15563559.htm" },
    { title: "Indian Culture is the Culture of a Civilized Society", url: "https://royalbulletin.in/indian-culture-is-the-culture-of-a-civilized-society-prof-rishikant-pandey/241700" },
    { title: "Conch Dialogue Programme Details", url: "https://www.hindusthansamachar.in/Encyc/2024/10/19/Conch-Dialogue-Programme-to-Reassimilate-Indiannes.php" },
    { title: "Additional Article Link", url: "https://dainik.bhaskar.com/VS0zdjFDQNb" }
  ],
  'Event 2': [
    { title: "Indian Value-Based Systems Crucial for Safeguarding", url: "https://english.hindusthansamachar.in/Encyc/2024/11/30/Indian-Value-Based-Systems-Crucial-for-Safeguardin.php" },
    { title: "Additional Dainik Bhaskar Link", url: "https://dainik.bhaskar.com/6dgzviJPWOb" },
    { title: "Cultural Dialogue on Indian Identity", url: "https://www.livehindustan.com/uttar-pradesh/prayagraj/story-cultural-dialogue-on-indian-identity-highlights-hinduism-s-comprehensive-system-201732976567380.html" },
    { title: "Shankh Hosts Seminar on Cultural Transformation", url: "https://www.legalchariot.com/2024/11/shankh-hosts-seminar-on-cultural-transformation-the-question-of-bharatiya.html" },
    { title: "Indian Value-Based Systems VHP Perspective", url: "https://organiser.org/2024/12/01/267588/bharat/indian-value-based-systems-crucial-for-safeguarding-india-vhps-national-secretary-ambarish/" }
  ],
  'Event 3': [
    { title: "Social Harmony Discussion in Allahabad", url: "https://www.livehindustan.com/uttar-pradesh/prayagraj/story-social-harmony-discussion-in-allahabad-emphasizing-unity-and-community-efforts-201734967277073.html" },
    { title: "Programme on Social Harmony", url: "https://www.hindusthansamachar.in/Encyc/2024/12/23/Programme-on-Social-Harmony-Indian-Perspective.php" },
    { title: "Dialogue Program on Samajik Samrasta", url: "https://www.legalchariot.com/2024/12/dialogue-program-on-samajik-samrasta-indian-perspective-organized-by-shankh-23.html" },
    { title: "Mahakumbh 2025 - RSS Pracharak Anil's Vision", url: "https://www.republicbharat.com/india/rss-pracharak-anil-said-on-mahakumbh-2025-those-who-have-a-true-vision-of-india-should-come-to-mahakumbh" },
    { title: "True Sight of India at Mahakumbh", url: "https://navabharat.news/if-anyone-wants-to-see-the-true-sight-of-india-then-come-to-mahakumbh-anil/" },
    { title: "Glimpse of India at Mahakumbh", url: "https://www.ibc24.in/country/if-anyone-wants-to-have-a-true-glimpse-of-india-then-come-to-maha-kumbh-anil-kapoor-2861342.html" },
    { title: "Mahakumbh and India's True Picture", url: "https://www.latestly.com/agency-news/india-news-one-must-visit-maha-kumbh-to-see-true-picture-of-india-rss-functionary-6513454.html" },
    { title: "Rediscovering Harmony in India", url: "https://www.devdiscourse.com/article/headlines/3204784-rediscovering-harmony-a-call-for-unity-in-india" },
    { title: "Shankh Dialogue on Social Harmony", url: "https://panchjanya.com/2024/12/23/378069/bharat/uttar-pradesh/dialogue-programme-organised-by-shankh-on-social-harmony-indian-perspective/" },
    { title: "Maha Kumbh Perspectives", url: "https://theprint.in/india/one-must-visit-maha-kumbh-to-see-true-picture-of-india-rss-functionary/2416790/" },
    { title: "True Face of India at Mahakumbh", url: "https://hindi.theprint.in/india/if-anyone-wants-to-see-the-true-face-of-india-he-should-come-to-maha-kumbh-anil/767064/?amp=" },
    { title: "Concept of Harmony", url: "https://organiser.org/2024/12/24/270553/bharat/the-concept-of-harmony-must-begin-within-the-family-says-kshetriya-pracharak-of-eastern-uttar-pradesh-anil-ji/" }
  ],
  'Event 4': [
    { title: "JSAI Deepak Kulture Kumbh Bharat Culture", url: "https://www.legalchariot.com/2025/02/jsai-deepak-kulture-kumbh-bharat-culture-constitution-shakti.html" },
    { title: "Saina Nehwal Sanskriti Kumbh 2025", url: "https://panchjanya.com/2025/02/05/387906/bharat/uttar-pradesh/saina-nehwal-sanskriti-kumbh-2025-prayagraj/" },
    { title: "Kultur Kumbh 2025", url: "https://organiser.org/2025/02/05/276806/bharat/kulturekumbh-2025-a-grand-confluence-of-heritage-spirituality-and-intellectual-discourse/" },
    { title: "LinkedIn Post - Shri Sanskriti Rashtra", url: "https://www.linkedin.com/posts/legalchariot_shri-sanskriti-rashtra-activity-7292958121067503619-4Gej?utm_source=social_share_send&utm_medium=android_app&utm_campaign=copy_link" }
  ]
  };

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeSection, setActiveSection] = useState('Images');

  // Get unique categories
  const categories = ['All', ...new Set(events.map(event => event.category))];

  // Filter events based on selected category
  const filteredEvents = selectedCategory === 'All' 
    ? events 
    : events.filter(event => event.category === selectedCategory);

  // Get articles for the selected category
  const getArticlesForCategory = () => {
    if (selectedCategory === 'All') return [];
    return articleLinks[selectedCategory] || [];
  };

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
           SHANKH Gallery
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

         {/* Section Toggle */}
         <div className="flex justify-center mb-8">
           <div className="bg-gray-800 rounded-full p-1 flex">
             <button
               onClick={() => setActiveSection('Images')}
               className={`
                 px-4 py-2 rounded-full transition-all duration-300
                 ${activeSection === 'Images' 
                   ? 'bg-orange-500 text-gray-900' 
                   : 'text-orange-300 hover:bg-gray-700'}
               `}
             >
               Images
             </button>
             <button
               onClick={() => setActiveSection('Articles')}
               className={`
                 px-4 py-2 rounded-full transition-all duration-300
                 ${activeSection === 'Articles' 
                   ? 'bg-orange-500 text-gray-900' 
                   : 'text-orange-300 hover:bg-gray-700'}
               `}
             >
               Articles
             </button>
           </div>
         </div>
 
         {/* Conditional Rendering of Images or Articles */}
         {activeSection === 'Images' ? (
           <>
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
           </>
         ) : (
           // Articles Section
           <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
           >
             {getArticlesForCategory().length > 0 ? (
               getArticlesForCategory().map((article, index) => (
                 <motion.div
                   key={index}
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: index * 0.1 }}
                   className="bg-gray-800 rounded-xl p-6 shadow-lg hover:bg-gray-700 transition-colors"
                 >
                   <div className="flex items-center mb-4">
                     <NewspaperIcon className="text-orange-500 mr-3" size={24} />
                     <h3 className="text-lg font-semibold text-orange-300 truncate">
                       {article.title}
                     </h3>
                   </div>
                   <a 
                     href={article.url} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="text-blue-400 hover:text-blue-300 transition-colors"
                   >
                     Read Article
                   </a>
                 </motion.div>
               ))
             ) : (
               <motion.div
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="col-span-full flex flex-col items-center justify-center text-orange-300 mt-12"
               >
                 <NewspaperIcon size={64} className="mb-4 text-gray-600" />
                 <p className="text-2xl">No articles found for this category</p>
               </motion.div>
             )}
           </motion.div>
         )}
       </div>
     </div>
     <Footer/>
   </div>
  );
};

export default GalleryPage;