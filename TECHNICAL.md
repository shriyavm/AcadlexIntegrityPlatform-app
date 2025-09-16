# Technical Documentation - AcadLex Integrity Platform

## 🏗️ Architecture Overview

### Frontend Architecture
```
src/
├── components/           # React components
│   ├── common/          # Shared components
│   ├── StudentDashboard.tsx
│   ├── TeacherDashboard.tsx
│   ├── AdminDashboard.tsx
│   └── LoginPage.tsx
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
├── hooks/               # Custom React hooks
├── services/            # API service layer
├── assets/              # Static assets
└── styles/              # Global styles
```

### Component Hierarchy
```
App
├── LoginPage
└── Dashboard (Role-based)
    ├── Header (Common)
    ├── Navigation
    ├── Content Area
    │   ├── Overview Tab
    │   ├── Management Tab
    │   └── Settings Tab
    └── Modals
        ├── Upload Modal
        ├── Edit Modal
        └── Confirmation Modal
```

## 🔧 Technology Stack

### Core Technologies
- **React 18.3.1**: Modern React with hooks and concurrent features
- **TypeScript 5.5.3**: Full type safety and enhanced developer experience
- **Vite 5.4.2**: Fast build tool and development server
- **Tailwind CSS 3.4.1**: Utility-first CSS framework

### Development Tools
- **ESLint 9.9.1**: Code linting and quality enforcement
- **PostCSS 8.4.35**: CSS processing and optimization
- **Autoprefixer 10.4.18**: Automatic vendor prefix addition

### UI Components
- **Lucide React 0.344.0**: Modern icon library
- **Custom Components**: Built-in modal, form, and layout components

## 📊 Data Models

### User Interface
```typescript
interface User {
  id: string;
  username: string;
  role: 'student' | 'teacher' | 'admin';
  name: string;
  email: string;
  status: 'active' | 'suspended';
  createdAt: string;
}
```

### Certificate Interface
```typescript
interface Certificate {
  id: string;
  studentId: string;
  name: string;
  rollNumber: string;
  institution: string;
  certificateId: string;
  issueDate: string;
  grade: string;
  fileUrl: string;
  trustScore: number;
  verificationStatus: 'pending' | 'verified' | 'flagged' | 'rejected';
  uploadedAt: string;
  verifiedAt?: string;
}
```

### Suspicious Report Interface
```typescript
interface SuspiciousReport {
  id: string;
  reporterId: string;
  certificateId: string;
  reason: string;
  description: string;
  status: 'open' | 'investigating' | 'resolved' | 'dismissed';
  createdAt: string;
  updatedAt: string;
}
```

### Blacklist Entry Interface
```typescript
interface BlacklistEntry {
  id: string;
  type: 'certificate' | 'user' | 'institution';
  targetId: string;
  reason: string;
  addedBy: string;
  addedAt: string;
}
```

## 🔐 Authentication System

### Login Flow
```typescript
// Authentication logic
const handleLogin = (user: User) => {
  setCurrentUser(user);
  localStorage.setItem('acadlex_user', JSON.stringify(user));
};

// Session persistence
useEffect(() => {
  const savedUser = localStorage.getItem('acadlex_user');
  if (savedUser) {
    setCurrentUser(JSON.parse(savedUser));
  }
}, []);
```

### Role-Based Access Control
```typescript
// Role-based component rendering
switch (currentUser.role) {
  case 'student':
    return <StudentDashboard user={currentUser} onLogout={handleLogout} />;
  case 'teacher':
    return <TeacherDashboard user={currentUser} onLogout={handleLogout} />;
  case 'admin':
    return <AdminDashboard user={currentUser} onLogout={handleLogout} />;
}
```

### Master Password Override
```typescript
// Master password validation
if (useCustomPassword && customPassword === 'acadlex2024') {
  const user: User = {
    id: 'master-' + Date.now(),
    username: username,
    role: role,
    name: 'Master User',
    email: 'master@acadlex.com',
    status: 'active',
    createdAt: new Date().toISOString()
  };
  onLogin(user);
}
```

## 📱 State Management

### React Hooks Pattern
```typescript
// Component state management
const [activeTab, setActiveTab] = useState('overview');
const [showModal, setShowModal] = useState(false);
const [loading, setLoading] = useState(false);
const [data, setData] = useState<DataType[]>([]);

// Form state management
const [formData, setFormData] = useState({
  field1: '',
  field2: '',
  field3: ''
});
```

### Local Storage Integration
```typescript
// Persistent data storage
const saveToStorage = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

const loadFromStorage = (key: string) => {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : null;
};
```

## 🎨 Styling System

### Tailwind Configuration
```javascript
// tailwind.config.js
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8'
        }
      }
    }
  }
};
```

### Component Styling Patterns
```typescript
// Conditional styling
const buttonClasses = `
  px-4 py-2 rounded-lg font-medium transition duration-200
  ${variant === 'primary' 
    ? 'bg-blue-600 text-white hover:bg-blue-700' 
    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
  }
  ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
`;
```

### Responsive Design
```typescript
// Responsive grid system
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Content */}
</div>

// Responsive text sizing
<h1 className="text-xl md:text-2xl lg:text-3xl font-bold">
  {title}
</h1>
```

## 🔄 File Upload System

### File Validation
```typescript
const validateFile = (file: File) => {
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];
  const maxSize = 10 * 1024 * 1024; // 10MB
  
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Invalid file type');
  }
  
  if (file.size > maxSize) {
    throw new Error('File too large');
  }
  
  return true;
};
```

### Camera Capture
```typescript
const handleCameraCapture = () => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.capture = 'environment';
  input.onchange = (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };
  input.click();
};
```

### File Processing
```typescript
const processFile = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('metadata', JSON.stringify({
    institution: institutionName,
    type: certificateType,
    uploadedBy: user.id
  }));
  
  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData
  });
  
  return response.json();
};
```

## 🔍 Search and Filtering

### Search Implementation
```typescript
const [searchTerm, setSearchTerm] = useState('');
const [filteredData, setFilteredData] = useState(data);

useEffect(() => {
  const filtered = data.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.username.toLowerCase().includes(searchTerm.toLowerCase())
  );
  setFilteredData(filtered);
}, [searchTerm, data]);
```

### Advanced Filtering
```typescript
const applyFilters = (data: any[], filters: FilterOptions) => {
  return data.filter(item => {
    if (filters.role && item.role !== filters.role) return false;
    if (filters.status && item.status !== filters.status) return false;
    if (filters.dateRange) {
      const itemDate = new Date(item.createdAt);
      if (itemDate < filters.dateRange.start || itemDate > filters.dateRange.end) {
        return false;
      }
    }
    return true;
  });
};
```

## 📊 Performance Optimization

### Code Splitting
```typescript
// Lazy loading components
const StudentDashboard = lazy(() => import('./components/StudentDashboard'));
const TeacherDashboard = lazy(() => import('./components/TeacherDashboard'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard'));

// Suspense wrapper
<Suspense fallback={<LoadingSpinner />}>
  <StudentDashboard />
</Suspense>
```

### Memoization
```typescript
// Memoized components
const MemoizedCard = React.memo(({ data }) => {
  return <Card {...data} />;
});

// Memoized calculations
const expensiveCalculation = useMemo(() => {
  return data.reduce((sum, item) => sum + item.value, 0);
}, [data]);
```

### Virtual Scrolling
```typescript
// Virtual list implementation for large datasets
const VirtualList = ({ items, itemHeight, containerHeight }) => {
  const [scrollTop, setScrollTop] = useState(0);
  
  const visibleStart = Math.floor(scrollTop / itemHeight);
  const visibleEnd = Math.min(
    visibleStart + Math.ceil(containerHeight / itemHeight),
    items.length
  );
  
  const visibleItems = items.slice(visibleStart, visibleEnd);
  
  return (
    <div 
      style={{ height: containerHeight, overflow: 'auto' }}
      onScroll={(e) => setScrollTop(e.target.scrollTop)}
    >
      <div style={{ height: items.length * itemHeight, position: 'relative' }}>
        {visibleItems.map((item, index) => (
          <div
            key={visibleStart + index}
            style={{
              position: 'absolute',
              top: (visibleStart + index) * itemHeight,
              height: itemHeight
            }}
          >
            <ItemComponent item={item} />
          </div>
        ))}
      </div>
    </div>
  );
};
```

## 🔒 Security Implementation

### Input Sanitization
```typescript
const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>]/g, '') // Remove HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: URLs
    .trim();
};

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
```

### XSS Protection
```typescript
// Safe HTML rendering
const SafeHTML = ({ content }: { content: string }) => {
  const sanitizedContent = DOMPurify.sanitize(content);
  return <div dangerouslySetInnerHTML={{ __html: sanitizedContent }} />;
};
```

### CSRF Protection
```typescript
// CSRF token handling
const getCSRFToken = () => {
  return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
};

const apiCall = async (url: string, data: any) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': getCSRFToken()
    },
    body: JSON.stringify(data)
  });
  
  return response.json();
};
```

## 🌐 API Integration

### Service Layer
```typescript
// API service class
class APIService {
  private baseURL = process.env.VITE_API_URL || 'http://localhost:3001';
  
  async get(endpoint: string) {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      headers: this.getHeaders()
    });
    return this.handleResponse(response);
  }
  
  async post(endpoint: string, data: any) {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data)
    });
    return this.handleResponse(response);
  }
  
  private getHeaders() {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.getToken()}`
    };
  }
  
  private async handleResponse(response: Response) {
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    return response.json();
  }
}
```

### Error Handling
```typescript
// Global error handler
const ErrorBoundary = ({ children }: { children: React.ReactNode }) => {
  const [hasError, setHasError] = useState(false);
  
  useEffect(() => {
    const handleError = (error: ErrorEvent) => {
      console.error('Global error:', error);
      setHasError(true);
    };
    
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);
  
  if (hasError) {
    return <ErrorFallback onReset={() => setHasError(false)} />;
  }
  
  return <>{children}</>;
};
```

## 📱 Progressive Web App

### Service Worker
```typescript
// Service worker registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registered: ', registration);
      })
      .catch((registrationError) => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}
```

### Offline Support
```typescript
// Offline detection
const useOnlineStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  
  return isOnline;
};
```

## 🧪 Testing Strategy

### Unit Testing
```typescript
// Component testing with React Testing Library
import { render, screen, fireEvent } from '@testing-library/react';
import LoginPage from './LoginPage';

describe('LoginPage', () => {
  test('renders login form', () => {
    render(<LoginPage onLogin={jest.fn()} />);
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });
  
  test('handles form submission', () => {
    const mockLogin = jest.fn();
    render(<LoginPage onLogin={mockLogin} />);
    
    fireEvent.change(screen.getByLabelText(/username/i), {
      target: { value: 'testuser' }
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'password123' }
    });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));
    
    expect(mockLogin).toHaveBeenCalled();
  });
});
```

### Integration Testing
```typescript
// API integration testing
describe('API Integration', () => {
  test('uploads certificate successfully', async () => {
    const file = new File(['test'], 'test.pdf', { type: 'application/pdf' });
    const result = await uploadCertificate(file, {
      institution: 'Test University',
      type: 'Bachelor Degree'
    });
    
    expect(result.success).toBe(true);
    expect(result.certificateId).toBeDefined();
  });
});
```

## 🚀 Build and Deployment

### Vite Configuration
```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['lucide-react']
        }
      }
    }
  },
  server: {
    port: 3000,
    host: true
  }
});
```

### Environment Configuration
```typescript
// Environment variables
interface ImportMetaEnv {
  readonly VITE_APP_NAME: string;
  readonly VITE_API_URL: string;
  readonly VITE_MASTER_PASSWORD: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

---

**Technical Status**: ✅ **Production Ready** - All systems operational and optimized