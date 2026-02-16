
export enum UserRole {
  ADMIN = 'ADMIN',
  TESTER = 'TESTER',
  DEVELOPER = 'DEVELOPER'
}

export enum BugStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  FIXED = 'FIXED',
  RETEST = 'RETEST',
  CLOSED = 'CLOSED'
}

export enum BugSeverity {
  CRITICAL = 'CRITICAL',
  MAJOR = 'MAJOR',
  MINOR = 'MINOR',
  TRIVIAL = 'TRIVIAL'
}

export enum ExecutionStatus {
  PASSED = 'PASSED',
  FAILED = 'FAILED',
  BLOCKED = 'BLOCKED',
  UNTESTED = 'UNTESTED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  members: string[]; // User IDs
  createdAt: string;
}

export interface Requirement {
  id: string;
  projectId: string;
  title: string;
  description: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface TestCase {
  id: string;
  requirementId: string;
  title: string;
  steps: string[];
  expectedResult: string;
  status: ExecutionStatus;
  priority: 'P1' | 'P2' | 'P3';
}

export interface Bug {
  id: string;
  projectId: string;
  testCaseId?: string;
  requirementId?: string;
  title: string;
  description: string;
  severity: BugSeverity;
  status: BugStatus;
  reporterId: string;
  assigneeId?: string;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  timestamp: string;
  details: string;
}
