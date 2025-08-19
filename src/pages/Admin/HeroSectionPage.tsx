import React, { useState, useEffect } from 'react';
import { Upload, Search, Edit2, Trash2, Check, X, Calendar } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';

interface HeroItem {
  id: string;
  image: string;
  title: string;
  description: string;
  date: string;
  isActive: boolean;
}

const HeroSectionPage = () => {
  const [activeTab, setActiveTab] = useState<'posts' | 'upload'>('posts');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroItems, setHeroItems] = useState<HeroItem[]>([
    {
      id: '1',
      image: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2FLastBatch-60.JPG?alt=media&token=ab6a409b-780b-4f68-8117-c7fd84c2ac13',
      title: 'Empowering Communities Through Education',
      description: 'Join us in our mission to create brighter futures for underprivileged children',
      date: '2024-03-15',
      isActive: true
    },
    {
      id: '2',
      image: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2F20240324_124646.jpg?alt=media&token=d18dc215-ded4-426c-81ba-6f0e543433a8',
      title: 'Healthcare for the Underserved',
      description: 'Bringing essential medical services to communities in need',
      date: '2024-03-10',
      isActive: true
    },
    {
      id: '3',
      image: 'https://firebasestorage.googleapis.com/v0/b/dbms-lams.appspot.com/o/uccf%2Fmed%20camp2.jpg?alt=media&token=f3fceead-1d06-4884-b6cd-6664b3c8f261',
      title: 'Supporting Women\'s Development',
      description: 'Providing women with skills and opportunities to become self-reliant',
      date: '2024-03-05',
      isActive: false
    }
  ]);

  const [currentItem, setCurrentItem] = useState<HeroItem>({
    id: '',
    image: '',
    title: '',
    description: '',
    date: '',
    isActive: true
  });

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
    setActiveTab('posts');
    setSearchQuery('');
    setCurrentItem({
      id: '',
      image: '',
      title: '',
      description: '',
      date: '',
      isActive: true
    });
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setCurrentItem(prev => ({
        ...prev,
        image: imageUrl
      }));
    }
  };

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

  const handleEdit = (item: HeroItem) => {
    setCurrentItem(item);
    setActiveTab('upload');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this hero item?')) {
      setHeroItems(prev => prev.filter(item => item.id !== id));
      showNotification('Hero item deleted successfully!', 'success');
    }
  };

  const toggleActive = (id: string) => {
    setHeroItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, isActive: !item.isActive } : item
      )
    );
    showNotification('Status updated successfully!', 'success');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentItem.id) {
      setHeroItems(prev =>
        prev.map(item =>
          item.id === currentItem.id ? currentItem : item
        )
      );
      showNotification('Hero item updated successfully!', 'success');
    } else {
      setHeroItems(prev => [
        ...prev,
        { ...currentItem, id: Math.random().toString(36).substr(2, 9) }
      ]);
      showNotification('Hero item added successfully!', 'success');
    }
    setActiveTab('posts');
    setCurrentItem({
      id: '',
      image: '',
      title: '',
      description: '',
      date: '',
      isActive: true
    });
  };

  const filteredItems = heroItems.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      {notification.show && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-lg text-white ${
          notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        }`}>
          {notification.type === 'success' ? (
            <Check size={20} />
          ) : (
            <X size={20} />
          )}
          {notification.message}
        </div>
      )}

      <div className="mb-8 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div className="flex space-x-8">
            <button
              onClick={() => {
                setActiveTab('posts');
                setCurrentItem({
                  id: '',
                  image: '',
                  title: '',
                  description: '',
                  isActive: true
                });
              }}
              className={`py-4 px-2 relative ${
                activeTab === 'posts'
                  ? 'text-orange-500'
                  : 'text-gray-500 hover:text-gray-700'
              } transition-colors duration-200 text-sm font-medium`}
            >
              Active Hero Items
              {activeTab === 'posts' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 rounded-full"></div>
              )}
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className={`py-4 px-2 relative ${
                activeTab === 'upload'
                  ? 'text-orange-500'
                  : 'text-gray-500 hover:text-gray-700'
              } transition-colors duration-200 text-sm font-medium`}
            >
              {currentItem.id ? 'Edit Hero Item' : 'Add New Hero Item'}
              {activeTab === 'upload' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 rounded-full"></div>
              )}
            </button>
          </div>
          
          {activeTab === 'posts' && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none h-4 w-4" />
              <input
                type="text"
                placeholder="Search hero items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-9 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-gray-300"
              />
            </div>
          )}
        </div>
      </div>

      {activeTab === 'posts' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-sm overflow-hidden group border">
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 left-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {item.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => toggleActive(item.id)}
                    className={`p-2 rounded-full shadow-md hover:scale-110 transition-all ${
                      item.isActive 
                        ? 'bg-red-500 hover:bg-red-600 text-white' 
                        : 'bg-green-500 hover:bg-green-600 text-white'
                    }`}
                    title={item.isActive ? 'Deactivate' : 'Activate'}
                  >
                    {item.isActive ? <X size={16} /> : <Check size={16} />}
                  </button>
                  <button
                    onClick={() => handleEdit(item)}
                    className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                  >
                    <Edit2 size={16} className="text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                  >
                    <Trash2 size={16} className="text-red-600" />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2 line-clamp-2">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Calendar size={12} />
                    <span>{new Date(item.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hero Image
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="hero-image"
                />
                <label
                  htmlFor="hero-image"
                  className="flex flex-col items-center justify-center cursor-pointer"
                >
                  {currentItem.image ? (
                    <div className="relative w-full h-64">
                      <img
                        src={currentItem.image}
                        alt="Hero preview"
                        className="w-full h-full object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentItem(prev => ({ ...prev, image: '' }));
                        }}
                        className="absolute top-2 right-2 bg-white p-1 rounded-full shadow-md"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <Upload className="w-12 h-12 text-gray-400" />
                      <span className="mt-2 text-sm text-gray-500">
                        Click to upload hero image
                      </span>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={currentItem.title}
                  onChange={(e) => setCurrentItem(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={currentItem.date}
                  onChange={(e) => setCurrentItem(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
            </div>


            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={currentItem.description}
                onChange={(e) => setCurrentItem(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="isActive"
                checked={currentItem.isActive}
                onChange={(e) => setCurrentItem(prev => ({ ...prev, isActive: e.target.checked }))}
                className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
              />
              <label htmlFor="isActive" className="ml-2 block text-sm text-gray-900">
                Set as active (will be displayed on homepage)
              </label>
            </div>

            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('posts');
                  setCurrentItem({
                    id: '',
                    image: '',
                    title: '',
                    description: '',
                    date: '',
                    isActive: true
                  });
                }}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                {currentItem.id ? 'Update Hero Item' : 'Add Hero Item'}
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminLayout>
  );
};

export default HeroSectionPage;