import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, CheckCircle, AlertTriangle, Sparkles, Heart, Shield, Settings, Check, Quote, Star, Sun, Smile, Moon, ArrowRight, MapPin
} from 'lucide-react';

// Advanced Spring Animation Configs - Made snappier per user request
const springTransition = { type: "spring", stiffness: 450, damping: 15 };
const fastSpring = { type: "spring", stiffness: 500, damping: 25 };

const pageTransition = {
  hidden: { opacity: 0, y: 15, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: "easeOut" } },
  exit: { opacity: 0, y: -15, filter: "blur(8px)", transition: { duration: 0.3, ease: "easeIn" } }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
};

// Slide from the right for "Designed for Everyone" points
const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 150, damping: 18 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const listStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const floatingFast = {
  animate: {
    y: [0, -25, 0],
    rotate: [0, 8, -8, 0],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" }
  }
};

const floatingSlow = {
  animate: {
    y: [0, 20, 0],
    rotate: [0, -12, 12, 0],
    transition: { duration: 8, repeat: Infinity, ease: "easeInOut" }
  }
};

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('about'); // 'about' or 'daycares'
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [savedScroll, setSavedScroll] = useState(0);

  // Apply dark mode correctly to the html root so backgrounds sync
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#111827'; // gray-900 backup
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#F9FAFB'; // F9FAFB backup
    }
  }, [darkMode]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentPage === 'about') {
        window.scrollTo({ top: savedScroll, behavior: 'instant' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 350); // Matches AnimatePresence exit duration
    
    return () => clearTimeout(timer);
  }, [currentPage, savedScroll]);

  const navigate = (page, category = 'All') => {
    if (currentPage === 'about' && page === 'daycares') {
      setSavedScroll(window.scrollY);
    }
    setCurrentPage(page);
    setCategoryFilter(category);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] dark:bg-gray-900 text-[#2D3748] dark:text-gray-100 font-['Poppins',_sans-serif] overflow-x-hidden selection:bg-[#6C8EE6]/20 transition-colors duration-500">
      
      {/* Navbar - Kept Identical in Colors & Style */}
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={fastSpring}
        className="sticky top-0 z-50 w-full bg-[#F9FAFB]/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50 transition-colors duration-500"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 cursor-pointer relative z-10"
            onClick={() => navigate('about')}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#6C8EE6] to-[#7ED1C6] shadow-lg shadow-[#6C8EE6]/20">
               <Smile className="text-white w-6 h-6" />
            </div>
            <span className="font-bold text-xl sm:text-2xl tracking-tight text-[#2D3748] dark:text-white">DayCare Hub</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8 font-medium">
            <button onClick={() => navigate('about')} className={`${currentPage === 'about' ? 'text-[#6C8EE6]' : 'text-[#718096] dark:text-gray-400 hover:text-[#6C8EE6] dark:hover:text-[#6C8EE6]'} transition-colors`}>About Us</button>
            <button onClick={() => navigate('daycares')} className={`${currentPage === 'daycares' ? 'text-[#6C8EE6]' : 'text-[#718096] dark:text-gray-400 hover:text-[#6C8EE6] dark:hover:text-[#6C8EE6]'} transition-colors`}>Explore Daycares</button>
            <button className="text-[#718096] dark:text-gray-400 hover:text-[#6C8EE6] transition-colors">Dashboard</button>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 relative z-10">
            <motion.button 
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setDarkMode(!darkMode)} 
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-600" />}
            </motion.button>
            <Globe className="hidden sm:block w-5 h-5 text-[#718096] dark:text-gray-400 hover:text-[#6C8EE6] transition-colors cursor-pointer" />
            <button className="hidden sm:block text-[#2D3748] dark:text-gray-300 font-semibold hover:text-[#6C8EE6] transition-colors">
              Login
            </button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#6C8EE6] to-[#7ED1C6] text-white font-semibold shadow-lg hover:shadow-xl hover:shadow-[#6C8EE6]/30 transition-all text-sm sm:text-base"
            >
              Sign Up
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Page Content with advanced AnimatePresence transition */}
      <AnimatePresence mode="wait">
        {currentPage === 'about' ? (
          <motion.main 
            key="about"
            variants={pageTransition}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Hero Section */}
            <motion.section 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={staggerContainer}
              className="relative pt-20 sm:pt-32 pb-20 sm:pb-32 px-4 sm:px-6 overflow-hidden flex flex-col items-center text-center"
            >
              <motion.div variants={floatingFast} animate="animate" className="absolute top-20 left-[5%] md:left-[15%] text-[#F5C6A5] opacity-50 z-0">
                <Sun size={64} />
              </motion.div>
              <motion.div variants={floatingSlow} animate="animate" className="absolute bottom-20 right-[5%] md:right-[15%] text-[#7ED1C6] opacity-40 z-0">
                <Star size={48} />
              </motion.div>
              <motion.div variants={floatingFast} animate="animate" className="absolute top-40 right-[15%] md:right-[25%] opacity-30 z-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#F5C6A5] to-transparent blur-xl"></div>
              </motion.div>
              <div className="absolute top-10 right-[35%] w-64 h-64 bg-[#7ED1C6]/10 dark:bg-[#7ED1C6]/5 rounded-full blur-[100px] pointer-events-none"></div>
              <div className="absolute bottom-0 left-[20%] w-72 h-72 bg-[#6C8EE6]/10 dark:bg-[#6C8EE6]/5 rounded-full blur-[100px] pointer-events-none"></div>

              <div className="relative z-10 max-w-4xl mx-auto">
                <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#EBF0FA] dark:bg-[#EBF0FA]/10 text-[#6C8EE6] font-semibold text-xs sm:text-sm mb-8 ring-1 ring-[#6C8EE6]/20">
                  <Star className="w-4 h-4 fill-current" />
                  Platform Benefits
                </motion.div>
                <motion.h1 
                  variants={fadeInUp} 
                  className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#6C8EE6] to-[#F5C6A5] mb-6 leading-tight pb-2"
                >
                  Creating Value for Everyone
                </motion.h1>
                <motion.p variants={fadeInUp} className="text-lg sm:text-xl md:text-2xl text-[#718096] dark:text-gray-400 max-w-2xl mx-auto font-medium px-4">
                  Benefits for everyone in the childcare ecosystem. A beautifully simple way to find your child's next step.
                </motion.p>
              </div>
            </motion.section>

            {/* Story & Mission Section */}
            <motion.section 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-50px" }} 
              variants={staggerContainer}
              className="px-4 sm:px-6 pb-24 relative z-10 overflow-hidden"
            >
              <motion.div variants={floatingSlow} animate="animate" className="absolute top-40 right-[2%] md:right-[5%] text-[#F5C6A5] opacity-30 z-0 pointer-events-none">
                <Star size={56} />
              </motion.div>
              <motion.div variants={floatingFast} animate="animate" className="absolute bottom-20 left-[2%] md:left-[5%] text-[#7ED1C6] opacity-30 z-0 pointer-events-none">
                <Sun size={48} />
              </motion.div>
              <div className="max-w-7xl mx-auto">
                <motion.div variants={fadeInUp} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 md:p-16 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-none relative overflow-hidden transition-colors border border-white dark:border-gray-700">
                  <div className="absolute -top-32 -left-32 w-64 h-64 bg-[#EBF0FA] dark:bg-[#6C8EE6]/10 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
                  <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-[#FDF2EA] dark:bg-[#F5C6A5]/10 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
                  
                  <div className="relative z-10">
                    
                    {/* Story Layout - 2 Columns */}
                    <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center mb-16 px-4 py-4">
                      <div className="text-left">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-[#2D3748] dark:text-white mb-6 md:mb-8 tracking-tight">Our Story</h2>
                        <div className="space-y-4 sm:space-y-6 text-lg text-[#718096] dark:text-gray-300 leading-relaxed font-medium">
                          <p>
                            We know firsthand that finding the right daycare can be one of the most stressful experiences for parents. The endless searching, scheduling tours, and relying on scattered reviews make it harder than it should be.
                          </p>
                          <p>
                            That's why we built DayCare Hub—to bring trust, transparency, and ease to the childcare search. We believe every family deserves finding a safe, loving environment without the overwhelming stress, helping children thrive and parents breathe easier.
                          </p>
                        </div>
                      </div>
                      <motion.div whileHover={{ scale: 1.03, y: -5 }} transition={springTransition} className="relative h-[300px] sm:h-[400px] w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-[#6C8EE6]/20 group cursor-pointer">
                         <div className="absolute inset-0 bg-gradient-to-t from-[#6C8EE6]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none"></div>
                         <img src="/main our story.jpg.jpg" alt="Daycare Environment" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      </motion.div>
                    </div>

                    {/* Mission Cards with Fast Hovers */}
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-left relative">
                      {[
                        { 
                          icon: CheckCircle, 
                          color: "text-[#6C8EE6]", 
                          bg: "bg-[#EBF0FA] dark:bg-[#EBF0FA]/5", 
                          shadowHover: "hover:shadow-[#6C8EE6]/30",
                          title: "Our Mission", 
                          desc: "To simplify the childcare search process and connect families with the most trusted, verified providers. We strive to create a world where every child has access to early education that fosters growth, curiosity, and confidence."
                        },
                        { 
                          icon: AlertTriangle, 
                          color: "text-[#F5C6A5]", 
                          bg: "bg-[#FDF2EA] dark:bg-[#FDF2EA]/5", 
                          shadowHover: "hover:shadow-[#F5C6A5]/30",
                          title: "Why We Exist", 
                          desc: "Because parents struggling with overwhelming daycare searches deserve a transparent, trustworthy solution. We bridge the gap between quality childcare facilities and parents seeking true peace of mind and safety."
                        },
                        { 
                          icon: Sparkles, 
                          color: "text-[#7ED1C6]", 
                          bg: "bg-[#E5F6F4] dark:bg-[#E5F6F4]/5", 
                          shadowHover: "hover:shadow-[#7ED1C6]/30",
                          title: "Helping Parents", 
                          desc: "Guiding families to find safe, nurturing environments where they can build strong, trusting relationships. We provide modern digital tools to make informed, stress-free decisions for your child's future."
                        }
                      ].map((card, i) => (
                        <motion.div 
                          key={i}
                          whileHover={{ scale: 1.08, y: -15 }} 
                          transition={{ type: "spring", stiffness: 900, damping: 20 }} 
                          className={`${card.bg} p-8 rounded-[2rem] shadow-sm hover:shadow-2xl hover:border-[#6C8EE6]/40 ${card.shadowHover} transition-all duration-75 cursor-pointer border border-white/20 dark:border-gray-700 relative overflow-hidden group`}
                        >
                          <div className={`absolute top-0 right-0 w-32 h-32 bg-white/40 dark:bg-white/5 rounded-bl-[100px] -mr-10 -mt-10 transition-transform duration-300 group-hover:scale-125`}></div>
                          <div className="w-14 h-14 rounded-2xl bg-white dark:bg-gray-800 shadow-md flex items-center justify-center mb-8 relative z-10 group-hover:scale-110 transition-transform duration-300">
                            <card.icon className={`${card.color} w-7 h-7`} />
                          </div>
                          <h3 className="text-2xl font-bold text-[#2D3748] dark:text-white mb-4 relative z-10">{card.title}</h3>
                          <p className="text-[#718096] dark:text-gray-400 text-base leading-relaxed relative z-10">{card.desc}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.section>

            {/* Benefits Section */}
            <motion.section 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: false, margin: "-100px" }} 
              variants={staggerContainer}
              className="px-4 sm:px-6 py-24 bg-white dark:bg-gray-900 transition-colors border-y border-gray-100 dark:border-gray-800 relative overflow-hidden"
            >
              <motion.div variants={floatingFast} animate="animate" className="absolute top-1/3 left-[2%] md:left-[4%] text-[#6C8EE6] opacity-20 z-0 pointer-events-none">
                <Sparkles size={64} />
              </motion.div>
              <motion.div variants={floatingSlow} animate="animate" className="absolute bottom-1/4 right-[2%] md:right-[4%] text-[#F5C6A5] opacity-20 z-0 pointer-events-none">
                <Star size={40} />
              </motion.div>
              <div className="max-w-7xl mx-auto">
                <motion.div variants={fadeInUp} className="text-center mb-20">
                  <h2 className="text-4xl sm:text-5xl font-extrabold text-[#2D3748] dark:text-white tracking-tight">Designed for Everyone</h2>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {[
                    {
                      title: "For Parents",
                      icon: Heart,
                      gradient: "from-[#6C8EE6] to-[#A5C0F5]",
                      shadowHover: "hover:shadow-[#6C8EE6]/20",
                      bgCard: "bg-[#EBF0FA] dark:bg-[#EBF0FA]/10",
                      iconColor: "text-[#6C8EE6]",
                      points: ["Find verified nearby facilities", "Transparent real-parent reviews", "Direct messaging & secure tours", "Stress-free enrollment tracking"]
                    },
                    {
                      title: "For Daycare Providers",
                      icon: Shield,
                      gradient: "from-[#7ED1C6] to-[#B3E5DE]",
                      shadowHover: "hover:shadow-[#7ED1C6]/20",
                      bgCard: "bg-[#E5F6F4] dark:bg-[#E5F6F4]/10",
                      iconColor: "text-[#7ED1C6]",
                      points: ["Streamlined admissions portal", "Easy parent communication", "Boost local online visibility", "Digital schedule management"]
                    },
                    {
                      title: "For Platform Management",
                      icon: Settings,
                      gradient: "from-[#F5C6A5] to-[#FADDC8]",
                      shadowHover: "hover:shadow-[#F5C6A5]/20",
                      bgCard: "bg-[#FDF2EA] dark:bg-[#FDF2EA]/10",
                      iconColor: "text-[#F5C6A5]",
                      points: ["Comprehensive analytics dashboard", "Provider verification workflows", "Quality assurance automation", "Scalable data insights tools"]
                    }
                  ].map((benefit, i) => (
                    <motion.div key={i} variants={fadeInUp} whileHover={{ y: -8 }} transition={springTransition} className={`${benefit.bgCard} p-10 rounded-[3rem] relative overflow-hidden transition-all duration-300 border border-transparent dark:border-gray-800 hover:shadow-2xl ${benefit.shadowHover} group`}>
                      <div className={`w-24 h-24 mx-auto rounded-[2rem] bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-10 shadow-xl relative z-10 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                        <benefit.icon className="text-white w-12 h-12" />
                      </div>
                      <h3 className="text-3xl font-bold text-center text-[#2D3748] dark:text-white mb-10 relative z-10">{benefit.title}</h3>
                      <motion.ul variants={listStagger} initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-50px" }} className="space-y-5 relative z-10">
                        {benefit.points.map((point, idx) => (
                          <motion.li variants={slideInRight} key={idx} className="flex items-start gap-4 p-3 rounded-2xl hover:bg-white/50 dark:hover:bg-black/20 transition-colors">
                            <div className="mt-1 bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-sm flex-shrink-0">
                              <Check className={`w-4 h-4 ${benefit.iconColor}`} />
                            </div>
                            <span className="text-[#718096] dark:text-gray-300 font-medium text-lg leading-snug">{point}</span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>

            {/* Program Highlights */}
            <motion.section 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-50px" }} 
              variants={staggerContainer}
              className="px-4 sm:px-6 py-24"
            >
              <div className="max-w-7xl mx-auto">
                <motion.div variants={fadeInUp} className="text-center mb-20">
                  <h2 className="text-4xl sm:text-5xl font-extrabold text-[#2D3748] dark:text-white">Program Highlights</h2>
                  <p className="text-[#718096] dark:text-gray-400 mt-6 text-xl px-4 max-w-3xl mx-auto">Discover tailored environments designed for every critical stage of early childhood development.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {[
                    { 
                      title: "Infant Care", 
                      category: "Infant Care",
                      desc: "A nurturing, safe, and sensory-rich environment ensuring your baby’s comfort and early cognitive development. We prioritize 1-on-1 care routines ensuring deep emotional bonding.", 
                      img: "/infantcare.jpg.jpg" // Local user provided image
                    },
                    { 
                      title: "Toddler Playgroups", 
                      category: "Toddlers",
                      desc: "Interactive learning through imaginative play, music, and guided social activities. We aim to build core motor skills and early friendship blocks in a heavily monitored setting.", 
                      img: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800" // Toddlers in daycare center
                    },
                    { 
                      title: "Preschool Prep", 
                      category: "Preschool",
                      desc: "Structured early education preparing your child for kindergarten success. Introduces critical literacy, basic math fundamentals, and expressive arts.", 
                      img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800" // Kids doing art
                    }
                  ].map((prog, i) => (
                    <motion.div 
                      key={i} 
                      onClick={() => navigate('daycares', prog.category)}
                      variants={fadeInUp} 
                      whileHover={{ scale: 1.08, y: -15 }} 
                      transition={{ type: "spring", stiffness: 900, damping: 20 }}
                      className="bg-white dark:bg-gray-800 rounded-[2.5rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-none group h-full border border-gray-100 dark:border-gray-700 hover:shadow-2xl hover:border-[#6C8EE6]/40 transition-all duration-75 cursor-pointer flex flex-col"
                    >
                      <div className="h-64 overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-300 z-10"></div>
                        <img src={prog.img} alt={prog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <motion.div 
                          className="absolute bottom-4 right-4 z-20 bg-white/20 backdrop-blur-md p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <ArrowRight className="w-5 h-5 text-white" />
                        </motion.div>
                      </div>
                      <div className="p-8 flex-1 flex flex-col">
                        <h3 className="text-2xl font-bold text-[#2D3748] dark:text-white mb-4 flex items-center justify-between">
                          {prog.title}
                          <CheckCircle className="w-6 h-6 text-[#6C8EE6] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </h3>
                        <p className="text-[#718096] dark:text-gray-400 text-lg leading-relaxed flex-1">{prog.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>

            {/* Testimonials */}
            <motion.section 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-50px" }} 
              variants={staggerContainer}
              className="px-4 sm:px-6 py-24 bg-[#EBF0FA]/50 dark:bg-gray-800/50 transition-colors border-y border-gray-100 dark:border-gray-800 relative overflow-hidden"
            >
              <motion.div variants={floatingSlow} animate="animate" className="absolute top-20 left-[2%] md:left-[5%] text-[#7ED1C6] opacity-30 z-0 pointer-events-none">
                <Sun size={50} />
              </motion.div>
              <motion.div variants={floatingFast} animate="animate" className="absolute bottom-10 right-[3%] md:right-[8%] text-[#6C8EE6] opacity-20 z-0 pointer-events-none">
                <Star size={36} />
              </motion.div>
              <div className="max-w-5xl mx-auto">
                <motion.div variants={fadeInUp} className="text-center mb-20">
                  <h2 className="text-4xl sm:text-5xl font-extrabold text-[#2D3748] dark:text-white">What Parents Say</h2>
                </motion.div>
                <div className="grid md:grid-cols-2 gap-10">
                  <motion.div variants={fadeInUp} whileHover={{ scale: 1.02 }} transition={springTransition} className="bg-white dark:bg-gray-900 p-10 rounded-[2.5rem] shadow-lg relative border border-gray-100 dark:border-gray-800">
                    <Quote className="absolute top-10 right-10 text-[#EBF0FA] dark:text-gray-800 w-16 h-16 transition-colors" />
                    <div className="flex gap-1 mb-8 text-[#F5C6A5]">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                    </div>
                    <p className="text-[#2D3748] dark:text-gray-300 text-lg sm:text-xl font-medium leading-relaxed mb-10 italic relative z-10">
                      "Finding this platform changed our lives. The transparency and ease of connecting with a verified provider gave us immense peace of mind. We couldn't be happier with our child's care settings!"
                    </p>
                    <div className="flex items-center gap-5">
                      <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop" alt="Sarah Jenkins" className="w-16 h-16 rounded-full object-cover shadow-md border-2 border-white dark:border-gray-700" />
                      <div>
                        <h4 className="font-bold text-lg text-[#2D3748] dark:text-white">Sarah Jenkins</h4>
                        <span className="text-[#718096] dark:text-gray-400">Mother of two</span>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div variants={fadeInUp} whileHover={{ scale: 1.02 }} transition={springTransition} className="bg-white dark:bg-gray-900 p-10 rounded-[2.5rem] shadow-lg relative border border-gray-100 dark:border-gray-800">
                    <Quote className="absolute top-10 right-10 text-[#EBF0FA] dark:text-gray-800 w-16 h-16 transition-colors" />
                    <div className="flex gap-1 mb-8 text-[#F5C6A5]">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                    </div>
                    <p className="text-[#2D3748] dark:text-gray-300 text-lg sm:text-xl font-medium leading-relaxed mb-10 italic relative z-10">
                      "Finally, a platform that puts children's safety and parents' trust above everything else. Highly recommend it to any new parents navigating the confusing daycare search."
                    </p>
                    <div className="flex items-center gap-5">
                      <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop" alt="David Miller" className="w-16 h-16 rounded-full object-cover shadow-md border-2 border-white dark:border-gray-700" />
                      <div>
                        <h4 className="font-bold text-lg text-[#2D3748] dark:text-white">David Miller</h4>
                        <span className="text-[#718096] dark:text-gray-400">Father of toddler</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.section>

            {/* Team Section */}
            <motion.section 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-50px" }} 
              variants={staggerContainer}
              className="px-4 sm:px-6 py-24 sm:py-32"
            >
              <div className="max-w-6xl mx-auto text-center">
                <motion.div variants={fadeInUp} className="mb-20">
                  <h2 className="text-4xl sm:text-5xl font-extrabold text-[#2D3748] dark:text-white">Meet the Team</h2>
                  <p className="text-[#718096] dark:text-gray-400 mt-6 text-xl px-4">Dedicated professionals committed to childcare excellence.</p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-12 md:gap-20">
                  {[
                    { role: "Founder & CEO", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80" },
                    { role: "Head of Operations", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80" },
                    { role: "Child Safety Lead", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80" }
                  ].map((member, i) => (
                    <motion.div key={i} variants={fadeInUp} className="group">
                      <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-[2rem] mx-auto mb-8 shadow-2xl p-2 bg-gradient-to-br from-[#6C8EE6] to-[#7ED1C6] overflow-hidden transform-gpu transition-transform duration-300 group-hover:-translate-y-4">
                         <div className="w-full h-full rounded-[1.6rem] overflow-hidden bg-white relative">
                            <img src={member.img} alt={member.role} className="w-full h-full object-cover group-hover:scale-110 group-hover:blur-sm transition-all duration-300" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity duration-300">
                               <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/20 rounded-full hover:bg-[#6C8EE6] text-white hover:scale-110 transition-all backdrop-blur-md">
                                 {/* LinkedIn */}
                                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                               </a>
                               <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/20 rounded-full hover:bg-blue-400 text-white hover:scale-110 transition-all backdrop-blur-md">
                                 {/* Twitter */}
                                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                               </a>
                               <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/20 rounded-full hover:bg-blue-600 text-white hover:scale-110 transition-all backdrop-blur-md">
                                 {/* Facebook */}
                                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                               </a>
                            </div>
                         </div>
                      </div>
                      <h3 className="text-2xl font-bold text-[#2D3748] dark:text-white tracking-tight">{member.role}</h3>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>

            {/* Bottom CTA / Explore */}
            <motion.section 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeInUp}
              className="px-4 py-20 sm:py-32 text-center bg-gradient-to-b from-transparent to-[#EBF0FA]/30 dark:to-gray-800/30 border-t border-gray-200 dark:border-gray-800 relative overflow-hidden"
            >
              <motion.div variants={floatingFast} animate="animate" className="absolute top-10 left-[8%] md:left-[20%] text-[#7ED1C6] opacity-30 z-0 pointer-events-none">
                <Sparkles size={50} />
              </motion.div>
              <motion.div variants={floatingSlow} animate="animate" className="absolute bottom-10 right-[5%] md:right-[20%] text-[#F5C6A5] opacity-30 z-0 pointer-events-none">
                <Star size={40} />
              </motion.div>

              <div className="max-w-3xl mx-auto relative relative z-10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#6C8EE6]/10 dark:bg-[#6C8EE6]/5 rounded-full blur-[120px] pointer-events-none"></div>
                <h2 className="text-4xl sm:text-5xl font-extrabold text-[#2D3748] dark:text-white mb-10 relative z-10">Ready to find the perfect daycare?</h2>
                <motion.button 
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  transition={springTransition}
                  onClick={() => navigate('daycares')} 
                  className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-[#6C8EE6] to-[#7ED1C6] text-white text-xl font-bold shadow-2xl hover:shadow-[#6C8EE6]/40 transition-shadow relative z-10"
                >
                  Explore Daycares Now <ArrowRight className="w-6 h-6" />
                </motion.button>
              </div>
            </motion.section>
          </motion.main>
        ) : (
          <motion.main 
            key="daycares"
            variants={pageTransition}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="pt-10 pb-32"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 relative">
              <motion.div variants={floatingFast} animate="animate" className="absolute top-10 right-[5%] md:right-[15%] text-[#F5C6A5] opacity-30 z-0 pointer-events-none">
                <Sun size={60} />
              </motion.div>
              <motion.div variants={floatingSlow} animate="animate" className="absolute top-1/2 left-[2%] md:left-[5%] text-[#7ED1C6] opacity-30 z-0 pointer-events-none">
                <Star size={48} />
              </motion.div>

              <motion.button 
                whileHover={{ x: -5 }}
                onClick={() => navigate('about')}
                className="flex items-center gap-2 text-[#718096] dark:text-gray-400 hover:text-[#6C8EE6] font-bold mb-10 transition-colors relative z-10"
              >
                <ArrowRight className="w-5 h-5 rotate-180" /> Back to Home
              </motion.button>

              <div className="mb-16">
                <h1 className="text-5xl md:text-6xl font-extrabold text-[#2D3748] dark:text-white mb-6">
                  {categoryFilter === 'All' ? 'Explore Daycares' : `${categoryFilter === 'Toddlers' ? 'Toddler' : categoryFilter} Based Daycares`}
                </h1>
                <p className="text-xl text-[#718096] dark:text-gray-400 max-w-2xl">
                  {categoryFilter === 'All' 
                    ? 'Discover top-rated, verified early learning centers in your area. We ensure high quality, safety, and care for your little ones.'
                    : `Explore premium, verified centers specializing in ${categoryFilter.toLowerCase()} programs, ensuring safety and dedicated care.`
                  }
                </p>
              </div>

              {/* Daycare Directory Grid */}
              <motion.div 
                key={categoryFilter}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
              >
                {[
                  { name: "Sunshine Early Learning", rating: "4.9", location: "Downtown District", tags: ["Infant Care", "Preschool"], img: "/sunshine Early learning.jpg.jpg" },
                  { name: "Little Explorers Academy", rating: "4.8", location: "Westside Suburbs", tags: ["Toddlers", "Outdoor Play"], img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800" },
                  { name: "Bright Beginnings Nursery", rating: "5.0", location: "North Hills", tags: ["Infant Care", "Organic Meals"], img: "/Bright beginnings Nursery.jpg.jpg" },
                  { name: "Tiny Tots Discovery", rating: "4.7", location: "East Village", tags: ["Preschool", "Art focused"], img: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800" },
                  { name: "Safe Haven Childcare", rating: "4.9", location: "Central Park", tags: ["Extended Hours", "Pre-K", "Preschool"], img: "/safe haven childcare.jpg.jpg" },
                  { name: "Creative Kids Care", rating: "4.6", location: "South Lake", tags: ["Toddlers", "Music"], img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800" }
                ].filter(center => categoryFilter === 'All' || center.tags.includes(categoryFilter)).map((center, i) => (
                  <motion.div 
                    key={i} 
                    variants={fadeInUp} 
                    whileHover={{ y: -10 }} 
                    transition={springTransition}
                    className="bg-white dark:bg-gray-800 rounded-[2rem] overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all group flex flex-col cursor-pointer"
                  >
                    <div className="h-56 relative overflow-hidden">
                      <img src={center.img} alt={center.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 font-bold text-[#2D3748] dark:text-white shadow-md">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> {center.rating}
                      </div>
                    </div>
                    <div className="p-8 flex-1 flex flex-col">
                      <h3 className="text-2xl font-bold text-[#2D3748] dark:text-white mb-3">{center.name}</h3>
                      <div className="flex items-center gap-2 text-[#718096] dark:text-gray-400 font-medium mb-6">
                        <MapPin className="w-5 h-5 text-[#7ED1C6]" /> {center.location}
                      </div>
                      <div className="flex flex-wrap gap-2 mb-8">
                        {center.tags.map((tag, idx) => (
                          <span key={idx} className="px-3 py-1 bg-[#EBF0FA] dark:bg-[#EBF0FA]/10 text-[#6C8EE6] rounded-full text-sm font-bold">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="mt-auto">
                        <button className="w-full py-4 rounded-xl bg-gray-50 dark:bg-gray-700 text-[#2D3748] dark:text-white font-bold group-hover:bg-[#6C8EE6] group-hover:text-white transition-colors">
                          View Details
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Footer minimal */}
      <footer className="py-8 text-center bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-900 transition-colors relative z-10">
        <p className="text-[#718096] dark:text-gray-500 text-sm font-medium">&copy; {new Date().getFullYear()} DayCare Hub. All rights reserved.</p>
      </footer>
    </div>
  );
}
