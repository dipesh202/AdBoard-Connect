// User management utilities for authentication and role validation
export class UserManager {
  constructor() {
    this.USERS_KEY = 'registeredUsers';
  }

  // Get all registered users from localStorage
  getAllUsers() {
    try {
      return JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
    } catch (error) {
      console.error('Error parsing users data:', error);
      return [];
    }
  }

  // Save users to localStorage
  saveUsers(users) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  // Check if email already exists with any role
  isEmailRegistered(email) {
    const users = this.getAllUsers();
    return users.find(user => user.email.toLowerCase() === email.toLowerCase());
  }

  // Register new user with role validation
  registerUser(userData) {
    const { name, email, password, role, company } = userData;
    
    // Check if email already exists
    const existingUser = this.isEmailRegistered(email);
    if (existingUser) {
      throw new Error(`Email already registered as ${existingUser.role}. Please use a different email or login with existing account.`);
    }

    // Validate required fields
    if (!name || !email || !password || !role) {
      throw new Error('All fields are required');
    }

    if (role === 'buyer' && !company) {
      throw new Error('Company name is required for media buyers');
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password, // In production, this should be hashed
      role,
      company: company?.trim() || '',
      createdAt: new Date().toISOString(),
      isActive: true
    };

    // Add to users list
    const users = this.getAllUsers();
    users.push(newUser);
    this.saveUsers(users);

    return {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      company: newUser.company
    };
  }

  // Authenticate user login
  authenticateUser(email, password) {
    const users = this.getAllUsers();
    const user = users.find(u => 
      u.email.toLowerCase() === email.toLowerCase() && 
      u.password === password &&
      u.isActive
    );

    if (!user) {
      throw new Error('Invalid email or password');
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      company: user.company
    };
  }

  // Update user profile
  updateUser(userId, updates) {
    const users = this.getAllUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    // Don't allow email changes if it would conflict
    if (updates.email && updates.email !== users[userIndex].email) {
      const emailExists = this.isEmailRegistered(updates.email);
      if (emailExists && emailExists.id !== userId) {
        throw new Error('Email already in use by another account');
      }
    }

    users[userIndex] = { ...users[userIndex], ...updates };
    this.saveUsers(users);

    return {
      id: users[userIndex].id,
      name: users[userIndex].name,
      email: users[userIndex].email,
      role: users[userIndex].role,
      company: users[userIndex].company
    };
  }

  // Get user by ID
  getUserById(userId) {
    const users = this.getAllUsers();
    return users.find(u => u.id === userId);
  }

  // Get users by role
  getUsersByRole(role) {
    const users = this.getAllUsers();
    return users.filter(u => u.role === role && u.isActive);
  }

  // Deactivate user account
  deactivateUser(userId) {
    const users = this.getAllUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex !== -1) {
      users[userIndex].isActive = false;
      this.saveUsers(users);
    }
  }

  // Get registration statistics
  getRegistrationStats() {
    const users = this.getAllUsers();
    return {
      total: users.length,
      buyers: users.filter(u => u.role === 'buyer').length,
      owners: users.filter(u => u.role === 'owner').length,
      active: users.filter(u => u.isActive).length
    };
  }
}

// Create singleton instance
export const userManager = new UserManager();
