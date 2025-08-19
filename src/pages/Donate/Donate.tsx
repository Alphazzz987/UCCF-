import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Heart, CreditCard, Building2, Wallet, IndianRupee, QrCode } from 'lucide-react';
import Footer from '../../components/Footer';
import { footerNavigation, contactInfo } from '../../data/mockData';

const Donate = () => {
  const danamojoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    // Load danamojo widget script
    const script = document.createElement('script');
    script.src = 'https://danamojo.org/dm/js/widget.js';
    script.type = 'text/javascript';
    script.async = true;
    
    script.onload = () => {
      // Initialize the widget after script loads
      if (danamojoRef.current) {
        // Create the widget container with proper attributes
        const container = danamojoRef.current;
        container.innerHTML = `
          <div id="dmScriptContainer" style="display:none;">
            <a href="#">Donate Now</a>
          </div>
          <div id="ngoContentContainer" iNGOId="1072" oDisplay="product" oDisplayTab="once,monthly" oQRCode="YES">
            <center><img alt="please wait..." src="https://danamojo.org/dm/css/images/loading.gif"/></center>
          </div>
        `;
        
        // Add the timeout logic for fallback message
        setTimeout(() => {
          const ngoContainer = document.getElementById('ngoContentContainer');
          if (ngoContainer && ngoContainer.innerHTML.length < 40) {
            ngoContainer.innerHTML = "<center> <p style='color:#a94442;'>we are sorry that our systems are down. we will be up shortly. apologies for the inconvenience.</p></center>";
          }
        }, 20000);
      }
    };

    script.onerror = () => {
      // Handle script loading error
      if (danamojoRef.current) {
        danamojoRef.current.innerHTML = `
          <div class="text-center p-8">
            <p class="text-red-500 mb-4">Unable to load donation widget</p>
            <p class="text-gray-600">Please use the bank transfer or UPI options below</p>
          </div>
        `;
      }
    };

    document.head.appendChild(script);

    // Cleanup function
    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    amount: '',
    pan: '',
    address: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  const bankDetails = [
    {
      bankName: 'IDFC FIRST',
      branch: 'BANGALORE - ELECTRONIC CITY BRANCH',
      accountName: 'UNWEANED CHILD CARE FOUNDATION',
      accountNo: '10108793980',
      ifsc: 'IDFB0080189',
      swiftCode: 'IDFBINBBMUM',
      panCard: 'AABTU2304C',
      certificates: ['Unweaned-12A_10AC', '80G_Certificate']
    },
    {
      bankName: 'RBL Bank',
      branch: 'HRBR -LAYOUT BRANCH',
      accountName: 'UNWEANED CHILD CARE FOUNDATION',
      accountNo: '409002178753',
      ifsc: 'RATN0000369',
      panCard: 'AABTU2304C'
    }
  ];

  const upiDetails = {
    name: 'UNWEANED CHILD CARE FOUNDATION',
    handle: '9986645529161@paytm'
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <div 
          className="relative py-24 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/6646467/pexels-photo-6646467.jpeg')"
          }}
        >
          <div className="absolute inset-0 bg-black opacity-60"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-bold mb-6 text-white">Support Our Cause</h1>
            <div className="flex items-center justify-center space-x-3 text-white">
              <a href="/" className="text-white hover:text-orange-500 transition-colors">Home</a>
              <ArrowRight className="w-4 h-4" />
              <span className="text-orange-500">Donate</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Introduction */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Heart className="w-16 h-16 text-orange-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-6">Make a Difference Today</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Your generous donation helps us continue our mission of empowering communities and changing lives. Every contribution, no matter how small, makes a significant impact in creating positive change.
            </p>
          </div>

          {/* Donation Widget - Full Width */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6 text-center">Make a Donation</h3>
              <div ref={danamojoRef} className="min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading donation widget...</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bank Details - Below Widget */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <div className="space-y-8">
              {/* IDFC FIRST Bank */}
              {bankDetails.map((bank, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Building2 className="w-8 h-8 text-orange-500" />
                    <h3 className="text-2xl font-bold">{bank.bankName}</h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-500">Account Name</p>
                      <p className="font-medium">{bank.accountName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Branch</p>
                      <p className="font-medium">{bank.branch}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Account Number</p>
                      <p className="font-medium">{bank.accountNo}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">IFSC Code</p>
                      <p className="font-medium">{bank.ifsc}</p>
                    </div>
                    {bank.swiftCode && (
                      <div>
                        <p className="text-sm text-gray-500">SWIFT Code</p>
                        <p className="font-medium">{bank.swiftCode}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm text-gray-500">PAN Card</p>
                      <p className="font-medium">{bank.panCard}</p>
                    </div>
                    {bank.certificates && (
                      <div>
                        <p className="text-sm text-gray-500">Certificates</p>
                        <ul className="list-disc list-inside">
                          {bank.certificates.map((cert, i) => (
                            <li key={i} className="font-medium">{cert}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* UPI Details */}
            <div className="space-y-8">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex items-center gap-3 mb-6">
                  <QrCode className="w-8 h-8 text-orange-500" />
                  <h3 className="text-2xl font-bold">UPI Payment</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="font-medium">{upiDetails.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">UPI Handle</p>
                    <p className="font-medium">{upiDetails.handle}</p>
                  </div>
                </div>
              </div>
            </div>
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

export default Donate;