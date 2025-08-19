import React, { useEffect } from 'react';
import { ArrowLeft, Calendar, MapPin, Users, Heart, Target, CheckCircle, ArrowRight, Home } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import Footer from '../../components/Footer';
import { footerNavigation, contactInfo } from '../../data/mockData';

const CommunityDevelopment = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[70vh] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url('https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(25%20of%2057).JPG?alt=media&token=f947247a-9124-4269-8f62-e182537f3590')` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <button
              onClick={() => navigate(-1)}
              className="absolute top-8 left-8 flex items-center gap-2 text-white hover:text-orange-400 transition-colors"
            >
              <ArrowLeft size={24} />
              <span>Back</span>
            </button>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fadeIn">
              Community Development
            </h1>
            <div className="flex justify-center gap-8 text-lg animate-fadeInUp">
              <div className="flex items-center gap-2">
                <Users className="text-orange-400" />
                <span>5000+ Lives Impacted</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="text-orange-400" />
                <span>20 Communities</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="text-orange-400" />
                <span>Since 2018</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none">
          <div className="bg-orange-50 rounded-2xl p-8 mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <Target className="text-orange-500" />
              Program Overview
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Working with local communities to improve infrastructure, sanitation, and access to essential services. Our community development approach focuses on sustainable solutions that empower communities to become self-reliant and prosperous.
            </p>
          </div>

          {/* Key Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Home,
                title: "Infrastructure Development",
                description: "Building essential community facilities and improving basic infrastructure"
              },
              {
                icon: Users,
                title: "Community Engagement",
                description: "Involving local communities in planning and implementing development projects"
              },
              {
                icon: Target,
                title: "Sustainable Solutions",
                description: "Creating long-term solutions that communities can maintain independently"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-2 transition-all duration-300">
                <feature.icon className="w-12 h-12 text-orange-500 mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Methodology Section */}
          <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
            <div className="md:w-1/2 space-y-4">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Our Methodology
              </h2>
              <div className="space-y-4">
                {[
                  "Community needs assessment and participatory planning",
                  "Local resource mobilization and capacity building",
                  "Collaborative implementation with community ownership",
                  "Continuous monitoring and impact evaluation"
                ].map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-1" />
                    <p className="text-gray-600">{point}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="relative">
                <div className="absolute -inset-4 bg-orange-500/10 rounded-xl transform rotate-3" />
                <img
                  src="https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fcommunity%20Development.JPG?alt=media&token=5942e136-8076-44a0-a968-e5623e3dd1f5"
                  alt="Community Development"
                  className="relative rounded-lg shadow-xl w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Development Areas */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Development Focus Areas</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Water & Sanitation",
                description: "Clean water access and sanitation facilities"
              },
              {
                title: "Infrastructure",
                description: "Roads, bridges, and community buildings"
              },
              {
                title: "Livelihood Support",
                description: "Income generation and skill development"
              },
              {
                title: "Environmental",
                description: "Sustainable practices and conservation"
              }
            ].map((area, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Home className="w-8 h-8 text-orange-500" />
                </div>
                <h3 className="text-lg font-bold mb-3">{area.title}</h3>
                <p className="text-gray-600 text-sm">{area.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        {/* <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Community Success Stories</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <img
                src="https://images.pexels.com/photos/6646919/pexels-photo-6646919.jpeg"
                alt="Village Development Success"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">Village Transformation</h3>
                <p className="text-gray-600 mb-4">
                  "Our village now has clean water, proper roads, and a community center. The development has brought new opportunities for everyone."
                </p>
                <Link to="/media" className="text-orange-500 hover:text-orange-600 font-medium flex items-center gap-2">
                  Read Full Story
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <img
                src="https://images.pexels.com/photos/6646920/pexels-photo-6646920.jpeg"
                alt="Community Leadership"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">Community Leadership</h3>
                <p className="text-gray-600 mb-4">
                  "The program helped us organize and take ownership of our development. We now manage our own projects successfully."
                </p>
                <Link to="/media" className="text-orange-500 hover:text-orange-600 font-medium flex items-center gap-2">
                  Read Full Story
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div> */}

        {/* Impact Statistics */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-12 text-white mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">5000+</div>
              <div className="text-lg">Lives Impacted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">20</div>
              <div className="text-lg">Communities</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-lg">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">7</div>
              <div className="text-lg">Years of Service</div>
            </div>
          </div>
        </div>

        {/* Gallery Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Program Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(25%20of%2057).JPG?alt=media&token=f947247a-9124-4269-8f62-e182537f3590',
              'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fcommunity%20Development.JPG?alt=media&token=5942e136-8076-44a0-a968-e5623e3dd1f5',
              'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fcommunity%20buliding.JPG?alt=media&token=56e85c67-5ee0-4c59-82f7-cecd2f413216'
            ].map((image, index) => (
              <div 
                key={index}
                className="relative group cursor-pointer overflow-hidden rounded-xl"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-sm">Community Development</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Get Involved Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-6">Get Involved</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Help us build stronger, more resilient communities through sustainable development initiatives.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Donate",
                description: "Support community development projects",
                action: "Donate Now",
                link: "/donate"
              },
              {
                title: "Volunteer",
                description: "Join our community development team",
                action: "Join Us",
                link: "/volunteers"
              },
              {
                title: "Contact",
                description: "Learn more about our development work",
                action: "Contact Us",
                link: "/contact"
              }
            ].map((option, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-3">{option.title}</h3>
                <p className="text-gray-600 mb-4">{option.description}</p>
                <Link
                  to={option.link}
                  className="inline-block px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                >
                  {option.action}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-center mb-8">Have Questions?</h2>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-gray-600 mb-6">
              Get in touch with our team to learn more about our community development programs and initiatives.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              Contact Us
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>

      <Footer 
        logo="https://unweanedchildcarefoundation.org/wp-content/uploads/2022/07/uccf-logo.png"
        contactInfo={contactInfo}
        navigation={footerNavigation}
      />
    </div>
  );
};

export default CommunityDevelopment;