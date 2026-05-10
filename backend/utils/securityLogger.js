const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { loggingConfig } = require('../config/security');

// Ensure logs directory exists
const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// Security log file paths
const securityLogFile = path.join(logsDir, 'security.log');
const errorLogFile = path.join(logsDir, 'error.log');
const accessLogFile = path.join(logsDir, 'access.log');

// Log levels
const LOG_LEVELS = {
  EMERGENCY: 0,
  ALERT: 1,
  CRITICAL: 2,
  ERROR: 3,
  WARNING: 4,
  NOTICE: 5,
  INFO: 6,
  DEBUG: 7
};

// Current log level (configurable)
const currentLogLevel = LOG_LEVELS[loggingConfig.securityEvents.logLevel.toUpperCase()] || LOG_LEVELS.WARNING;

// Sanitize PII from log data
const sanitizePII = (data) => {
  if (!data || typeof data !== 'object') return data;
  
  const sensitiveFields = [
    'password', 'token', 'secret', 'key', 'creditCard', 'ssn',
    'email', 'phone', 'address', 'zip', 'ssn', 'socialSecurityNumber',
    'creditCardNumber', 'cvv', 'expiry', 'bankAccount', 'routingNumber'
  ];
  
  const sanitized = Array.isArray(data) ? [...data] : { ...data };
  
  const sanitizeValue = (value) => {
    if (typeof value === 'string') {
      // Mask email addresses
      if (value.includes('@')) {
        const [username, domain] = value.split('@');
        const maskedUsername = username.slice(0, 2) + '*'.repeat(username.length - 2);
        return `${maskedUsername}@${domain}`;
      }
      
      // Mask phone numbers
      if (value.match(/^[\d\s\-\+\(\)]+$/)) {
        return value.replace(/\d(?=\d{4})/g, '*');
      }
      
      // Mask other sensitive data
      if (value.length > 4) {
        return value.slice(0, 2) + '*'.repeat(value.length - 4) + value.slice(-2);
      }
      
      return '*'.repeat(value.length);
    }
    
    return value;
  };
  
  const sanitizeObject = (obj) => {
    if (Array.isArray(obj)) {
      return obj.map(sanitizeObject);
    }
    
    if (obj && typeof obj === 'object') {
      const result = {};
      for (const [key, value] of Object.entries(obj)) {
        const lowerKey = key.toLowerCase();
        const isSensitive = sensitiveFields.some(field => lowerKey.includes(field));
        
        if (isSensitive) {
          result[key] = sanitizeValue(value);
        } else if (typeof value === 'object') {
          result[key] = sanitizeObject(value);
        } else {
          result[key] = value;
        }
      }
      return result;
    }
    
    return obj;
  };
  
  return sanitizeObject(sanitized);
};

// Format log entry
const formatLogEntry = (level, message, meta = {}) => {
  const timestamp = new Date().toISOString();
  const logId = crypto.randomBytes(8).toString('hex');
  
  const entry = {
    timestamp,
    level: level.toUpperCase(),
    logId,
    message,
    meta: loggingConfig.securityEvents.sanitizePII ? sanitizePII(meta) : meta
  };
  
  return JSON.stringify(entry) + '\n';
};

// Write to log file
const writeLog = (logFile, entry) => {
  try {
    fs.appendFileSync(logFile, entry);
  } catch (error) {
    console.error('Failed to write to log file:', error);
  }
};

// Rotate log files
const rotateLogFile = (logFile) => {
  try {
    const stats = fs.statSync(logFile);
    const maxSize = 10 * 1024 * 1024; // 10MB
    
    if (stats.size > maxSize) {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const rotatedFile = logFile.replace('.log', `.${timestamp}.log`);
      
      fs.renameSync(logFile, rotatedFile);
      
      // Clean up old log files (keep last 30 days)
      const logDir = path.dirname(logFile);
      const files = fs.readdirSync(logDir);
      const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
      
      files.forEach(file => {
        if (file.includes('.log.') && !file.endsWith('.log')) {
          const filePath = path.join(logDir, file);
          const fileStats = fs.statSync(filePath);
          
          if (fileStats.mtime.getTime() < thirtyDaysAgo) {
            fs.unlinkSync(filePath);
          }
        }
      });
    }
  } catch (error) {
    console.error('Failed to rotate log file:', error);
  }
};

// Security logger class
class SecurityLogger {
  constructor() {
    this.logBuffer = [];
    this.flushInterval = 5000; // 5 seconds
    this.maxBufferSize = 100;
    
    // Start periodic flush
    setInterval(() => this.flush(), this.flushInterval);
  }
  
  log(level, message, meta = {}) {
    const logLevel = LOG_LEVELS[level.toUpperCase()];
    
    if (logLevel > currentLogLevel) {
      return;
    }
    
    const entry = {
      level,
      message,
      meta,
      timestamp: new Date().toISOString()
    };
    
    this.logBuffer.push(entry);
    
    // Flush immediately for critical events
    if (logLevel <= LOG_LEVELS.ERROR) {
      this.flush();
    }
    
    // Flush if buffer is full
    if (this.logBuffer.length >= this.maxBufferSize) {
      this.flush();
    }
  }
  
  flush() {
    if (this.logBuffer.length === 0) {
      return;
    }
    
    const entries = [...this.logBuffer];
    this.logBuffer = [];
    
    entries.forEach(entry => {
      const formattedEntry = formatLogEntry(entry.level, entry.message, entry.meta);
      
      // Write to appropriate log file
      if (entry.level === 'ERROR' || entry.level === 'CRITICAL' || entry.level === 'ALERT' || entry.level === 'EMERGENCY') {
        writeLog(securityLogFile, formattedEntry);
        writeLog(errorLogFile, formattedEntry);
      } else if (entry.level === 'WARNING' || entry.level === 'NOTICE') {
        writeLog(securityLogFile, formattedEntry);
      } else {
        writeLog(accessLogFile, formattedEntry);
      }
      
      // Rotate files if needed
      rotateLogFile(securityLogFile);
      rotateLogFile(errorLogFile);
      rotateLogFile(accessLogFile);
    });
  }
  
  // Convenience methods
  emergency(message, meta) { this.log('EMERGENCY', message, meta); }
  alert(message, meta) { this.log('ALERT', message, meta); }
  critical(message, meta) { this.log('CRITICAL', message, meta); }
  error(message, meta) { this.log('ERROR', message, meta); }
  warning(message, meta) { this.log('WARNING', message, meta); }
  notice(message, meta) { this.log('NOTICE', message, meta); }
  info(message, meta) { this.log('INFO', message, meta); }
  debug(message, meta) { this.log('DEBUG', message, meta); }
}

// Create global logger instance
const securityLogger = new SecurityLogger();

// Security event types
const SECURITY_EVENTS = {
  AUTH_FAILURE: 'AUTH_FAILURE',
  AUTH_SUCCESS: 'AUTH_SUCCESS',
  ACCOUNT_LOCKOUT: 'ACCOUNT_LOCKOUT',
  PASSWORD_CHANGE: 'PASSWORD_CHANGE',
  PASSWORD_RESET: 'PASSWORD_RESET',
  SUSPICIOUS_REQUEST: 'SUSPICIOUS_REQUEST',
  MALICIOUS_REQUEST: 'MALICIOUS_REQUEST',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  CSRF_FAILURE: 'CSRF_FAILURE',
  XSS_ATTEMPT: 'XSS_ATTEMPT',
  SQL_INJECTION_ATTEMPT: 'SQL_INJECTION_ATTEMPT',
  DIRECTORY_TRAVERSAL_ATTEMPT: 'DIRECTORY_TRAVERSAL_ATTEMPT',
  FILE_UPLOAD_MALICIOUS: 'FILE_UPLOAD_MALICIOUS',
  FILE_QUARANTINE: 'FILE_QUARANTINE',
  UNAUTHORIZED_ACCESS: 'UNAUTHORIZED_ACCESS',
  UNAUTHORIZED_RESOURCE_ACCESS: 'UNAUTHORIZED_RESOURCE_ACCESS',
  PRIVILEGE_ESCALATION: 'PRIVILEGE_ESCALATION',
  DATA_BREACH: 'DATA_BREACH',
  SYSTEM_COMPROMISE: 'SYSTEM_COMPROMISE',
  CONFIGURATION_CHANGE: 'CONFIGURATION_CHANGE',
  USER_LOGOUT: 'USER_LOGOUT',
  USER_REGISTRATION: 'USER_REGISTRATION',
  USER_DELETION: 'USER_DELETION',
  API_KEY_GENERATED: 'API_KEY_GENERATED',
  API_KEY_REVOKED: 'API_KEY_REVOKED',
  BACKUP_FAILED: 'BACKUP_FAILED',
  BACKUP_SUCCESS: 'BACKUP_SUCCESS',
  SYSTEM_ERROR: 'SYSTEM_ERROR',
  PERFORMANCE_ISSUE: 'PERFORMANCE_ISSUE'
};

// Security monitoring metrics
class SecurityMetrics {
  constructor() {
    this.metrics = {
      totalRequests: 0,
      failedAuths: 0,
      suspiciousRequests: 0,
      blockedRequests: 0,
      fileUploads: 0,
      quarantinedFiles: 0,
      errors: 0,
      warnings: 0
    };
    
    this.startTime = Date.now();
    this.resetInterval = 60 * 60 * 1000; // 1 hour
    
    // Reset metrics periodically
    setInterval(() => this.reset(), this.resetInterval);
  }
  
  increment(metric, value = 1) {
    if (this.metrics.hasOwnProperty(metric)) {
      this.metrics[metric] += value;
    }
  }
  
  reset() {
    const oldMetrics = { ...this.metrics };
    this.metrics = {
      totalRequests: 0,
      failedAuths: 0,
      suspiciousRequests: 0,
      blockedRequests: 0,
      fileUploads: 0,
      quarantinedFiles: 0,
      errors: 0,
      warnings: 0
    };
    
    // Log metrics summary
    securityLogger.info('Security metrics reset', {
      oldMetrics,
      uptime: Date.now() - this.startTime
    });
  }
  
  getMetrics() {
    return {
      ...this.metrics,
      uptime: Date.now() - this.startTime,
      timestamp: new Date().toISOString()
    };
  }
  
  getAlertThresholds() {
    const thresholds = {
      failedAuths: 10,
      suspiciousRequests: 20,
      errors: 50,
      blockedRequests: 30
    };
    
    const alerts = [];
    for (const [metric, threshold] of Object.entries(thresholds)) {
      if (this.metrics[metric] > threshold) {
        alerts.push({
          metric,
          current: this.metrics[metric],
          threshold,
          severity: this.metrics[metric] > threshold * 2 ? 'HIGH' : 'MEDIUM'
        });
      }
    }
    
    return alerts;
  }
}

const securityMetrics = new SecurityMetrics();

// Alert system
class AlertSystem {
  constructor() {
    this.webhookUrl = process.env.SECURITY_WEBHOOK_URL;
    this.alertQueue = [];
    this.processingInterval = 10000; // 10 seconds
    
    setInterval(() => this.processAlerts(), this.processingInterval);
  }
  
  async sendAlert(alert) {
    if (!this.webhookUrl) {
      securityLogger.warning('Security webhook URL not configured', { alert });
      return;
    }
    
    try {
      const payload = {
        alert,
        timestamp: new Date().toISOString(),
        service: 'aventious-security',
        environment: process.env.NODE_ENV || 'development'
      };
      
      const response = await fetch(this.webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'Aventious-Security-Monitor/1.0'
        },
        body: JSON.stringify(payload),
        timeout: 5000
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      securityLogger.info('Security alert sent successfully', { alertId: alert.id });
    } catch (error) {
      securityLogger.error('Failed to send security alert', { 
        error: error.message, 
        alert 
      });
    }
  }
  
  async processAlerts() {
    if (this.alertQueue.length === 0) {
      return;
    }
    
    const alerts = [...this.alertQueue];
    this.alertQueue = [];
    
    // Process alerts in parallel
    await Promise.all(alerts.map(alert => this.sendAlert(alert)));
  }
  
  queueAlert(alert) {
    alert.id = crypto.randomBytes(16).toString('hex');
    alert.timestamp = new Date().toISOString();
    
    this.alertQueue.push(alert);
    
    // Process immediately for critical alerts
    if (alert.severity === 'CRITICAL' || alert.severity === 'EMERGENCY') {
      this.processAlerts();
    }
  }
}

const alertSystem = new AlertSystem();

// Main security logging function
const logSecurityEvent = (eventType, details) => {
  const event = {
    type: eventType,
    timestamp: new Date().toISOString(),
    ip: details.ip || 'unknown',
    userAgent: details.userAgent || 'unknown',
    path: details.path || 'unknown',
    method: details.method || 'unknown',
    userId: details.userId || 'anonymous',
    details: details.details || {}
  };
  
  // Update metrics
  securityMetrics.increment('totalRequests');
  
  switch (eventType) {
    case SECURITY_EVENTS.AUTH_FAILURE:
      securityMetrics.increment('failedAuths');
      securityLogger.warning('Authentication failure', event);
      break;
      
    case SECURITY_EVENTS.ACCOUNT_LOCKOUT:
      securityLogger.alert('Account locked', event);
      alertSystem.queueAlert({
        type: 'ACCOUNT_LOCKOUT',
        severity: 'HIGH',
        message: `Account locked for user: ${details.userId}`,
        event
      });
      break;
      
    case SECURITY_EVENTS.SUSPICIOUS_REQUEST:
      securityMetrics.increment('suspiciousRequests');
      securityLogger.warning('Suspicious request detected', event);
      break;
      
    case SECURITY_EVENTS.MALICIOUS_REQUEST:
      securityMetrics.increment('blockedRequests');
      securityLogger.error('Malicious request blocked', event);
      alertSystem.queueAlert({
        type: 'MALICIOUS_REQUEST',
        severity: 'HIGH',
        message: 'Malicious request blocked',
        event
      });
      break;
      
    case SECURITY_EVENTS.FILE_QUARANTINE:
      securityMetrics.increment('quarantinedFiles');
      securityLogger.warning('File quarantined', event);
      break;
      
    case SECURITY_EVENTS.UNAUTHORIZED_ACCESS:
      securityLogger.error('Unauthorized access attempt', event);
      alertSystem.queueAlert({
        type: 'UNAUTHORIZED_ACCESS',
        severity: 'MEDIUM',
        message: 'Unauthorized access attempt',
        event
      });
      break;
      
    case SECURITY_EVENTS.DATA_BREACH:
      securityLogger.critical('Data breach detected', event);
      alertSystem.queueAlert({
        type: 'DATA_BREACH',
        severity: 'CRITICAL',
        message: 'Data breach detected',
        event
      });
      break;
      
    default:
      securityLogger.info(`Security event: ${eventType}`, event);
  }
  
  // Check for alert thresholds
  const alerts = securityMetrics.getAlertThresholds();
  alerts.forEach(alert => {
    alertSystem.queueAlert({
      type: 'THRESHOLD_EXCEEDED',
      severity: alert.severity,
      message: `Security threshold exceeded for ${alert.metric}`,
      alert,
      metrics: securityMetrics.getMetrics()
    });
  });
};

// Export functions
module.exports = {
  SecurityLogger,
  SecurityMetrics,
  AlertSystem,
  logSecurityEvent,
  SECURITY_EVENTS,
  securityLogger,
  securityMetrics,
  alertSystem,
  sanitizePII,
  formatLogEntry
};
