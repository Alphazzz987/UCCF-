import React, { useState, useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import Footer from '../../components/Footer';
import { footerNavigation, contactInfo } from '../../data/mockData';

const Gallery = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      id: '1',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(146%20of%20215).JPG?alt=media&token=4d7f27e6-9be8-408c-b10b-d7bdf5b7456d',
      aspectRatio: '4/3',
      dimensions: '16x12',
      caption: 'Child Sponsorship Program'
    },
    {
      id: '2',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-24.JPG?alt=media&token=16028182-a27b-4e51-aa0d-7e6a245ee372',
      aspectRatio: '2/3',
      dimensions: '16x24',
      caption: 'Education Support Activities'
    },
    {
      id: '3',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-60.JPG?alt=media&token=ab6a409b-780b-4f68-8117-c7fd84c2ac13',
      aspectRatio: '5/4',
      dimensions: '20x16',
      caption: 'Community Engagement Programs'
    },
    {
      id: '4',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Funnamed%20(8).jpg?alt=media&token=3289261e-bdd9-4c3c-938e-5b359c078f80',
      aspectRatio: '2/3',
      dimensions: '20x30',
      caption: 'Women Empowerment Training'
    },
    {
      id: '5',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FMed%20camp.jpg?alt=media&token=dd96f80f-26c0-491e-a7e4-1d86f1699712',
      aspectRatio: '5/4',
      dimensions: '20x16',
      caption: 'Medical Camps'
    },
    {
      id: '6',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fmed%20camp2.jpg?alt=media&token=f3fceead-1d06-4884-b6cd-6664b3c8f261',
      aspectRatio: '3/4',
      dimensions: '15x20',
      caption: 'Healthcare Support Services'
    },
    {
      id: '7',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(37%20of%2057).JPG?alt=media&token=cf95a210-d882-4b79-bd56-93e4fb962022',
      aspectRatio: '4/3',
      dimensions: '16x12',
      caption: 'Scholarship Program'
    },
    {
      id: '8',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-52.JPG?alt=media&token=41936179-b460-4d89-aa38-14b5381a7e24',
      aspectRatio: '3/4',
      dimensions: '15x20',
      caption: 'Student Achievement Ceremony'
    },
    {
      id: '9',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Funnamed%20(4).jpg?alt=media&token=fbffa984-2d91-4298-baeb-dcfbabb5383b',
      aspectRatio: '4/3',
      dimensions: '16x12',
      caption: 'E-Learning Classes'
    },
    {
      id: '10',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fe%20%3Blearn.jpg?alt=media&token=c05e5c93-c317-4bc9-b6d2-85815fa7651c',
      aspectRatio: '5/4',
      dimensions: '20x16',
      caption: 'Digital Learning Platform'
    },
    {
      id: '11',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(25%20of%2057).JPG?alt=media&token=f947247a-9124-4269-8f62-e182537f3590',
      aspectRatio: '4/3',
      dimensions: '16x12',
      caption: 'Community Development'
    },
    {
      id: '12',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fcommunity%20Development.JPG?alt=media&token=5942e136-8076-44a0-a968-e5623e3dd1f5',
      aspectRatio: '3/4',
      dimensions: '15x20',
      caption: 'Community Building Projects'
    },
    {
      id: '13',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fcommunity%20buliding.JPG?alt=media&token=56e85c67-5ee0-4c59-82f7-cecd2f413216',
      aspectRatio: '4/3',
      dimensions: '16x12',
      caption: 'Infrastructure Development'
    },
    {
      id: '14',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FUnweaned%20(145%20of%20215).JPG?alt=media&token=b6b2431c-eac7-4a87-94aa-356b1d9b560f',
      aspectRatio: '5/4',
      dimensions: '20x16',
      caption: 'Program Activities'
    },
    {
      id: '15',
      src: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2F20240324_124646.jpg?alt=media&token=d18dc215-ded4-426c-81ba-6f0e543433a8',
      aspectRatio: '4/3',
      dimensions: '16x12',
      caption: 'Field Activities'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div 
        className="relative py-24 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: "url('https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-60.JPG?alt=media&token=ab6a409b-780b-4f68-8117-c7fd84c2ac13')",
          backgroundPosition: 'center 90%'
        }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6 text-white">Our Gallery</h1>
          <div className="flex items-center justify-center space-x-3 text-white">
            <a href="/" className="text-white hover:text-orange-500 transition-colors">Home</a>
            <ArrowRight className="w-4 h-4" />
            <span className="text-orange-500">Gallery</span>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md"
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="aspect-[4/3]">
                <img
                  src={image.src}
                  alt={image.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-medium mb-1">{image.caption}</p>
                  <p className="text-white/80 text-sm">{image.dimensions}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <img
            src={selectedImage}
            alt="Gallery preview"
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Footer */}
      <Footer 
        logo="https://unweanedchildcarefoundation.org/wp-content/uploads/2022/07/uccf-logo.png"
        contactInfo={contactInfo}
        navigation={footerNavigation}
      />
    </div>
  );
};

export default Gallery;