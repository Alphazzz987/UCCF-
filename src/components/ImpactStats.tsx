import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, 
  GraduationCap, 
  UserCheck, 
  Heart,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { ImpactStat } from '../types';

interface ImpactStatsProps {
  stats?: ImpactStat[];
  title?: string;
  subtitle?: string;
  backgroundColor?: string;
}

const ImpactStats: React.FC<ImpactStatsProps> = ({ 
  stats = [], 
  title, 
  subtitle,
  backgroundColor = 'bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600'
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedNumbers, setAnimatedNumbers] = useState<{ [key: string]: number }>({});
  const sectionRef = useRef<HTMLDivElement>(null);

  // Default icons mapping
  const getIcon = (index: number) => {
    const icons = [
      <Users className="w-6 h-6" />,
      <GraduationCap className="w-6 h-6" />,
      <UserCheck className="w-6 h-6" />,
      <Heart className="w-6 h-6" />
    ];
    return icons[index % icons.length];
  };

  // Default colors
  const getColor = (index: number) => {
    const colors = ['#FF8A65', '#FFB74D', '#FFCC02', '#FF7043'];
    return colors[index % colors.length];
  };

  // Intersection Observer for animation trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Animate numbers when visible
  useEffect(() => {
    if (isVisible && stats.length > 0) {
      stats.forEach((stat) => {
        let start = 0;
        const end = stat.value;
        const duration = 2000;
        const increment = end / (duration / 16);

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setAnimatedNumbers(prev => ({ ...prev, [stat.id]: end }));
            clearInterval(timer);
          } else {
            setAnimatedNumbers(prev => ({ ...prev, [stat.id]: Math.floor(start) }));
          }
        }, 16);
      });
    }
  }, [isVisible, stats]);

  return (
    <section 
      ref={sectionRef}
      className={`relative py-16 overflow-hidden ${backgroundColor} text-white`}
    >
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Soft floating shapes */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/20 rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-16 w-16 h-16 bg-orange-200/30 rounded-full animate-bounce" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-16 left-1/4 w-24 h-24 bg-white/15 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 right-1/3 w-12 h-12 bg-orange-300/20 rounded-full animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }}></div>
        
        {/* Subtle gradient overlays */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/10 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-l from-orange-200/20 to-transparent"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Enhanced Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-orange-700 px-6 py-3 rounded-full text-sm font-semibold mb-6 shadow-lg border border-orange-200/50">
            <TrendingUp className="w-4 h-4" />
            {title || 'Our Impact'}
            <Sparkles className="w-4 h-4" />
          </div>
          
          {title && (
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Making a <span className="text-orange-100">Difference</span>
            </h2>
          )}
          
          {subtitle && (
            <p className="text-lg text-orange-100 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* 3D Impact Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className={`group relative transform-gpu perspective-1000 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ 
                animationDelay: `${index * 150}ms`,
              }}
            >
              {/* 3D Card Container */}
              <div className="relative preserve-3d group-hover:rotate-y-12 transition-transform duration-500">
                {/* Main Card */}
                <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 text-center shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-500 transform-gpu hover:scale-105 hover:-translate-y-2">
                  {/* 3D Shadow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-200/20 to-orange-300/30 rounded-2xl transform translate-x-1 translate-y-1 -z-10"></div>
                  
                  {/* Floating Icon */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div 
                      className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 border-2"
                      style={{ 
                        color: getColor(index),
                        borderColor: getColor(index) + '30'
                      }}
                    >
                      {getIcon(index)}
                    </div>
                  </div>

                  {/* Number Display */}
                  <div className="mt-6 mb-3">
                    <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1 font-mono">
                      {animatedNumbers[stat.id] || 0}
                      <span style={{ color: getColor(index) }}>{stat.suffix}</span>
                    </div>
                    
                    {/* Subtle Progress Indicator */}
                    <div className="w-full bg-gray-200 rounded-full h-1 mb-3 overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-2000 ease-out"
                        style={{ 
                          backgroundColor: getColor(index),
                          width: isVisible ? '100%' : '0%',
                          transitionDelay: `${index * 150}ms`
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Label */}
                  <h3 className="text-sm font-semibold text-gray-800 leading-tight">
                    {stat.label}
                  </h3>

                  {/* Subtle decorative elements */}
                  <div 
                    className="absolute top-3 right-3 w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: getColor(index) + '40' }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        
        .preserve-3d {
          transform-style: preserve-3d;
        }
        
        .rotate-y-12 {
          transform: rotateY(12deg);
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default ImpactStats;