import React, { useState, useEffect } from 'react';
import { Upload, Search, Edit2, Trash2, Check, X, User } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';

interface SuccessStory {
  id: string;
  name: string;
  role: string;
  content: string;
  imageUrl: string;
  isActive: boolean;
  dateAdded: string;
}

const SuccessStoriesPage = () => {
  const [activeTab, setActiveTab] = useState<'posts' | 'upload'>('posts');
  const [searchQuery, setSearchQuery] = useState('');
  const [successStories, setSuccessStories] = useState<SuccessStory[]>([
    {
      id: '1',
      name: 'Sridevi',
      role: 'Student, IIT Kharagpur',
      content: 'The scholarship program has given wings to my little dreams. I would like to use this amount for my further education and I wish to create a positive impact on society.\n\nOriginally from a small tribal village in Tamil Nadu, I\'ve always been determined to become an Engineer to help those living in marginalized communities. This support means the world to me.',
      imageUrl: 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg',
      isActive: true,
      dateAdded: '2024-03-15'
    },
    {
      id: '2',
      name: 'Shantha',
      role: 'Medical Student, BAMS',
      content: 'I have been exhilarated since I got to know that I was selected for the Undergraduate Scholarship. This scholarship will help fund my education; I will use this to purchase supplies required for my medical degree.\n\nMy parents are farmers and I have three siblings. I have a clear vision about my career path, and aim to enhance research capabilities in the field of Ayurveda.',
      imageUrl: 'https://images.pexels.com/photos/4498876/pexels-photo-4498876.jpeg',
      isActive: true,
      dateAdded: '2024-03-10'
    },
    {
      id: '3',
      name: 'Lakshmi',
      role: 'Women Empowerment Program Participant',
      content: 'The tailoring training I received has changed my life. Now I can earn a living from my home while taking care of my children. I\'ve started my own small business making clothes for people in my village.\n\nI\'m grateful for the skills and confidence this program has given me. I can now contribute to my family\'s income and provide a better future for my children.',
      imageUrl: 'https://images.pexels.com/photos/8942991/pexels-photo-8942991.jpeg',
      isActive: true,
      dateAdded: '2024-03-05'
    }
  ]);

  const [currentStory, setCurrentStory] = useState<SuccessStory>({
    id: '',
    name: '',
    role: '',
    content: '',
    imageUrl: '',
    isActive: true,
    dateAdded: ''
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
    setCurrentStory({
      id: '',
      name: '',
      role: '',
      content: '',
      imageUrl: '',
      isActive: true,
      dateAdded: ''
    });
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setCurrentStory(prev => ({
        ...prev,
        imageUrl: imageUrl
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

  const handleEdit = (story: SuccessStory) => {
    setCurrentStory(story);
    setActiveTab('upload');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this success story?')) {
      setSuccessStories(prev => prev.filter(story => story.id !== id));
      showNotification('Success story deleted successfully!', 'success');
    }
  };

  const toggleActive = (id: string) => {
    setSuccessStories(prev =>
      prev.map(story =>
        story.id === id ? { ...story, isActive: !story.isActive } : story
      )
    );
    showNotification('Status updated successfully!', 'success');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStory.id) {
      setSuccessStories(prev =>
        prev.map(story =>
          story.id === currentStory.id ? currentStory : story
        )
      );
      showNotification('Success story updated successfully!', 'success');
    } else {
      setSuccessStories(prev => [
        ...prev,
        { 
          ...currentStory, 
          id: Math.random().toString(36).substr(2, 9),
          dateAdded: new Date().toISOString().split('T')[0]
        }
      ]);
      showNotification('Success story added successfully!', 'success');
    }
    setActiveTab('posts');
    setCurrentStory({
      id: '',
      name: '',
      role: '',
      content: '',
      imageUrl: '',
      isActive: true,
      dateAdded: ''
    });
  };

  const filteredStories = successStories.filter(story =>
    story.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    story.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    story.content.toLowerCase().includes(searchQuery.toLowerCase())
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
                setCurrentStory({
                  id: '',
                  name: '',
                  role: '',
                  content: '',
                  imageUrl: '',
                  isActive: true,
                  dateAdded: ''
                });
              }}
              className={`py-4 px-2 relative ${
                activeTab === 'posts'
                  ? 'text-orange-500'
                  : 'text-gray-500 hover:text-gray-700'
              } transition-colors duration-200 text-sm font-medium`}
            >
              Active Success Stories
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
              {currentStory.id ? 'Edit Success Story' : 'Add New Success Story'}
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
                placeholder="Search success stories..."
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
          {filteredStories.map((story) => (
            <div key={story.id} className="bg-white rounded-lg shadow-sm overflow-hidden group border">
              <div className="relative">
                <img
                  src={story.imageUrl}
                  alt={story.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 left-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    story.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {story.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => toggleActive(story.id)}
                    className={`p-2 rounded-full shadow-md hover:scale-110 transition-all ${
                      story.isActive 
                        ? 'bg-red-500 hover:bg-red-600 text-white' 
                        : 'bg-green-500 hover:bg-green-600 text-white'
                    }`}
                    title={story.isActive ? 'Deactivate' : 'Activate'}
                  >
                    {story.isActive ? <X size={16} /> : <Check size={16} />}
                  </button>
                  <button
                    onClick={() => handleEdit(story)}
                    className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                  >
                    <Edit2 size={16} className="text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(story.id)}
                    className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                  >
                    <Trash2 size={16} className="text-red-600" />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <User size={16} className="text-gray-400" />
                  <h3 className="text-lg font-semibold">{story.name}</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">{story.role}</p>
                <p className="text-gray-600 text-sm line-clamp-3">{story.content}</p>
                <div className="mt-3 text-xs text-gray-500">
                  Added: {new Date(story.dateAdded).toLocaleDateString()}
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
                Person's Photo
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="story-image"
                />
                <label
                  htmlFor="story-image"
                  className="flex flex-col items-center justify-center cursor-pointer"
                >
                  {currentStory.imageUrl ? (
                    <div className="relative w-full h-64">
                      <img
                        src={currentStory.imageUrl}
                        alt="Story preview"
                        className="w-full h-full object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentStory(prev => ({ ...prev, imageUrl: '' }));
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
                        Click to upload person's photo
                      </span>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={currentStory.name}
                  onChange={(e) => setCurrentStory(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Role/Position
                </label>
                <input
                  type="text"
                  value={currentStory.role}
                  onChange={(e) => setCurrentStory(prev => ({ ...prev, role: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="e.g., Student, IIT Kharagpur"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Success Story Content
              </label>
              <textarea
                value={currentStory.content}
                onChange={(e) => setCurrentStory(prev => ({ ...prev, content: e.target.value }))}
                rows={6}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Share the person's success story, their journey, achievements, and how the program helped them..."
                required
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="isActive"
                checked={currentStory.isActive}
                onChange={(e) => setCurrentStory(prev => ({ ...prev, isActive: e.target.checked }))}
                className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
              />
              <label htmlFor="isActive" className="ml-2 block text-sm text-gray-900">
                Display this success story on the homepage
              </label>
            </div>

            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('posts');
                  setCurrentStory({
                    id: '',
                    name: '',
                    role: '',
                    content: '',
                    imageUrl: '',
                    isActive: true,
                    dateAdded: ''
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
                {currentStory.id ? 'Update Success Story' : 'Add Success Story'}
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminLayout>
  );
};

export default SuccessStoriesPage;