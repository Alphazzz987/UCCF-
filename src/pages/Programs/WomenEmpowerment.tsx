import React, { useEffect } from 'react';
import { ArrowLeft, Calendar, MapPin, Users, Heart, Target, CheckCircle, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import Footer from '../../components/Footer';
import { footerNavigation, contactInfo } from '../../data/mockData';

const WomenEmpowerment = () => {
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
          style={{ backgroundImage: `url('https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Funnamed%20(8).jpg?alt=media&token=3289261e-bdd9-4c3c-938e-5b359c078f80')` }}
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
              Women Empowerment
            </h1>
            <div className="flex justify-center gap-8 text-lg animate-fadeInUp">
              <div className="flex items-center gap-2">
                <Users className="text-orange-400" />
                <span>500+ Women Trained</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="text-orange-400" />
                <span>8 Training Centers</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="text-orange-400" />
                <span>Since 2021</span>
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
              Providing skill development training for women to help them become financially independent through tailoring, crafting, and entrepreneurship. Our program focuses on empowering women with practical skills and business knowledge to create sustainable livelihoods.
            </p>
          </div>

          {/* Key Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Target,
                title: "Skill Training",
                description: "Comprehensive training in tailoring, handicrafts, and other marketable skills"
              },
              {
                icon: Users,
                title: "Business Support",
                description: "Entrepreneurship guidance and business plan development support"
              },
              {
                icon: Heart,
                title: "Financial Literacy",
                description: "Training in financial management and banking for sustainable growth"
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
                  "Hands-on skill training with experienced instructors",
                  "Business plan development and entrepreneurship guidance",
                  "Market linkage support and customer connection",
                  "Ongoing mentorship and follow-up support"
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
                  src="https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fmed%20camp2.jpg?alt=media&token=f3fceead-1d06-4884-b6cd-6664b3c8f261"
                  alt="Women Empowerment Training"
                  className="relative rounded-lg shadow-xl w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Success Stories */}
        {/* <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Success Stories</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <img
                src="https://images.pexels.com/photos/8942991/pexels-photo-8942991.jpeg"
                alt="Success Story 1"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">Lakshmi's Tailoring Success</h3>
                <p className="text-gray-600 mb-4">
                  "The tailoring training I received has changed my life. Now I can earn a living from my home while taking care of my children."
                </p>
                <Link to="/media" className="text-orange-500 hover:text-orange-600 font-medium flex items-center gap-2">
                  Read Full Story
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <img
                src="https://images.pexels.com/photos/4498876/pexels-photo-4498876.jpeg"
                alt="Success Story 2"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">Shantha's Handicraft Enterprise</h3>
                <p className="text-gray-600 mb-4">
                  "I've started my own handicraft business and now supply to local markets. The training gave me confidence and skills."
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
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-lg">Women Trained</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">8</div>
              <div className="text-lg">Training Centers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">75%</div>
              <div className="text-lg">Employment Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">3</div>
              <div className="text-lg">Years of Service</div>
            </div>
          </div>
        </div>

        {/* Gallery Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Program Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Funnamed%20(8).jpg?alt=media&token=3289261e-bdd9-4c3c-938e-5b359c078f80',
              'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(25%20of%2057).JPG?alt=media&token=f947247a-9124-4269-8f62-e182537f3590'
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
                    <p className="text-sm">Women Empowerment</p>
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
            Join us in empowering women and creating sustainable livelihoods in communities.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Donate",
                description: "Support our women empowerment programs",
                action: "Donate Now",
                link: "/donate"
              },
              {
                title: "Volunteer",
                description: "Share your skills and mentor women entrepreneurs",
                action: "Join Us",
                link: "/volunteers"
              },
              {
                title: "Contact",
                description: "Learn more about our training programs",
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
              Get in touch with our team to learn more about our women empowerment programs.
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

export default WomenEmpowerment;