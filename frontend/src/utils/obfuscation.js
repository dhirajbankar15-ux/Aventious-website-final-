// Simple JavaScript Obfuscation
// Note: This provides basic obfuscation, not complete protection

// Obfuscated string decoder
const _0x1a2b = ['\x68\x65\x6c\x6c\x6f', '\x77\x6f\x72\x6c\x64', '\x66\x75\x6e\x63\x74\x69\x6f\x6e'];
const _0x3c4d = (str) => Buffer.from(str, 'hex').toString('utf8');

// Anti-debugging function
const _0x5e6f = () => {
  const _0x7g8h = new Date().getTime();
  debugger;
  return new Date().getTime() - _0x7g8h > 100;
};

// Check for devtools
const _0x9i0j = () => {
  const _0xk1l2 = window.outerHeight - window.innerHeight > 200;
  const _0x3m4n = window.outerWidth - window.innerWidth > 200;
  return _0xk1l2 || _0x3m4n;
};

// Encrypted protection check
const _0x5o6p = () => {
  try {
    if (_0x5e6f() || _0x9i0j()) {
      document.body.innerHTML = _0x3c4d('48656c6c6f2050726f746563746564');
      window.location.href = _0x3c4d('61626f75743a626c616e6b');
      return true;
    }
  } catch (e) {
    return false;
  }
  return false;
};

// Self-executing protection
(() => {
  const _0x7q8r = setInterval(() => {
    if (_0x5o6p()) {
      clearInterval(_0x7q8r);
    }
  }, 1000);
  
  // Additional protection layers
  const _0x9s0t = () => {
    console.clear();
    console.log = () => {};
    console.warn = () => {};
    console.error = () => {};
    console.info = () => {};
    console.debug = () => {};
  };
  
  _0x9s0t();
  
  // Override eval
  window.eval = () => {
    throw new Error('Eval is disabled');
  };
  
  // Override Function constructor
  window.Function = () => {
    throw new Error('Function constructor is disabled');
  };
  
  // Prevent right click
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    return false;
  });
  
  // Prevent text selection
  document.addEventListener('selectstart', (e) => {
    e.preventDefault();
    return false;
  });
  
  // Prevent drag
  document.addEventListener('dragstart', (e) => {
    e.preventDefault();
    return false;
  });
  
  // Prevent copy
  document.addEventListener('copy', (e) => {
    e.preventDefault();
    return false;
  });
  
  // Prevent cut
  document.addEventListener('cut', (e) => {
    e.preventDefault();
    return false;
  });
  
  // Prevent paste
  document.addEventListener('paste', (e) => {
    e.preventDefault();
    return false;
  });
  
  // Block keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const _0x1u2v = e.key;
    const _0x3w4x = e.ctrlKey || e.metaKey;
    const _0x5y6z = e.shiftKey;
    
    // Block F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C, Ctrl+U
    if (_0x1u2v === 'F12' || 
        (_0x3w4x && _0x5y6z && (_0x1u2v === 'I' || _0x1u2v === 'J' || _0x1u2v === 'C')) ||
        (_0x3w4x && _0x1u2v === 'U')) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
    
    // Block Ctrl+A, Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+S
    if (_0x3w4x && ['A', 'C', 'X', 'V', 'S'].includes(_0x1u2v)) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
    
    // Block F5
    if (_0x1u2v === 'F5') {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  });
  
  // Add watermark
  const _0x7a8b = document.createElement('div');
  _0x7a8b.innerHTML = '© Protected Content';
  _0x7a8b.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%)rotate(-45deg);font-size:100px;color:rgba(255,255,255,0.05);pointer-events:none;z-index:9999;user-select:none;';
  document.body.appendChild(_0x7a8b);
})();

// Export for external use (obfuscated)
const Protection = {
  check: _0x5o6p,
  decode: _0x3c4d,
  strings: _0x1a2b
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Protection;
}
