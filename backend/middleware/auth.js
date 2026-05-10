const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { User } = require('../models/User');
const { jwtConfig, refreshTokenConfig, bcryptConfig } = require('../config/security');
const { logSecurityEvent } = require('./security');

// Password hashing
const hashPassword = async (password) => {
  try {
    if (password.length < bcryptConfig.minPasswordLength || password.length > bcryptConfig.maxPasswordLength) {
      throw new Error('Password length must be between 8 and 128 characters');
    }
    
    const salt = await bcrypt.genSalt(bcryptConfig.saltRounds);
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
  } catch (error) {
    throw new Error('Password hashing failed');
  }
};

// Password verification
const verifyPassword = async (password, hashedPassword) => {
  try {
    const isMatch = await bcrypt.compare(password, hashedPassword);
    return isMatch;
  } catch (error) {
    throw new Error('Password verification failed');
  }
};

// Generate JWT tokens
const generateTokens = async (userId, email, role) => {
  try {
    const payload = {
      userId,
      email,
      role,
      type: 'access'
    };
    
    const accessToken = jwt.sign(payload, jwtConfig.secret, {
      expiresIn: jwtConfig.expiresIn,
      issuer: jwtConfig.issuer,
      audience: jwtConfig.audience,
      algorithm: jwtConfig.algorithm
    });
    
    const refreshPayload = {
      userId,
      email,
      role,
      type: 'refresh'
    };
    
    const refreshToken = jwt.sign(refreshPayload, refreshTokenConfig.secret, {
      expiresIn: refreshTokenConfig.expiresIn,
      issuer: refreshTokenConfig.issuer,
      audience: refreshTokenConfig.audience,
      algorithm: jwtConfig.algorithm
    });
    
    return { accessToken, refreshToken };
  } catch (error) {
    throw new Error('Token generation failed');
  }
};

// Verify JWT token
const verifyToken = (token, type = 'access') => {
  try {
    const config = type === 'access' ? jwtConfig : refreshTokenConfig;
    const decoded = jwt.verify(token, config.secret, {
      issuer: config.issuer,
      audience: config.audience,
      algorithms: [config.algorithm]
    });
    
    if (decoded.type !== type) {
      throw new Error('Invalid token type');
    }
    
    return decoded;
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('Token expired');
    } else if (error.name === 'JsonWebTokenError') {
      throw new Error('Invalid token');
    } else {
      throw new Error('Token verification failed');
    }
  }
};

// Authentication middleware
const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Access token required' });
    }
    
    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    const decoded = verifyToken(token, 'access');
    
    // Check if user still exists and is active
    const user = await User.findById(decoded.userId).select('-password');
    if (!user || !user.isActive) {
      return res.status(401).json({ error: 'User not found or inactive' });
    }
    
    // Check if user session is valid
    if (user.sessionExpiresAt && user.sessionExpiresAt < new Date()) {
      return res.status(401).json({ error: 'Session expired' });
    }
    
    // Attach user info to request
    req.user = {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role
    };
    
    next();
  } catch (error) {
    logSecurityEvent('AUTH_FAILURE', {
      ip: req.ip,
      userAgent: req.get('User-Agent'),
      path: req.path,
      method: req.method,
      details: { error: error.message }
    });
    
    if (error.message === 'Token expired') {
      return res.status(401).json({ error: 'Token expired' });
    } else if (error.message === 'Invalid token') {
      return res.status(401).json({ error: 'Invalid token' });
    } else {
      return res.status(401).json({ error: 'Authentication failed' });
    }
  }
};

// Role-based authorization middleware
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    
    if (!roles.includes(req.user.role)) {
      logSecurityEvent('UNAUTHORIZED_ACCESS', {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        path: req.path,
        method: req.method,
        userId: req.user.userId,
        details: { requiredRole: roles, userRole: req.user.role }
      });
      
      return res.status(403).json({ 
        error: 'Insufficient permissions',
        required: roles,
        current: req.user.role
      });
    }
    
    next();
  };
};

// Resource ownership check
const checkOwnership = (resourceIdParam = 'id', resourceModel) => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }
      
      const resourceId = req.params[resourceIdParam];
      const resource = await resourceModel.findById(resourceId);
      
      if (!resource) {
        return res.status(404).json({ error: 'Resource not found' });
      }
      
      // Admin can access any resource
      if (req.user.role === 'admin') {
        req.resource = resource;
        return next();
      }
      
      // Check if user owns the resource
      if (resource.userId && resource.userId.toString() !== req.user.userId) {
        logSecurityEvent('UNAUTHORIZED_RESOURCE_ACCESS', {
          ip: req.ip,
          userAgent: req.get('User-Agent'),
          path: req.path,
          method: req.method,
          userId: req.user.userId,
          details: { resourceId, resourceOwner: resource.userId }
        });
        
        return res.status(403).json({ error: 'Access denied' });
      }
      
      req.resource = resource;
      next();
    } catch (error) {
      return res.status(500).json({ error: 'Authorization check failed' });
    }
  };
};

// Refresh token middleware
const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    
    if (!refreshToken) {
      return res.status(400).json({ error: 'Refresh token required' });
    }
    
    const decoded = verifyToken(refreshToken, 'refresh');
    
    // Check if user still exists and is active
    const user = await User.findById(decoded.userId);
    if (!user || !user.isActive) {
      return res.status(401).json({ error: 'User not found or inactive' });
    }
    
    // Generate new tokens
    const tokens = await generateTokens(decoded.userId, decoded.email, decoded.role);
    
    // Update user session
    user.lastLoginAt = new Date();
    user.sessionExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
    await user.save();
    
    res.json(tokens);
  } catch (error) {
    logSecurityEvent('REFRESH_TOKEN_FAILURE', {
      ip: req.ip,
      userAgent: req.get('User-Agent'),
      path: req.path,
      method: req.method,
      details: { error: error.message }
    });
    
    if (error.message === 'Token expired') {
      return res.status(401).json({ error: 'Refresh token expired' });
    } else {
      return res.status(401).json({ error: 'Invalid refresh token' });
    }
  }
};

// Logout middleware
const logout = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      
      try {
        const decoded = verifyToken(token, 'access');
        
        // Invalidate user session
        await User.findByIdAndUpdate(decoded.userId, {
          sessionExpiresAt: new Date()
        });
        
        logSecurityEvent('USER_LOGOUT', {
          ip: req.ip,
          userAgent: req.get('User-Agent'),
          path: req.path,
          method: req.method,
          userId: decoded.userId
        });
      } catch (error) {
        // Token might be invalid, but we still want to clear cookies
      }
    }
    
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Logout failed' });
  }
};

// Password strength validation
const validatePasswordStrength = (password) => {
  const minLength = 8;
  const maxLength = 128;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  const errors = [];
  
  if (password.length < minLength) {
    errors.push(`Password must be at least ${minLength} characters long`);
  }
  
  if (password.length > maxLength) {
    errors.push(`Password must not exceed ${maxLength} characters`);
  }
  
  if (!hasUpperCase) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!hasLowerCase) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!hasNumbers) {
    errors.push('Password must contain at least one number');
  }
  
  if (!hasSpecialChar) {
    errors.push('Password must contain at least one special character');
  }
  
  // Check for common weak passwords
  const commonPasswords = ['password', '123456', 'qwerty', 'admin', 'letmein'];
  if (commonPasswords.includes(password.toLowerCase())) {
    errors.push('Password is too common');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Rate limiting for password attempts
const passwordAttemptTracker = new Map();
const MAX_PASSWORD_ATTEMPTS = 5;
const LOCKOUT_DURATION = 30 * 60 * 1000; // 30 minutes

const trackPasswordAttempt = (email, ip) => {
  const key = `${email}:${ip}`;
  const attempts = passwordAttemptTracker.get(key) || { count: 0, lockUntil: 0 };
  
  if (attempts.lockUntil > Date.now()) {
    const remainingTime = Math.ceil((attempts.lockUntil - Date.now()) / 1000 / 60);
    throw new Error(`Account locked. Try again in ${remainingTime} minutes`);
  }
  
  attempts.count++;
  
  if (attempts.count >= MAX_PASSWORD_ATTEMPTS) {
    attempts.lockUntil = Date.now() + LOCKOUT_DURATION;
    logSecurityEvent('ACCOUNT_LOCKOUT', {
      ip,
      userAgent: 'N/A',
      path: '/auth/login',
      method: 'POST',
      details: { email, attempts: attempts.count }
    });
  }
  
  passwordAttemptTracker.set(key, attempts);
  
  // Clean up old entries
  const now = Date.now();
  for (const [key, data] of passwordAttemptTracker.entries()) {
    if (data.lockUntil < now && data.count === 0) {
      passwordAttemptTracker.delete(key);
    }
  }
};

const resetPasswordAttempts = (email, ip) => {
  const key = `${email}:${ip}`;
  passwordAttemptTracker.delete(key);
};

module.exports = {
  hashPassword,
  verifyPassword,
  generateTokens,
  verifyToken,
  authenticate,
  authorize,
  checkOwnership,
  refreshToken,
  logout,
  validatePasswordStrength,
  trackPasswordAttempt,
  resetPasswordAttempts
};
