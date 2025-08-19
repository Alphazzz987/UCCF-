import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

interface DonationCard {
  id: number;
  image: string;
  subtitle: string;
  title: string;
  link: string;
}

const DonationSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const donationCards: DonationCard[] = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/8363030/pexels-photo-8363030.jpeg?auto=compress&cs=tinysrgb&w=500&h=331&fit=crop',
      subtitle: 'SUPPORT CHILDREN\'S EDUCATION',
      title: 'Help them stay in school',
      link: '/sponsor-education'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/8923543/pexels-photo-8923543.jpeg?auto=compress&cs=tinysrgb&w=500&h=331&fit=crop',
      subtitle: 'Poori Padhai, Desh Ki Bhalai',
      title: 'Help girls complete their education',
      link: '/ensure-young-girls-complete-their-education'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/8923541/pexels-photo-8923541.jpeg?auto=compress&cs=tinysrgb&w=500&h=331&fit=crop',
      subtitle: 'Send Children Back to School',
      title: 'If not now they might never return',
      link: '/help-children-go-back-to-school'
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/8923544/pexels-photo-8923544.jpeg?auto=compress&cs=tinysrgb&w=500&h=331&fit=crop',
      subtitle: 'Stop Child Labour',
      title: 'Help children go to school instead',
      link: '/protection-campaign'
    },
    {
      id: 5,
      image: 'https://images.pexels.com/photos/8923547/pexels-photo-8923547.jpeg?auto=compress&cs=tinysrgb&w=500&h=331&fit=crop',
      subtitle: 'Help Underprivileged Mothers',
      title: 'Provide them the nutritional care',
      link: '/help-expecting-mothers-and-their-babies-survive'
    },
    {
      id: 6,
      image: 'https://images.pexels.com/photos/8923548/pexels-photo-8923548.jpeg?auto=compress&cs=tinysrgb&w=500&h=331&fit=crop',
      subtitle: 'Support Kitchen Gardens',
      title: 'Give children sustainable nutrition',
      link: '/support-kitchen-garden-initiative-for-children'
    }
  ];

  const cardWidth = 320;
  const totalCards = donationCards.length;
  
  // Create duplicated cards for infinite scroll
  const duplicatedCards = [...donationCards, ...donationCards, ...donationCards];
  const startIndex = totalCards; // Start from the middle set

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(prev => prev + 1);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(prev => prev - 1);
  };

  // Handle infinite scroll reset
  useEffect(() => {
    const handleTransitionEnd = () => {
      setIsTransitioning(false);
      
      // Reset position for infinite scroll
      if (currentSlide >= totalCards * 2) {
        setCurrentSlide(totalCards);
      } else if (currentSlide <= 0) {
        setCurrentSlide(totalCards);
      }
    };

    const timer = setTimeout(handleTransitionEnd, 500); // Match transition duration
    return () => clearTimeout(timer);
  }, [currentSlide, totalCards]);

  // Initialize starting position
  useEffect(() => {
    setCurrentSlide(startIndex);
  }, [startIndex]);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left Side - Text Content (30%) */}
          <div className="lg:w-2/5 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
              How do you want to <em className="text-orange-500 not-italic">help children</em> today?
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Your smallest contribution makes a big difference to children's lives. We count on the 
              generosity of people like you to be able to create real change for India's children!
            </p>
            <div>
              <a 
                href="/donate" 
                className="inline-flex items-center px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors duration-300 transform hover:scale-105"
              >
                <Heart className="w-4 h-4 mr-2" />
                Donate For Happier Childhoods!
              </a>
            </div>
          </div>

          {/* Right Side - Cards with Horizontal Scroll (70%) */}
          <div className="lg:w-3/5 relative">
            {/* Navigation arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 z-10">
              <button 
                onClick={prevSlide}
                className="bg-white/90 hover:bg-white shadow-lg rounded-full p-2 transition-all duration-300 hover:scale-110"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 right-4 z-10">
              <button 
                onClick={nextSlide}
                className="bg-white/90 hover:bg-white shadow-lg rounded-full p-2 transition-all duration-300 hover:scale-110"
              >
                <ChevronRight className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            {/* Cards container */}
            <div className="overflow-hidden rounded-xl">
              <div 
                className="flex"
                style={{ 
                  transform: `translateX(-${currentSlide * cardWidth}px)`,
                  transition: isTransitioning ? 'transform 0.5s ease' : 'none'
                }}
              >
                {duplicatedCards.map((card, index) => (
                  <div 
                    key={`${card.id}-${Math.floor(index / totalCards)}`}
                    className="flex-shrink-0 w-80 bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform hover:-translate-y-2 transition-all duration-300 mx-2"
                    onClick={() => window.location.href = card.link}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={card.image}
                        alt={card.subtitle}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-xs font-semibold text-orange-500 uppercase tracking-wide">
                        {card.subtitle}
                      </span>
                      <h3 className="text-lg font-bold text-gray-800 mt-2 mb-4 leading-tight">
                        {card.title}
                      </h3>
                      <a 
                        href={card.link}
                        className="inline-block px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors duration-300"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Donate Now
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom separator image */}
      <div className="mt-16">
        <img 
          src="https://images.pexels.com/photos/8923542/pexels-photo-8923542.jpeg?auto=compress&cs=tinysrgb&w=1200&h=400&fit=crop"
          alt="Children playing together"
          className="w-full h-64 object-cover"
        />
      </div>
    </section>
  );
};

export default DonationSection;