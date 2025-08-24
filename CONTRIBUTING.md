# Contributing to AdBoard Connect

Thank you for your interest in contributing to AdBoard Connect! This document provides guidelines for contributing to the project.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Git
- Basic knowledge of React and Node.js

### Development Setup
1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/adboard-connect.git`
3. Install dependencies: `npm install` in both `client/` and `server/` directories
4. Create a feature branch: `git checkout -b feature/your-feature-name`

## 📝 Code Style Guidelines

### JavaScript/React
- Use ES6+ features
- Follow React Hooks patterns
- Use functional components over class components
- Implement proper error boundaries
- Use meaningful variable and function names

### CSS
- Use CSS modules or styled-components
- Follow mobile-first responsive design
- Maintain consistent spacing and typography
- Use CSS custom properties for theming

### File Structure
```
src/
├── components/     # Reusable UI components
├── pages/         # Route components
├── hooks/         # Custom React hooks
├── utils/         # Utility functions
├── contexts/      # React contexts
└── data/          # Static data
```

## 🧪 Testing

### Manual Testing
- Test all user flows
- Verify responsive design
- Check cross-browser compatibility
- Test authentication flows
- Validate payment integration

### Code Quality
- Write clean, readable code
- Add comments for complex logic
- Follow consistent naming conventions
- Remove unused imports and variables

## 📋 Pull Request Process

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/description-of-feature
   ```

2. **Make Changes**
   - Write clean, well-documented code
   - Test your changes thoroughly
   - Update documentation if needed

3. **Commit Changes**
   ```bash
   git add .
   git commit -m "feat: add description of feature"
   ```

4. **Push to Fork**
   ```bash
   git push origin feature/description-of-feature
   ```

5. **Create Pull Request**
   - Provide clear description of changes
   - Include screenshots for UI changes
   - Reference any related issues

## 🐛 Bug Reports

When reporting bugs, please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Browser/device information
- Screenshots if applicable

## 💡 Feature Requests

For new features:
- Describe the feature clearly
- Explain the use case
- Consider implementation complexity
- Discuss potential alternatives

## 🔧 Development Guidelines

### Component Development
- Create reusable components
- Use proper prop validation
- Implement accessibility features
- Follow responsive design principles

### State Management
- Use React Context for global state
- Implement proper error handling
- Optimize re-renders with useMemo/useCallback

### API Integration
- Handle loading and error states
- Implement proper data validation
- Use consistent error handling

## 📚 Documentation

- Update README.md for significant changes
- Document new API endpoints
- Add inline comments for complex logic
- Update component documentation

## 🎯 Coding Standards

### Naming Conventions
- Components: PascalCase (`UserProfile`)
- Functions: camelCase (`getUserData`)
- Constants: UPPER_SNAKE_CASE (`API_BASE_URL`)
- Files: kebab-case (`user-profile.js`)

### Import Organization
```javascript
// External libraries
import React from 'react';
import { useState } from 'react';

// Internal components
import UserProfile from './UserProfile';
import { useAuth } from '../hooks/useAuth';

// Styles
import './Component.css';
```

## 🚫 What Not to Do

- Don't commit sensitive information (API keys, passwords)
- Don't push directly to main branch
- Don't ignore linting errors
- Don't skip testing your changes
- Don't break existing functionality

## 📞 Getting Help

- Check existing issues and documentation
- Ask questions in discussions
- Contact maintainers for complex issues

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

Thank you for contributing to AdBoard Connect! 🎯
