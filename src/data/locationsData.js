import {
  MapPin, ArrowRight, X, Star, Heart,
  Briefcase, Users, Sun, Gem, Home,
  FileText, Calendar, Shield, Compass, Sparkles
} from 'lucide-react';

import imgTunapuna from '../assets/locations/Tunapuna–Piarco_compressed.webp';
import imgSanJuan from '../assets/locations/San Juan–Laventille_compressed.webp';
import imgDiegoMartin from '../assets/locations/Diego Martin_compressed.webp';
import imgCouva from '../assets/locations/Couva–Tabaquite–Talparo_compressed.webp';
import imgPenal from '../assets/locations/Penal–Debe_compressed.webp';
import imgPrincesTown from '../assets/locations/Princes Town_compressed.webp';
import imgSangreGrande from '../assets/locations/Sangre Grande_compressed.webp';
import imgSiparia from '../assets/locations/Siparia_compressed.webp';
import imgMayaro from '../assets/locations/Mayaro–Rio Claro_compressed.webp';
import imgPortOfSpain from '../assets/locations/Port of Spain_compressed.webp';
import imgChaguanas from '../assets/locations/Chaguanas_compressed.webp';
import imgSanFernando from '../assets/locations/San Fernando_compressed.webp';
import imgArima from '../assets/locations/Arima_compressed.webp';
import imgPointFortin from '../assets/locations/Point Fortin_compressed.webp';

export const servicesList = [
  { id: "kundli-reading", icon: Star, name: "Kundli Reading", desc: "Detailed birth chart analysis for life path clarity.", image: "/images/kundali.webp" },
  { id: "love-relationship", icon: Heart, name: "Love & Relationship Guidance", desc: "Compatibility checking and relationship timing.", image: "/images/love.webp" },
  { id: "career-business", icon: Briefcase, name: "Career & Business Astrology", desc: "Favorable periods for wealth and career moves.", image: "/images/business.webp" },
  { id: "marriage-matching", icon: Users, name: "Marriage Matching", desc: "Traditional Kundli matching for successful unions.", image: "/images/marraige.webp" },
  { id: "horoscope-analysis", icon: Sun, name: "Horoscope Analysis", desc: "Deep dive into planetary placements and influences.", image: "/images/horoscope.webp" },
  { id: "gemstone-recommendation", icon: Gem, name: "Gemstone Recommendations", desc: "Lucky stones to enhance planetary strengths.", image: "/images/gemstone.webp" },
  { id: "vastu-consultation", icon: Home, name: "Vastu Consultation", desc: "Align your home or office with cosmic energies.", image: "/images/vastu.webp" },
  { id: "numerology", icon: FileText, name: "Personalized Reports", desc: "Comprehensive life, yearly, and career reports.", image: "/images/numerology.webp" },
  { id: "spiritual-guidance", icon: Calendar, name: "Daily/Weekly Predictions", desc: "Short-term forecasts to plan your days ahead.", image: "/images/spirutual.webp" },
  { id: "dosha-remedies", icon: Shield, name: "Dosha & Remedy Consultation", desc: "Identify and resolve karmic doshas.", image: "/images/dosha.webp" },
  { id: "bring-ex-love-back", icon: Heart, name: "Bring Ex Love Back", desc: "Astrological and spiritual solutions to reunite with your lost love.", image: "/images/ex love back.webp" },
  { id: "evil-spirit-removal", icon: Shield, name: "Evil Spirit Removal", desc: "Powerful spiritual cleansing to remove dark entities and evil spirits.", image: "/images/evil sprit.webp" },
  { id: "black-magic-removal", icon: Shield, name: "Black Magic Removal", desc: "Expert spiritual cleansing to break hexes, curses, and dark magic.", image: "/images/black magic removal.webp" },
  { id: "voodoo-removal-expert", icon: Shield, name: "Voodoo Removal Expert", desc: "Specialized removal of voodoo curses and dark rituals affecting your life.", image: "/images/voodoo.webp" },
  { id: "lucky-lotto", icon: Gem, name: "Lucky Lotto", desc: "Enhance your financial luck and attract prosperity.", image: "/images/lucky lotto.webp" },
  { id: "marital-status", icon: Users, name: "Marital Status", desc: "Expert guidance for marital problems, divorce, or delays in marriage.", image: "/images/marital status.webp" }
];

export const cityData = {
  "Tunapuna–Piarco": { 
    type: "Region", towns: "Tunapuna, Piarco, Arouca, Trincity, Tacarigua, St. Augustine", image: imgTunapuna,
    intro: "Receive trusted astrology guidance and personalized spiritual advice serving clients across Tunapuna, Piarco, and Trincity.",
    testimonials: [
      { name: "David K.", rating: 5, text: "The insights provided were extremely accurate for my career in Tunapuna.", date: "March 12, 2026", type: "Career Astrology", image: "https://i.pravatar.cc/150?img=1" },
      { name: "Anita R.", rating: 5, text: "The gemstone recommendation worked wonders for my peace of mind.", date: "February 28, 2026", type: "Gemstone Consultation", image: "https://i.pravatar.cc/150?img=2" }
    ],
    faqs: [
      { q: "Do you offer online consultations in Tunapuna?", a: "Yes, we offer fully online and phone consultations for all residents of the Tunapuna–Piarco region." },
      { q: "How quickly can I get an appointment?", a: "Appointments are typically available within 24-48 hours of booking." }
    ],
    related: ["San Juan–Laventille", "Arima", "Chaguanas"]
  },
  "San Juan–Laventille": { 
    type: "Region", towns: "San Juan, Laventille, Barataria, El Socorro", image: imgSanJuan,
    intro: "Empowering residents of San Juan and Laventille with profound astrological insights and remedies.",
    testimonials: [
      { name: "Marcus P.", rating: 5, text: "Very detailed horoscope reading. Clarified a lot of my doubts.", date: "April 5, 2026", type: "Horoscope Reading", image: "https://i.pravatar.cc/150?img=3" },
      { name: "Sita M.", rating: 5, text: "The Vastu advice completely changed the energy of my home in Barataria.", date: "January 19, 2026", type: "Vastu Consultation", image: "https://i.pravatar.cc/150?img=4" }
    ],
    faqs: [
      { q: "Can I book a Vastu consultation for my home in San Juan?", a: "Yes, we provide detailed Vastu consultations for residential and commercial properties." },
      { q: "What details do you need for a reading?", a: "We require your exact date, time, and place of birth." }
    ],
    related: ["Port of Spain", "Tunapuna–Piarco", "Diego Martin"]
  },
  "Diego Martin": { 
    type: "Region", towns: "Diego Martin, Petit Valley, Carenage, Maraval", image: imgDiegoMartin,
    intro: "Offering premium astrology services, Vastu consultations, and birth chart readings for clients in Diego Martin and Maraval.",
    testimonials: [
      { name: "Lisa W.", rating: 5, text: "I found great clarity in my love life after the compatibility session.", date: "May 1, 2026", type: "Love Astrology", image: "https://i.pravatar.cc/150?img=5" },
      { name: "Ramesh T.", rating: 5, text: "Highly professional and insightful numerology reading.", date: "March 22, 2026", type: "Numerology", image: "https://i.pravatar.cc/150?img=6" }
    ],
    faqs: [
      { q: "Are consultations strictly confidential?", a: "Absolutely. Client privacy is our top priority for all astrology services in Diego Martin." },
      { q: "Do you offer relationship compatibility matching?", a: "Yes, we specialize in detailed Kundli matching and love astrology." }
    ],
    related: ["Port of Spain", "San Juan–Laventille"]
  },
  "Couva–Tabaquite–Talparo": { 
    type: "Region", towns: "Couva, Tabaquite, Talparo, California, Freeport", image: imgCouva,
    intro: "Expert Vedic astrology guidance tailored for the diverse communities of Couva, Freeport, and surrounding areas.",
    testimonials: [
      { name: "Nalini S.", rating: 5, text: "The career guidance helped me make the right switch at the right time.", date: "June 10, 2026", type: "Career Astrology", image: "https://i.pravatar.cc/150?img=7" },
      { name: "Ken L.", rating: 5, text: "Accurate predictions and very practical remedies.", date: "April 18, 2026", type: "Spiritual Guidance", image: "https://i.pravatar.cc/150?img=8" }
    ],
    faqs: [
      { q: "Can I get a detailed career report in Couva?", a: "Yes, we offer comprehensive personalized reports detailing your career prospects." },
      { q: "How long does a typical session last?", a: "Standard consultations last between 45 to 60 minutes." }
    ],
    related: ["Chaguanas", "San Fernando", "Princes Town"]
  },
  "Penal–Debe": { 
    type: "Region", towns: "Penal, Debe, Barrackpore", image: imgPenal,
    intro: "Authentic astrological consultations, Dosha remedies, and Kundli reading for the residents of Penal and Debe.",
    testimonials: [
      { name: "Ria M.", rating: 5, text: "The dosha remedies were simple yet effective. Feeling much better.", date: "March 8, 2026", type: "Dosha & Remedy Consultation", image: "https://i.pravatar.cc/150?img=9" },
      { name: "Vijay D.", rating: 5, text: "Excellent marriage matching service. Very thorough.", date: "February 14, 2026", type: "Marriage Compatibility", image: "https://i.pravatar.cc/150?img=10" }
    ],
    faqs: [
      { q: "Do you offer traditional Kundli matching in Penal?", a: "Yes, we provide in-depth traditional Kundli matching for successful unions." },
      { q: "Are gemstone recommendations included?", a: "Yes, gemstone recommendations are provided based on your planetary alignments." }
    ],
    related: ["San Fernando", "Siparia", "Princes Town"]
  },
  "Princes Town": { 
    type: "Region", towns: "Princes Town, Moruga, New Grant", image: imgPrincesTown,
    intro: "Guiding the residents of Princes Town with cosmic wisdom, horoscope analysis, and personalized spiritual advice.",
    testimonials: [
      { name: "Shivan B.", rating: 5, text: "Very enlightening session. The predictions were surprisingly accurate.", date: "May 20, 2026", type: "Horoscope Reading", image: "https://i.pravatar.cc/150?img=11" },
      { name: "Geeta P.", rating: 5, text: "The daily forecasts have helped me plan my week better.", date: "April 2, 2026", type: "Personalized Reports", image: "https://i.pravatar.cc/150?img=12" }
    ],
    faqs: [
      { q: "How can I receive my personalized report in Princes Town?", a: "Reports are delivered digitally via email within 3-5 business days." },
      { q: "Do you provide guidance for business growth?", a: "Yes, we offer specialized business and career astrology." }
    ],
    related: ["San Fernando", "Penal–Debe", "Mayaro–Rio Claro"]
  },
  "Sangre Grande": { 
    type: "Region", towns: "Sangre Grande, Valencia, Cumuto, Manzanilla", image: imgSangreGrande,
    intro: "Delivering precise astrological forecasts and lifestyle remedies for the eastern communities of Sangre Grande.",
    testimonials: [
      { name: "Carlos E.", rating: 5, text: "The spiritual guidance gave me the strength to overcome my recent hurdles.", date: "June 2, 2026", type: "Spiritual Guidance", image: "https://i.pravatar.cc/150?img=13" },
      { name: "Sarah H.", rating: 5, text: "Highly recommend for anyone seeking clarity in their life path.", date: "May 15, 2026", type: "Kundli Reading", image: "https://i.pravatar.cc/150?img=14" }
    ],
    faqs: [
      { q: "Are online consultations available for Sangre Grande residents?", a: "Yes, we offer seamless online consultations via video call or WhatsApp." },
      { q: "What payment methods do you accept?", a: "We accept online transfers and all major credit cards." }
    ],
    related: ["Arima", "Mayaro–Rio Claro"]
  },
  "Siparia": { 
    type: "Region", towns: "Siparia, Erin, Fyzabad, Cedros", image: imgSiparia,
    intro: "Providing trusted Vedic astrology, tarot readings, and spiritual alignment for clients across the Siparia region.",
    testimonials: [
      { name: "Devi R.", rating: 5, text: "The birth chart analysis was incredibly detailed and helpful.", date: "April 28, 2026", type: "Kundli Reading", image: "https://i.pravatar.cc/150?img=15" },
      { name: "Anthony S.", rating: 5, text: "Great Vastu advice for my new business in Fyzabad.", date: "March 5, 2026", type: "Vastu Consultation", image: "https://i.pravatar.cc/150?img=16" }
    ],
    faqs: [
      { q: "Can I book a consultation from Cedros?", a: "Absolutely, our online services are accessible from anywhere in the region." },
      { q: "Do you offer remedies for career obstacles?", a: "Yes, we identify astrological obstacles and suggest practical remedies." }
    ],
    related: ["Point Fortin", "Penal–Debe"]
  },
  "Mayaro–Rio Claro": { 
    type: "Region", towns: "Mayaro, Rio Claro, Guayaguayare", image: imgMayaro,
    intro: "Cosmic guidance and personalized astrological insights for the communities of Mayaro and Rio Claro.",
    testimonials: [
      { name: "Kavita G.", rating: 5, text: "The love astrology session helped us understand each other better.", date: "February 20, 2026", type: "Love Astrology", image: "https://i.pravatar.cc/150?img=17" },
      { name: "Michael C.", rating: 5, text: "Very prompt and professional service. The gemstone works!", date: "January 10, 2026", type: "Gemstone Recommendation", image: "https://i.pravatar.cc/150?img=18" }
    ],
    faqs: [
      { q: "Do you analyze planetary transits?", a: "Yes, we provide detailed planetary transit analysis and its effects on your life." },
      { q: "Is the consultation available on weekends?", a: "Yes, weekend appointments are available upon request." }
    ],
    related: ["Sangre Grande", "Princes Town"]
  },
  "Port of Spain": { 
    type: "Independent City", towns: "Capital City", image: imgPortOfSpain,
    intro: "Receive trusted astrology guidance, horoscope readings, numerology consultations, and personalized spiritual advice from experienced astrologers serving clients in Port of Spain and throughout Trinidad & Tobago.",
    testimonials: [
      { name: "Maria Thompson", rating: 5, text: "The astrology consultation provided clear guidance about my career and relationships. I truly appreciate the personalized advice.", date: "June 15, 2026", type: "Career Astrology", image: "https://i.pravatar.cc/150?img=19" },
      { name: "James L.", rating: 5, text: "Exceptional service! The insights were profound and helped me navigate a tough period.", date: "May 8, 2026", type: "Horoscope Reading", image: "https://i.pravatar.cc/150?img=20" }
    ],
    faqs: [
      { q: "Do you provide online consultations in Port of Spain?", a: "Yes, we offer fully remote consultations via video or phone for clients in the capital." },
      { q: "How do I schedule a consultation?", a: "You can book directly through our website by clicking the 'Book Consultation' button or via WhatsApp." },
      { q: "Which astrology services are most popular?", a: "Our Kundli Analysis and Career Astrology are highly sought after by professionals in Port of Spain." }
    ],
    related: ["Diego Martin", "San Juan–Laventille", "Tunapuna–Piarco"]
  },
  "Chaguanas": { 
    type: "Independent City", towns: "Major Commercial Center", image: imgChaguanas,
    intro: "Expert Vedic astrology, numerology, and career guidance tailored for individuals and businesses in Chaguanas.",
    testimonials: [
      { name: "Jennifer Lewis", rating: 5, text: "The numerology session was insightful and helped me make important life decisions with confidence.", date: "May 22, 2026", type: "Numerology", image: "https://i.pravatar.cc/150?img=21" },
      { name: "Rajesh S.", rating: 5, text: "The business astrology advice was exactly what I needed for my new venture.", date: "April 11, 2026", type: "Career & Business Astrology", image: "https://i.pravatar.cc/150?img=22" }
    ],
    faqs: [
      { q: "Can I book astrology sessions from Chaguanas?", a: "Yes, our online services are fully available to clients in Chaguanas." },
      { q: "Do you offer Vastu consultations for commercial properties?", a: "Yes, we specialize in Vastu for businesses to ensure cosmic alignment and success." }
    ],
    related: ["Couva–Tabaquite–Talparo", "Tunapuna–Piarco", "San Fernando"]
  },
  "San Fernando": { 
    type: "Independent City", towns: "Industrial City & Hill", image: imgSanFernando,
    intro: "In-depth horoscope readings, marriage matching, and spiritual remedies for the residents of San Fernando.",
    testimonials: [
      { name: "Ashley Roberts", rating: 5, text: "The horoscope reading was detailed and surprisingly accurate. Highly recommended.", date: "April 30, 2026", type: "Horoscope Analysis", image: "https://i.pravatar.cc/150?img=23" },
      { name: "Kevin D.", rating: 5, text: "The marriage matching process was traditional and very reassuring for our families.", date: "March 15, 2026", type: "Marriage Compatibility", image: "https://i.pravatar.cc/150?img=24" }
    ],
    faqs: [
      { q: "Do you offer relationship compatibility matching in San Fernando?", a: "Yes, we provide detailed Kundli matching for couples." },
      { q: "How are the personalized reports delivered?", a: "Reports are securely emailed to you as comprehensive PDF documents." }
    ],
    related: ["Princes Town", "Penal–Debe", "Couva–Tabaquite–Talparo"]
  },
  "Arima": { 
    type: "Independent City", towns: "Eastern Borough", image: imgArima,
    intro: "Premium astrological services, gemstone recommendations, and daily predictions serving the Arima borough.",
    testimonials: [
      { name: "Michelle P.", rating: 5, text: "The gemstone recommended has truly brought positive changes to my life.", date: "February 12, 2026", type: "Gemstone Recommendations", image: "https://i.pravatar.cc/150?img=25" },
      { name: "Daryl K.", rating: 5, text: "Accurate weekly predictions that help me stay prepared.", date: "January 28, 2026", type: "Daily/Weekly Predictions", image: "https://i.pravatar.cc/150?img=26" }
    ],
    faqs: [
      { q: "Are your astrologers experienced?", a: "Yes, our astrologers have over 20 years of experience in Vedic astrology." },
      { q: "Can I consult about my child's future?", a: "Absolutely, we offer birth chart readings specifically focused on education and future prospects." }
    ],
    related: ["Tunapuna–Piarco", "Sangre Grande"]
  },
  "Point Fortin": { 
    type: "Independent City", towns: "Coastal Borough", image: imgPointFortin,
    intro: "Transformative spiritual guidance and personalized astrological readings for the coastal community of Point Fortin.",
    testimonials: [
      { name: "Samantha W.", rating: 5, text: "A truly transformative session. I feel much more aligned with my purpose.", date: "June 5, 2026", type: "Spiritual Guidance", image: "https://i.pravatar.cc/150?img=27" },
      { name: "Brian G.", rating: 5, text: "The career insights were spot on. Thank you!", date: "May 10, 2026", type: "Career Astrology", image: "https://i.pravatar.cc/150?img=28" }
    ],
    faqs: [
      { q: "How long is a consultation?", a: "Sessions typically last between 45 minutes to an hour depending on the service." },
      { q: "Do you offer follow-up sessions?", a: "Yes, we encourage follow-up sessions to track progress and planetary shifts." }
    ],
    related: ["Siparia", "San Fernando"]
  }
};
