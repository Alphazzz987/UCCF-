import React from 'react';
import ProgramCard from './ProgramCard';
import { Program } from '../types';
import { Target } from 'lucide-react';

interface ProgramCardsProps {
  title: string;
  description?: string;
  programs: Program[];
}

const ProgramCards: React.FC<ProgramCardsProps> = ({ title, description, programs }) => {
  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 via-orange-50/30 to-gray-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-orange-200/20 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-blue-200/20 rounded-full animate-bounce" style={{ animationDuration: '6s' }}></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-green-200/15 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 bg-purple-200/20 rounded-full animate-bounce" style={{ animationDuration: '8s', animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-yellow-200/25 rounded-full animate-pulse" style={{ animationDelay: '3s' }}></div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-16 right-1/4 w-12 h-12 bg-orange-300/20 rotate-45 animate-spin" style={{ animationDuration: '20s' }}></div>
        <div className="absolute bottom-40 left-16 w-8 h-8 bg-blue-300/25 rotate-12 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
        
        {/* Gradient Overlays */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-orange-100/10 via-transparent to-blue-100/10"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-l from-purple-100/10 via-transparent to-green-100/10"></div>
        
        {/* Subtle Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #f97316 2px, transparent 2px),
                           radial-gradient(circle at 75% 75%, #3b82f6 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-full text-sm font-semibold mb-6 shadow-lg backdrop-blur-sm border border-orange-400/20">
            <Target className="w-4 h-4" />
            Our Impact Areas
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
            {title}
          </h2>
          
          {description && (
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {description}
            </p>
          )}
        </div>
        
        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program) => (
            <div key={program.id}>
              <ProgramCard program={program} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramCards;