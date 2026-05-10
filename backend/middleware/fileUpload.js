const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { fileUploadConfig } = require('../config/security');
const { logSecurityEvent } = require('./security');

// Create secure storage directory
const ensureDirectoryExists = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

// Quarantine directory for suspicious files
const quarantineDir = path.join(__dirname, '../uploads/quarantine');
const uploadsDir = path.join(__dirname, '../uploads');
const tempDir = path.join(__dirname, '../uploads/temp');

ensureDirectoryExists(uploadsDir);
ensureDirectoryExists(quarantineDir);
ensureDirectoryExists(tempDir);

// Generate secure filename
const generateSecureFilename = (originalName, userId) => {
  const ext = path.extname(originalName).toLowerCase();
  const timestamp = Date.now();
  const random = crypto.randomBytes(8).toString('hex');
  const hash = crypto.createHash('md5').update(`${userId}-${timestamp}-${random}`).digest('hex');
  return `${hash}${ext}`;
};

// File scanning for malicious content
const scanFile = async (filePath) => {
  try {
    const fileContent = fs.readFileSync(filePath);
    const content = fileContent.toString('binary');
    
    // Malicious patterns to detect
    const maliciousPatterns = [
      /<script[^>]*>.*?<\/script>/gi,
      /javascript:/gi,
      /vbscript:/gi,
      /onload\s*=/gi,
      /onerror\s*=/gi,
      /onclick\s*=/gi,
      /onmouseover\s*=/gi,
      /<iframe[^>]*>/gi,
      /<object[^>]*>/gi,
      /<embed[^>]*>/gi,
      /<link[^>]*>/gi,
      /<meta[^>]*>/gi,
      /<?xml[^>]*>/gi,
      /<\?php[^>]*>/gi,
      /<%[^>]*%>/gi,
      /eval\s*\(/gi,
      /exec\s*\(/gi,
      /system\s*\(/gi,
      /shell_exec\s*\(/gi,
      /passthru\s*\(/gi,
      /base64_decode\s*\(/gi,
      /gzuncompress\s*\(/gi,
      /str_rot13\s*\(/gi,
      /chr\s*\(/gi,
      /ord\s*\(/gi,
      /pack\s*\(/gi,
      /unpack\s*\(/gi
    ];
    
    for (const pattern of maliciousPatterns) {
      if (pattern.test(content)) {
        return {
          isMalicious: true,
          pattern: pattern.toString(),
          reason: 'Malicious code pattern detected'
        };
      }
    }
    
    // Check for suspicious file signatures
    const buffer = Buffer.from(content.slice(0, 100));
    const suspiciousSignatures = [
      Buffer.from([0x4D, 0x5A]), // PE executable
      Buffer.from([0x7F, 0x45, 0x4C, 0x46]), // ELF executable
      Buffer.from([0xFE, 0xED, 0xFA, 0xCE]), // Mach-O executable
      Buffer.from([0xCA, 0xFE, 0xBA, 0xBE]), // Java class
      Buffer.from([0xD0, 0xCF, 0x11, 0xE0]), // Microsoft Office
      Buffer.from([0x50, 0x4B, 0x03, 0x04]), // ZIP (could contain malicious content)
      Buffer.from([0x50, 0x4B, 0x05, 0x06]), // ZIP (empty)
      Buffer.from([0x50, 0x4B, 0x07, 0x08])  // ZIP (spanned)
    ];
    
    for (const signature of suspiciousSignatures) {
      if (buffer.slice(0, signature.length).equals(signature)) {
        return {
          isMalicious: true,
          signature: signature.toString('hex'),
          reason: 'Suspicious file signature detected'
        };
      }
    }
    
    return { isMalicious: false };
  } catch (error) {
    return {
      isMalicious: true,
      reason: 'File scanning failed',
      error: error.message
    };
  }
};

// Move file to quarantine
const quarantineFile = async (filePath, reason) => {
  try {
    const quarantinePath = path.join(quarantineDir, `suspicious_${Date.now()}_${path.basename(filePath)}`);
    fs.renameSync(filePath, quarantinePath);
    
    logSecurityEvent('FILE_QUARANTINE', {
      ip: 'N/A',
      userAgent: 'N/A',
      path: quarantinePath,
      method: 'FILE_UPLOAD',
      details: { reason, originalPath: filePath }
    });
    
    return quarantinePath;
  } catch (error) {
    logSecurityEvent('QUARANTINE_FAILED', {
      ip: 'N/A',
      userAgent: 'N/A',
      path: filePath,
      method: 'FILE_UPLOAD',
      details: { reason: error.message }
    });
    throw error;
  }
};

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // First upload to temp directory for scanning
    cb(null, tempDir);
  },
  filename: (req, file, cb) => {
    const userId = req.user ? req.user.userId : 'anonymous';
    const secureName = generateSecureFilename(file.originalname, userId);
    cb(null, secureName);
  }
});

// File filter
const fileFilter = (req, file, cb) => {
  // Check MIME type
  if (!fileUploadConfig.allowedMimeTypes.includes(file.mimetype)) {
    const error = new Error(`Invalid file type: ${file.mimetype}`);
    error.code = 'INVALID_FILE_TYPE';
    return cb(error, false);
  }
  
  // Check file extension
  const ext = path.extname(file.originalname).toLowerCase();
  if (!fileUploadConfig.allowedExtensions.includes(ext)) {
    const error = new Error(`Invalid file extension: ${ext}`);
    error.code = 'INVALID_FILE_EXTENSION';
    return cb(error, false);
  }
  
  cb(null, true);
};

// Multer configuration
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: fileUploadConfig.maxFileSize,
    files: 5, // Maximum 5 files per request
    fields: 20, // Maximum 20 fields per request
    fieldNameSize: 100,
    fieldSize: 1024 * 1024 // 1MB max field size
  }
});

// Secure file upload middleware
const secureUpload = upload.array('files', 5); // Maximum 5 files

// Post-upload security scan
const scanUploadedFiles = async (req, res, next) => {
  if (!req.files || req.files.length === 0) {
    return next();
  }
  
  try {
    const scannedFiles = [];
    const quarantinedFiles = [];
    
    for (const file of req.files) {
      const scanResult = await scanFile(file.path);
      
      if (scanResult.isMalicious) {
        // Quarantine malicious file
        const quarantinePath = await quarantineFile(file.path, scanResult.reason);
        quarantinedFiles.push({
          originalName: file.originalname,
          reason: scanResult.reason,
          quarantinePath
        });
        
        // Remove from req.files
        const index = req.files.indexOf(file);
        req.files.splice(index, 1);
      } else {
        // Move to secure location
        const securePath = path.join(uploadsDir, file.filename);
        fs.renameSync(file.path, securePath);
        file.path = securePath;
        
        scannedFiles.push({
          originalName: file.originalname,
          filename: file.filename,
          path: securePath,
          size: file.size,
          mimetype: file.mimetype
        });
      }
    }
    
    // Attach scan results to request
    req.scanResults = {
      scannedFiles,
      quarantinedFiles
    };
    
    // Log security events
    if (quarantinedFiles.length > 0) {
      logSecurityEvent('MALICIOUS_FILES_DETECTED', {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        path: req.path,
        method: req.method,
        userId: req.user ? req.user.userId : 'anonymous',
        details: { quarantinedFiles: quarantinedFiles.length }
      });
    }
    
    next();
  } catch (error) {
    // Clean up temp files on error
    if (req.files) {
      req.files.forEach(file => {
        try {
          fs.unlinkSync(file.path);
        } catch (cleanupError) {
          console.error('Failed to cleanup temp file:', cleanupError);
        }
      });
    }
    
    next(error);
  }
};

// File cleanup middleware
const cleanupOldFiles = () => {
  const maxAge = 24 * 60 * 60 * 1000; // 24 hours
  const now = Date.now();
  
  const cleanDirectory = (dirPath) => {
    try {
      const files = fs.readdirSync(dirPath);
      
      files.forEach(file => {
        const filePath = path.join(dirPath, file);
        const stats = fs.statSync(filePath);
        
        if (stats.isFile() && (now - stats.mtime.getTime()) > maxAge) {
          fs.unlinkSync(filePath);
        }
      });
    } catch (error) {
      console.error(`Failed to clean directory ${dirPath}:`, error);
    }
  };
  
  cleanDirectory(tempDir);
  cleanDirectory(quarantineDir);
};

// Run cleanup every hour
setInterval(cleanupOldFiles, 60 * 60 * 1000);

// File access validation
const validateFileAccess = (req, res, next) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(uploadsDir, filename);
    
    // Normalize path to prevent directory traversal
    const normalizedPath = path.normalize(filePath);
    if (!normalizedPath.startsWith(uploadsDir)) {
      logSecurityEvent('DIRECTORY_TRAVERSAL_ATTEMPT', {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        path: req.path,
        method: req.method,
        userId: req.user ? req.user.userId : 'anonymous',
        details: { requestedPath: filePath }
      });
      
      return res.status(403).json({ error: 'Access denied' });
    }
    
    // Check if file exists
    if (!fs.existsSync(normalizedPath)) {
      return res.status(404).json({ error: 'File not found' });
    }
    
    // Check file stats
    const stats = fs.statSync(normalizedPath);
    if (!stats.isFile()) {
      return res.status(403).json({ error: 'Not a file' });
    }
    
    // Attach file path to request
    req.filePath = normalizedPath;
    req.fileStats = stats;
    
    next();
  } catch (error) {
    res.status(500).json({ error: 'File access validation failed' });
  }
};

// File download security
const secureFileDownload = (req, res, next) => {
  try {
    if (!req.filePath) {
      return res.status(400).json({ error: 'File path not validated' });
    }
    
    // Set security headers
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    
    // Determine content type
    const ext = path.extname(req.filePath).toLowerCase();
    const mimeTypes = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.gif': 'image/gif',
      '.webp': 'image/webp',
      '.pdf': 'application/pdf',
      '.txt': 'text/plain',
      '.json': 'application/json'
    };
    
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    res.setHeader('Content-Type', contentType);
    
    // Set content disposition
    const filename = path.basename(req.filePath);
    res.setHeader('Content-Disposition', `inline; filename="${filename}"`);
    
    // Set cache control for static files
    res.setHeader('Cache-Control', 'public, max-age=3600');
    
    next();
  } catch (error) {
    res.status(500).json({ error: 'File download security failed' });
  }
};

module.exports = {
  secureUpload,
  scanUploadedFiles,
  validateFileAccess,
  secureFileDownload,
  cleanupOldFiles,
  scanFile,
  quarantineFile,
  generateSecureFilename
};
