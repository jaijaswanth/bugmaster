
import { UserRole, BugStatus, BugSeverity, ExecutionStatus, User, Project, Requirement, TestCase, Bug } from './types';

export const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'John Admin', email: 'admin@bugmaster.com', role: UserRole.ADMIN, avatar: 'https://picsum.photos/seed/admin/40' },
  { id: 'u2', name: 'Sara Tester', email: 'sara@bugmaster.com', role: UserRole.TESTER, avatar: 'https://picsum.photos/seed/tester/40' },
  { id: 'u3', name: 'Dave Dev', email: 'dave@bugmaster.com', role: UserRole.DEVELOPER, avatar: 'https://picsum.photos/seed/dev/40' },
];

export const INITIAL_PROJECTS: Project[] = [
  { id: 'p1', name: 'E-Commerce Platform Redesign', description: 'Complete overhaul of the mobile and desktop e-commerce site.', members: ['u1', 'u2', 'u3'], createdAt: '2024-01-15' },
];

export const INITIAL_REQUIREMENTS: Requirement[] = [
  { id: 'req1', projectId: 'p1', title: 'User Login Authentication', description: 'Users should be able to login via email and password.', priority: 'HIGH' },
  { id: 'req2', projectId: 'p1', title: 'Shopping Cart Management', description: 'Users can add, remove, and update quantities in the cart.', priority: 'HIGH' },
  { id: 'req3', projectId: 'p1', title: 'Product Search', description: 'Fuzzy search logic for product database.', priority: 'MEDIUM' },
];

// 40 Initial manual test cases (Summary)
export const INITIAL_TEST_CASES: TestCase[] = Array.from({ length: 40 }).map((_, i) => ({
  id: `tc${i + 1}`,
  requirementId: i < 15 ? 'req1' : i < 30 ? 'req2' : 'req3',
  title: `Test Scenario ${i + 1}: ${i % 2 === 0 ? 'Positive' : 'Negative'} validation of functionality`,
  steps: ['Login to portal', 'Navigate to module', 'Perform action', 'Verify result'],
  expectedResult: 'Operation should complete successfully without errors.',
  status: i % 5 === 0 ? ExecutionStatus.FAILED : i % 7 === 0 ? ExecutionStatus.BLOCKED : ExecutionStatus.PASSED,
  priority: i % 3 === 0 ? 'P1' : 'P2',
}));

export const INITIAL_BUGS: Bug[] = [
  { id: 'bug1', projectId: 'p1', title: 'Login fails with special characters', description: 'When using @ or # in password, login rejects valid credentials.', severity: BugSeverity.CRITICAL, status: BugStatus.OPEN, reporterId: 'u2', assigneeId: 'u3', createdAt: '2024-02-01' },
  { id: 'bug2', projectId: 'p1', title: 'Cart totals incorrect on mobile', description: 'The tax calculation is missing on the iOS Safari browser.', severity: BugSeverity.MAJOR, status: BugStatus.IN_PROGRESS, reporterId: 'u2', assigneeId: 'u3', createdAt: '2024-02-02' },
  { id: 'bug3', projectId: 'p1', title: 'Product images not loading in search', description: 'Placeholders appearing instead of actual product thumbs.', severity: BugSeverity.MINOR, status: BugStatus.OPEN, reporterId: 'u2', createdAt: '2024-02-03' },
  { id: 'bug4', projectId: 'p1', title: 'Session timeout too aggressive', description: 'Session expires in 5 minutes instead of 30.', severity: BugSeverity.MAJOR, status: BugStatus.FIXED, reporterId: 'u2', assigneeId: 'u3', createdAt: '2024-02-04' },
  { id: 'bug5', projectId: 'p1', title: 'Typo in footer links', description: 'Privacy policy spelled as "Privcy".', severity: BugSeverity.TRIVIAL, status: BugStatus.CLOSED, reporterId: 'u2', assigneeId: 'u1', createdAt: '2024-02-05' },
];
