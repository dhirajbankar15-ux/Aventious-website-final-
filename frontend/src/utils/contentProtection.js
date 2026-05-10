// Content Protection System
// Note: While no protection is 100% foolproof, this creates significant barriers for casual users

class ContentProtection {
  constructor() {
    this.isProtected = false;
    this.devToolsDetection = null;
    this.originalTitle = document.title;
    this.protectionLevel = 'high'; // 'low', 'medium', 'high'
    
    this.init();
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setupProtection());
    } else {
      this.setupProtection();
    }
  }

  setupProtection() {
    this.isProtected = true;
    
    // Apply all protection layers
    this.disableRightClick();
    this.disableTextSelection();
    this.disableKeyboardShortcuts();
    this.preventDeveloperTools();
    this.addContentProtectionHeaders();
    this.monitorDevTools();
    this.addWatermark();
    this.disableDragAndDrop();
    this.disablePrint();
    this.monitorCopyAttempts();
    
    console.clear(); // Clear console to hide any traces
    this.hideConsole();
  }

  // Disable right-click context menu
  disableRightClick() {
    const preventContextMenu = (e) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    document.addEventListener('contextmenu', preventContextMenu, true);
    document.addEventListener('selectstart', preventContextMenu, true);
    
    // Additional right-click prevention
    document.addEventListener('mousedown', (e) => {
      if (e.button === 2) { // Right click
        e.preventDefault();
        return false;
      }
    }, true);
  }

  // Disable text selection
  disableTextSelection() {
    const styles = `
      * {
        -webkit-user-select: none !important;
        -moz-user-select: none !important;
        -ms-user-select: none !important;
        user-select: none !important;
        -webkit-touch-callout: none !important;
        -webkit-tap-highlight-color: transparent !important;
      }
      
      input, textarea {
        -webkit-user-select: text !important;
        -moz-user-select: text !important;
        -ms-user-select: text !important;
        user-select: text !important;
      }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
    
    // Additional selection prevention
    document.addEventListener('selectstart', (e) => {
      if (!['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        e.preventDefault();
        return false;
      }
    }, true);
    
    document.addEventListener('dragstart', (e) => {
      e.preventDefault();
      return false;
    }, true);
  }

  // Disable keyboard shortcuts
  disableKeyboardShortcuts() {
    const preventShortcut = (e) => {
      // Block common shortcuts
      const blockedKeys = [
        'F12',           // Developer tools
        'Ctrl+Shift+I',  // Developer tools
        'Ctrl+Shift+J',  // Console
        'Ctrl+Shift+C',  // Inspector
        'Ctrl+U',        // View source
        'Ctrl+S',        // Save
        'Ctrl+A',        // Select all
        'Ctrl+C',        // Copy
        'Ctrl+X',        // Cut
        'Ctrl+P',        // Print
        'Ctrl+Shift+P',  // Command palette
        'F5',            // Refresh
        'Ctrl+R',        // Refresh
        'Ctrl+Shift+R',  // Hard refresh
        'Alt+F4'         // Close window
      ];
      
      const key = e.key;
      const ctrl = e.ctrlKey || e.metaKey;
      const shift = e.shiftKey;
      const alt = e.altKey;
      
      // Check for blocked combinations
      if (key === 'F12' || 
          (ctrl && shift && (key === 'I' || key === 'J' || key === 'C' || key === 'P')) ||
          (ctrl && (key === 'U' || key === 'S' || key === 'A' || key === 'C' || key === 'X' || key === 'P' || key === 'R')) ||
          (ctrl && shift && key === 'R') ||
          (alt && key === 'F4')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
      
      // Block F5 refresh
      if (key === 'F5' && !ctrl && !shift && !alt) {
        e.preventDefault();
        return false;
      }
    };

    document.addEventListener('keydown', preventShortcut, true);
    document.addEventListener('keyup', preventShortcut, true);
    document.addEventListener('keypress', preventShortcut, true);
  }

  // Prevent developer tools access
  preventDeveloperTools() {
    // Method 1: Console detection
    const originalConsole = window.console;
    const detectConsole = () => {
      const threshold = 160;
      const devtools = {
        open: false,
        orientation: null
      };
      
      const checkDevTools = () => {
        const widthThreshold = window.outerWidth - window.innerWidth > threshold;
        const heightThreshold = window.outerHeight - window.innerHeight > threshold;
        
        if (widthThreshold || heightThreshold) {
          devtools.open = true;
          devtools.orientation = widthThreshold ? 'vertical' : 'horizontal';
          this.handleDevToolsDetection(devtools);
        } else {
          devtools.open = false;
          devtools.orientation = null;
        }
      };
      
      setInterval(checkDevTools, 500);
    };
    
    // Method 2: Debugger detection
    const debuggerDetection = () => {
      const start = performance.now();
      debugger;
      const end = performance.now();
      
      if (end - start > 100) {
        this.handleDevToolsDetection({ open: true, method: 'debugger' });
      }
    };
    
    // Method 3: Console.clear detection
    let consoleClearCount = 0;
    const originalClear = console.clear;
    console.clear = function() {
      consoleClearCount++;
      if (consoleClearCount > 3) {
        window.location.href = 'about:blank';
      }
      return originalClear.apply(this, arguments);
    };
    
    // Run detection methods
    detectConsole();
    setInterval(debuggerDetection, 1000);
  }

  // Handle developer tools detection
  handleDevToolsDetection(devtools) {
    if (devtools.open) {
      // Change page title
      document.title = '🚫 Developer Tools Detected!';
      
      // Show warning overlay
      this.showDevToolsWarning();
      
      // Log to monitoring
      this.logSecurityEvent('DEVTOOLS_DETECTED', {
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href,
        method: devtools.method || 'dimension'
      });
      
      // Take action based on protection level
      if (this.protectionLevel === 'high') {
        // Redirect away or blank the page
        setTimeout(() => {
          document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;background:#000;color:#fff;font-family:Arial;text-align:center"><div><h1>🚫 Access Denied</h1><p>Developer tools are not allowed on this page.</p></div></div>';
          window.stop();
        }, 1000);
      }
    }
  }

  // Show developer tools warning
  showDevToolsWarning() {
    const warning = document.createElement('div');
    warning.id = 'devtools-warning';
    warning.innerHTML = `
      <div style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.95);z-index:999999;display:flex;align-items:center;justify-content:center;color:white;font-family:Arial;">
        <div style="text-align:center;padding:20px;">
          <h1 style="color:#ff4444;font-size:48px;margin-bottom:20px;">🚫 WARNING</h1>
          <p style="font-size:24px;margin-bottom:10px;">Developer Tools Detected</p>
          <p style="font-size:16px;color:#ccc;">Please close developer tools to continue browsing.</p>
        </div>
      </div>
    `;
    
    if (!document.getElementById('devtools-warning')) {
      document.body.appendChild(warning);
    }
  }

  // Add content protection headers (client-side simulation)
  addContentProtectionHeaders() {
    const meta = document.createElement('meta');
    meta.name = 'referrer';
    meta.content = 'no-referrer';
    document.head.appendChild(meta);
    
    // Add robots meta to prevent indexing
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, nofollow, nosnippet, noarchive';
    document.head.appendChild(robots);
  }

  // Monitor developer tools continuously
  monitorDevTools() {
    let lastWidth = window.outerWidth;
    let lastHeight = window.outerHeight;
    
    setInterval(() => {
      const currentWidth = window.outerWidth;
      const currentHeight = window.outerHeight;
      
      if (Math.abs(currentWidth - lastWidth) > 200 || Math.abs(currentHeight - lastHeight) > 200) {
        this.handleDevToolsDetection({ open: true, method: 'dimension_change' });
      }
      
      lastWidth = currentWidth;
      lastHeight = currentHeight;
    }, 1000);
  }

  // Add invisible watermark
  addWatermark() {
    const watermark = document.createElement('div');
    watermark.innerHTML = '© Aventious - Protected Content';
    watermark.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-45deg);
      font-size: 120px;
      color: rgba(255, 255, 255, 0.03);
      pointer-events: none;
      z-index: 9999;
      user-select: none;
      font-weight: bold;
      white-space: nowrap;
    `;
    document.body.appendChild(watermark);
  }

  // Disable drag and drop
  disableDragAndDrop() {
    document.addEventListener('dragstart', (e) => {
      e.preventDefault();
      return false;
    }, true);
    
    document.addEventListener('drop', (e) => {
      e.preventDefault();
      return false;
    }, true);
    
    document.addEventListener('dragover', (e) => {
      e.preventDefault();
      return false;
    }, true);
  }

  // Disable printing
  disablePrint() {
    const printMediaQuery = window.matchMedia('print');
    printMediaQuery.addListener((m) => {
      if (m.matches) {
        document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;background:#fff;color:#000;font-family:Arial;text-align:center"><div><h1>🚫 Printing Disabled</h1><p>This content cannot be printed.</p></div></div>';
        window.stop();
      }
    });
    
    // Override print function
    window.print = function() {
      alert('Printing is disabled for this content.');
      return false;
    };
  }

  // Monitor copy attempts
  monitorCopyAttempts() {
    document.addEventListener('copy', (e) => {
      e.preventDefault();
      this.logSecurityEvent('COPY_ATTEMPT', {
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href,
        selection: window.getSelection().toString()
      });
      
      // Show copy warning
      this.showCopyWarning();
      return false;
    }, true);
    
    document.addEventListener('cut', (e) => {
      e.preventDefault();
      this.logSecurityEvent('CUT_ATTEMPT', {
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href
      });
      return false;
    }, true);
  }

  // Show copy warning
  showCopyWarning() {
    const warning = document.createElement('div');
    warning.innerHTML = '🚫 Copying is disabled';
    warning.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #ff4444;
      color: white;
      padding: 10px 20px;
      border-radius: 5px;
      z-index: 999999;
      font-family: Arial;
      font-size: 14px;
      animation: fadeOut 3s forwards;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeOut {
        0% { opacity: 1; }
        70% { opacity: 1; }
        100% { opacity: 0; }
      }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(warning);
    setTimeout(() => {
      warning.remove();
      style.remove();
    }, 3000);
  }

  // Hide console methods
  hideConsole() {
    const consoleMethods = ['log', 'warn', 'error', 'info', 'debug', 'table'];
    consoleMethods.forEach(method => {
      console[method] = function() {
        // Silently ignore console output
      };
    });
  }

  // Log security events
  logSecurityEvent(event, data) {
    // In production, send this to your security monitoring service
    console.warn('SECURITY EVENT:', event, data);
    
    // Send to server if available
    if (window.fetch) {
      fetch('/api/security/log', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          event,
          data,
          timestamp: new Date().toISOString(),
          url: window.location.href,
          userAgent: navigator.userAgent
        })
      }).catch(() => {
        // Silently fail to avoid exposing security monitoring
      });
    }
  }

  // Disable view source
  disableViewSource() {
    // Add meta tag to disable view source
    const meta = document.createElement('meta');
    meta.name = 'view-transition';
    meta.content = 'none';
    document.head.appendChild(meta);
  }

  // Blur content when not focused
  setupBlurProtection() {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        document.body.style.filter = 'blur(10px)';
      } else {
        document.body.style.filter = 'none';
      }
    });
  }

  // Disable screenshot (limited effectiveness)
  disableScreenshot() {
    // This only works in some browsers and is not foolproof
    document.addEventListener('keydown', (e) => {
      if ((e.key === 'PrintScreen') || 
          (e.ctrlKey && e.shiftKey && e.key === 'S') || // Windows screenshot
          (e.metaKey && e.shiftKey && e.key === '3') || // Mac screenshot
          (e.metaKey && e.shiftKey && e.key === '4')) { // Mac screenshot
        e.preventDefault();
        this.logSecurityEvent('SCREENSHOT_ATTEMPT', {
          timestamp: new Date().toISOString(),
          key: e.key,
          ctrlKey: e.ctrlKey,
          shiftKey: e.shiftKey,
          metaKey: e.metaKey
        });
        return false;
      }
    }, true);
  }

  // Set protection level
  setProtectionLevel(level) {
    this.protectionLevel = level;
    
    if (level === 'low') {
      // Minimal protection
      this.setupBlurProtection();
    } else if (level === 'medium') {
      // Standard protection
      this.setupBlurProtection();
      this.disableScreenshot();
      this.disableViewSource();
    } else if (level === 'high') {
      // Maximum protection
      this.setupBlurProtection();
      this.disableScreenshot();
      this.disableViewSource();
      
      // Additional high-level protections
      this.preventRightClickSave();
      this.disableInspectElement();
    }
  }

  // Prevent right-click save image
  preventRightClickSave() {
    document.addEventListener('mousedown', (e) => {
      if (e.button === 2) {
        e.preventDefault();
        return false;
      }
    }, true);
  }

  // Disable inspect element
  disableInspectElement() {
    // Override getComputedStyle
    const originalGetComputedStyle = window.getComputedStyle;
    window.getComputedStyle = function(element, pseudoElt) {
      if (element && element !== document.documentElement) {
        return originalGetComputedStyle.call(this, element, pseudoElt);
      }
      return originalGetComputedStyle.call(this, document.createElement('div'));
    };
  }
}

// Auto-initialize protection
const contentProtection = new ContentProtection();
contentProtection.setProtectionLevel('high');

// Export for manual control
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ContentProtection;
}
