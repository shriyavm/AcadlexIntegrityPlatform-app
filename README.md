# AcadLex Integrity Platform

A comprehensive certificate verification and academic integrity management system built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

### Authentication & User Management
- **Role-based Authentication**: Student, Teacher, Admin roles with specific permissions
- **Master Password Override**: Admin bypass functionality for system access
- **User Management**: Complete CRUD operations for user accounts
- **Session Management**: Persistent login with localStorage

### Certificate Management
- **Multi-format Upload**: Support for PDF, JPEG, PNG files
- **Camera Capture**: Direct mobile camera integration with auto-cropping
- **AI-Powered Verification**: OCR text extraction and fraud detection
- **Trust Score System**: 0-100% authenticity scoring
- **Bulk Verification**: CSV/Excel batch processing for institutions

### Student Features
- **Certificate Portfolio**: Upload and manage personal certificates
- **Verification Tracking**: Real-time status updates and trust scores
- **Privacy Controls**: Data masking for sensitive information
- **Mobile-First Design**: Optimized for smartphone usage

### Teacher Features
- **Suspicious Report System**: Flag and track fraudulent certificates
- **Verification Tools**: AI analysis, OCR extraction, fraud detection
- **Student Certificate Review**: Batch verification capabilities
- **Institutional Integration**: API endpoints for real-time data sync

### Admin Features
- **System Dashboard**: Analytics and fraud hotspot visualization
- **User Management**: Create, edit, suspend, delete user accounts
- **Blacklist Management**: Maintain database of fraudulent certificates
- **System Configuration**: Master password, language settings, backup scheduling

### Technical Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Multi-language Support**: English, Hindi, Spanish with dynamic switching
- **Offline Mode**: PWA support with sync capabilities
- **Real-time Updates**: Dynamic statistics and live data refresh
- **Security**: JWT-based authentication with role-based access control

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React Hooks (useState, useEffect)
- **Storage**: localStorage for session persistence
- **Deployment**: Bolt Hosting

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd acadlex-integrity
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🔐 Demo Credentials

### Standard Login
- **Admin**: `admin` / `admin123`
- **Teacher**: `teacher` / `teacher123`
- **Student**: `student` / `student123`

### Master Password Override
- **Master Password**: `acadlex2024`
- Allows access to any role with any username

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#2563eb) - Trust and reliability
- **Secondary**: Teal (#0d9488) - Growth and verification
- **Accent**: Orange (#ea580c) - Attention and warnings
- **Success**: Green (#16a34a) - Verified status
- **Warning**: Yellow (#ca8a04) - Pending status
- **Error**: Red (#dc2626) - Flagged/rejected status

### Typography
- **Headings**: Inter font family, bold weights
- **Body**: Inter font family, regular weight
- **Code**: Monospace for technical elements

### Components
- **Cards**: Subtle shadows with hover effects
- **Buttons**: Consistent padding, rounded corners, transition effects
- **Forms**: Clean inputs with focus states and validation
- **Modals**: Centered overlays with backdrop blur

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Configuration

### Environment Variables
```env
VITE_APP_NAME=AcadLex Integrity
VITE_APP_VERSION=1.0.0
VITE_API_URL=https://api.acadlex.com
VITE_MASTER_PASSWORD=acadlex2024
```

### Build Configuration
- **Vite Config**: Optimized for React with TypeScript
- **Tailwind Config**: Custom color scheme and responsive design
- **ESLint Config**: TypeScript and React best practices

## 🚀 Deployment

### Bolt Hosting (Current)
- **URL**: https://acadlex-integrity-pl-8kkg.bolt.host
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

### Alternative Deployment Options
- **Netlify**: Drag and drop `dist` folder
- **Vercel**: Connect GitHub repository
- **AWS S3**: Static website hosting
- **Firebase Hosting**: Google Cloud integration

## 📊 Features Overview

### Student Dashboard
- Certificate upload with drag-and-drop
- Camera capture for mobile devices
- Trust score visualization
- Verification status tracking
- Certificate portfolio management

### Teacher Dashboard
- Suspicious report creation and management
- Verification tools suite
- Student certificate review
- Fraud detection capabilities
- Institutional integration tools

### Admin Dashboard
- User management (CRUD operations)
- System analytics and reporting
- Blacklist management
- Master password configuration
- Multi-language settings

## 🔒 Security Features

- **Role-based Access Control**: Strict permission boundaries
- **Input Validation**: Client and server-side validation
- **XSS Protection**: Sanitized user inputs
- **CSRF Protection**: Token-based request validation
- **Secure Storage**: Encrypted sensitive data

## 🌐 API Integration

### Certificate Verification API
```javascript
POST /api/certificates/verify
{
  "file": "base64_encoded_file",
  "metadata": {
    "institution": "string",
    "type": "string",
    "issueDate": "date"
  }
}
```

### User Management API
```javascript
GET /api/users
POST /api/users
PUT /api/users/:id
DELETE /api/users/:id
```

### Suspicious Reports API
```javascript
GET /api/reports
POST /api/reports
PUT /api/reports/:id
DELETE /api/reports/:id
```

## 📈 Performance Optimization

- **Code Splitting**: Lazy loading for route components
- **Image Optimization**: WebP format with fallbacks
- **Bundle Analysis**: Webpack bundle analyzer integration
- **Caching Strategy**: Service worker for offline functionality
- **CDN Integration**: Static asset delivery optimization

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Coverage Report
```bash
npm run test:coverage
```

## 📝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Support

For support and questions:
- **Email**: support@acadlex.com
- **Documentation**: https://docs.acadlex.com
- **Issues**: GitHub Issues tab

## 🎯 Roadmap

### Phase 1 (Current)
- ✅ Basic authentication and role management
- ✅ Certificate upload and verification
- ✅ Admin dashboard and user management
- ✅ Suspicious report system

### Phase 2 (Upcoming)
- 🔄 Blockchain integration for immutable records
- 🔄 Advanced AI fraud detection
- 🔄 Institution API integrations
- 🔄 Mobile app development

### Phase 3 (Future)
- 📋 Advanced analytics and reporting
- 📋 Third-party integrations (LinkedIn, etc.)
- 📋 White-label solutions for institutions
- 📋 Enterprise SSO integration

---

**AcadLex Integrity** - "Trust but Verify" 🛡️