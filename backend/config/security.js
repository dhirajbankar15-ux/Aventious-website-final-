const crypto = require('crypto');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const mongoose = require('mongoose');

// Secure cookie configuration
const cookieConfig = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production', // Only send over HTTPS
  sameSite: 'strict', // Prevent CSRF
  maxAge: 24 * 60 * 60 * 1000, // 24 hours
  path: '/',
  domain: process.env.COOKIE_DOMAIN || undefined,
  // Additional security flags
  partitioned: true, // Chrome CHIPS
  priority: 'high' // Cookie priority
};

// Session configuration with secure store
const sessionConfig = {
  name: 'aventious.sid', // Custom session name
  secret: process.env.SESSION_SECRET || crypto.randomBytes(64).toString('hex'),
  resave: false,
  saveUninitialized: false,
  rolling: true, // Reset expiration on every request
  cookie: cookieConfig,
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    collectionName: 'sessions',
    ttl: 24 * 60 * 60, // 24 hours
    autoRemove: 'native'
  }),
  // Additional security settings
  unset: 'destroy',
  genid: (req) => crypto.randomBytes(16).toString('hex')
};

// JWT configuration
const jwtConfig = {
  secret: process.env.JWT_SECRET || crypto.randomBytes(64).toString('hex'),
  expiresIn: '15m', // Access token expiration
  issuer: 'aventious.com',
  audience: 'aventious-users',
  algorithm: 'HS256'
};

// Refresh token configuration
const refreshTokenConfig = {
  secret: process.env.REFRESH_TOKEN_SECRET || crypto.randomBytes(64).toString('hex'),
  expiresIn: '7d', // Refresh token expiration
  issuer: 'aventious.com',
  audience: 'aventious-refresh'
};

// Password hashing configuration
const bcryptConfig = {
  saltRounds: 12, // High salt rounds for security
  minPasswordLength: 8,
  maxPasswordLength: 128
};

// Rate limiting for authentication
const authRateLimit = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxAttempts: 5, // Maximum attempts
  lockoutTime: 30 * 60 * 1000, // 30 minutes lockout
  progressiveDelay: true // Progressive delays for repeated attempts
};

// API key configuration
const apiKeyConfig = {
  length: 32,
  encoding: 'hex',
  prefix: 'avt_',
  expiresIn: '90d' // 90 days
};

// File upload security
const fileUploadConfig = {
  maxFileSize: 5 * 1024 * 1024, // 5MB
  allowedMimeTypes: [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'application/pdf',
    'text/plain',
    'application/json'
  ],
  allowedExtensions: ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.pdf', '.txt', '.json'],
  scanForMalware: true,
  quarantineSuspicious: true
};

// Database security configuration
const dbConfig = {
  // MongoDB connection options
  connectionOptions: {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    // Authentication
    authSource: 'admin',
    // SSL/TLS
    ssl: process.env.NODE_ENV === 'production',
    sslValidate: process.env.NODE_ENV === 'production',
    tlsAllowInvalidCertificates: false
  },
  // Field-level encryption for sensitive data
  encryptionFields: ['email', 'phone', 'address', 'ssn', 'creditCard'],
  encryptionKey: process.env.ENCRYPTION_KEY || crypto.randomBytes(32).toString('hex')
};

// CORS configuration
const corsConfig = {
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://aventious.com', 'https://www.aventious.com']
    : ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Origin',
    'X-Requested-With',
    'Content-Type',
    'Accept',
    'Authorization',
    'X-CSRF-Token'
  ],
  exposedHeaders: ['X-CSRF-Token'],
  maxAge: 86400 // 24 hours
};

// Email security configuration
const emailConfig = {
  // DKIM signing
  dkim: {
    domainName: 'aventious.com',
    keySelector: 'aventious',
    privateKey: process.env.DKIM_PRIVATE_KEY
  },
  // SPF and DMARC records (for documentation)
  spfRecord: 'v=spf1 include:_spf.aventious.com ~all',
  dmarcRecord: 'v=DMARC1; p=quarantine; rua=mailto:dmarc@aventious.com'
};

// Security headers configuration
const securityHeaders = {
  // Content Security Policy
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:", "blob:"],
      scriptSrc: ["'self'"],
      connectSrc: ["'self'", "https://api.aventious.com"],
      frameSrc: ["'none'"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
      upgradeInsecureRequests: []
    }
  },
  // Other security headers
  additionalHeaders: {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
    'Cross-Origin-Embedder-Policy': 'require-corp',
    'Cross-Origin-Resource-Policy': 'cross-origin'
  }
};

// Logging configuration
const loggingConfig = {
  level: process.env.NODE_ENV === 'production' ? 'warn' : 'info',
  format: 'json',
  securityEvents: {
    logLevel: 'warn',
    includeStack: false,
    sanitizePII: true,
    retention: '90d'
  }
};

// Backup configuration
const backupConfig = {
  encryption: true,
  compression: true,
  retention: '30d',
  offsite: true,
  schedule: '0 2 * * *' // Daily at 2 AM
};

// Monitoring and alerting
const monitoringConfig = {
  securityAlerts: {
    enabled: true,
    webhook: process.env.SECURITY_WEBHOOK_URL,
    thresholds: {
      failedLogins: 5, // Alert after 5 failed logins
      suspiciousRequests: 10, // Alert after 10 suspicious requests
      errorRate: 0.05 // Alert if error rate exceeds 5%
    }
  }
};

// Environment validation
const validateEnvironment = () => {
  const requiredEnvVars = [
    'NODE_ENV',
    'MONGODB_URI',
    'SESSION_SECRET',
    'JWT_SECRET',
    'REFRESH_TOKEN_SECRET'
  ];
  
  const missingVars = requiredEnvVars.filter(var => !process.env[var]);
  
  if (missingVars.length > 0) {
    console.error('Missing required environment variables:', missingVars);
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
  
  // Security warnings for development
  if (process.env.NODE_ENV === 'development') {
    console.warn('⚠️  Running in development mode - some security features are relaxed');
    console.warn('⚠️  Do not use development secrets in production');
  }
};

// Generate secure random tokens
const generateSecureToken = (length = 32) => {
  return crypto.randomBytes(length).toString('hex');
};

// Hash sensitive data
const hashSensitiveData = (data, salt) => {
  return crypto.createHash('sha256').update(data + salt).digest('hex');
};

// Verify data integrity
const verifyDataIntegrity = (data, hash, salt) => {
  const computedHash = hashSensitiveData(data, salt);
  return computedHash === hash;
};

module.exports = {
  cookieConfig,
  sessionConfig,
  jwtConfig,
  refreshTokenConfig,
  bcryptConfig,
  authRateLimit,
  apiKeyConfig,
  fileUploadConfig,
  dbConfig,
  corsConfig,
  emailConfig,
  securityHeaders,
  loggingConfig,
  backupConfig,
  monitoringConfig,
  validateEnvironment,
  generateSecureToken,
  hashSensitiveData,
  verifyDataIntegrity
};
