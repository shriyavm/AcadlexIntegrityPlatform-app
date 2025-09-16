import React, { useState } from 'react';
import { User } from '../types';
import Header from './common/Header';
import { Upload, FileCheck, Shield, Award, Plus, Eye, X, Trash2, Camera } from 'lucide-react';

interface StudentDashboardProps {
  user: User;
  onLogout: () => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    file: null as File | null,
    institutionName: '',
    certificateType: '',
    issueDate: ''
  });
  const [certificates, setCertificates] = useState([
    {
      id: '1',
      name: 'Bachelor of Technology',
      institution: 'Indian Institute of Technology',
      issueDate: '2023-06-15',
      trustScore: 95,
      verificationStatus: 'verified' as const,
      fileUrl: '/cert1.pdf'
    },
    {
      id: '2',
      name: 'Data Science Certificate',
      institution: 'Coursera',
      issueDate: '2023-08-20',
      trustScore: 88,
      verificationStatus: 'pending' as const,
      fileUrl: '/cert2.pdf'
    }
  ]);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      if (!allowedTypes.includes(file.type)) {
        alert('Please upload only PDF, JPEG, or PNG files');
        return;
      }
      
      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('File size must be less than 10MB');
        return;
      }
      
      setUploadForm({ ...uploadForm, file });
    }
  };

  const handleCameraCapture = () => {
    // Create a file input for camera capture
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        setUploadForm({ ...uploadForm, file });
      }
    };
    input.click();
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadForm.file || !uploadForm.institutionName || !uploadForm.certificateType) {
      alert('Please fill all required fields');
      return;
    }

    setUploading(true);
    
    // Simulate upload process
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newCertificate = {
        id: Date.now().toString(),
        name: uploadForm.certificateType,
        institution: uploadForm.institutionName,
        issueDate: uploadForm.issueDate || new Date().toISOString().split('T')[0],
        trustScore: Math.floor(Math.random() * 30) + 70, // Random score 70-100
        verificationStatus: 'pending' as const,
        fileUrl: URL.createObjectURL(uploadForm.file)
      };
      
      setCertificates([...certificates, newCertificate]);
      setShowUploadModal(false);
      setUploadForm({ file: null, institutionName: '', certificateType: '', issueDate: '' });
      alert('Certificate uploaded successfully!');
    } catch (error) {
      alert('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteCertificate = (id: string) => {
    if (confirm('Are you sure you want to delete this certificate?')) {
      setCertificates(certificates.filter(cert => cert.id !== id));
      alert('Certificate deleted successfully');
    }
  };

  const CertificateUploadModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Upload Certificate</h3>
          <button
            onClick={() => setShowUploadModal(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Certificate File *
            </label>
            <div className="space-y-2">
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition duration-200">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-2">
                  {uploadForm.file ? uploadForm.file.name : 'Choose file or drag and drop'}
                </p>
                <div className="flex justify-center space-x-2">
                  <label
                    htmlFor="file-upload"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer text-sm"
                  >
                    Choose File
                  </label>
                  <button
                    type="button"
                    onClick={handleCameraCapture}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm flex items-center"
                  >
                    <Camera className="w-4 h-4 mr-1" />
                    Camera
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2">PDF, JPEG, PNG supported (max 10MB)</p>
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Certificate Type *
            </label>
            <input
              type="text"
              value={uploadForm.certificateType}
              onChange={(e) => setUploadForm({ ...uploadForm, certificateType: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Bachelor of Technology, MBA, etc."
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Institution Name *
            </label>
            <input
              type="text"
              value={uploadForm.institutionName}
              onChange={(e) => setUploadForm({ ...uploadForm, institutionName: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter institution name"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Issue Date
            </label>
            <input
              type="date"
              value={uploadForm.issueDate}
              onChange={(e) => setUploadForm({ ...uploadForm, issueDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div className="flex space-x-3">
            <button
              type="submit"
              disabled={uploading}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? 'Uploading...' : 'Upload Certificate'}
            </button>
            <button
              type="button"
              onClick={() => setShowUploadModal(false)}
              className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition duration-200"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={onLogout} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome, {user.name}!</h1>
          <p className="text-gray-600">Manage your certificates and track verification status</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <FileCheck className="w-8 h-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Certificates</p>
                <p className="text-2xl font-bold text-gray-900">{certificates.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <Shield className="w-8 h-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Verified</p>
                <p className="text-2xl font-bold text-gray-900">{certificates.filter(c => c.verificationStatus === 'verified').length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <Award className="w-8 h-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Trust Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {certificates.length > 0 ? Math.round(certificates.reduce((sum, cert) => sum + cert.trustScore, 0) / certificates.length) : 0}%
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <button
              onClick={() => setShowUploadModal(true)}
              className="flex items-center justify-center w-full h-full text-blue-600 hover:text-blue-700 transition duration-200"
            >
              <Plus className="w-8 h-8 mr-2" />
              <span className="font-medium">Upload New</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'certificates', label: 'My Certificates' },
                { id: 'requests', label: 'Verification Requests' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'certificates' && (
              <div className="space-y-4">
                {certificates.map((cert) => (
                  <div key={cert.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                        <p className="text-sm text-gray-600">{cert.institution}</p>
                        <p className="text-xs text-gray-500">Issued: {cert.issueDate}</p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className={`text-lg font-bold ${
                            cert.trustScore >= 90 ? 'text-green-600' : 
                            cert.trustScore >= 70 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {cert.trustScore}%
                          </div>
                          <div className="text-xs text-gray-500">Trust Score</div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                          cert.verificationStatus === 'verified' ? 'bg-green-100 text-green-800' :
                          cert.verificationStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {cert.verificationStatus === 'verified' ? 'Verified' :
                           cert.verificationStatus === 'pending' ? 'Pending' : 'Flagged'}
                        </div>
                        <button className="p-2 text-gray-400 hover:text-blue-600 transition duration-200">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteCertificate(cert.id)}
                          className="p-2 text-gray-400 hover:text-red-600 transition duration-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="font-semibold text-blue-900 mb-2">Getting Started</h3>
                  <p className="text-blue-800 mb-4">Upload your certificates to get them verified and build your academic credentials portfolio.</p>
                  <button
                    onClick={() => setShowUploadModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                  >
                    Upload Your First Certificate
                  </button>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-600">Bachelor of Technology certificate verified</span>
                      <span className="text-gray-400">2 hours ago</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-gray-600">Data Science Certificate uploaded for verification</span>
                      <span className="text-gray-400">1 day ago</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'requests' && (
              <div className="text-center py-8">
                <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Verification Requests</h3>
                <p className="text-gray-600">When others request to verify your certificates, they'll appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showUploadModal && <CertificateUploadModal />}
    </div>
  );
};

export default StudentDashboard;