import React, { useState } from 'react';
import { Shield, Eye, EyeOff, User, Lock, UserCheck } from 'lucide-react';
import { User as UserType, UserRole } from '../types';

interface LoginPageProps {
  onLogin: (user: UserType) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [useCustomPassword, setUseCustomPassword] = useState(false);
  const [customPassword, setCustomPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Mock users for demo
  const mockUsers = {
    'admin': { password: 'admin123', name: 'Admin User', email: 'admin@acadlex.com' },
    'teacher': { password: 'teacher123', name: 'Teacher User', email: 'teacher@acadlex.com' },
    'student': { password: 'student123', name: 'Student User', email: 'student@acadlex.com' }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check custom password (master password: "acadlex2024")
    if (useCustomPassword && customPassword === 'acadlex2024') {
      const user: UserType = {
        id: 'master-' + Date.now(),
        username: username,
        role: role,
        name: 'Master User',
        email: 'master@acadlex.com',
        status: 'active',
        createdAt: new Date().toISOString()
      };
      onLogin(user);
      setLoading(false);
      return;
    }

    // Regular authentication
    if (mockUsers[username] && mockUsers[username].password === password) {
      const user: UserType = {
        id: username + '-' + Date.now(),
        username: username,
        role: role,
        name: mockUsers[username].name,
        email: mockUsers[username].email,
        status: 'active',
        createdAt: new Date().toISOString()
      };
      onLogin(user);
    } else {
      setError('Invalid username or password');
    }

    setLoading(false);
  };

  const handleCancel = () => {
    setUsername('');
    setPassword('');
    setRole('student');
    setCustomPassword('');
    setUseCustomPassword(false);
    setError('');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="flex-1 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 flex flex-col justify-center items-center text-white p-8">
        <div className="text-center max-w-md">
          <Shield className="w-20 h-20 mx-auto mb-6 text-white" />
          <h1 className="text-4xl font-bold mb-4">AcadLex Integrity</h1>
          <p className="text-xl italic text-blue-100">"Trust but Verify"</p>
          <div className="mt-8 space-y-4 text-blue-100">
            <div className="flex items-center justify-center space-x-2">
              <UserCheck className="w-5 h-5" />
              <span>Certificate Verification</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Shield className="w-5 h-5" />
              <span>AI-Powered Authentication</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
            <p className="text-gray-600 mt-2">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  placeholder="Enter your username"
                  required
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Demo: admin, teacher, or student</p>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">Demo password: {username}123</p>
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                User Role
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['student', 'teacher', 'admin'] as UserRole[]).map((roleOption) => (
                  <label key={roleOption} className="relative">
                    <input
                      type="radio"
                      name="role"
                      value={roleOption}
                      checked={role === roleOption}
                      onChange={(e) => setRole(e.target.value as UserRole)}
                      className="sr-only"
                    />
                    <div className={`p-3 text-center border rounded-lg cursor-pointer transition duration-200 ${
                      role === roleOption
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
                    }`}>
                      <div className="font-medium capitalize">{roleOption}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Custom Password Option */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="useCustomPassword"
                checked={useCustomPassword}
                onChange={(e) => setUseCustomPassword(e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="useCustomPassword" className="ml-2 text-sm text-gray-700">
                Use Custom Password (Admin Override)
              </label>
            </div>

            {/* Custom Password Input */}
            {useCustomPassword && (
              <div>
                <label htmlFor="customPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Master Password
                </label>
                <input
                  type="password"
                  id="customPassword"
                  value={customPassword}
                  onChange={(e) => setCustomPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  placeholder="Enter master password"
                  required={useCustomPassword}
                />
                <p className="text-xs text-gray-500 mt-1">Demo master password: acadlex2024</p>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Buttons */}
            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="flex-1 bg-gray-200 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-300 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition duration-200 font-medium"
              >
                Cancel
              </button>
            </div>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Demo Credentials:</p>
            <p>admin/admin123 | teacher/teacher123 | student/student123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;