import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { Program } from '../types';

interface ProgramCardProps {
  program: Program;
}

const ProgramCard: React.FC<ProgramCardProps> = ({ program }) => {
  return (
    <div>
      <div>
        <Link 
          to={`/programs/${program.id}`}
          className="group block bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative"
        >
          {/* Image Container */}
          <div className="relative h-48 overflow-hidden">
            <img
              src={program.imageUrl}
              alt={program.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
          </div>
          
          {/* Content */}
          <div className="p-6 bg-gradient-to-b from-white to-gray-50/50">
            <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-orange-600 transition-colors duration-300 leading-tight">
              {program.title}
            </h3>
            
            <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
              {program.description}
            </p>
            
            {/* Stats Row */}
            <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>Since 2020</span>
              </div>
            </div>
            
            {/* Action Button */}
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center text-orange-600 hover:text-orange-700 font-semibold group/link transition-colors duration-300">
                Explore Program
                <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
              </span>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-6 left-6 w-3 h-3 bg-orange-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
          <div className="absolute top-6 left-12 w-2 h-2 bg-orange-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
        </Link>
      </div>
    </div>
  );
};

export default ProgramCard;