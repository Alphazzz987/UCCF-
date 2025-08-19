import React, { useEffect } from 'react';
import { ArrowLeft, Calendar, MapPin, Users, Heart, Target, CheckCircle, ArrowRight, Monitor } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import Footer from '../../components/Footer';
import { footerNavigation, contactInfo } from '../../data/mockData';

const ELearningClasses = () => {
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
          style={{ backgroundImage: `url('https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Funnamed%20(4).jpg?alt=media&token=fbffa984-2d91-4298-baeb-dcfbabb5383b')` }}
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
              E-Learning Classes
            </h1>
            <div className="flex justify-center gap-8 text-lg animate-fadeInUp">
              <div className="flex items-center gap-2">
                <Users className="text-orange-400" />
                <span>800+ Students Online</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="text-orange-400" />
                <span>10 Digital Centers</span>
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
              Providing digital learning opportunities for children in remote areas through online classes and educational technology. Our e-learning platform bridges the digital divide and ensures quality education reaches every corner of our communities.
            </p>
          </div>

          {/* Key Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Monitor,
                title: "Digital Platform",
                description: "Interactive online learning platform with engaging multimedia content"
              },
              {
                icon: Users,
                title: "Live Classes",
                description: "Real-time interactive sessions with qualified teachers and mentors"
              },
              {
                icon: Target,
                title: "Flexible Learning",
                description: "Self-paced learning modules accessible anytime, anywhere"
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
                  "Interactive online platform with multimedia content",
                  "Regular assessments and progress tracking",
                  "Parent involvement and progress updates",
                  "Technical support and device assistance"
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
                  src="https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fe%20%3Blearn.jpg?alt=media&token=c05e5c93-c317-4bc9-b6d2-85815fa7651c"
                  alt="E-Learning Platform"
                  className="relative rounded-lg shadow-xl w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Digital Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Digital Learning Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Video Lessons",
                description: "High-quality recorded lessons by expert teachers"
              },
              {
                title: "Interactive Quizzes",
                description: "Engaging assessments to test understanding"
              },
              {
                title: "Digital Library",
                description: "Access to thousands of educational resources"
              },
              {
                title: "Progress Tracking",
                description: "Real-time monitoring of student progress"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Monitor className="w-8 h-8 text-orange-500" />
                </div>
                <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Statistics */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-12 text-white mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">800+</div>
              <div className="text-lg">Students Online</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">10</div>
              <div className="text-lg">Digital Centers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-lg">Completion Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">4</div>
              <div className="text-lg">Years of Service</div>
            </div>
          </div>
        </div>

        {/* Gallery Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Program Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Funnamed%20(4).jpg?alt=media&token=fbffa984-2d91-4298-baeb-dcfbabb5383b',
              'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fe%20%3Blearn.jpg?alt=media&token=c05e5c93-c317-4bc9-b6d2-85815fa7651c'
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
                    <p className="text-sm">E-Learning Classes</p>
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
            Help us bridge the digital divide and bring quality education to remote areas through technology.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Donate",
                description: "Support our digital learning infrastructure",
                action: "Donate Now",
                link: "/donate"
              },
              {
                title: "Volunteer",
                description: "Help as a digital mentor or content creator",
                action: "Join Us",
                link: "/volunteers"
              },
              {
                title: "Contact",
                description: "Learn more about our e-learning programs",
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
              Get in touch with our team to learn more about our e-learning programs and digital initiatives.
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

export default ELearningClasses;