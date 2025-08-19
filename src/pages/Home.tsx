import React, { useEffect } from 'react';
import HeroCarousel from '../components/HeroCarousel';
import MissionSection from '../components/MissionSection';
import ProgramCards from '../components/ProgramCards';
import ImpactStats from '../components/ImpactStats';
import TestimonialSection from '../components/TestimonialSection';
import VolunteerSection from '../components/VolunteerSection';
import DonationSection from '../components/DonationSection';
import DonationCTASection from '../components/DonationCTASection';
import Footer from '../components/Footer';

import { 
  heroSlides, 
  programs, 
  impactStats, 
  additionalStats,
  testimonials,
  footerNavigation,
  contactInfo
} from '../data/mockData';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <HeroCarousel slides={heroSlides} />
      
      <MissionSection
        title="WELCOME TO OUR ORGANIZATION"
        description="Our organization is a Non-Profit Organization with a main focus on enhancing public programs' effectiveness and strengthening community programs by reaching out to the socially and economically underprivileged sections of society both in rural and urban areas.\n\nWe believe in empowering communities through education, skill development, and healthcare initiatives to create lasting positive change and help people build better futures for themselves and their families."
        imageUrl="https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-60.JPG?alt=media&token=ab6a409b-780b-4f68-8117-c7fd84c2ac13"
        buttonText="Read More"
        buttonLink="/about"
      />
      
      <ImpactStats 
        stats={impactStats} 
        title="Our Impact"
        backgroundColor="bg-orange-500"
      />
      
      <ProgramCards 
        title="Our Programs"
        description="We work across multiple areas to create holistic change in communities"
        programs={programs}
      />
      
      <TestimonialSection 
        testimonials={testimonials}
        title="Success Stories"
        subtitle="Hear from the people whose lives have been transformed through our programs"
      />
      
      {/* <DonationSection /> */}
      
      <VolunteerSection
        title="Become a Volunteer"
        subtitle="Join our team of passionate volunteers who are making a difference in communities across the country. Your time and skills can help change lives."
        imageUrl="https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-52.JPG?alt=media&token=41936179-b460-4d89-aa38-14b5381a7e24"
        buttonText="JOIN WITH US"
        buttonLink="/volunteers"
      />
      
      <ImpactStats 
        stats={additionalStats} 
        backgroundColor="bg-gray-800"
      />
      
      <DonationCTASection />
      
      <Footer 
        logo="https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fuccf-logo.png?alt=media&token=08cce744-7a00-479f-974d-5c4c7956042c"
        contactInfo={contactInfo}
        navigation={footerNavigation}
      />
    </main>
  );
};

export default Home;