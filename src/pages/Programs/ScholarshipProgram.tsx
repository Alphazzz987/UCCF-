import React, { useEffect } from 'react';
import { ArrowLeft, Calendar, MapPin, Users, Heart, Target, CheckCircle, ArrowRight, GraduationCap } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import Footer from '../../components/Footer';
import { footerNavigation, contactInfo } from '../../data/mockData';

const ScholarshipProgram = () => {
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
          style={{ backgroundImage: `url('https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(37%20of%2057).JPG?alt=media&token=cf95a210-d882-4b79-bd56-93e4fb962022')` }}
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
              Scholarship Program
            </h1>
            <div className="flex justify-center gap-8 text-lg animate-fadeInUp">
              <div className="flex items-center gap-2">
                <Users className="text-orange-400" />
                <span>300+ Students Supported</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="text-orange-400" />
                <span>5 States</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="text-orange-400" />
                <span>Since 2022</span>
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
              Supporting talented students from disadvantaged backgrounds in pursuing higher education in medicine, engineering, and other fields. Our scholarship program removes financial barriers and provides comprehensive support to help students achieve their academic dreams.
            </p>
          </div>

          {/* Key Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: GraduationCap,
                title: "Education Support",
                description: "Financial assistance covering tuition fees, books, and educational materials"
              },
              {
                icon: Users,
                title: "Mentorship",
                description: "Guidance from professionals and alumni in their chosen fields"
              },
              {
                icon: Target,
                title: "Career Planning",
                description: "Career counseling and job placement assistance after graduation"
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
                  "Merit-based selection process with focus on financial need",
                  "Regular performance monitoring and academic support",
                  "Career counseling and professional development workshops",
                  "Alumni network for ongoing support and mentorship"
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
                  src="https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-52.JPG?alt=media&token=41936179-b460-4d89-aa38-14b5381a7e24"
                  alt="Scholarship Students"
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
                src="https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg"
                alt="Sridevi Success Story"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">Sridevi - IIT Kharagpur</h3>
                <p className="text-gray-600 mb-4">
                  "The scholarship program has given wings to my little dreams. Originally from a small tribal village in Tamil Nadu, I'm now studying Engineering at IIT Kharagpur."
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
                alt="Shantha Success Story"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">Shantha - Medical Student</h3>
                <p className="text-gray-600 mb-4">
                  "This scholarship is helping fund my BAMS degree. My parents are farmers and I have three siblings. I aim to enhance research in Ayurveda."
                </p>
                <Link to="/media" className="text-orange-500 hover:text-orange-600 font-medium flex items-center gap-2">
                  Read Full Story
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div> */}

        {/* Fields of Study */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Fields of Study Supported</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Medicine",
                description: "MBBS, BAMS, and other medical programs"
              },
              {
                title: "Engineering",
                description: "All branches of engineering and technology"
              },
              {
                title: "Science",
                description: "Pure sciences and research programs"
              },
              {
                title: "Other Fields",
                description: "Law, Management, and other professional courses"
              }
            ].map((field, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-8 h-8 text-orange-500" />
                </div>
                <h3 className="text-lg font-bold mb-3">{field.title}</h3>
                <p className="text-gray-600 text-sm">{field.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Statistics */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-12 text-white mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">300+</div>
              <div className="text-lg">Students Supported</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">5</div>
              <div className="text-lg">States Covered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-lg">Success Rate</div>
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
              'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(37%20of%2057).JPG?alt=media&token=cf95a210-d882-4b79-bd56-93e4fb962022',
              'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-52.JPG?alt=media&token=41936179-b460-4d89-aa38-14b5381a7e24',
              'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-60.JPG?alt=media&token=ab6a409b-780b-4f68-8117-c7fd84c2ac13'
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
                    <p className="text-sm">Scholarship Program</p>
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
            Help us support talented students in achieving their educational dreams and building a better future.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Donate",
                description: "Support our scholarship fund for deserving students",
                action: "Donate Now",
                link: "/donate"
              },
              {
                title: "Mentor",
                description: "Guide and mentor scholarship recipients",
                action: "Join Us",
                link: "/volunteers"
              },
              {
                title: "Contact",
                description: "Learn more about our scholarship programs",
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
              Get in touch with our team to learn more about our scholarship programs and eligibility criteria.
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

export default ScholarshipProgram;