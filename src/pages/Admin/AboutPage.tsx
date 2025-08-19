import React, { useState, useEffect } from 'react';
import { Save, Edit2 } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';

interface AboutContent {
  vision: {
    title: string;
    content: string;
    points: string[];
  };
  mission: {
    title: string;
    content: string;
    points: string[];
  };
}

const AboutPage = () => {
  const [aboutContent, setAboutContent] = useState<AboutContent>({
    vision: {
      title: 'Our Vision',
      content: 'Our vision is to provide support, build capacity and integrate individuals into mainstream society who have traditionally been suppressed in personal, social, economic and political domains.',
      points: [
        'Empowering underprivileged communities',
        'Building sustainable futures'
      ]
    },
    mission: {
      title: 'Our Mission',
      content: 'To deploy best possible methodology and technology for achieving ideal social return on investment, to practice and promote good governance.',
      points: [
        'Innovative solutions for social impact',
        'Transparent and effective governance'
      ]
    }
  });

  const [isEditing, setIsEditing] = useState<'vision' | 'mission' | null>(null);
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

  const handleSave = (field: 'vision' | 'mission') => {
    // Here you would typically save to a backend
    showNotification('Content updated successfully!', 'success');
    setIsEditing(null);
  };

  const handleVisionChange = (field: 'title' | 'content', value: string) => {
    setAboutContent(prev => ({
      ...prev,
      vision: {
        ...prev.vision,
        [field]: value
      }
    }));
  };

  const handleVisionPointChange = (index: number, value: string) => {
    setAboutContent(prev => ({
      ...prev,
      vision: {
        ...prev.vision,
        points: prev.vision.points.map((point, i) => i === index ? value : point)
      }
    }));
  };

  const handleMissionChange = (field: 'title' | 'content', value: string) => {
    setAboutContent(prev => ({
      ...prev,
      mission: {
        ...prev.mission,
        [field]: value
      }
    }));
  };

  const handleMissionPointChange = (index: number, value: string) => {
    setAboutContent(prev => ({
      ...prev,
      mission: {
        ...prev.mission,
        points: prev.mission.points.map((point, i) => i === index ? value : point)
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

      <div className="max-w-4xl mx-auto">
        {/* Vision Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Vision Section</h2>
            <button
              onClick={() => setIsEditing('vision')}
              className="text-orange-500 hover:text-orange-600 flex items-center gap-2"
            >
              <Edit2 size={16} />
              Edit
            </button>
          </div>
          
          {isEditing === 'vision' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vision Title
                </label>
                <input
                  type="text"
                  value={aboutContent.vision.title}
                  onChange={(e) => handleVisionChange('title', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vision Description
                </label>
                <textarea
                  value={aboutContent.vision.content}
                  onChange={(e) => handleVisionChange('content', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  rows={4}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vision Points
                </label>
                {aboutContent.vision.points.map((point, index) => (
                  <div key={index} className="mb-2">
                    <input
                      type="text"
                      value={point}
                      onChange={(e) => handleVisionPointChange(index, e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder={`Point ${index + 1}`}
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleSave('vision')}
                className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-medium mb-3">{aboutContent.vision.title}</h3>
              <p className="text-gray-600 mb-4">{aboutContent.vision.content}</p>
              <div className="space-y-2">
                {aboutContent.vision.points.map((point, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-orange-100 flex items-center justify-center mt-1">
                      <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                    </div>
                    <p className="ml-4 text-gray-600">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Mission Section</h2>
            <button
              onClick={() => setIsEditing('mission')}
              className="text-orange-500 hover:text-orange-600 flex items-center gap-2"
            >
              <Edit2 size={16} />
              Edit
            </button>
          </div>
          
          {isEditing === 'mission' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mission Title
                </label>
                <input
                  type="text"
                  value={aboutContent.mission.title}
                  onChange={(e) => handleMissionChange('title', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mission Description
                </label>
                <textarea
                  value={aboutContent.mission.content}
                  onChange={(e) => handleMissionChange('content', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  rows={4}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mission Points
                </label>
                {aboutContent.mission.points.map((point, index) => (
                  <div key={index} className="mb-2">
                    <input
                      type="text"
                      value={point}
                      onChange={(e) => handleMissionPointChange(index, e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder={`Point ${index + 1}`}
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleSave('mission')}
                className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-medium mb-3">{aboutContent.mission.title}</h3>
              <p className="text-gray-600 mb-4">{aboutContent.mission.content}</p>
              <div className="space-y-2">
                {aboutContent.mission.points.map((point, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-orange-100 flex items-center justify-center mt-1">
                      <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                    </div>
                    <p className="ml-4 text-gray-600">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AboutPage;