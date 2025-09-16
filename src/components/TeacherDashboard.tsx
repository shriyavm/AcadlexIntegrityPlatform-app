import React, { useState } from 'react';
import { User, SuspiciousReport } from '../types';
import Header from './common/Header';
import { FileCheck, AlertTriangle, Users, TrendingUp, Plus, Eye, Edit, Trash2, X, Search, Filter } from 'lucide-react';

interface TeacherDashboardProps {
  user: User;
  onLogout: () => void;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showReportModal, setShowReportModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState<SuspiciousReport | null>(null);
  const [reportForm, setReportForm] = useState({
    certificateId: '',
    reason: '',
    description: ''
  });
  const [reports, setReports] = useState<SuspiciousReport[]>([
    {
      id: '1',
      reporterId: user.id,
      certificateId: 'cert-123',
      reason: 'Forged Signature',
      description: 'The signature appears to be digitally altered',
      status: 'investigating',
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T14:20:00Z'
    },
    {
      id: '2',
      reporterId: user.id,
      certificateId: 'cert-456',
      reason: 'Invalid Institution',
      description: 'Institution name does not match official records',
      status: 'open',
      createdAt: '2024-01-14T09:15:00Z',
      updatedAt: '2024-01-14T09:15:00Z'
    }
  ]);
  const [submitting, setSubmitting] = useState(false);

  const handleCreateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!reportForm.certificateId || !reportForm.reason || !reportForm.description) {
      alert('Please fill all required fields');
      return;
    }

    setSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newReport: SuspiciousReport = {
        id: Date.now().toString(),
        reporterId: user.id,
        certificateId: reportForm.certificateId,
        reason: reportForm.reason,
        description: reportForm.description,
        status: 'open',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      setReports([newReport, ...reports]);
      setShowReportModal(false);
      setReportForm({ certificateId: '', reason: '', description: '' });
      alert('Suspicious report created successfully!');
    } catch (error) {
      alert('Failed to create report. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReport = (id: string) => {
    if (confirm('Are you sure you want to delete this report?')) {
      setReports(reports.filter(report => report.id !== id));
      alert('Report deleted successfully');
    }
  };

  const handleViewReport = (report: SuspiciousReport) => {
    setSelectedReport(report);
    setShowViewModal(true);
  };

  const ReportModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Create Suspicious Report</h3>
          <button
            onClick={() => setShowReportModal(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleCreateReport} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Certificate ID *
            </label>
            <input
              type="text"
              value={reportForm.certificateId}
              onChange={(e) => setReportForm({ ...reportForm, certificateId: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter certificate ID"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason *
            </label>
            <select
              value={reportForm.reason}
              onChange={(e) => setReportForm({ ...reportForm, reason: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="">Select a reason</option>
              <option value="Forged Signature">Forged Signature</option>
              <option value="Invalid Institution">Invalid Institution</option>
              <option value="Tampered Document">Tampered Document</option>
              <option value="Duplicate Certificate">Duplicate Certificate</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              value={reportForm.description}
              onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Provide additional details..."
              required
            />
          </div>
          <div className="flex space-x-3">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Creating...' : 'Create Report'}
            </button>
            <button
              type="button"
              onClick={() => setShowReportModal(false)}
              className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition duration-200"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const ViewReportModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg mx-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Report Details</h3>
          <button
            onClick={() => setShowViewModal(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {selectedReport && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Report ID</label>
              <p className="text-gray-900">{selectedReport.id}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Certificate ID</label>
              <p className="text-gray-900">{selectedReport.certificateId}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Reason</label>
              <p className="text-gray-900">{selectedReport.reason}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <p className="text-gray-900">{selectedReport.description}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Status</label>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                selectedReport.status === 'investigating' ? 'bg-yellow-100 text-yellow-800' :
                selectedReport.status === 'resolved' ? 'bg-green-100 text-green-800' :
                selectedReport.status === 'dismissed' ? 'bg-gray-100 text-gray-800' :
                'bg-red-100 text-red-800'
              }`}>
                {selectedReport.status === 'investigating' ? 'Investigating' :
                 selectedReport.status === 'resolved' ? 'Resolved' :
                 selectedReport.status === 'dismissed' ? 'Dismissed' : 'Open'}
              </span>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Created</label>
              <p className="text-gray-900">{new Date(selectedReport.createdAt).toLocaleString()}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Last Updated</label>
              <p className="text-gray-900">{new Date(selectedReport.updatedAt).toLocaleString()}</p>
            </div>
          </div>
        )}
        
        <div className="mt-6">
          <button
            onClick={() => setShowViewModal(false)}
            className="w-full px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition duration-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={onLogout} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Teacher Dashboard</h1>
          <p className="text-gray-600">Manage student certificates and report suspicious activities</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <FileCheck className="w-8 h-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Certificates Verified</p>
                <p className="text-2xl font-bold text-gray-900">47</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <AlertTriangle className="w-8 h-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Reports Created</p>
                <p className="text-2xl font-bold text-gray-900">{reports.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <Users className="w-8 h-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Students Helped</p>
                <p className="text-2xl font-bold text-gray-900">23</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <TrendingUp className="w-8 h-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Success Rate</p>
                <p className="text-2xl font-bold text-gray-900">94%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'certificates', label: 'Student Certificates' },
                { id: 'reports', label: 'Suspicious Reports' },
                { id: 'tools', label: 'Verification Tools' }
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
            {activeTab === 'reports' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-gray-900">Suspicious Reports</h3>
                  <button
                    onClick={() => setShowReportModal(true)}
                    className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Report
                  </button>
                </div>
                
                {reports.map((report) => (
                  <div key={report.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{report.reason}</h4>
                        <p className="text-sm text-gray-600">Certificate ID: {report.certificateId}</p>
                        <p className="text-sm text-gray-500 mt-1">{report.description}</p>
                        <p className="text-xs text-gray-400 mt-2">
                          Created: {new Date(report.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                          report.status === 'investigating' ? 'bg-yellow-100 text-yellow-800' :
                          report.status === 'resolved' ? 'bg-green-100 text-green-800' :
                          report.status === 'dismissed' ? 'bg-gray-100 text-gray-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {report.status === 'investigating' ? 'Investigating' :
                           report.status === 'resolved' ? 'Resolved' :
                           report.status === 'dismissed' ? 'Dismissed' : 'Open'}
                        </div>
                        <div className="flex space-x-1">
                          <button 
                            onClick={() => handleViewReport(report)}
                            className="p-2 text-gray-400 hover:text-blue-600 transition duration-200"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-green-600 transition duration-200">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteReport(report.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition duration-200"
                            title="Delete Report"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="font-semibold text-blue-900 mb-2">Welcome to Teacher Dashboard</h3>
                  <p className="text-blue-800 mb-4">Help maintain academic integrity by verifying student certificates and reporting suspicious activities.</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-gray-600">New suspicious report created for certificate cert-456</span>
                      <span className="text-gray-400">1 hour ago</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-600">Certificate verification completed for student John Doe</span>
                      <span className="text-gray-400">3 hours ago</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'certificates' && (
              <div className="text-center py-8">
                <FileCheck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Student Certificates</h3>
                <p className="text-gray-600">Student certificates uploaded for verification will appear here.</p>
              </div>
            )}

            {activeTab === 'tools' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition duration-200">
                  <h3 className="font-semibold text-gray-900 mb-2">Bulk Verification</h3>
                  <p className="text-gray-600 mb-4">Upload multiple certificates for batch verification.</p>
                  <button 
                    onClick={() => alert('Bulk verification tool launched!')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                  >
                    Start Bulk Verification
                  </button>
                </div>
                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition duration-200">
                  <h3 className="font-semibold text-gray-900 mb-2">AI Analysis</h3>
                  <p className="text-gray-600 mb-4">Use advanced AI tools to detect certificate tampering.</p>
                  <button 
                    onClick={() => alert('AI analysis tools launched!')}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition duration-200"
                  >
                    Launch AI Tools
                  </button>
                </div>
                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition duration-200">
                  <h3 className="font-semibold text-gray-900 mb-2">OCR Text Extraction</h3>
                  <p className="text-gray-600 mb-4">Extract text from certificate images using OCR technology.</p>
                  <button 
                    onClick={() => alert('OCR tool launched!')}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-200"
                  >
                    Start OCR Analysis
                  </button>
                </div>
                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition duration-200">
                  <h3 className="font-semibold text-gray-900 mb-2">Fraud Detection</h3>
                  <p className="text-gray-600 mb-4">Advanced algorithms to detect forged or tampered certificates.</p>
                  <button 
                    onClick={() => alert('Fraud detection tool launched!')}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-200"
                  >
                    Run Fraud Check
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showReportModal && <ReportModal />}
      {showViewModal && <ViewReportModal />}
    </div>
  );
};

export default TeacherDashboard;