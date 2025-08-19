import React, { useEffect } from 'react';
import { Target, Rocket, Users, BookOpen, ArrowRight } from 'lucide-react';
import { ResponsivePie } from '@nivo/pie';
import Footer from '../../components/Footer';
import { footerNavigation, contactInfo } from '../../data/mockData';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fundAllocationData = [
    { id: 'Project Expenses', value: 90, label: 'Project Expenses' },
    { id: 'Administrative Cost', value: 7, label: 'Administrative Cost' },
    { id: 'Accumulation for Next Year', value: 2.6, label: 'Accumulation for Next Year' },
    { id: 'Depreciation', value: 0.4, label: 'Depreciation' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div 
        className="relative py-24 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: "url('https://unweanedchildcarefoundation.org/wp-content/uploads/2021/12/page-title-bg.jpg')"
        }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6 text-white">About Us</h1>
          <div className="flex items-center justify-center space-x-3 text-white">
            <a href="/" className="text-white hover:text-orange-500 transition-colors">Home</a>
            <ArrowRight className="w-4 h-4 text-orange-500" />
            <span className="text-orange-500">About</span>
          </div>
        </div>
      </div>

      {/* Vision & Mission Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white rounded-xl shadow-xl p-10 transform hover:-translate-y-2 transition-all duration-300">
            <div className="flex items-center mb-8">
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4 rounded-2xl mr-6 shadow-lg">
                <Target size={36} className="text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Our Vision</h2>
                <div className="h-1 w-20 bg-orange-500 rounded-full"></div>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">
              Our vision is to provide support, build capacity and integrate individuals into mainstream society who have traditionally been suppressed in personal, social, economic and political domains.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-orange-100 flex items-center justify-center mt-1">
                  <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                </div>
                <p className="ml-4 text-gray-600">Empowering underprivileged communities</p>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-orange-100 flex items-center justify-center mt-1">
                  <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                </div>
                <p className="ml-4 text-gray-600">Building sustainable futures</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-xl p-10 transform hover:-translate-y-2 transition-all duration-300">
            <div className="flex items-center mb-8">
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4 rounded-2xl mr-6 shadow-lg">
                <Rocket size={36} className="text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Our Mission</h2>
                <div className="h-1 w-20 bg-orange-500 rounded-full"></div>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">
              To deploy best possible methodology and technology for achieving ideal social return on investment, to practice and promote good governance.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-orange-100 flex items-center justify-center mt-1">
                  <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                </div>
                <p className="ml-4 text-gray-600">Innovative solutions for social impact</p>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-orange-100 flex items-center justify-center mt-1">
                  <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                </div>
                <p className="ml-4 text-gray-600">Transparent and effective governance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expenses Chart Section */}
      <div className="bg-gradient-to-br from-gray-50 via-orange-50/30 to-gray-50 py-24 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-orange-200/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-blue-200/20 rounded-full animate-bounce" style={{ animationDuration: '6s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-200/15 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-orange-700 px-6 py-3 rounded-full text-sm font-semibold mb-6 shadow-lg border border-orange-200/50">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              Financial Transparency
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              How We Use <span className="text-orange-500">Your Donations</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              We believe in complete transparency. Here's exactly how every rupee of your donation is utilized to create maximum impact for the communities we serve.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Chart Section */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 relative z-10">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Fund Distribution</h3>
                  <p className="text-gray-600">Fiscal Year 2023-24</p>
                </div>
                <div style={{ height: '400px' }}>
                  <ResponsivePie
                    data={fundAllocationData}
                    margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
                    innerRadius={0.5}
                    padAngle={0.7}
                    cornerRadius={3}
                    activeOuterRadiusOffset={8}
                    colors={['#f97316', '#3b82f6', '#10b981', '#f59e0b']}
                    borderWidth={2}
                    borderColor={{
                      from: 'color',
                      modifiers: [['darker', 0.2]]
                    }}
                    arcLinkLabelsSkipAngle={10}
                    arcLinkLabelsTextColor="#374151"
                    arcLinkLabelsThickness={2}
                    arcLinkLabelsColor={{ from: 'color' }}
                    arcLabelsSkipAngle={10}
                    arcLabelsTextColor="#ffffff"
                    legends={[]}
                  />
                </div>
              </div>
              {/* Decorative shadow */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-200/20 to-orange-300/30 rounded-2xl transform translate-x-2 translate-y-2 -z-10"></div>
            </div>
            
            {/* Details Section */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                  <h4 className="text-xl font-bold text-gray-800">Project Expenses</h4>
                  <span className="ml-auto text-2xl font-bold text-orange-500">90%</span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Direct funding for our programs including education support, healthcare initiatives, women empowerment, and community development projects.
                </p>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                  <h4 className="text-xl font-bold text-gray-800">Administrative Cost</h4>
                  <span className="ml-auto text-2xl font-bold text-blue-500">7%</span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Essential operational expenses including staff salaries, office maintenance, utilities, and organizational management costs.
                </p>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <h4 className="text-xl font-bold text-gray-800">Future Reserves</h4>
                  <span className="ml-auto text-2xl font-bold text-green-500">2.6%</span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Strategic reserves for expanding programs, emergency response, and ensuring sustainability of our long-term initiatives.
                </p>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                  <h4 className="text-xl font-bold text-gray-800">Depreciation</h4>
                  <span className="ml-auto text-2xl font-bold text-yellow-500">0.4%</span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Accounting for the depreciation of assets including equipment, vehicles, and infrastructure used in our operations.
                </p>
              </div>
              
              {/* Trust Badge */}
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <h4 className="text-lg font-bold">Transparency Commitment</h4>
                </div>
                <p className="text-orange-100">
                  We maintain complete financial transparency and undergo regular audits to ensure your trust is well-placed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Board Members Section - Commented out for now */}
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6">Our Board</h2>
          <p className="text-gray-600">Led by experienced professionals dedicated to our mission</p>
        </div>
        <div className="flex justify-center">
          <div className="text-center max-w-lg">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full transform rotate-6"></div>
              <img 
                src="https://unweanedchildcarefoundation.org/wp-content/uploads/2024/07/board.jpg"
                alt="Mr. Dayananda G R"
                className="relative w-48 h-48 object-cover rounded-full mx-auto mb-6 border-4 border-white shadow-xl"
              />
            </div>
            <h3 className="text-2xl font-bold mb-4">Mr. Dayananda G R</h3>
            <p className="text-gray-600 leading-relaxed">
              Masters Of Business Management in LONDON, Company Secretary, and Qualified in Sports injury prevention and rehabilitation.
            </p>
          </div>
        </div>
      </div> */}

      {/* Team Section - Commented out for now */}
      {/* <div className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-6">Our Team</h2>
            <p className="text-gray-600">Dedicated professionals working towards positive change</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300">
              <div className="relative">
                <img 
                  src="https://unweanedchildcarefoundation.org/wp-content/uploads/2025/01/suzen.jpg"
                  alt="Ms. Suzannah"
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Ms. Suzannah Pamela Wilson Lyngdoh</h3>
                <p className="text-gray-600">
                  Program Coordinator with 6 years of experience in making children smile.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300">
              <div className="relative">
                <img 
                  src="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg"
                  alt="Mr. Rahul Sharma"
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Mr. Rahul Sharma</h3>
                <p className="text-gray-600">
                  Education Program Director with 8 years of experience in curriculum development.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300">
              <div className="relative">
                <img 
                  src="https://images.pexels.com/photos/3767392/pexels-photo-3767392.jpeg"
                  alt="Ms. Priya Patel"
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Ms. Priya Patel</h3>
                <p className="text-gray-600">
                  Community Outreach Manager specializing in rural development programs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {/* Footer */}
      <Footer 
        logo="https://unweanedchildcarefoundation.org/wp-content/uploads/2022/07/uccf-logo.png"
        contactInfo={contactInfo}
        navigation={footerNavigation}
      />
    </div>
  );
};

export default About;