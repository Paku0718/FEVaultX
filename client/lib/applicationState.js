// Application State Management for KYC Workflow

// Mock database - in real app this would be in backend
class ApplicationStateManager {
  constructor() {
    this.applications = new Map();
    this.users = new Map();
    this.currentUser = null;
    
    this.loadFromStorage();
    // Initialize with some test data if none exists
    if (this.applications.size === 0) {
      this.initializeTestData();
    }
  }

  loadFromStorage() {
    try {
      const stored = localStorage.getItem('vaultx_applications');
      if (stored) {
        const data = JSON.parse(stored);
        this.applications = new Map(data.applications || []);
        this.users = new Map(data.users || []);
      }
    } catch (error) {
      console.error('Error loading applications from storage:', error);
    }
  }

  saveToStorage() {
    try {
      const data = {
        applications: Array.from(this.applications.entries()),
        users: Array.from(this.users.entries())
      };
      localStorage.setItem('vaultx_applications', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving applications to storage:', error);
    }
  }

  initializeTestData() {
    // Test customer application 1 - Documents submitted, pending KYC
    const testApp1 = {
      id: 'APP001',
      personalInfo: {
        firstName: 'Abhay',
        middleName: '',
        lastName: 'Chavan',
        dateOfBirth: '1990-01-01',
        gender: 'male',
        maritalStatus: 'single',
        fatherName: 'Father Name',
        motherName: 'Mother Name'
      },
      contactInfo: {
        email: 'abhay@example.com',
        phone: '+91 9876543210',
        alternatePhone: '',
        address: {
          line1: '123 Main St',
          line2: 'Area',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001'
        }
      },
      identityInfo: {
        panNumber: 'ABCDE1234F',
        aadharNumber: '123456789012',
        occupation: 'salaried',
        monthlyIncome: '50000-100000',
        employerName: 'Tech Company'
      },
      accountInfo: {
        accountType: 'savings',
        initialDeposit: 5000,
        nomineeRequired: false
      },
      documents: {
        panCard: 'uploaded',
        aadharCard: 'uploaded',
        photograph: 'uploaded',
        signature: 'uploaded'
      },
      password: 'customer123',
      status: 'documents_submitted',
      kycStatus: 'pending',
      submittedDate: '2024-01-15',
      balance: 5000,
      canPerformOperations: false
    };

    // Test customer application 2 - KYC completed, awaiting manager approval
    const testApp2 = {
      id: 'APP002',
      personalInfo: {
        firstName: 'Priya',
        middleName: '',
        lastName: 'Sharma',
        dateOfBirth: '1985-05-15',
        gender: 'female',
        maritalStatus: 'married',
        fatherName: 'Father Name 2',
        motherName: 'Mother Name 2'
      },
      contactInfo: {
        email: 'priya@example.com',
        phone: '+91 9876543211',
        alternatePhone: '',
        address: {
          line1: '456 Second St',
          line2: 'Sector 2',
          city: 'Delhi',
          state: 'Delhi',
          pincode: '110001'
        }
      },
      identityInfo: {
        panNumber: 'FGHIJ5678K',
        aadharNumber: '123456789013',
        occupation: 'self-employed',
        monthlyIncome: '100000-250000'
      },
      accountInfo: {
        accountType: 'current',
        initialDeposit: 10000,
        nomineeRequired: true,
        nomineeName: 'Spouse Name',
        nomineeRelation: 'spouse'
      },
      documents: {
        panCard: 'uploaded',
        aadharCard: 'uploaded',
        photograph: 'uploaded',
        signature: 'uploaded'
      },
      password: 'customer456',
      status: 'kyc_completed',
      kycStatus: 'completed',
      submittedDate: '2024-01-14',
      kycDate: '2024-01-16',
      clerkId: 'CLK001',
      clerkNotes: 'KYC completed successfully. All documents verified.',
      balance: 10000,
      canPerformOperations: false
    };

    // Test approved application
    const testApp3 = {
      id: 'APP003',
      personalInfo: {
        firstName: 'Rahul',
        middleName: '',
        lastName: 'Singh',
        dateOfBirth: '1992-03-20',
        gender: 'male',
        maritalStatus: 'single',
        fatherName: 'Father Name 3',
        motherName: 'Mother Name 3'
      },
      contactInfo: {
        email: 'rahul@example.com',
        phone: '+91 9876543212',
        alternatePhone: '',
        address: {
          line1: '789 Third St',
          line2: 'Block C',
          city: 'Bangalore',
          state: 'Karnataka',
          pincode: '560001'
        }
      },
      identityInfo: {
        panNumber: 'KLMNO9012P',
        aadharNumber: '123456789014',
        occupation: 'professional',
        monthlyIncome: '50000-100000',
        employerName: 'Software Company'
      },
      accountInfo: {
        accountType: 'savings',
        initialDeposit: 7500,
        nomineeRequired: false
      },
      documents: {
        panCard: 'uploaded',
        aadharCard: 'uploaded',
        photograph: 'uploaded',
        signature: 'uploaded'
      },
      password: 'customer789',
      status: 'approved',
      kycStatus: 'completed',
      submittedDate: '2024-01-10',
      kycDate: '2024-01-12',
      approvalDate: '2024-01-13',
      clerkId: 'CLK001',
      managerId: 'MNG001',
      clerkNotes: 'KYC completed successfully. All documents verified.',
      managerNotes: 'Application approved. Account created.',
      accountNumber: 'VLTX20241234567',
      balance: 7500,
      canPerformOperations: true
    };

    this.applications.set(testApp1.id, testApp1);
    this.applications.set(testApp2.id, testApp2);
    this.applications.set(testApp3.id, testApp3);

    // Create test users
    this.users.set('abhay@example.com', {
      id: 'USR001',
      email: 'abhay@example.com',
      role: 'customer',
      applicationId: 'APP001'
    });

    this.users.set('priya@example.com', {
      id: 'USR002',
      email: 'priya@example.com',
      role: 'customer',
      applicationId: 'APP002'
    });

    this.users.set('rahul@example.com', {
      id: 'USR003',
      email: 'rahul@example.com',
      role: 'customer',
      applicationId: 'APP003'
    });

    this.saveToStorage();
  }

  createApplication(applicationData) {
    const applicationId = `APP${Date.now()}`;
    const application = {
      id: applicationId,
      ...applicationData,
      status: 'documents_submitted',
      kycStatus: 'pending',
      submittedDate: new Date().toISOString().split('T')[0],
      balance: applicationData.accountInfo.initialDeposit,
      canPerformOperations: false
    };

    this.applications.set(applicationId, application);

    // Create user account
    const userId = `USR${Date.now()}`;
    const user = {
      id: userId,
      email: applicationData.contactInfo.email,
      role: 'customer',
      applicationId: applicationId
    };

    this.users.set(applicationData.contactInfo.email, user);
    this.saveToStorage();

    return applicationId;
  }

  login(emailOrPhone, password) {
    // Find user by email or phone
    const user = this.users.get(emailOrPhone);
    if (!user) {
      return null;
    }

    // Get application and verify password
    const application = this.applications.get(user.applicationId);
    if (!application || application.password !== password) {
      return null;
    }

    this.currentUser = user;
    return user;
  }

  getCurrentUser() {
    return this.currentUser;
  }

  getCurrentApplication() {
    if (!this.currentUser || !this.currentUser.applicationId) {
      return null;
    }
    return this.applications.get(this.currentUser.applicationId);
  }

  logout() {
    this.currentUser = null;
  }

  getAllApplications() {
    return Array.from(this.applications.values());
  }

  getPendingApplications() {
    return Array.from(this.applications.values()).filter(
      app => app.status === 'documents_submitted' && app.kycStatus === 'pending'
    );
  }

  getKYCCompletedApplications() {
    return Array.from(this.applications.values()).filter(
      app => app.status === 'kyc_completed'
    );
  }

  startVideoKYC(applicationId, clerkId) {
    const application = this.applications.get(applicationId);
    if (application) {
      application.status = 'kyc_in_progress';
      application.kycStatus = 'in_progress';
      application.clerkId = clerkId;
      this.saveToStorage();
      return true;
    }
    return false;
  }

  completeKYC(applicationId, notes) {
    const application = this.applications.get(applicationId);
    if (application) {
      application.status = 'kyc_completed';
      application.kycStatus = 'completed';
      application.kycDate = new Date().toISOString().split('T')[0];
      application.clerkNotes = notes;
      this.saveToStorage();
      return true;
    }
    return false;
  }

  approveApplication(applicationId, managerId, notes) {
    const application = this.applications.get(applicationId);
    if (application) {
      application.status = 'approved';
      application.approvalDate = new Date().toISOString().split('T')[0];
      application.managerId = managerId;
      application.managerNotes = notes;
      application.canPerformOperations = true;
      
      // Generate account number if not exists
      if (!application.accountNumber) {
        const currentYear = new Date().getFullYear();
        const sequence = Date.now().toString().slice(-8);
        application.accountNumber = `VLTX${currentYear}${sequence}`;
      }
      
      this.saveToStorage();
      return true;
    }
    return false;
  }

  rejectApplication(applicationId, managerId, reason) {
    const application = this.applications.get(applicationId);
    if (application) {
      application.status = 'rejected';
      application.managerId = managerId;
      application.rejectionReason = reason;
      application.rejectionDate = new Date().toISOString().split('T')[0];
      this.saveToStorage();
      return true;
    }
    return false;
  }

  performTransaction(applicationId, type, amount, description) {
    const application = this.applications.get(applicationId);
    if (!application || !application.canPerformOperations) {
      return { success: false, message: 'Account not active for transactions' };
    }

    if (type === 'withdraw' && application.balance < amount) {
      return { success: false, message: 'Insufficient balance' };
    }

    const newBalance = type === 'deposit' 
      ? application.balance + amount 
      : application.balance - amount;

    if (newBalance < 0) {
      return { success: false, message: 'Transaction would result in negative balance' };
    }

    application.balance = newBalance;
    this.saveToStorage();

    return { 
      success: true, 
      message: 'Transaction completed successfully',
      newBalance: newBalance
    };
  }
}

export const applicationState = new ApplicationStateManager();
