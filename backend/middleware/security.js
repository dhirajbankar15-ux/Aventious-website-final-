const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const slowDown = require('express-slow-down');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss');
const validator = require('validator');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// Content Security Policy
const cspDirectives = {
  directives: {
    defaultSrc: ["'self'"],
    styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
    fontSrc: ["'self'", "https://fonts.gstatic.com"],
    imgSrc: ["'self'", "data:", "https:", "blob:"],
    scriptSrc: ["'self'", "'unsafe-inline'"],
    connectSrc: ["'self'", "https://api.aventious.com", "wss://api.aventious.com"],
    frameSrc: ["'none'"],
    objectSrc: ["'none'"],
    baseUri: ["'self'"],
    formAction: ["'self'"],
    frameAncestors: ["'none'"],
    upgradeInsecureRequests: [],
    workerSrc: ["'self'", "blob:"],
    manifestSrc: ["'self'"]
  }
};

// Rate limiting configurations
const createRateLimit = (windowMs, max, message) => {
  return rateLimit({
    windowMs,
    max,
    message: {
      error: 'Too many requests',
      message,
      retryAfter: Math.ceil(windowMs / 1000)
    },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
      console.warn(`Rate limit exceeded for IP: ${req.ip}, Path: ${req.path}`);
      res.status(429).json({
        error: 'Too many requests',
        message,
        retryAfter: Math.ceil(windowMs / 1000)
      });
    }
  });
};

// Rate limiters for different endpoints
const authLimiter = createRateLimit(
  15 * 60 * 1000, // 15 minutes
  5, // 5 attempts per 15 minutes
  'Too many authentication attempts, please try again later.'
);

const generalLimiter = createRateLimit(
  15 * 60 * 1000, // 15 minutes
  100, // 100 requests per 15 minutes
  'Too many requests from this IP, please try again later.'
);

const strictLimiter = createRateLimit(
  60 * 1000, // 1 minute
  20, // 20 requests per minute
  'Too many requests, please slow down.'
);

// Slow down configuration
const speedLimiter = slowDown({
  windowMs: 15 * 60 * 1000, // 15 minutes
  delayAfter: 50, // Allow 50 requests per 15 minutes at full speed
  delayMs: 500, // Then add 500ms delay per request
  maxDelayMs: 20000, // Maximum 20 seconds delay
});

// Input sanitization
const sanitizeInput = (req, res, next) => {
  // Sanitize request body
  if (req.body) {
    Object.keys(req.body).forEach(key => {
      if (typeof req.body[key] === 'string') {
        req.body[key] = xss(req.body[key], {
          whiteList: {
            a: ['href', 'title', 'target'],
            b: [],
            br: [],
            em: [],
            i: [],
            strong: [],
            u: [],
            p: []
          },
          stripIgnoreTag: true,
          stripIgnoreTagBody: ['script']
        });
      }
    });
  }

  // Sanitize query parameters
  if (req.query) {
    Object.keys(req.query).forEach(key => {
      if (typeof req.query[key] === 'string') {
        req.query[key] = validator.escape(req.query[key]);
      }
    });
  }

  // Prevent NoSQL injection
  if (req.body) {
    mongoSanitize(req.body);
  }

  next();
};

// CSRF Protection
const csrfTokens = new Map();

const generateCSRFToken = () => {
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = Date.now() + (60 * 60 * 1000); // 1 hour
  csrfTokens.set(token, expiresAt);
  
  // Clean up expired tokens
  const now = Date.now();
  for (const [token, expires] of csrfTokens.entries()) {
    if (expires < now) {
      csrfTokens.delete(token);
    }
  }
  
  return token;
};

const validateCSRFToken = (req, res, next) => {
  const token = req.get('X-CSRF-Token') || req.body._csrf;
  
  if (!token) {
    return res.status(403).json({ error: 'CSRF token missing' });
  }
  
  const expiresAt = csrfTokens.get(token);
  if (!expiresAt || expiresAt < Date.now()) {
    return res.status(403).json({ error: 'Invalid or expired CSRF token' });
  }
  
  csrfTokens.delete(token); // One-time use token
  next();
};

// Security headers middleware
const securityHeaders = (req, res, next) => {
  // Remove server information
  res.removeHeader('X-Powered-By');
  
  // Security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=(), clipboard-read=(), clipboard-write=(), display-capture=()');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  
  // Content protection headers
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https: blob:; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests; worker-src 'self'; manifest-src 'self'");
  res.setHeader('X-Download-Options', 'noopen');
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
  res.setHeader('Clear-Site-Data', '"cache", "cookies", "storage", "executionContexts"');
  
  // Anti-scraping headers
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  
  // Content protection
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Protected-By', 'Aventious-Security-v1.0');
  
  next();
};

// File upload security
const allowedMimeTypes = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'application/pdf',
  'text/plain',
  'application/json'
];

const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.pdf', '.txt', '.json'];

const validateFileUpload = (req, res, next) => {
  if (!req.file) return next();
  
  // Check file type
  if (!allowedMimeTypes.includes(req.file.mimetype)) {
    return res.status(400).json({ error: 'Invalid file type' });
  }
  
  // Check file extension
  const ext = path.extname(req.file.originalname).toLowerCase();
  if (!allowedExtensions.includes(ext)) {
    return res.status(400).json({ error: 'Invalid file extension' });
  }
  
  // Check file size (5MB limit)
  const maxSize = 5 * 1024 * 1024; // 5MB
  if (req.file.size > maxSize) {
    return res.status(400).json({ error: 'File too large' });
  }
  
  // Scan for malicious content (basic check)
  const maliciousPatterns = [
    /<script/i,
    /javascript:/i,
    /vbscript:/i,
    /onload=/i,
    /onerror=/i
  ];
  
  const fileContent = fs.readFileSync(req.file.path, 'utf8');
  for (const pattern of maliciousPatterns) {
    if (pattern.test(fileContent)) {
      fs.unlinkSync(req.file.path); // Delete malicious file
      return res.status(400).json({ error: 'Malicious content detected' });
    }
  }
  
  next();
};

// Input validation
const validateEmail = (email) => {
  return validator.isEmail(email) && email.length <= 254;
};

const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

const validateUsername = (username) => {
  // Only alphanumeric and underscore, 3-20 characters
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
};

// Security logging
const logSecurityEvent = (event, details) => {
  const logEntry = {
    timestamp: new Date().toISOString(),
    event,
    ip: details.ip || 'unknown',
    userAgent: details.userAgent || 'unknown',
    path: details.path || 'unknown',
    method: details.method || 'unknown',
    userId: details.userId || 'anonymous',
    details: details.details || {}
  };
  
  console.warn('SECURITY EVENT:', JSON.stringify(logEntry));
  
  // In production, you would send this to a security monitoring service
  // like Splunk, ELK Stack, or a dedicated security platform
};

// Security event monitoring middleware
const securityMonitor = (req, res, next) => {
  const suspiciousPatterns = [
    /\.\.\//,  // Path traversal
    /<script/i,  // XSS attempt
    /union.*select/i,  // SQL injection
    /javascript:/i,  // JavaScript URI
    /vbscript:/i  // VBScript
  ];
  
  const url = req.url.toLowerCase();
  const userAgent = req.get('User-Agent') || '';
  const ip = req.ip || req.connection.remoteAddress;
  
  // Check for suspicious patterns
  for (const pattern of suspiciousPatterns) {
    if (pattern.test(url) || pattern.test(userAgent)) {
      logSecurityEvent('SUSPICIOUS_REQUEST', {
        ip,
        userAgent,
        path: req.url,
        method: req.method,
        details: { pattern: pattern.toString() }
      });
      
      // Block suspicious requests
      return res.status(403).json({ error: 'Request blocked' });
    }
  }
  
  // Log failed authentication attempts
  res.on('finish', () => {
    if (res.statusCode >= 400 && req.path.includes('/auth')) {
      logSecurityEvent('AUTH_FAILURE', {
        ip,
        userAgent,
        path: req.path,
        method: req.method,
        details: { statusCode: res.statusCode }
      });
    }
  });
  
  next();
};

module.exports = {
  helmet: helmet(cspDirectives),
  authLimiter,
  generalLimiter,
  strictLimiter,
  speedLimiter,
  sanitizeInput,
  securityHeaders,
  generateCSRFToken,
  validateCSRFToken,
  validateFileUpload,
  validateEmail,
  validatePassword,
  validateUsername,
  logSecurityEvent,
  securityMonitor,
  cspDirectives
};
