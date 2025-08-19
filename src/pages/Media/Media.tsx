import React, { useState, useEffect } from 'react';
import { ArrowRight, Calendar, MapPin, ChevronLeft, ChevronRight, X, Eye } from 'lucide-react';
import Footer from '../../components/Footer';
import { footerNavigation, contactInfo } from '../../data/mockData';

const Media = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const postsPerPage = 6;

  // Sample media posts data
  const allMediaPosts = [
    {
      id: '1',
      title: 'Education Support Drive',
      date: '2024-03-15',
      venue: 'Rural School, Karnataka',
      description: 'Distributed educational materials to 200+ students in rural areas, providing them with books, stationery, and digital learning resources.',
      coverImage: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(146%20of%20215).JPG?alt=media&token=4d7f27e6-9be8-408c-b10b-d7bdf5b7456d',
      gallery: [
        'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-24.JPG?alt=media&token=16028182-a27b-4e51-aa0d-7e6a245ee372',
        'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-60.JPG?alt=media&token=ab6a409b-780b-4f68-8117-c7fd84c2ac13',
        'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(145%20of%20215).JPG?alt=media&token=b6b2431c-eac7-4a87-94aa-356b1d9b560f'
      ]
    },
    {
      id: '2',
      title: 'Medical Health Camp',
      date: '2024-03-10',
      venue: 'Community Center, Bangalore',
      description: 'Free health checkups and consultations provided to 500+ individuals from underserved communities.',
      coverImage: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FMed%20camp.jpg?alt=media&token=dd96f80f-26c0-491e-a7e4-1d86f1699712',
      gallery: [
        'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fmed%20camp2.jpg?alt=media&token=f3fceead-1d06-4884-b6cd-6664b3c8f261',
        'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2F20240324_124646.jpg?alt=media&token=d18dc215-ded4-426c-81ba-6f0e543433a8'
      ]
    },
    {
      id: '3',
      title: 'Women Empowerment Workshop',
      date: '2024-03-05',
      venue: 'Training Center, Tamil Nadu',
      description: 'Skill development training for women in tailoring and handicrafts, empowering them to become financially independent.',
      coverImage: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Funnamed%20(8).jpg?alt=media&token=3289261e-bdd9-4c3c-938e-5b359c078f80',
      gallery: [
        'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(25%20of%2057).JPG?alt=media&token=f947247a-9124-4269-8f62-e182537f3590'
      ]
    },
    {
      id: '4',
      title: 'Scholarship Award Ceremony',
      date: '2024-02-28',
      venue: 'Conference Hall, Bangalore',
      description: 'Awarded scholarships to 50 deserving students pursuing higher education in medicine and engineering.',
      coverImage: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(37%20of%2057).JPG?alt=media&token=cf95a210-d882-4b79-bd56-93e4fb962022',
      gallery: [
        'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-52.JPG?alt=media&token=41936179-b460-4d89-aa38-14b5381a7e24'
      ]
    },
    {
      id: '5',
      title: 'E-Learning Initiative Launch',
      date: '2024-02-20',
      venue: 'Digital Learning Center',
      description: 'Launched digital learning platform providing online education access to children in remote areas.',
      coverImage: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Funnamed%20(4).jpg?alt=media&token=fbffa984-2d91-4298-baeb-dcfbabb5383b',
      gallery: [
        'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fe%20%3Blearn.jpg?alt=media&token=c05e5c93-c317-4bc9-b6d2-85815fa7651c'
      ]
    },
    {
      id: '6',
      title: 'Community Development Project',
      date: '2024-02-15',
      venue: 'Rural Village, Karnataka',
      description: 'Infrastructure development project improving water access and sanitation facilities for 1000+ families.',
      coverImage: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fcommunity%20Development.JPG?alt=media&token=5942e136-8076-44a0-a968-e5623e3dd1f5',
      gallery: [
        'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fcommunity%20buliding.JPG?alt=media&token=56e85c67-5ee0-4c59-82f7-cecd2f413216'
      ]
    },
    {
      id: '7',
      title: 'Rural Education Outreach',
      date: '2024-02-10',
      venue: 'Remote Village School',
      description: 'Extended our education support to remote villages, setting up new learning centers and providing teacher training.',
      coverImage: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-24.JPG?alt=media&token=16028182-a27b-4e51-aa0d-7e6a245ee372',
      gallery: []
    },
    {
      id: '8',
      title: 'Health Awareness Campaign',
      date: '2024-02-05',
      venue: 'Multiple Villages',
      description: 'Conducted health awareness sessions focusing on preventive care and hygiene practices in rural communities.',
      coverImage: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2F20240324_124646.jpg?alt=media&token=d18dc215-ded4-426c-81ba-6f0e543433a8',
      gallery: []
    },
    {
      id: '9',
      title: 'Skills Training Workshop',
      date: '2024-01-30',
      venue: 'Community Center',
      description: 'Organized comprehensive skills training for youth focusing on employability and entrepreneurship development.',
      coverImage: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(145%20of%20215).JPG?alt=media&token=b6b2431c-eac7-4a87-94aa-356b1d9b560f',
      gallery: []
    },
    {
      id: '10',
      title: 'Digital Literacy Program',
      date: '2024-01-25',
      venue: 'Technology Center',
      description: 'Introduced digital literacy programs for adults and children to bridge the technology gap in rural areas.',
      coverImage: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fe%20%3Blearn.jpg?alt=media&token=c05e5c93-c317-4bc9-b6d2-85815fa7651c',
      gallery: []
    },
    {
      id: '11',
      title: 'Nutrition Support Program',
      date: '2024-01-20',
      venue: 'School Premises',
      description: 'Launched nutrition support program providing healthy meals to children in government schools.',
      coverImage: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(25%20of%2057).JPG?alt=media&token=f947247a-9124-4269-8f62-e182537f3590',
      gallery: []
    },
    {
      id: '12',
      title: 'Environmental Conservation Drive',
      date: '2024-01-15',
      venue: 'Local Communities',
      description: 'Organized tree plantation and environmental awareness programs involving local communities and schools.',
      coverImage: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fcommunity%20buliding.JPG?alt=media&token=56e85c67-5ee0-4c59-82f7-cecd2f413216',
      gallery: []
    }
  ];

  // Get latest 6 posts for featured section
  const latestPosts = allMediaPosts.slice(0, 6);

  // Calculate pagination for all posts
  const totalPages = Math.ceil(allMediaPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = allMediaPosts.slice(startIndex, startIndex + postsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to all posts section
    document.getElementById('all-posts')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openModal = (post: any) => {
    setSelectedPost(post);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeModal = () => {
    setSelectedPost(null);
    setIsModalOpen(false);
    document.body.style.overflow = 'unset'; // Restore scrolling
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div 
        className="relative h-[400px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(145%20of%20215).JPG?alt=media&token=b6b2431c-eac7-4a87-94aa-356b1d9b560f')",
          backgroundSize: 'cover',
          backgroundPosition: 'center 20%'
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-4">Media & Updates</h1>
            <div className="flex items-center justify-center space-x-3 text-white">
              <a href="/" className="hover:text-orange-500 transition-colors">Home</a>
              <ArrowRight className="w-4 h-4" />
              <span className="text-orange-500">Media</span>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Updates Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Latest Updates</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay updated with our recent activities, events, and impact stories from the field.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <div className="flex items-center text-gray-600 mb-2 text-sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{new Date(post.date).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600 mb-4 text-sm">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{post.venue}</span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                    {post.description}
                  </p>
                  
                  {/* Gallery Preview */}
                  {post.gallery.length > 0 && (
                    <div className="mb-4">
                      <div className="flex gap-2 overflow-x-auto">
                        {post.gallery.slice(0, 3).map((img, index) => (
                          <img
                            key={index}
                            src={img}
                            alt={`Gallery ${index + 1}`}
                            className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                          />
                        ))}
                        {post.gallery.length > 3 && (
                          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 text-xs font-medium flex-shrink-0">
                            +{post.gallery.length - 3}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  <div className="mt-auto pt-4">
                    <button
                      onClick={() => openModal(post)}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium"
                    >
                      <Eye size={16} />
                      Read More
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* All Posts Section */}
      <section id="all-posts" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">All Posts</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse through all our activities and updates from our ongoing programs and initiatives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {currentPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <div className="flex items-center text-gray-600 mb-2 text-sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{new Date(post.date).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600 mb-4 text-sm">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{post.venue}</span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                    {post.description}
                  </p>
                  
                  {/* Gallery Preview */}
                  {post.gallery.length > 0 && (
                    <div className="mb-4">
                      <div className="flex gap-2 overflow-x-auto">
                        {post.gallery.slice(0, 3).map((img, index) => (
                          <img
                            key={index}
                            src={img}
                            alt={`Gallery ${index + 1}`}
                            className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                          />
                        ))}
                        {post.gallery.length > 3 && (
                          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 text-xs font-medium flex-shrink-0">
                            +{post.gallery.length - 3}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  <div className="mt-auto pt-4">
                    <button
                      onClick={() => openModal(post)}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium"
                    >
                      <Eye size={16} />
                      Read More
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg ${
                  currentPage === 1
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-600 hover:text-orange-500 hover:bg-orange-50'
                } transition-colors`}
              >
                <ChevronLeft size={20} />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    currentPage === page
                      ? 'bg-orange-500 text-white'
                      : 'text-gray-600 hover:text-orange-500 hover:bg-orange-50'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg ${
                  currentPage === totalPages
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-600 hover:text-orange-500 hover:bg-orange-50'
                } transition-colors`}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Modal Popup */}
      {isModalOpen && selectedPost && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-start md:items-center justify-center p-2 md:p-4">
          <div className="bg-white rounded-lg md:rounded-xl w-full max-w-4xl max-h-[95vh] md:max-h-[90vh] overflow-y-auto mt-2 md:mt-0">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 md:p-6 flex justify-between items-start md:items-center">
              <h2 className="text-lg md:text-2xl font-bold text-gray-800 pr-4 leading-tight">{selectedPost.title}</h2>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
              >
                <X size={20} md:size={24} className="text-gray-600" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4 md:p-6">
              {/* Cover Image */}
              <div className="mb-6">
                <img
                  src={selectedPost.coverImage}
                  alt={selectedPost.title}
                  className="w-full h-48 md:h-64 lg:h-80 object-cover rounded-lg"
                />
              </div>

              {/* Event Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                <div className="flex items-center gap-3 p-3 md:p-4 bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5 md:w-6 md:h-6 text-orange-500 flex-shrink-0" />
                  <div>
                    <p className="text-xs md:text-sm text-gray-600">Event Date</p>
                    <p className="font-semibold text-gray-800 text-sm md:text-base">
                      {new Date(selectedPost.date).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 md:p-4 bg-gray-50 rounded-lg">
                  <MapPin className="w-5 h-5 md:w-6 md:h-6 text-orange-500 flex-shrink-0" />
                  <div>
                    <p className="text-xs md:text-sm text-gray-600">Location</p>
                    <p className="font-semibold text-gray-800 text-sm md:text-base">{selectedPost.venue}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Event Details</h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base lg:text-lg">
                  {selectedPost.description}
                </p>
              </div>

              {/* Gallery */}
              {selectedPost.gallery.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Event Gallery</h3>
                  <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4">
                    {selectedPost.gallery.map((img: string, index: number) => (
                      <div key={index} className="relative group">
                        <img
                          src={img}
                          alt={`Gallery ${index + 1}`}
                          className="w-full h-48 object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300 rounded-lg"></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Call to Action */}
              <div className="text-center pt-4 border-t border-gray-200">
                <p className="text-gray-600 mb-4 text-sm md:text-base">
                  Want to support similar initiatives? Join us in making a difference.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                  <a
                    href="/donate"
                    className="inline-flex items-center justify-center px-4 md:px-6 py-2 md:py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium text-sm md:text-base"
                  >
                    Donate Now
                  </a>
                  <a
                    href="/volunteers"
                    className="inline-flex items-center justify-center px-4 md:px-6 py-2 md:py-3 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors font-medium text-sm md:text-base"
                  >
                    Become a Volunteer
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Stay Connected
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Follow our journey and be part of the positive change we're creating in communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/volunteers"
              className="inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium"
            >
              Become a Volunteer
            </a>
            <a
              href="/donate"
              className="inline-flex items-center px-6 py-3 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors font-medium"
            >
              Support Our Work
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer 
        logo="https://unweanedchildcarefoundation.org/wp-content/uploads/2022/07/uccf-logo.png"
        contactInfo={contactInfo}
        navigation={footerNavigation}
      />
    </div>
  );
};

export default Media;