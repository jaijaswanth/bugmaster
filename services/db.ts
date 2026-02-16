
import { INITIAL_USERS, INITIAL_PROJECTS, INITIAL_REQUIREMENTS, INITIAL_TEST_CASES, INITIAL_BUGS } from '../constants';
import { User, Project, Requirement, TestCase, Bug, ActivityLog } from '../types';

class Database {
  private users: User[] = [];
  private projects: Project[] = [];
  private requirements: Requirement[] = [];
  private testCases: TestCase[] = [];
  private bugs: Bug[] = [];
  private logs: ActivityLog[] = [];

  constructor() {
    this.load();
    if (this.users.length === 0) {
      this.users = INITIAL_USERS;
      this.projects = INITIAL_PROJECTS;
      this.requirements = INITIAL_REQUIREMENTS;
      this.testCases = INITIAL_TEST_CASES;
      this.bugs = INITIAL_BUGS;
      this.save();
    }
  }

  private save() {
    localStorage.setItem('bm_users', JSON.stringify(this.users));
    localStorage.setItem('bm_projects', JSON.stringify(this.projects));
    localStorage.setItem('bm_requirements', JSON.stringify(this.requirements));
    localStorage.setItem('bm_testcases', JSON.stringify(this.testCases));
    localStorage.setItem('bm_bugs', JSON.stringify(this.bugs));
    localStorage.setItem('bm_logs', JSON.stringify(this.logs));
  }

  private load() {
    this.users = JSON.parse(localStorage.getItem('bm_users') || '[]');
    this.projects = JSON.parse(localStorage.getItem('bm_projects') || '[]');
    this.requirements = JSON.parse(localStorage.getItem('bm_requirements') || '[]');
    this.testCases = JSON.parse(localStorage.getItem('bm_testcases') || '[]');
    this.bugs = JSON.parse(localStorage.getItem('bm_bugs') || '[]');
    this.logs = JSON.parse(localStorage.getItem('bm_logs') || '[]');
  }

  getUsers = () => this.users;
  getProjects = () => this.projects;
  getRequirements = () => this.requirements;
  getTestCases = () => this.testCases;
  getBugs = () => this.bugs;
  getLogs = () => this.logs;

  addBug = (bug: Bug) => {
    this.bugs.push(bug);
    this.addLog(bug.reporterId, 'Created Bug', `Bug ID: ${bug.id}`);
    this.save();
  };

  updateBug = (updatedBug: Bug) => {
    this.bugs = this.bugs.map(b => b.id === updatedBug.id ? updatedBug : b);
    this.save();
  };

  updateTestCaseStatus = (id: string, status: any) => {
    this.testCases = this.testCases.map(tc => tc.id === id ? { ...tc, status } : tc);
    this.save();
  };

  addLog = (userId: string, action: string, details: string) => {
    this.logs.unshift({
      id: Math.random().toString(36).substr(2, 9),
      userId,
      action,
      details,
      timestamp: new Date().toISOString()
    });
    this.save();
  };
}

export const db = new Database();
