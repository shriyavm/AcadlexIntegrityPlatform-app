export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  id: string;
  username: string;
  role: UserRole;
  name: string;
  email: string;
  status: 'active' | 'suspended';
  createdAt: string;
}

export interface Certificate {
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

export interface SuspiciousReport {
  id: string;
  reporterId: string;
  certificateId: string;
  reason: string;
  description: string;
  status: 'open' | 'investigating' | 'resolved' | 'dismissed';
  createdAt: string;
  updatedAt: string;
}

export interface BlacklistEntry {
  id: string;
  type: 'certificate' | 'user' | 'institution';
  targetId: string;
  reason: string;
  addedBy: string;
  addedAt: string;
}

export interface VerificationRequest {
  id: string;
  certificateId: string;
  requesterId: string;
  status: 'pending' | 'completed';
  result?: {
    trustScore: number;
    issues: string[];
    recommendations: string[];
  };
  createdAt: string;
  completedAt?: string;
}