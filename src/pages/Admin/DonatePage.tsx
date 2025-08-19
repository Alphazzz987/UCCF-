import React, { useState, useEffect } from 'react';
import { Save, Edit2, DollarSign } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';

interface BankDetail {
  id: string;
  bankName: string;
  branch: string;
  accountName: string;
  accountNo: string;
  ifsc: string;
  swiftCode?: string;
  panCard: string;
  certificates?: string[];
}

interface UpiDetail {
  name: string;
  handle: string;
}

interface DonateContent {
  heroTitle: string;
  heroDescription: string;
  bankDetails: BankDetail[];
  upiDetails: UpiDetail;
}

const DonatePage = () => {
  const [donateContent, setDonateContent] = useState<DonateContent>({
    heroTitle: 'Support Our Cause',
    heroDescription: 'Your generous donation helps us continue our mission of empowering communities and changing lives. Every contribution, no matter how small, makes a significant impact in creating positive change.',
    bankDetails: [
      {
        id: '1',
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
        id: '2',
        bankName: 'RBL Bank',
        branch: 'HRBR -LAYOUT BRANCH',
        accountName: 'UNWEANED CHILD CARE FOUNDATION',
        accountNo: '409002178753',
        ifsc: 'RATN0000369',
        panCard: 'AABTU2304C'
      }
    ],
    upiDetails: {
      name: 'UNWEANED CHILD CARE FOUNDATION',
      handle: '9986645529161@paytm'
    }
  });

  const [isEditing, setIsEditing] = useState<'hero' | 'bank' | 'upi' | null>(null);
  const [editingBankId, setEditingBankId] = useState<string | null>(null);
  const [notification, setNotification] = useState<{
    show: boolean;
    message: string;
    type: 'success' | 'error';
  }>({
    show: false,
    message: '',
    type: 'success'
  });

  // Reset state when navigating to this page
  useEffect(() => {
    setIsEditing(null);
    setEditingBankId(null);
  }, []);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({
      show: true,
      message,
      type
    });
    setTimeout(() => {
      setNotification(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  const handleSave = (section: 'hero' | 'bank' | 'upi') => {
    showNotification('Content updated successfully!', 'success');
    setIsEditing(null);
    setEditingBankId(null);
  };

  const handleHeroChange = (field: 'heroTitle' | 'heroDescription', value: string) => {
    setDonateContent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleBankChange = (bankId: string, field: string, value: string) => {
    setDonateContent(prev => ({
      ...prev,
      bankDetails: prev.bankDetails.map(bank =>
        bank.id === bankId ? { ...bank, [field]: value } : bank
      )
    }));
  };

  const handleUpiChange = (field: 'name' | 'handle', value: string) => {
    setDonateContent(prev => ({
      ...prev,
      upiDetails: {
        ...prev.upiDetails,
        [field]: value
      }
    }));
  };

  return (
    <AdminLayout>
      {notification.show && (
        <div className={`fixed top-4 right-4 z-50 px-4 py-2 rounded-lg text-white ${
          notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        }`}>
          {notification.message}
        </div>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Hero Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-orange-500" />
              Hero Section
            </h2>
            <button
              onClick={() => setIsEditing('hero')}
              className="text-orange-500 hover:text-orange-600 flex items-center gap-2"
            >
              <Edit2 size={16} />
              Edit
            </button>
          </div>
          
          {isEditing === 'hero' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hero Title
                </label>
                <input
                  type="text"
                  value={donateContent.heroTitle}
                  onChange={(e) => handleHeroChange('heroTitle', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hero Description
                </label>
                <textarea
                  value={donateContent.heroDescription}
                  onChange={(e) => handleHeroChange('heroDescription', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  rows={4}
                />
              </div>
              <button
                onClick={() => handleSave('hero')}
                className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-medium mb-3">{donateContent.heroTitle}</h3>
              <p className="text-gray-600">{donateContent.heroDescription}</p>
            </div>
          )}
        </div>

        {/* Bank Details Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Bank Details</h2>
          </div>
          
          <div className="space-y-6">
            {donateContent.bankDetails.map((bank) => (
              <div key={bank.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium">{bank.bankName}</h3>
                  <button
                    onClick={() => {
                      setIsEditing('bank');
                      setEditingBankId(bank.id);
                    }}
                    className="text-orange-500 hover:text-orange-600 flex items-center gap-2"
                  >
                    <Edit2 size={16} />
                    Edit
                  </button>
                </div>
                
                {isEditing === 'bank' && editingBankId === bank.id ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Bank Name</label>
                      <input
                        type="text"
                        value={bank.bankName}
                        onChange={(e) => handleBankChange(bank.id, 'bankName', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Branch</label>
                      <input
                        type="text"
                        value={bank.branch}
                        onChange={(e) => handleBankChange(bank.id, 'branch', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Account Name</label>
                      <input
                        type="text"
                        value={bank.accountName}
                        onChange={(e) => handleBankChange(bank.id, 'accountName', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Account Number</label>
                      <input
                        type="text"
                        value={bank.accountNo}
                        onChange={(e) => handleBankChange(bank.id, 'accountNo', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">IFSC Code</label>
                      <input
                        type="text"
                        value={bank.ifsc}
                        onChange={(e) => handleBankChange(bank.id, 'ifsc', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">SWIFT Code (Optional)</label>
                      <input
                        type="text"
                        value={bank.swiftCode || ''}
                        onChange={(e) => handleBankChange(bank.id, 'swiftCode', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">PAN Card</label>
                      <input
                        type="text"
                        value={bank.panCard}
                        onChange={(e) => handleBankChange(bank.id, 'panCard', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <button
                        onClick={() => handleSave('bank')}
                        className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                      >
                        <Save className="w-4 h-4" />
                        Save Changes
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Account Name:</span>
                      <p className="font-medium">{bank.accountName}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Branch:</span>
                      <p className="font-medium">{bank.branch}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Account Number:</span>
                      <p className="font-medium">{bank.accountNo}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">IFSC Code:</span>
                      <p className="font-medium">{bank.ifsc}</p>
                    </div>
                    {bank.swiftCode && (
                      <div>
                        <span className="text-gray-500">SWIFT Code:</span>
                        <p className="font-medium">{bank.swiftCode}</p>
                      </div>
                    )}
                    <div>
                      <span className="text-gray-500">PAN Card:</span>
                      <p className="font-medium">{bank.panCard}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* UPI Details Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">UPI Payment Details</h2>
            <button
              onClick={() => setIsEditing('upi')}
              className="text-orange-500 hover:text-orange-600 flex items-center gap-2"
            >
              <Edit2 size={16} />
              Edit
            </button>
          </div>
          
          {isEditing === 'upi' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  UPI Name
                </label>
                <input
                  type="text"
                  value={donateContent.upiDetails.name}
                  onChange={(e) => handleUpiChange('name', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  UPI Handle
                </label>
                <input
                  type="text"
                  value={donateContent.upiDetails.handle}
                  onChange={(e) => handleUpiChange('handle', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => handleSave('upi')}
                className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <span className="text-gray-500">Name:</span>
                <p className="font-medium">{donateContent.upiDetails.name}</p>
              </div>
              <div>
                <span className="text-gray-500">UPI Handle:</span>
                <p className="font-medium">{donateContent.upiDetails.handle}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default DonatePage;